# Marseille, 1198 — version bureau (Electron)

Coque Electron autour du build statique de `app/`. Le jeu est servi par un protocole privilégié `app://jeu/`
(origine sécurisée : `localStorage`, donc les sauvegardes, persiste dans le dossier de données utilisateur,
par exemple `~/Library/Application Support/Marseille, 1198`).

Sécurité : `contextIsolation`, `sandbox`, pas de `nodeIntegration`, aucune fenêtre ni navigation externe,
DevTools désactivés dans l'app emballée, traversée de chemin refusée, CSP stricte, aucune permission accordée.

## Lancer en local

```sh
cd desktop
npm install
npm run build:web   # construit app/ et copie app/dist dans desktop/web/
npm start
```

DevTools (développement seulement, jamais dans l'app emballée) : `MARSEILLE_DEVTOOLS=1 npm start`.

## Construire l'exécutable macOS (arm64)

```sh
npm run dist:mac   # build:web (arbre de travail) puis .app + .dmg + .zip dans desktop/release/
```

Pour un build livrable depuis un état git propre, sans le travail en cours :

```sh
node scripts/build-web.mjs --ref origin/main   # worktree temporaire, app/node_modules lié, supprimé ensuite
npx electron-builder --mac --arm64 --publish never
```

Sorties : `release/mac-arm64/Marseille, 1198.app`, `release/Marseille-1198-<version>-arm64.dmg` et `.zip`.

## Ouvrir l'app non signée (Gatekeeper)

L'app n'est ni signée ni notarisée. Au premier lancement macOS la bloque :

- clic droit sur l'app, **Ouvrir**, puis confirmer ; ou
- `xattr -dr com.apple.quarantine "/Applications/Marseille, 1198.app"`.

## Vérification automatique

Deux options de ligne de commande (inactives sinon) :

```sh
"release/mac-arm64/Marseille, 1198.app/Contents/MacOS/Marseille, 1198" --screenshot capture.png --selftest
```

- `--screenshot <fichier.png>` : attend le rendu, enregistre la capture de la fenêtre et quitte (code 0).
- `--selftest` : incrémente une clé `localStorage` de test (preuve de persistance entre deux lancements),
  vérifie l'absence d'API Node dans la page et le 404 d'un asset absent ; affiche une ligne `SELFTEST {json}`.

## CI (manuelle, non testée)

`.github/workflows/desktop-release.yml` se déclenche uniquement par `workflow_dispatch` (jamais sur push) :
tests de `app/`, puis build macOS / Windows / Linux et publication des artefacts. Il n'a jamais été exécuté :
seul le build macOS arm64 local a été vérifié.

## Limites

- Non signée, non notarisée (pas de compte Apple Developer) ; pas de mise à jour automatique.
- Seul macOS arm64 est construit et vérifié ici ; Windows/Linux (config présente) ne sont pas testés. Pas de build Intel.
- Poids d'Electron : `.app` ~250 Mo, `.dmg`/`.zip` ~96 Mo, pour un jeu de ~50 Ko de JS.
- Icône : sprite de portrait de Guilhem agrandi (transparent, sans fond), pas d'icône dessinée sur mesure.
- Pas de plein écran natif mémorisé entre lancements ; F11 ou le menu Fichier.
