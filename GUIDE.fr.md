# Atlas — guide d'utilisation et instructions pour une IA

Atlas est un carnet d'entraînement : musculation, course à pied et VTT. Une seule page
HTML, sans installation, sans compte, sans serveur.

**Français** · [English](GUIDE.en.md) · [Italiano](GUIDE.it.md)

---

## 1. Principes

1. **Tout reste sur l'appareil.** Les séances sont écrites dans le stockage local du
   navigateur. Rien n'est transmis, il n'y a ni compte ni synchronisation.
2. **Fonctionne hors ligne.** Une fois la page installée, aucune connexion n'est
   nécessaire.
3. **La sauvegarde est manuelle.** C'est la contrepartie du tout-local, et le point le plus
   important de ce guide : voir la section 5.

## 2. Installation

Ouvrir <https://henri421.github.io/Atlas/>, puis :

- **iPhone** — obligatoirement depuis **Safari** : bouton Partager, puis « Sur l'écran
  d'accueil ». L'invite n'apparaît jamais d'elle-même, et l'installation depuis Chrome ou
  Firefox sur iOS ne fonctionne pas.
- **Android** — dans Chrome : menu ⋮, puis « Installer l'application ».

## 3. Les cinq onglets

| Onglet | Rôle |
| --- | --- |
| **Séance** | Démarrer une séance depuis un modèle, à blanc, ou répéter la dernière. Saisie série par série. Enregistre aussi les sorties course et VTT. |
| **Agenda** | Calendrier mensuel : pastilles des séances réalisées, planification à une date future, lancement le jour venu. |
| **Historique** | Journal de tout ce qui a été fait, du plus récent au plus ancien, avec le détail des séries. Classé par mois, avec un filtre musculation ou cardio. |
| **Progrès** | Récapitulatif de la semaine, records par exercice avec 1RM estimé, journal du poids de corps. |
| **Modèles** | Éditeur de modèles, bibliothèque d'exercices. Toucher un modèle le déplie. |

La roue dentée **⚙**, en haut à droite, ouvre **Réglages et sauvegarde** : exports, import,
consigne pour une IA, repos, pas de progression, son et notifications. L'affichage sombre suit
le réglage du téléphone.

### Saisir une séance

Charger un modèle depuis l'onglet Séance. Chaque exercice est prérempli avec les charges et
répétitions de la dernière fois, avec un rappel du type « dernière fois : 4×8 à 60 kg ».
Ajuster au besoin avec les boutons − et +, puis valider chaque série avec ✓. Le minuteur de
repos démarre tout seul à la validation, **juste sous l'exercice concerné** ; sa durée se
règle par exercice. Si le décompte sort de l'écran en défilant, il réapparaît en bas.

**Superséries.** Deux exercices ou plus peuvent s'enchaîner sans repos entre eux : tractions
puis dips, par exemple. Le groupe est encadré d'un filet bleu, ses exercices portent les
étiquettes A1, A2… et son en-tête indique le tour en cours. Le repos ne démarre qu'après le
dernier exercice du groupe. Pour lier deux exercices, utiliser « Superset avec le
suivant », sous l'exercice — le bouton existe aussi bien dans l'éditeur de modèles qu'en
pleine séance ; le même bouton délie.

En bas de séance : l'effort perçu (RPE, de 1 à 10), une note libre, puis **Terminer**.

**Exercice terminé.** Une fois toutes ses séries validées, il se replie sur une ligne ; un
appui le rouvre. Le bouton « ⋯ » d'un exercice permet de le monter, le descendre, le changer
ou le retirer.

**Charge suivante.** Quand toutes les séries de la dernière fois ont atteint les répétitions
visées, un lien sous l'exercice propose la charge du cran suivant. Un appui l'applique aux
séries restantes ; sinon rien ne change. Le pas se règle par matériel dans les réglages.

### Planifier

Dans l'Agenda, choisir un jour, puis « Planifier une séance » : un modèle de musculation ou
une sortie cardio. La séance planifiée apparaît sur le calendrier et dans l'onglet Séance le
jour venu ; la lancer bascule son statut de planifiée à réalisée.

