---
status: proposed
chapter: epilogue
level: loc_taverne_sanglier_borgne, loc_quais_vieux_port
---

# Épilogue — Brief de niveaux (Le Chant du Troubadour)

Sources : `factory/scenes/epilogue/` (index + scènes 1-6, approuvées), `factory/levels/ch1/brief.md` (quais), `factory/levels/ch5/brief.md` (cartes partagées). Aucune carte nouvelle : l'épilogue réutilise deux cartes existantes. Les choix de disposition sont [adaptation] ; les dialogues viennent des scènes.

Parcours : `quais, matin (s1) → [écran de passage] → taverne Le Sanglier Borgne (s2 à s5) → quais, départ (s6)`.

## 1. Quais du Vieux-Port — `loc_quais_vieux_port` (epilogue_s1, epilogue_s6) — carte ch1, inchangée

- **Fonction ludique** : reprise de pied à Marseille (s1, exploration libre, badauds) ; départ de la troupe (s6, cinématique).
- **Taille / étages** : 24 × 16, plein air, 1 étage (carte ch1 §1).
- **Plan** : inchangé. s1 : déplacement libre, sans combat. s6 : cinématique, sans contrôle. Zone « place du port » visible mais sans événement (lieu de la pendaison, hors-champ).
- **Rencontres** : aucune (pas de combat aléatoire, conforme à s1).
- **PNJ** : `npc_badaud_quais` (génériques : pêcheur, marchande, mousse, garde). Le mousse et la marchande de s6 : même ids, dialogues d'adieu. Hugues, Averroès et Nedjm en silhouettes d'adieu (s6, ◐).
- **Données** : `data/levels/loc_quais_vieux_port.json` (ch1, non modifiée).

## 2. Taverne Le Sanglier Borgne — `loc_taverne_sanglier_borgne` (epilogue_s2 à s5) — carte ch2, réutilisée

- **Fonction ludique** : salle sobre où se fait le tour de table (retrouvailles, chant, adieux, chacun sa route).
- **Taille / étages** : 16 × 10, intérieur, 1 étage (carte ch2, non modifiée ici). Table centrale, comptoir, âtre, coin tranquille.
- **Sortie** : porte sud (7, 9) vers `loc_ville_basse` (ch2), arrivée (16, 3) dans la carte ch2 actuelle.
- **Progression** :
  1. Arrivée (s2) → le joueur parle librement aux compagnons ; `npc_tavernier_sanglier` (6, 2).
  2. `npc_roncelin` entre par la porte (s2, scripté, sans contrôle), remercie puis repart.
  3. Choix « Faire chanter Guilhem ? » → s3 : cinématique du chant, grande table.
  4. s4 : Constance (coin) puis Hugues ; s5 : sept dialogues de départ, puis « Quitter la taverne ? ».
- **Rencontres** : aucune.
- **Coffres / objets** : aucun (la sangle de cuir est remise par dialogue, s4 : objet `sangle_de_cuir`).
- **Énigmes** : aucune. Mini-jeu de rythme facultatif (s3, `mech_spectacle`) : hors carte.
- **PNJ** :
  - Présents dans la carte ch2 : `npc_tavernier_sanglier` (6, 2), `npc_habitue_taverne` (2, 6), `npc_habitue_taverne_2` (12, 7) (figurants du chœur).
  - **À ajouter côté ch2 (carte non modifiée ici)** : `npc_constance` (coin, par exemple près de la fenêtre, s2 à s5) et `npc_roncelin` (près de la porte, entrée scriptée, s2) ; s4 : Constance ne doit pas être en combat ni sur le chemin de la table.
- **Sauvegarde** : la fiche s2 demande une sauvegarde libre ; l'id `sv_ch2_taverne` ne couvre que ch2 (à demander au registre, voir points ouverts).
- **Données** : `data/levels/loc_taverne_sanglier_borgne.json` (ch2, non touchée).

## 3. Transition quais → taverne — écran de passage (epilogue_s1)

- **Décision** : pas de carte. La scène prévoit un « simple écran de passage » via `loc_ville_basse`.
- **Mise en œuvre** : transition scriptée (fondu) depuis les quais vers la taverne ; la Ville Basse n'est pas jouée comme carte.
- **Point** : `loc_quais_vieux_port` (ch1) n'a pas de sortie vers la Ville Basse ; la carte ch2 de la Ville Basse n'en a pas non plus vers les quais (voir `factory/levels/ch5/brief.md` §5 pour les sorties à ajouter côté ch2). Si l'app exige une sortie réelle, il faudra l'ajouter (fichier ch1 ou ch2, hors périmètre).

## Tuiles et assets manquants

Aucune tuile nouvelle. Sprites manquants pour l'épilogue (les cartes existantes ne les portent pas encore) :

| Sprite manquant | Utilisé par |
|---|---|
| `roncelin` | taverne (s2) |
| `badaud_quais`, `vieux_pecheur`, `garde_port` | quais (s1, s6) |

Sprites présents : `hugues_de_fer`, `averroes`, `nedjm_arslan`, `bartolomeo`, `robert_de_locksley`, `anna_maria`, `guilhem_d_ussel`, `constance`.

## Points ouverts

1. **Taverne (ch2)** : ajouter `npc_constance` et `npc_roncelin` dans `loc_taverne_sanglier_borgne.json` (carte ch2 en cours, non touchée).
2. **Sauvegarde taverne** : demander un id `sv_epilogue_taverne` (ou sauvegarde libre générique) au registre ; `sv_ch2_taverne` ne couvre que ch2.
3. **Transition quais → taverne** : scriptée ; sortie réelle à décider (voir §3).
4. **Hugues, Averroès, Nedjm** en silhouettes d'adieu (s6) : décor scripté, pas de PNJ de carte à créer.
5. **Itinéraire de départ** (Toulouse, puis Angleterre pour Locksley et Anna) : hors carte, à trancher par l'utilisateur (`factory/scenes/epilogue/index.md`).
6. **Validation** : `python3 -I scripts/validate.py` → OK.
