"""Valide data/<type>/*.json contre schemas/<type>.schema.json (stdlib seule).

Usage : python3 -I scripts/validate.py
Sous-ensemble JSON Schema supporté : type, required, properties,
additionalProperties, items, minItems, maxItems, enum, pattern.
Vérifie aussi les références croisées (compétences <-> personnages, coffres <-> objets).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FOLDERS = {"characters": "character", "enemies": "enemy", "skills": "skill", "items": "item", "levels": "level"}
TYPES = {"string": str, "integer": int, "number": (int, float), "boolean": bool, "array": list, "object": dict, "null": type(None)}


def is_type(value, name):
    if name in ("integer", "number") and isinstance(value, bool):
        return False
    return isinstance(value, TYPES[name])


def check(value, schema, path, errors):
    expected = schema.get("type")
    if expected is not None:
        names = expected if isinstance(expected, list) else [expected]
        if not any(is_type(value, n) for n in names):
            errors.append(f"{path}: type {names} attendu, reçu {type(value).__name__}")
            return
    if "enum" in schema and value not in schema["enum"]:
        errors.append(f"{path}: {value!r} hors de {schema['enum']}")
    if "pattern" in schema and isinstance(value, str) and not re.search(schema["pattern"], value):
        errors.append(f"{path}: {value!r} ne respecte pas {schema['pattern']}")
    if isinstance(value, dict):
        props = schema.get("properties", {})
        for key in schema.get("required", []):
            if key not in value:
                errors.append(f"{path}: champ requis manquant '{key}'")
        extra = schema.get("additionalProperties", True)
        for key, sub in value.items():
            if key in props:
                check(sub, props[key], f"{path}.{key}", errors)
            elif extra is False:
                errors.append(f"{path}: champ inconnu '{key}'")
            elif isinstance(extra, dict):
                check(sub, extra, f"{path}.{key}", errors)
    if isinstance(value, list):
        if "minItems" in schema and len(value) < schema["minItems"]:
            errors.append(f"{path}: au moins {schema['minItems']} éléments")
        if "maxItems" in schema and len(value) > schema["maxItems"]:
            errors.append(f"{path}: au plus {schema['maxItems']} éléments")
        if "items" in schema:
            for i, sub in enumerate(value):
                check(sub, schema["items"], f"{path}[{i}]", errors)


def load(path, errors):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        errors.append(f"{path.relative_to(ROOT)}: JSON invalide ({exc})")


def main():
    errors = []
    docs = {folder: {} for folder in FOLDERS}
    for folder, schema_name in FOLDERS.items():
        schema = load(ROOT / "schemas" / f"{schema_name}.schema.json", errors)
        for path in sorted((ROOT / "data" / folder).glob("*.json")):
            data = load(path, errors)
            if data is None or schema is None:
                continue
            rel = str(path.relative_to(ROOT))
            local = []
            check(data, schema, rel, local)
            if data.get("id") != path.stem:
                local.append(f"{rel}: id '{data.get('id')}' != nom de fichier '{path.stem}'")
            errors.extend(local)
            docs[folder][path.stem] = data

    for cid, c in docs["characters"].items():
        for sid in c.get("skills", []):
            if sid not in docs["skills"]:
                errors.append(f"characters/{cid}: compétence inconnue '{sid}'")
    for sid, s in docs["skills"].items():
        if s.get("owner") not in docs["characters"]:
            errors.append(f"skills/{sid}: propriétaire inconnu '{s.get('owner')}'")
    for lid, level in docs["levels"].items():
        for floor in level.get("floors", []):
            for chest in floor.get("chests", []):
                if chest["item"] not in docs["items"]:
                    errors.append(f"levels/{lid}: objet inconnu '{chest['item']}'")
            for enc in floor.get("encounters", []):
                for eid in enc["enemies"]:
                    if eid not in docs["enemies"]:
                        errors.append(f"levels/{lid}: ennemi inconnu '{eid}'")

    total = sum(len(v) for v in docs.values())
    if errors:
        print("\n".join(errors))
        print(f"\n{len(errors)} erreur(s) sur {total} fichier(s).")
        return 1
    print(f"OK : {total} fichier(s) valide(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