**Séance manquée.** Une séance prévue dans les 14 derniers jours et jamais faite apparaît
dans l'onglet Séance, avec un bouton « Reporter » pour choisir une nouvelle date.

## 4. Ce que l'application calcule

- **Volume (tonnage)** — somme de `répétitions × charge` sur les **séries validées
  uniquement**. Unité : kg·rép.
- **1RM estimé** — formule d'Epley : `1RM = charge × (1 + répétitions / 30)`. À une répétition, c'est la charge elle-même.
- **Record par exercice** — la série au 1RM estimé le plus élevé. Sans charge
  notée (tractions, pompes), c'est le plus grand nombre de répétitions ; pour un effort tenu
  (gainage, chaise), la plus longue durée en secondes.
- **Charge soulevée** — sur un exercice **haltères**, la charge notée est celle d'**un**
  haltère : le volume compte donc les deux. À la barre, à la machine et à la kettlebell,
  la valeur notée est déjà la charge totale. Trois exercices se font avec un seul haltère
  tenu à deux mains (pull-over, extension nuque, Russian twist) et ne comptent pas double.
- **Tractions et dips** : la dernière pesée connue s'ajoute à la charge notée, dans le volume
  comme dans le 1RM estimé. La charge à noter reste le lest seul. Sans aucune pesée, ces
  exercices se suivent en répétitions.
- **Équilibre poussée/tirage** : développés et élévations rapportés aux tirages et à
  l'arrière d'épaule. Bras, trapèzes et soulevé de terre n'y entrent pas.
- **Tableau de bord** — onglet Progrès : semaine en cours, prochaine échéance, tendances
  par semaine, mois ou année, ventilation par groupe musculaire, équilibre poussée/tirage,
  allures cardio séparées entre sorties faciles et intervalles, force relative, charge
  aiguë sur chronique, et un calculateur de 1RM à sept formules.
- **1RM du calculateur** — sept formules au choix, ou leur moyenne. Le suivi dans le temps,
  lui, reste sur Epley quelle que soit la formule affichée : en changer en cours de route
  déformerait la tendance.
- **Allure** — durée divisée par distance, en min/km. Sur une séance décrite bloc par
  bloc, **les récupérations sont exclues** du calcul : l'allure est celle du travail.
- **Déroulé d'une sortie** — champ `intervals`, un bloc par répétition
  (`distance` en km, `duration` et `recovery` en minutes, en nombres). Six blocs de 0,4 km
  décrivent un 6 × 400 m ; une sortie continue tient en un bloc. Quand il existe, le
  déroulé fait autorité sur la distance et la durée totales.
- **Durée d'une séance de musculation** — mesurée automatiquement entre le lancement et
  l'enregistrement, corrigeable avant de valider. Les séances enregistrées avant le
  2026-08-07 n'ont pas d'horodatage : leur durée reste inconnue, et elles sont exclues des
  moyennes plutôt que comptées à zéro. La durée du cardio, elle, reste saisie à la main.

## 5. Sauvegarde — à ne pas remettre à plus tard

Le stockage du navigateur peut être vidé sans avertissement. **Sur iOS, le système efface
les données d'une application web après quelques semaines sans ouverture.** Il n'existe
aucune copie ailleurs : sans export, les données sont perdues définitivement.

Roue dentée **⚙** → **Réglages et sauvegarde** :

- **Exporter JSON** — sauvegarde complète et réimportable. C'est celle qui compte.
- **Exporter CSV** — à plat, pour un tableur ou une analyse. Il ne se réimporte pas : il ne
  compte pas comme sauvegarde.
- **CSV pour Excel (fr)** : le même contenu, avec point-virgule et virgule décimale.
- **Partager** : envoie la sauvegarde par le menu de partage du téléphone (fichiers, courriel,
  messagerie), quand le navigateur le permet. Selon le navigateur, le fichier porte
  l'extension `.json` ou `.txt` ; les deux se réimportent.
