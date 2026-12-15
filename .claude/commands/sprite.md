---
description: Crée un sprite ou un tileset à partir d'une description (personnage, ennemi, objet, décor)
argument-hint: <description ou id du personnage/lieu>
---

Délègue à l'agent `sprite-artist` (outil Agent) la création suivante, en lui rappelant de lire `CLAUDE.md`, `docs/art-style.md` et la bible : $ARGUMENTS

Si l'argument est un identifiant existant dans `data/` (personnage, ennemi), l'agent s'appuie sur sa fiche. Rapporte les fichiers produits (`assets/src/*.json`, PNG), les points ouverts, et propose d'ouvrir le résultat dans l'éditeur SpriteForge pour retouche.
