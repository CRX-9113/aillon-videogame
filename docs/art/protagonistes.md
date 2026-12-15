---
status: approved
date: 2026-12-15
source: validé par l'utilisateur ; faits du roman dans factory/lore/general/roman-marseille-1198.md
---

# DA des protagonistes

Le roman ne décrit l'apparence de personne : tout visuel est **[adaptation]** ou **[invention]**. Ton : celui du roman (aventure de cape et d'épée, personnages ambigus, Guilhem sombre et réservé, pas de héros lisse).

## Règles communes
- Contour sombre teinté `#2a1f2d` (jamais de noir pur), blanc cassé `#f4efe0`.
- Ombrage à 2-3 tons, lumière en haut à gauche, pas d'antialiasing, transparence totale seulement.
- Carte : 16×16, planche de 8 frames (bas×2, haut×2, gauche×2, droite×2). Portrait : 32×32, buste de face (3/4 si utile).
- Chaque personnage a une silhouette lisible et une couleur dominante propre ; palette de 12 couleurs maximum, ci-dessous.
- Carnations : A `#e8b894`/`#c48a6a`, B `#d9a57a`/`#b17c58`, D `#b98259`/`#93613f` (clair / ombre).

## Fiches

### Guilhem d'Ussel — `guilhem_d_ussel`
Silhouette : **vielle à roue** (corps de bois, manivelle) sur le dos, épée. Jeune, réservé, farouche, passé violent **[roman]**.
Tenue **[invention]** : cape à capuche bleu sombre, tenue sobre et usée, cheveux châtains, regard dur.
Palette : bleu `#2f4a6b` / foncé `#1f3350` / clair `#4f7099` ; crème `#d8c9a3` ; cuir `#6b4a2e` ; bois `#8a5a33` / `#5e3b20` ; métal `#9aa3ad` ; cheveux `#5a3a24` ; carnation A.

### Hugues de Fer — `hugues_de_fer`
Silhouette : large et solide. Viguier, ancien croisé, ancien prisonnier des Sarrasins, impulsif **[roman]**.
Tenue **[invention]** : manteau de notable bordeaux sur cotte de mailles, barbe grise courte, cicatrice de captivité au poignet, épée à la ceinture.
Palette : bordeaux `#8c2f39` / `#5e1f27` ; mailles `#8d96a3` / `#5f6773` / `#bcc3cc` ; barbe `#a9a5a0` ; cuir `#6b4a2e` ; or `#d9a441` ; carnation B.

### Averroès (Ibn Rushd) — `averroes`
Silhouette : vieil homme à turban, sacoche de plantes. Médecin sage, venu de Marrakech **[roman]**.
Tenue **[invention]** : robe longue crème, turban et ceinture indigo, barbe blanche, fiole à la ceinture.
Palette : crème `#efe6d0` / `#c9bd9f` ; indigo `#2e3f7a` / `#1f2a55` ; barbe `#f4efe0` ; sacoche `#7a5230` ; herbe `#5b8a5a` ; carnation D.

### Bartoloméo — `bartolomeo`
Silhouette : mince, bras en mouvement. Saltimbanque italien, frère d'Anna Maria **[roman]**.
Tenue **[invention]** : pourpoint à losanges orange et vert bouteille, bonnet pointu, balles de jonglage, cheveux noirs.
Palette : orange `#d9722b` / `#a24d17` ; vert `#2f6b4a` ; crème `#d8c9a3` ; cheveux `#3a2a2a` ; carnation B.

### Anna Maria — `anna_maria`
Silhouette : plus petite que son frère, foulard qui flotte. Saltimbanque italienne, sœur de Bartoloméo **[roman]**.
Tenue **[invention]** : mêmes losanges que son frère mais prune et jaune (le lien se voit), bandana jaune, tresse noire, dague dans la botte.
Palette : prune `#9b3f7a` / `#6c2a55` ; jaune `#e3b53c` ; crème `#d8c9a3` ; cheveux `#3a2a2a` ; carnation B.

### Robert de Locksley — `robert_de_locksley`
Silhouette : capuchon et **arc immense** qui dépasse au-dessus de la tête. « Robin au capuchon », archer exceptionnel, noble ruiné **[roman]**.
Tenue **[invention]** : capuche verte, vêtements de noble défraîchis dessous, carquois dans le dos, plume rouge.
Palette : vert `#3f6b3a` / `#2a4a28` / `#5f8f55` ; cuir `#6b4a2e` ; plume `#b13e3e` ; étoffe défraîchie `#b99a55` ; arc `#8a5a33` ; cheveux `#7a4a2a` ; carnation A.

### Nedjm Arslan — `nedjm_arslan`
Silhouette : caftan et coiffe, un objet mystérieux à la main. Persan, bateleur pris pour un sorcier **[roman]**.
Tenue **[invention]** : caftan turquoise aux broderies dorées, coiffe, cheveux et barbe noirs. **L'« arme secrète » n'est pas dessinée** (nature à vérifier dans le livre) : mains vides ou objet volontairement voilé.
Palette : turquoise `#2a8a8a` / `#1b5e5e` ; or `#d9a441` ; crème `#d8c9a3` ; cheveux `#2a1f2d` ; carnation D.

## Convention de nommage des fichiers
`assets/src/<id>.json` → `assets/sprites/<id>.png` (planche carte 8 frames, 128×16) et `<id>_portrait` (32×32).