- **Coller un plan d'IA** — colle directement le JSON renvoyé par un assistant, sans
  passer par un fichier. Les balises ```` ```json ```` et le texte autour sont ignorés.
- **Importer un fichier JSON** — une sauvegarde comme un plan : le même bouton lit les
  deux.

Dans les deux cas, le choix suit : **Fusionner** (ajoute ce qui manque, n'écrase rien) ou
**Remplacer** (efface les données actuelles). Pour un plan reçu d'une IA, c'est **Fusionner**
qu'il faut prendre — Remplacer effacerait l'historique.

L'application affiche la date du dernier export et la réclame au-delà de deux semaines.

---

# Instructions pour une IA

Cette section s'adresse à un assistant à qui l'on confie soit la rédaction d'un plan
d'entraînement à importer dans Atlas, soit la lecture d'un export.

> **Depuis l'application**, roue dentée ⚙, Réglages et sauvegarde : « Copier la
> consigne pour une IA » met le texte dans le presse-papier, « Télécharger la consigne
> (.md) » enregistre le même contenu en fichier `atlas_prompt_<langue>.md`, à joindre en
> pièce jointe si l'assistant l'accepte. C'est une version condensée de ce qui suit, dans
> la langue courante et avec la liste complète des identifiants d'exercices. Elle ne
> contient aucune donnée d'entraînement : pour que l'IA voie l'historique, fournir en plus
> un export JSON.

## A. Format des fichiers

Toutes les dates sont au format **ISO `AAAA-MM-JJ`**. Les charges sont en **kilogrammes**,
les durées en **minutes**, les distances en **kilomètres**, les repos en **secondes**.

Un export JSON complet a cette forme :

```json
{
  "app": "atlas",
  "version": 3,
  "exported": "2026-07-30T09:41:13.000Z",
  "templates":  [ /* modèles de séance */ ],
  "history":    [ /* séances réalisées */ ],
  "planned":    [ /* séances planifiées */ ],
  "bodyweight": [ { "date": "2026-07-30", "value": 78.4 } ],
  "settings":   { "restDefault": 90, "restAuto": true, "sound": true, "rmFormula": "epley",
                  "steps": { "barbell": 2.5, "dumbbell": 2, "kettlebell": 4, "machine": 5, "bodyweight": 2.5 } }
}
```

**Pour être accepté à l'import, un fichier doit contenir au moins l'un des deux tableaux
`templates` ou `history`.** Tous les autres champs sont facultatifs — un plan d'entraînement
peut donc se limiter à `{ "templates": [ … ] }`.

## B. Écrire un plan d'entraînement

Un plan est un tableau de modèles. Chaque modèle décrit une séance type, réutilisable.

```json
{
  "templates": [
    {
      "id": "hypertrophie-haut-a",
      "name": "Haut A — hypertrophie",
      "exercises": [
        { "libId": "incline_bench_bb", "name": "Développé incliné",     "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "barbell_row",      "name": "Rowing barre",          "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "lateral_raise",    "name": "Élévations latérales",  "sets": 3, "reps": 15, "weight": 0, "rest": 60 },
        { "libId": "ez_curl",          "name": "Curl EZ",               "sets": 3, "reps": 12, "weight": 0, "rest": 60 }
      ]
    }
  ]
}
```

### Champs d'un exercice

| Champ | Type | Rôle |
| --- | --- | --- |
| `libId` | texte ou `null` | Identifiant dans la bibliothèque (section D). Permet l'affichage traduit et le suivi des records d'une séance à l'autre. `null` pour un exercice libre. |
| `name` | texte | Nom affiché si `libId` vaut `null`, ou si l'identifiant est inconnu. Toujours le renseigner. |
| `sets` | entier ≥ 1 | Nombre de séries. |
| `reps` | entier ≥ 0 | Répétitions visées par série. |
| `weight` | nombre | Charge de départ en kg. **Mettre `0` au poids de corps**, ou pour laisser l'utilisateur renseigner. |
| `rest` | entier ou `null` | Repos en secondes. `null` applique le réglage général (90 s par défaut). |
| `linkNext` | booléen | `true` enchaîne cet exercice avec le suivant sans repos (supersérie). Facultatif, `false` par défaut. |

Un modèle accepte aussi `archived: true` : il disparaît alors de l'écran de lancement sans
disparaître de l'historique. Utile pour les modèles hebdomadaires qui s'accumulent.

### Superséries

Pour enchaîner plusieurs exercices, poser `linkNext: true` sur chacun **sauf le dernier** du
groupe. Le repos ne part qu'au bout, avec la durée réglée sur ce dernier exercice — le `rest`
des autres membres est ignoré. Donner le même nombre de séries à tous les membres : le
compteur de tours prend le maximum du groupe.

```json
{ "exercises": [
    { "libId": "pullup", "name": "Tractions", "sets": 4, "reps": 6, "weight": 0, "linkNext": true },
    { "libId": "chest_dip", "name": "Dips", "sets": 4, "reps": 8, "weight": 0, "rest": 120 }
] }
```

### Règles à respecter

1. **Toujours préférer un `libId` de la bibliothèque** à un exercice libre. C'est ce qui
   relie une séance à la suivante : sans lui, ni préremplissage des charges, ni record, ni
   tendance.
2. **Le nom du modèle doit être unique.** À l'import en mode fusion, un modèle est ignoré
   silencieusement si son `id` **ou** son `name` (comparé en minuscules) existe déjà. C'est
   le piège le plus courant : un plan nommé « Push » n'apparaîtra pas, puisqu'un modèle
   « Push » est livré d'origine.
3. **L'`id` est libre** mais doit être unique et stable. En son absence, il est engendré
   automatiquement.
4. **Pas d'élastiques** : la bibliothèque ne couvre que barre, haltères, kettlebell, machine
   et poids de corps.
5. Les valeurs sont normalisées à l'import : `sets` est ramené à 1 minimum, les nombres
   invalides deviennent 0. Mieux vaut fournir des valeurs correctes que compter dessus.

### Planifier des séances à des dates données

Le tableau `planned` place des séances au calendrier. Le `templateId` doit correspondre à
l'`id` d'un modèle présent dans le même fichier ou déjà dans l'application.

```json
{
  "planned": [
    { "date": "2026-08-03", "kind": "strength", "templateId": "hypertrophie-haut-a", "name": "Haut A — hypertrophie" },
    { "date": "2026-08-05", "kind": "cardio",   "activity": "run",  "subtype": "interval" },
    { "date": "2026-08-07", "kind": "cardio",   "activity": "bike", "subtype": "ride" }
  ]
}
```

`activity` vaut `run`, `bike`, `swim`, `row`, `walk` ou `skitour`. `subtype` vaut `interval`, `tempo` ou `steady` pour la
course, `ride` ou `interval` pour le VTT.

## C. Lire un export d'historique

### Séance de musculation

```json
{
  "id": "k3f9a2",
  "kind": "strength",
  "name": "Push",
  "date": "2026-07-28",
  "startedAt": "2026-07-28T18:04:11.000Z",
  "endedAt": "2026-07-28T19:16:02.000Z",
  "rpe": 8,
  "note": "épaule droite sensible",
  "exercises": [
    {
      "libId": "incline_bench_bb",
      "name": "Développé incliné",
      "reps": 8,
      "rest": 120,
      "sets": [
        { "reps": 8, "weight": 60,   "done": true  },
        { "reps": 8, "weight": 60,   "done": true  },
        { "reps": 6, "weight": 62.5, "done": true  },
        { "reps": 8, "weight": 60,   "done": false }
      ]
    }
  ]
}
```

**`done` est le champ décisif.** Une série à `false` a été prévue mais pas réalisée : elle
ne compte ni dans le volume, ni dans les records. Une analyse qui l'ignore surestime la
charge de travail.

### Sortie cardio

```json
{
  "id": "p7d1c4",
  "kind": "cardio",
  "activity": "run",
  "subtype": "interval",
  "date": "2026-07-29",
  "duration": "45",
  "distance": "9.2",
  "hr": "162",
  "temp": "24",
  "elevation": "120",
  "rpe": 7,
  "note": "6×800 m"
}
```

Les mesures cardio sont stockées **en texte**, pas en nombres, et peuvent être vides. La
virgule décimale est acceptée à la saisie : convertir avant tout calcul.

### Export CSV

Une ligne par série de musculation, par sortie cardio et par pesée. Colonnes :

```
date, type, activite, sous_type, exercice, serie, reps, charge_kg, termine,
repos_s, duree_min, distance_km, allure_min_km, fc_moy, temp_c, denivele_m,
poids_kg, rpe, note, duree_seance_min, superset
```

La colonne `type` vaut `muscu`, `cardio` ou `poids`, et détermine quelles autres colonnes
sont remplies. `termine` vaut `1` ou `0` et correspond à `done`. `duree_seance_min` est la
durée réelle de la séance de musculation, vide si elle n'est pas horodatée. `superset` porte
`A1`, `A2`, `B1`… pour les exercices enchaînés, et reste vide pour un exercice isolé.

Toute colonne nouvelle est ajoutée **en fin de ligne**, pour qu'un tableur ou un script écrit
sur un ancien export continue de lire les colonnes à la même place.

### Analyses utiles

- **Volume par séance** — `Σ reps × charge_kg` sur les séries où `termine = 1`.
- **Progression sur un exercice** — filtrer par `libId` (ou `exercice` en CSV), trier par
  date, suivre le 1RM estimé : `charge × (1 + reps / 30)`.
- **Équilibre du plan** — croiser les `libId` avec la colonne `mg` de la section D pour
  vérifier qu'aucun groupe musculaire n'est délaissé.
- **Assiduité** — comparer les dates de `planned` à celles de `history`.

## D. Bibliothèque d'exercices

122 exercices. Trois dimensions : `mg` le groupe musculaire, `sub` le muscle principal, `eq` le matériel. Répartition par matériel : `barbell` 26, `dumbbell` 25, `kettlebell` 10, `machine` 33, `bodyweight` 28.

La mention « secondes » signale un effort tenu : le champ `reps` contient alors des secondes.

**Utiliser les `libId` exactement tels qu'écrits ci-dessous.** Un identifiant inconnu n'est
pas rejeté, mais l'exercice devient un exercice libre : plus de traduction, et le suivi des
records est rompu.

### `chest` — Pectoraux (15)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `bench_bb` | `barbell` | `chest` | Développé couché |
| `decline_bench_bb` | `barbell` | `chest` | Développé décliné |
| `incline_bench_bb` | `barbell` | `chest` | Développé incliné |
| `bench_db` | `dumbbell` | `chest` | Développé couché haltères |
| `incline_bench_db` | `dumbbell` | `chest` | Développé incliné haltères |
| `fly_db` | `dumbbell` | `chest` | Écarté couché |
| `incline_fly_db` | `dumbbell` | `chest` | Écarté incliné |
| `floor_press_kb` | `kettlebell` | `chest` | Développé au sol kettlebell |
| `pec_deck` | `machine` | `chest` | Pec deck |
| `cable_crossover` | `machine` | `chest` | Poulie vis-à-vis |
| `chest_press_m` | `machine` | `chest` | Presse à pectoraux |
| `incline_press_m` | `machine` | `chest` | Presse inclinée machine |
| `chest_dip` | `bodyweight` | `chest` | Dips poitrine |
| `pushup` | `bodyweight` | `chest` | Pompes |
| `decline_pushup` | `bodyweight` | `chest` | Pompes déclinées |

### `back` — Dos (21)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `barbell_row` | `barbell` | `upback` | Rowing barre |
| `pendlay_row` | `barbell` | `upback` | Rowing Pendlay |
| `shrug_bb` | `barbell` | `traps` | Shrug barre |
| `deadlift` | `barbell` | `lowback` | Soulevé de terre |
| `pullover_db` | `dumbbell` | `lats` | Pull-over haltère |
| `db_row` | `dumbbell` | `upback` | Rowing haltère |
| `chest_sup_row_db` | `dumbbell` | `upback` | Rowing haltères buste appuyé |
| `shrug_db` | `dumbbell` | `traps` | Shrug haltères |
| `kb_row` | `kettlebell` | `upback` | Rowing kettlebell |
| `face_pull` | `machine` | `upback` | Face pull |
| `row_m` | `machine` | `upback` | Rowing assis machine |
| `t_bar_row` | `machine` | `upback` | Rowing T-bar |
| `straight_arm_pd` | `machine` | `lats` | Tirage bras tendus |
| `seated_row` | `machine` | `upback` | Tirage horizontal |
| `lat_pulldown` | `machine` | `lats` | Tirage vertical |
| `close_pulldown` | `machine` | `lats` | Tirage vertical prise serrée |
| `back_extension` | `bodyweight` | `lowback` | Extension lombaire |
| `inverted_row` | `bodyweight` | `upback` | Rowing australien |
| `dead_hang` | `bodyweight` | `lats` | Suspension à la barre (secondes) |
| `pullup` | `bodyweight` | `lats` | Tractions pronation |
| `chinup` | `bodyweight` | `lats` | Tractions supination |

### `shoulders` — Épaules (15)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `landmine_press` | `barbell` | `frontdelt` | Développé landmine |
| `ohp_bb` | `barbell` | `frontdelt` | Développé militaire |
| `push_press` | `barbell` | `frontdelt` | Push press |
| `upright_row` | `barbell` | `sidedelt` | Rowing menton |
| `arnold_press` | `dumbbell` | `frontdelt` | Développé Arnold |
| `ohp_db` | `dumbbell` | `frontdelt` | Développé épaules haltères |
| `front_raise` | `dumbbell` | `frontdelt` | Élévations frontales |
| `lateral_raise` | `dumbbell` | `sidedelt` | Élévations latérales |
| `reverse_fly` | `dumbbell` | `reardelt` | Oiseau |
| `kb_press` | `kettlebell` | `frontdelt` | Développé kettlebell |
| `rear_delt_m` | `machine` | `reardelt` | Deltoïde postérieur machine |
| `shoulder_press_m` | `machine` | `frontdelt` | Développé épaules machine |
| `cable_lat_raise` | `machine` | `sidedelt` | Élévations latérales poulie |
| `cable_rear_fly` | `machine` | `reardelt` | Oiseau à la poulie |
| `pike_pushup` | `bodyweight` | `frontdelt` | Pompes piquées |

### `arms` — Bras (21)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `skull_crusher` | `barbell` | `triceps` | Barre au front |
| `barbell_curl` | `barbell` | `biceps` | Curl barre |
| `ez_curl` | `barbell` | `biceps` | Curl EZ |
| `reverse_curl` | `barbell` | `forearms` | Curl inversé |
| `preacher_curl_ez` | `barbell` | `biceps` | Curl pupitre barre EZ |
| `close_grip_bench` | `barbell` | `triceps` | Développé prise serrée |
| `wrist_curl` | `barbell` | `forearms` | Flexion des poignets |
| `concentration_curl` | `dumbbell` | `biceps` | Curl concentré |
| `db_curl` | `dumbbell` | `biceps` | Curl haltères |
| `incline_curl` | `dumbbell` | `biceps` | Curl incliné |
| `hammer_curl` | `dumbbell` | `biceps` | Curl marteau |
| `oh_triceps_ext` | `dumbbell` | `triceps` | Extension nuque haltère |
| `kickback` | `dumbbell` | `triceps` | Kickback triceps |
| `kb_curl` | `kettlebell` | `biceps` | Curl kettlebell |
| `rope_pushdown` | `machine` | `triceps` | Corde triceps |
| `cable_curl` | `machine` | `biceps` | Curl poulie basse |
| `preacher_curl_m` | `machine` | `biceps` | Curl pupitre machine |
| `cable_oh_ext` | `machine` | `triceps` | Extension nuque à la poulie |
| `triceps_pushdown` | `machine` | `triceps` | Extension triceps poulie |
| `triceps_dip` | `bodyweight` | `triceps` | Dips triceps |
| `diamond_pushup` | `bodyweight` | `triceps` | Pompes diamant |

### `legs` — Jambes (33)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `lunge_bb` | `barbell` | `quads` | Fentes barre |
| `front_squat` | `barbell` | `quads` | Front squat |
| `good_morning` | `barbell` | `hams` | Good morning |
| `hip_thrust` | `barbell` | `glutes` | Hip thrust |
| `calf_raise_bb` | `barbell` | `calves` | Mollets debout barre |
| `rdl_bb` | `barbell` | `hams` | Soulevé de terre roumain |
| `sumo_deadlift` | `barbell` | `glutes` | Soulevé de terre sumo |
| `back_squat` | `barbell` | `quads` | Squat |
| `lunge_db` | `dumbbell` | `quads` | Fentes haltères |
| `step_up` | `dumbbell` | `quads` | Montée sur banc |
| `rdl_db` | `dumbbell` | `hams` | Soulevé de terre roumain haltères |
| `bulgarian_split` | `dumbbell` | `quads` | Squat bulgare |
| `kb_lunge` | `kettlebell` | `quads` | Fentes kettlebell |
| `goblet_squat` | `kettlebell` | `quads` | Goblet squat |
| `kb_deadlift` | `kettlebell` | `hams` | Soulevé de terre kettlebell |
| `kb_swing` | `kettlebell` | `glutes` | Swing kettlebell |
| `hip_abduction` | `machine` | `glutes` | Abduction hanches |
| `hip_adduction` | `machine` | `adductors` | Adduction hanches |
| `cable_kickback` | `machine` | `glutes` | Extension de hanche à la poulie |
| `hack_squat` | `machine` | `quads` | Hack squat |
| `leg_curl` | `machine` | `hams` | Leg curl |
| `leg_extension` | `machine` | `quads` | Leg extension |
| `leg_press_calf` | `machine` | `calves` | Mollets à la presse |
| `seated_calf` | `machine` | `calves` | Mollets assis |
| `leg_press` | `machine` | `quads` | Presse à cuisses |
| `smith_squat` | `machine` | `quads` | Squat à la Smith machine |
| `wall_sit` | `bodyweight` | `quads` | Chaise contre un mur (secondes) |
| `walking_lunge` | `bodyweight` | `quads` | Fentes marchées |
| `standing_calf` | `bodyweight` | `calves` | Mollets debout |
| `nordic_curl` | `bodyweight` | `hams` | Nordic curl |
| `pistol_squat` | `bodyweight` | `quads` | Pistol squat |
| `glute_bridge` | `bodyweight` | `glutes` | Pont fessier |
| `bw_squat` | `bodyweight` | `quads` | Squat au poids du corps |

### `core` — Core (17)

| Identifiant | Matériel | Muscle | Nom |
| --- | --- | --- | --- |
| `db_side_bend` | `dumbbell` | `obliques` | Flexion latérale haltère |
| `russian_twist` | `dumbbell` | `obliques` | Russian twist |
| `farmer_walk` | `kettlebell` | `abs` | Farmer walk |
| `turkish_getup` | `kettlebell` | `abs` | Turkish get-up |
| `cable_crunch` | `machine` | `abs` | Crunch à la poulie |
| `pallof_press` | `machine` | `obliques` | Pallof press |
| `torso_rotation` | `machine` | `obliques` | Rotation buste machine |
| `crunch` | `bodyweight` | `abs` | Crunch |
| `reverse_crunch` | `bodyweight` | `abs` | Crunch inversé |
| `dead_bug` | `bodyweight` | `abs` | Dead bug |
| `plank` | `bodyweight` | `abs` | Gainage (secondes) |
| `side_plank` | `bodyweight` | `obliques` | Gainage latéral (secondes) |
| `hollow_hold` | `bodyweight` | `abs` | Hollow hold (secondes) |
| `mountain_climber` | `bodyweight` | `abs` | Mountain climber |
| `toes_to_bar` | `bodyweight` | `abs` | Pieds à la barre |
| `hanging_leg_raise` | `bodyweight` | `abs` | Relevés de jambes suspendu |
| `ab_rollout` | `bodyweight` | `abs` | Roulette abdominale |

---

Copyright © 2026 henri421. Tous droits réservés. Voir [LICENSE](LICENSE).
