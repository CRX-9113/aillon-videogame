---
status: approved
chapter: epilogue
scene: 2
---

# Scène 2 (`epilogue_s2`) — La taverne

- **Lieu / carte** : `loc_taverne_sanglier_borgne` (intérieur, canon ; même carte que ch2_s1 et ch5_s3). Passage par `loc_ville_basse` (écran de transition seulement).
- **Compagnons présents** : les sept. Hugues de Fer est présent (il a repris son poste de viguier, il vient en civil).
- **Objectif joueur** : retrouver tout le monde, parler à chacun, accueillir Roncelin.
- **Déclencheur / condition de sortie** : entrée depuis la scène 1. Sortie : avoir parlé à Roncelin ET au tavernier, puis s'asseoir à la grande table (déclenche la scène 3). Le joueur peut parler librement aux autres avant.
- **PNJ** : `npc_tavernier_sanglier` (sert, plaisante), `npc_roncelin` (vicomte, remerciements). Figurants : quelques clients de fond (génériques). `npc_constance` est assise dans un coin, présente dès cette scène (dialogue réservé à la scène 4).
- **Déroulé** :
  1. Arrivée : la salle est pleine mais sobre ; feu dans l'âtre, chopes. Le tavernier salue le groupe.
  2. Les compagnons se dispersent dans la salle ; le joueur peut leur parler (une réplique chacune, courte, ton léger, cf. dialogues).
  3. Roncelin entre, escorté de deux gardes qu'il renvoie. Il remercie le groupe, évasif et un peu gêné (« homme faible, lâche » [roman, à vérifier] : il remercie du bout des lèvres, sans grandeur).
  4. Il offre une tournée au nom du vicomté ; le tavernier la sert ; pas de récompense matérielle.
  5. Roncelin repart ; le tavernier demande à Guilhem : « On te réclame la vielle. » Choix OUI/NON : chanter maintenant ? NON → le joueur reste libre dans la salle (retour possible à la table). OUI → scène 3.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun. Or : inutile (pas d'achats). Le tavernier offre un repas gratuit (soigne PV/PM comme repos de taverne, sans objet).
- **Dialogues-ébauche** :
  - Tavernier : « Pas de monnaie ce soir. Le Sanglier Borgne rend la politesse. »
  - Roncelin : « Je... je vous dois la vie. Et un peu plus de vigilance, je le crains. » [invention, ton]
  - Roncelin : « Marseille vous remercie. Moi aussi. » (il baisse les yeux)
  - Hugues : « Viguier un jour, viguier toujours. Mais ma place tient à un fil, maintenant, je le sais. »
  - Averroès : « Une ville calme n'est jamais une ville sûre. Mais ce soir, buvons. »
  - Nedjm : « Ma poudre dort. Les tavernes sont trop petites pour mes talents. »
  - Locksley : « Premier soir sans flèche dans le dos. Je vais m'y habituer. »
  - Bartoloméo : « Chut, Anna, ne compte pas les bourses ici. » Anna : « Je regardais seulement. »
- **Système** :
  - Message : « Vous vous attablez au Sanglier Borgne. » ; repos de taverne offert (PV/PM restaurés).
  - Choix OUI/NON : « Faire chanter Guilhem ? »
  - Sauvegarde libre possible dans cette salle (réutilise le mécanisme de `sv_ch2_taverne`, qui est un id de ch2 : à confirmer, voir points ouverts).
- **Ambiance sonore** : feu qui crépite, chopes, murmures de salle, rires bas. Pas de stinger ; entrée de Roncelin : seule la musique baisse d'un cran. Transition : fondu depuis les quais, la musique de la scène 1 s'estompe sur la porte de la taverne.
- **Ambiance musicale** [invention] :
  - Humeur : chaleur sobre, soulagement sans éclat ; fête retenue. Tempo médium (~92 bpm), 6/8 de danse tranquille, boucle de 8 mesures.
  - Instruments : luth et flûte en dialogue, tambourin léger, bourdon de vielle ; canaux chiptune pulse 25 %, avec une basse en arpèges simples (esprit des thèmes de taverne/auberge Dragon Quest).
  - Référence de boucle : variation apaisée du thème de taverne du ch2_s1 ; boucle continue, qui laisse la place à la scène 3 par un fondu.
- **Points ouverts** :
  - Roncelin : durée de présence et ton exact (lâche mais reconnaissant) à valider.
  - Repas gratuit : effet de gameplay minimal, laisser `rpg-systems` décider s'il y a un message dédié.
  - `sv_ch2_taverne` ne couvre que ch2 ; aucun point de sauvegarde `sv_epilogue_*` n'existe avant `sv_epilogue_fin`. Nouvel id à demander au registre ou sauvegarde libre générique.
