---
status: approved
chapter: ch1
scene: 2
id: ch1_s2
---

# Scène 2 — Le Viguier et le Médecin de Damas

- **Lieu / carte** : `loc_hotel_viguier` (= « maison de Hugues » ; carte existante `data/levels/sandbox_hotel.json`).
- **Compagnons présents** : Guilhem ; Hugues de Fer et Averroès rejoignent en fin de scène.
- **Objectif joueur** : rencontrer le viguier, accepter la quête, recruter Hugues et Averroès.
- **Déclencheur / condition de sortie** : entrée dans l'Hôtel (sortie de `ch1_s1`). Sortie : après le recrutement, la porte vers la ruelle déclenche `ch1_s3` (embuscade scriptée en chemin).
- **PNJ** : `npc_garde_viguier` ; Hugues et Averroès (futurs compagnons, dialogues).
- **Déroulé** :
  1. Guilhem entre dans le bureau : Hugues et Averroès discutent (retrouvailles, Damas).
  2. Hugues remarque Guilhem ; échange léger, Averroès se présente (« Ibn Rushd »).
  3. Bruit de porte : le garde annonce l'attaque de la maison de rendez-vous du vicomte, des morts, Roncelin introuvable [roman].
  4. Hugues demande l'aide de Guilhem : choix **OUI / NON**.
  5. OUI : Guilhem accepte, Averroès propose de suivre. Fanfare : recrutement (`flag_hugues_recrute`, `flag_averroes_recrute`).
  6. Hugues annonce la destination : la maison de rendez-vous, via la ruelle.
- **Combat** : aucun.
- **Indices / objets gagnés** : aucun objet. Compagnons : `hugues_de_fer`, `averroes`. Fiches personnage : voir `data/characters/`.
- **Dialogues-ébauche** (canon §7 scène 2, adapté à l'attaque de la maison de rendez-vous) :
  - **HUGUES** : « Te revoir à Marseille est un miracle, vieil ami ! Sans toi, je serais encore en train de pourrir dans une geôle de Damas. »
  - **AVERROÈS** : « La providence guide nos pas, Hugues. Mais dis-moi... l'air de ta cité semble bien lourd aujourd'hui. »
  - **HUGUES** : « Tiens donc ! Guilhem d'Ussel ! Qu'est-ce qui amène un chevalier troubadour dans mon bureau ? »
  - **GUILHEM** : « Une chanson à vendre et une lame à louer, messire viguier. Mais à voir ta mine, tu as moins besoin de musique que d'un bon remède. »
  - **AVERROÈS** : « Pour les remèdes, je m'en charge. Je suis Ibn Rushd, que les vôtres nomment Averroès. »
  - *[Porte qui claque.]* **GARDE** : « Messire Hugues ! Catastrophe ! La maison de plaisir du vicomte a été attaquée cette nuit ! Des morts... et Roncelin a disparu ! Les consuls s'agitent déjà en ville ! » [adaptation de « enlèvement »]
  - **HUGUES** : « Si les consuls ou le pape apprennent que je ne maîtrise plus la ville, Marseille va basculer dans le chaos ! Guilhem ! Veux-tu m'aider à retrouver le vicomte ? »
  - ▶ **OUI / NON**. Si NON : Hugues insiste avec humour (« Je paie en deniers, en vin et en reconnaissance éternelle. ») [invention] et reposte la question, en boucle jusqu'au OUI.
  - **GUILHEM** : « Marché conclu, viguier. Une enquête, un complot et de beaux deniers à la clé... de quoi écrire ma plus belle chanson. »
  - **AVERROÈS** : « Permettez que je vous accompagne. Mes yeux de médecin pourraient voir ce que vos épées ignorent. »
- **Système** : ♪ « Hugues de Fer rejoint l'équipe ! » « Averroès rejoint l'équipe ! » Aperçu du menu Équipe. Pas de sauvegarde.
- **Ambiance sonore** : feu de cheminée, pas sur dalles, porte qui claque (stinger), souffle du garde.
- **Ambiance musicale** [invention] :
  - Boucle d'intérieur calme (≈ 90 bpm) : luth et flûte douce, cuivres graves discrets pour Hugues, oud léger qui apparaît avec Averroès.
  - À l'annonce du garde : coupure, roulement de tambourin, bascule vers un thème d'urgence (≈ 130 bpm).
  - Recrutement : fanfare courte (3 s) en chiptune, façon « rejoint le groupe » de Dragon Quest ; reprise du thème de Guilhem en trois voix.
- **Points ouverts** :
  - Texte du garde : « la retraite » du canon devient « la maison de plaisir » ; ton à valider (registre jugé acceptable : euphémisme d'époque).
  - `data/characters/` indique `joins: ch1.s2` (format), à resynchroniser par `rpg`.
