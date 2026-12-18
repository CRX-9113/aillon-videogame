---
status: draft
title: Validation humaine — décisions et approbations
---

# Validation à remplir

Mode d'emploi : dans chaque bloc, laissez la recommandation (**Reco**) ou remplacez-la dans « Ma réponse ». Cochez les livrables à approuver en §B. Dites-moi « c'est bon » ensuite : j'applique les choix, passe les statuts à `approved`, mets `state.json` à jour et commence le codage du chapitre 1.

## A. Décisions de design

### 1. Meurtrier de Madeleine
Contexte : décision n°5 = Rostang, mais encore « en clarification » en ch1, ch4 (s9) et ch5 (s2, s6).
- Options : **(a) Rostang confirmé** [Reco] · (b) Hors-champ strict, jamais nommé
- Ma réponse :

### 2. Phases du boss Rostang (ch4_s9)
Contexte : la scène et le bestiaire prévoient 3 phases (chevauchée, duel, rage) ; `combat-plan.md` en prévoit 2.
- Options : **(a) 3 phases** [Reco] (le plan de combat sera mis à jour) · (b) 2 phases
- Ma réponse :

### 3. Flag `flag_anna_rejoint_guilhem`
Contexte : le registre le pose en ch4_s8, mais Anna n'arrive qu'en plein combat de ch4_s9.
- Options : **(a) ch4_s9** [Reco] · (b) ch4_s8
- Ma réponse :

### 4. Équipe en combat
Contexte : 7 compagnons au total ; le menu rétro reste lisible avec peu d'actifs.
- Options : **(a) 4 actifs + réserve qui reçoit 50 % de l'EXP** [Reco] · (b) 4 actifs, réserve sans EXP · (c) 7 combattants
- Ma réponse :

### 5. Durée des combats communs
Contexte : 2 à 4 tours en simulation, sous la cible de 3 à 6 tours.
- Options : **(a) +30 % de PV ennemis** [Reco] · (b) garder tel quel
- Ma réponse : laisse tel quel, je ne veux pas rallonger artificiellement les combats, je préfère ajuster les compétences et l'IA si besoin. Mais 2 à 4 tours est OK. 

### 6. Annexes ch2 et ch3
Contexte : elles font monter l'équipe au-dessus de la courbe de niveau prévue.
- Options : **(a) EXP dégressive** [Reco] · (b) garder tel quel
- Ma réponse : Garde tel quel, je veux que les annexes soient un bonus pour le joueur, pas une pénalité.

### 7. Champion archer des Baux (ch4_s4)
Contexte : le duel peut être un combat ou un mini-jeu (Locksley mis en avant).
- Options : **(a) mini-jeu d'archerie** [Reco] · (b) combat classique
- Ma réponse :

### 8. Fuite contre les mini-boss
- Options : **(a) interdite** [Reco] (comme pour les boss) · (b) autorisée
- Ma réponse :

### 9. Échelle des sprites
Contexte : `docs/art-style.md` donne 16/32 px pour la v0 ; une décision du 15 déc. passe à l'option C (tuile 48 px, personnage 48×72). Les sprites ch1 sont actuellement en 16/32.
- Options : **(a) 16/32 px pour la v0, migration plus tard** [Reco] · (b) tuile 48 px tout de suite
- Ma réponse :

### 10. Variante de l'Homme de main en ch5
Contexte : ch5 cite `enemy_homme_corporation`, le bestiaire propose `homme_corporation_aguerri` (le schéma n'a pas de niveau par chapitre).
- Options : **(a) garder la variante `aguerri`** [Reco] · (b) ajouter un champ de niveau au schéma
- Ma réponse :

### 11. Boutique au château (ch4)
Contexte : sans boutique, les deniers s'accumulent sans usage entre ch4 et ch5.
- Options : **(a) ajouter un marchand ambulant avant le château** [Reco] · (b) ne rien changer
- Ma réponse :

## B. Livrables à approuver (`proposed` → `approved`)

- [ ] Contrats de chapitre `factory/story/*/chapter.md` (ch1 à ch5, épilogue)
- [ ] Bestiaire `factory/rpg/general/bestiaire.md` et fiches `factory/rpg/enemies/`
- [ ] Équilibrage `factory/rpg/ch1…ch5/balance.md`
- [ ] Brief de niveaux `factory/levels/ch1/brief.md` et cartes `data/levels/loc_*`
- [ ] Plan de combat `factory/rpg/general/combat-plan.md` (après décisions 2 et 4)

Non proposés à l'approbation : les sprites ch1 (premiers jets à retoucher).

## C. À vérifier dans le roman (non bloquant pour le chapitre 1)
Ces points restent étiquetés « à vérifier » dans les scènes ; la liste complète est dans `factory/review-points-ouverts.md`. Rien à répondre ici, sauf si vous connaissez la réponse.
