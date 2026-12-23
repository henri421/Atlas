# Atlas — user guide and instructions for an AI

Atlas is a training log for strength work, running and mountain biking. A single HTML page:
no install, no account, no server.

[Français](GUIDE.fr.md) · **English** · [Italiano](GUIDE.it.md)

---

## 1. Principles

1. **Everything stays on the device.** Sessions are written to the browser's local storage.
   Nothing is transmitted, there is no account and no sync.
2. **Works offline.** Once the page is installed, no connection is needed.
3. **Backups are manual.** That is the price of staying local, and the most important point
   in this guide: see section 5.

## 2. Installing

Open <https://henri421.github.io/Atlas/>, then:

- **iPhone** — from **Safari** only: Share button, then "Add to Home Screen". The prompt
  never appears on its own, and installing from Chrome or Firefox on iOS does not work.
- **Android** — in Chrome: ⋮ menu, then "Install app".

## 3. The five tabs

| Tab | Purpose |
| --- | --- |
| **Session** | Start a session from a template, from scratch, or repeat the last one. Set-by-set entry. Also records running and MTB outings. |
| **Agenda** | Monthly calendar: dots for completed sessions, planning on a future date, launching it on the day. |
| **History** | Log of everything done, newest first, with per-set detail. Grouped by month, with a strength or cardio filter. |
| **Progress** | Weekly summary, per-exercise records with estimated 1RM, body-weight log. |
| **Templates** | Template editor, exercise library. Tap a template to open it. |

The **⚙** gear, top right, opens **Settings and backup**: exports, import, AI brief, rest,
load increments, sound and notifications. Dark mode follows the phone's setting.

### Recording a session

Load a template from the Session tab. Each exercise is pre-filled with last time's loads and
reps, with a reminder reading "last time: 4×8 at 60 kg". Adjust with the − and + buttons,
then confirm each set with ✓. The rest timer starts on its own when you confirm a set,
**right below the exercise concerned**; its duration is set per exercise. If the countdown
scrolls out of view, it reappears at the bottom of the screen.

**Supersets.** Two or more exercises can be chained with no rest in between — pull-ups then
dips, say. The group is framed by a blue rule, its exercises are tagged A1, A2… and its
header shows the current round. Rest only starts after the last exercise of the group. To
link two exercises, use "Superset with the next" underneath the exercise — the button is in
the template editor and in the running session alike; the same button unlinks them.

At the bottom: perceived effort (RPE, 1 to 10), a free note, then **Save**.

**Finished exercise.** Once all its sets are ticked it folds to one line; tap to reopen it.
The "⋯" button moves an exercise up or down, swaps it or removes it.

**Next load.** When every set last time reached the target reps, a link under the exercise
offers the next increment. One tap applies it to the remaining sets; otherwise nothing
changes. The increment is set per equipment in the settings.

### Planning

In Agenda, pick a day, then "Plan a session": either a strength template or a cardio outing.
The planned session shows on the calendar and in the Session tab on the day; starting it
flips its status from planned to completed.

**Missed session.** A session planned within the last 14 days and never done shows up in the
Session tab, with a "Move" button to pick a new date.

## 4. What the app computes

- **Volume (tonnage)** — sum of `reps × load` over **completed sets only**. Unit: kg·rep.
- **Estimated 1RM** — Epley's formula: `1RM = load × (1 + reps / 30)`. At one rep, it is the load itself.
- **Per-exercise record** — the set with the highest estimated 1RM. With no load recorded
  (pull-ups, push-ups), the highest rep count; for a held effort (plank, wall sit), the
  longest time in seconds.
- **Load lifted** — on a **dumbbell** exercise the load written down is that of **one**
  dumbbell, so volume counts both. Barbell, machine and kettlebell values are already the
  total load. Three exercises use a single dumbbell held with both hands (pullover,
  overhead triceps extension, Russian twist) and are not doubled.
- **Pull-ups and dips**: the latest known weigh-in is added to the recorded load, in volume as
  in estimated 1RM. Keep recording the added weight only. With no weigh-in at all, these
  exercises are tracked in reps.
- **Push/pull balance**: presses and raises over rows, pulldowns and rear delts. Arms,
  traps and deadlifts are left out.
- **Dashboard** — Progress tab: current week, what is coming up, trends by week, month or
  year, breakdown by muscle group, push/pull balance, cardio paces kept apart between easy
  outings and intervals, relative strength, acute-to-chronic load, and a 1RM calculator
  with seven formulas.
- **Calculator 1RM** — seven formulas or their average. Tracking over time always uses
  Epley whichever is displayed: switching mid-course would distort the trend.
- **Pace** — duration divided by distance, in min/km. On a session described block by
  block, **recoveries are excluded**: the pace is the working pace.
- **Outing breakdown** — the `intervals` field, one block per repetition (`distance` in km,
  `duration` and `recovery` in minutes, as numbers). Six blocks of 0.4 km describe a
  6 × 400 m; a steady outing fits in one block. When present, the breakdown overrides the
  total distance and duration.
- **Strength session duration** — measured automatically between start and save, correctable
  before confirming. Sessions recorded before 2026-08-07 carry no timestamps: their duration
  stays unknown and they are excluded from averages rather than counted as zero. Cardio
  duration is still entered by hand.

## 5. Backups — do not put this off

Browser storage can be wiped without warning. **On iOS the system deletes a web app's data
after a few weeks without opening it.** No copy exists anywhere else: without an export, the
data is gone for good.

**⚙** gear → **Settings and backup**:

- **Export JSON** — a complete, re-importable backup. This is the one that matters.
- **Export CSV** — flat, for a spreadsheet or analysis. It cannot be re-imported, so it does
  not count as a backup.
- **CSV for Excel (fr)**: the same content, with semicolons and decimal commas, for a French
  Excel.
- **Share**: sends the backup through the phone's share menu, where the browser allows it.
  Depending on the browser the file ends in `.json` or `.txt`; both can be re-imported.
- **Paste a plan from an AI** — paste the JSON an assistant returned, with no file in
  between. ```` ```json ```` fences and surrounding prose are ignored.
- **Import a JSON file** — a backup or a plan: the same button reads both.

Either way, a choice follows: **Merge** (adds what is missing, overwrites nothing) or
**Replace** (erases current data). For a plan from an AI, take **Merge** — Replace would
wipe the history.

The app shows the date of the last export and asks for one after two weeks.

---

# Instructions for an AI

This section addresses an assistant asked either to write a training plan for import into
Atlas, or to read an export.

> **From the app**, ⚙ gear, Settings and backup: "Copy the brief for an AI" puts
> the text on the clipboard, "Download the brief (.md)" saves the same content as
> `atlas_prompt_<lang>.md`, to attach as a file if the assistant accepts one. It is a
> condensed version of what follows, in the current language and with the full list of
> exercise identifiers. It holds no training data: to let the AI see the history, supply a
> JSON export as well.

## A. File formats

All dates use **ISO `YYYY-MM-DD`**. Loads are in **kilograms**, durations in **minutes**,
distances in **kilometres**, rest in **seconds**.

A full JSON export looks like this:

```json
{
  "app": "atlas",
  "version": 3,
  "exported": "2026-07-30T09:41:13.000Z",
  "templates":  [ /* session templates */ ],
  "history":    [ /* completed sessions */ ],
  "planned":    [ /* planned sessions */ ],
  "bodyweight": [ { "date": "2026-07-30", "value": 78.4 } ],
  "settings":   { "restDefault": 90, "restAuto": true, "sound": true, "rmFormula": "epley",
                  "steps": { "barbell": 2.5, "dumbbell": 2, "kettlebell": 4, "machine": 5, "bodyweight": 2.5 } }
}
```

**To be accepted on import, a file must contain at least one of the two arrays `templates`
or `history`.** Every other field is optional — so a training plan can be just
`{ "templates": [ … ] }`.

## B. Writing a training plan

A plan is an array of templates. Each template describes a reusable session.

```json
{
  "templates": [
    {
      "id": "hypertrophy-upper-a",
      "name": "Upper A — hypertrophy",
      "exercises": [
        { "libId": "incline_bench_bb", "name": "Incline bench press", "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "barbell_row",      "name": "Barbell row",         "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "lateral_raise",    "name": "Lateral raise",       "sets": 3, "reps": 15, "weight": 0, "rest": 60 },
        { "libId": "ez_curl",          "name": "EZ-bar curl",         "sets": 3, "reps": 12, "weight": 0, "rest": 60 }
      ]
    }
  ]
}
```

### Exercise fields

| Field | Type | Purpose |
| --- | --- | --- |
| `libId` | string or `null` | Library identifier (section D). Enables translated display and record tracking across sessions. `null` for a free-form exercise. |
| `name` | string | Shown when `libId` is `null`, or when the identifier is unknown. Always provide it. |
| `sets` | integer ≥ 1 | Number of sets. |
| `reps` | integer ≥ 0 | Target reps per set. |
| `weight` | number | Starting load in kg. **Use `0` for bodyweight**, or to let the user fill it in. |
| `rest` | integer or `null` | Rest in seconds. `null` applies the global setting (90 s by default). |
| `linkNext` | boolean | `true` chains this exercise straight into the next one with no rest (superset). Optional, `false` by default. |

A template also accepts `archived: true`: it then disappears from the start screen without
disappearing from the history. Handy for weekly templates that pile up.

### Supersets

To chain several exercises, set `linkNext: true` on each one **except the last** of the
group. Rest only fires at the end, using the duration set on that last exercise — the `rest`
of the other members is ignored. Give every member the same number of sets: the round
counter takes the maximum across the group.

```json
{ "exercises": [
    { "libId": "pullup", "name": "Pull-up", "sets": 4, "reps": 6, "weight": 0, "linkNext": true },
    { "libId": "chest_dip", "name": "Dip", "sets": 4, "reps": 8, "weight": 0, "rest": 120 }
] }
```

### Rules to follow

1. **Always prefer a library `libId`** over a free-form exercise. It is what links one
   session to the next: without it there is no load pre-fill, no record, no trend.
2. **Template names must be unique.** On a merge import, a template is silently skipped if
   its `id` **or** its `name` (compared lowercased) already exists. This is the most common
   trap: a plan named "Push" will not appear, because a "Push" template ships by default.
3. **`id` is free-form** but must be unique and stable. If omitted, one is generated.
4. **No resistance bands**: the library covers only barbell, dumbbell, kettlebell, machine
   and bodyweight.
5. Values are normalised on import: `sets` is floored at 1, invalid numbers become 0. Better
   to supply correct values than to rely on this.

### Scheduling sessions on given dates

The `planned` array places sessions on the calendar. `templateId` must match the `id` of a
template in the same file or already in the app.

```json
{
  "planned": [
    { "date": "2026-08-03", "kind": "strength", "templateId": "hypertrophy-upper-a", "name": "Upper A — hypertrophy" },
    { "date": "2026-08-05", "kind": "cardio",   "activity": "run",  "subtype": "interval" },
    { "date": "2026-08-07", "kind": "cardio",   "activity": "bike", "subtype": "ride" }
  ]
}
```

`activity` is one of `run`, `bike`, `swim`, `row`, `walk`, `skitour`. `subtype` is `interval`, `tempo` or `steady` for running,
`ride` or `interval` for MTB.

## C. Reading a history export

### Strength session

```json
{
  "id": "k3f9a2",
  "kind": "strength",
  "name": "Push",
  "date": "2026-07-28",
  "startedAt": "2026-07-28T18:04:11.000Z",
  "endedAt": "2026-07-28T19:16:02.000Z",
  "rpe": 8,
  "note": "right shoulder tender",
  "exercises": [
    {
      "libId": "incline_bench_bb",
      "name": "Incline bench press",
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

**`done` is the decisive field.** A set marked `false` was planned but not performed: it
counts towards neither volume nor records. An analysis that ignores this overstates the
workload.

### Cardio outing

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

Cardio measurements are stored **as text**, not numbers, and may be empty. A decimal comma
is accepted on entry: convert before computing.

### CSV export

One row per strength set, per cardio outing and per weigh-in. The headers are in French:

```
date, type, activite, sous_type, exercice, serie, reps, charge_kg, termine,
repos_s, duree_min, distance_km, allure_min_km, fc_moy, temp_c, denivele_m,
poids_kg, rpe, note, duree_seance_min, superset
```

Which reads: date, type, activity, subtype, exercise, set number, reps, load in kg,
completed, rest in seconds, duration in minutes, distance in km, pace in min/km, average
heart rate, temperature in °C, elevation gain in m, body weight in kg, RPE, note.

`type` is `muscu` (strength), `cardio` or `poids` (weigh-in), and determines which other
columns are filled. `termine` is `1` or `0` and mirrors `done`.

### Useful analyses

- **Volume per session** — `Σ reps × load` over sets where `termine = 1`.
- **Progress on one exercise** — filter by `libId` (or `exercice` in CSV), sort by date,
  track estimated 1RM: `load × (1 + reps / 30)`.
- **Plan balance** — cross `libId` values with the `mg` column in section D to check no
  muscle group is neglected.
- **Adherence** — compare `planned` dates against `history` dates.

## D. Exercise library

122 exercises. Three dimensions: `mg` the muscle group, `sub` the main muscle, `eq` the equipment. Breakdown by equipment: `barbell` 26, `dumbbell` 25, `kettlebell` 10, `machine` 33, `bodyweight` 28.

The mention "seconds" marks a held effort: the `reps` field then holds seconds.

**Use `libId` values exactly as written below.** An unknown identifier is not rejected, but
the exercise becomes free-form: no translation, and record tracking is broken.

### `chest` — Chest (15)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `bench_bb` | `barbell` | `chest` | Bench press |
| `decline_bench_bb` | `barbell` | `chest` | Decline bench press |
| `incline_bench_bb` | `barbell` | `chest` | Incline bench press |
| `bench_db` | `dumbbell` | `chest` | Dumbbell bench press |
| `fly_db` | `dumbbell` | `chest` | Dumbbell fly |
| `incline_fly_db` | `dumbbell` | `chest` | Incline dumbbell fly |
| `incline_bench_db` | `dumbbell` | `chest` | Incline dumbbell press |
| `floor_press_kb` | `kettlebell` | `chest` | Kettlebell floor press |
| `cable_crossover` | `machine` | `chest` | Cable crossover |
| `chest_press_m` | `machine` | `chest` | Chest press machine |
| `incline_press_m` | `machine` | `chest` | Incline chest press machine |
| `pec_deck` | `machine` | `chest` | Pec deck |
| `chest_dip` | `bodyweight` | `chest` | Chest dip |
| `decline_pushup` | `bodyweight` | `chest` | Decline push-up |
| `pushup` | `bodyweight` | `chest` | Push-up |

### `back` — Back (21)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `barbell_row` | `barbell` | `upback` | Barbell row |
| `shrug_bb` | `barbell` | `traps` | Barbell shrug |
| `deadlift` | `barbell` | `lowback` | Deadlift |
| `pendlay_row` | `barbell` | `upback` | Pendlay row |
| `chest_sup_row_db` | `dumbbell` | `upback` | Chest-supported dumbbell row |
| `pullover_db` | `dumbbell` | `lats` | Dumbbell pullover |
| `db_row` | `dumbbell` | `upback` | Dumbbell row |
| `shrug_db` | `dumbbell` | `traps` | Dumbbell shrug |
| `kb_row` | `kettlebell` | `upback` | Kettlebell row |
| `close_pulldown` | `machine` | `lats` | Close-grip lat pulldown |
| `face_pull` | `machine` | `upback` | Face pull |
| `lat_pulldown` | `machine` | `lats` | Lat pulldown |
| `seated_row` | `machine` | `upback` | Seated cable row |
| `row_m` | `machine` | `upback` | Seated row machine |
| `straight_arm_pd` | `machine` | `lats` | Straight-arm pulldown |
| `t_bar_row` | `machine` | `upback` | T-bar row |
| `back_extension` | `bodyweight` | `lowback` | Back extension |
| `chinup` | `bodyweight` | `lats` | Chin-up |
| `dead_hang` | `bodyweight` | `lats` | Dead hang (seconds) |
| `inverted_row` | `bodyweight` | `upback` | Inverted row |
| `pullup` | `bodyweight` | `lats` | Pull-up |

### `shoulders` — Shoulders (15)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `landmine_press` | `barbell` | `frontdelt` | Landmine press |
| `ohp_bb` | `barbell` | `frontdelt` | Overhead press |
| `push_press` | `barbell` | `frontdelt` | Push press |
| `upright_row` | `barbell` | `sidedelt` | Upright row |
| `arnold_press` | `dumbbell` | `frontdelt` | Arnold press |
| `ohp_db` | `dumbbell` | `frontdelt` | Dumbbell shoulder press |
| `front_raise` | `dumbbell` | `frontdelt` | Front raise |
| `lateral_raise` | `dumbbell` | `sidedelt` | Lateral raise |
| `reverse_fly` | `dumbbell` | `reardelt` | Reverse fly |
| `kb_press` | `kettlebell` | `frontdelt` | Kettlebell overhead press |
| `cable_lat_raise` | `machine` | `sidedelt` | Cable lateral raise |
| `cable_rear_fly` | `machine` | `reardelt` | Cable rear delt fly |
| `rear_delt_m` | `machine` | `reardelt` | Rear delt machine |
| `shoulder_press_m` | `machine` | `frontdelt` | Shoulder press machine |
| `pike_pushup` | `bodyweight` | `frontdelt` | Pike push-up |

### `arms` — Arms (21)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `barbell_curl` | `barbell` | `biceps` | Barbell curl |
| `close_grip_bench` | `barbell` | `triceps` | Close-grip bench press |
| `ez_curl` | `barbell` | `biceps` | EZ-bar curl |
| `preacher_curl_ez` | `barbell` | `biceps` | EZ-bar preacher curl |
| `reverse_curl` | `barbell` | `forearms` | Reverse curl |
| `skull_crusher` | `barbell` | `triceps` | Skull crusher |
| `wrist_curl` | `barbell` | `forearms` | Wrist curl |
| `concentration_curl` | `dumbbell` | `biceps` | Concentration curl |
| `db_curl` | `dumbbell` | `biceps` | Dumbbell curl |
| `hammer_curl` | `dumbbell` | `biceps` | Hammer curl |
| `incline_curl` | `dumbbell` | `biceps` | Incline dumbbell curl |
| `oh_triceps_ext` | `dumbbell` | `triceps` | Overhead triceps extension |
| `kickback` | `dumbbell` | `triceps` | Triceps kickback |
| `kb_curl` | `kettlebell` | `biceps` | Kettlebell curl |
| `cable_curl` | `machine` | `biceps` | Cable curl |
| `cable_oh_ext` | `machine` | `triceps` | Overhead cable triceps extension |
| `preacher_curl_m` | `machine` | `biceps` | Preacher curl machine |
| `rope_pushdown` | `machine` | `triceps` | Rope pushdown |
| `triceps_pushdown` | `machine` | `triceps` | Triceps pushdown |
| `diamond_pushup` | `bodyweight` | `triceps` | Diamond push-up |
| `triceps_dip` | `bodyweight` | `triceps` | Triceps dip |

### `legs` — Legs (33)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `back_squat` | `barbell` | `quads` | Back squat |
| `calf_raise_bb` | `barbell` | `calves` | Barbell calf raise |
| `lunge_bb` | `barbell` | `quads` | Barbell lunge |
| `front_squat` | `barbell` | `quads` | Front squat |
| `good_morning` | `barbell` | `hams` | Good morning |
| `hip_thrust` | `barbell` | `glutes` | Hip thrust |
| `rdl_bb` | `barbell` | `hams` | Romanian deadlift |
| `sumo_deadlift` | `barbell` | `glutes` | Sumo deadlift |
| `bulgarian_split` | `dumbbell` | `quads` | Bulgarian split squat |
| `lunge_db` | `dumbbell` | `quads` | Dumbbell lunge |
| `rdl_db` | `dumbbell` | `hams` | Dumbbell Romanian deadlift |
| `step_up` | `dumbbell` | `quads` | Step-up |
| `goblet_squat` | `kettlebell` | `quads` | Goblet squat |
| `kb_deadlift` | `kettlebell` | `hams` | Kettlebell deadlift |
| `kb_lunge` | `kettlebell` | `quads` | Kettlebell lunge |
| `kb_swing` | `kettlebell` | `glutes` | Kettlebell swing |
| `cable_kickback` | `machine` | `glutes` | Cable glute kickback |
| `hack_squat` | `machine` | `quads` | Hack squat |
| `hip_abduction` | `machine` | `glutes` | Hip abduction |
| `hip_adduction` | `machine` | `adductors` | Hip adduction |
| `leg_curl` | `machine` | `hams` | Leg curl |
| `leg_extension` | `machine` | `quads` | Leg extension |
| `leg_press` | `machine` | `quads` | Leg press |
| `leg_press_calf` | `machine` | `calves` | Leg press calf raise |
| `seated_calf` | `machine` | `calves` | Seated calf raise |
| `smith_squat` | `machine` | `quads` | Smith machine squat |
| `bw_squat` | `bodyweight` | `quads` | Bodyweight squat |
| `glute_bridge` | `bodyweight` | `glutes` | Glute bridge |
| `nordic_curl` | `bodyweight` | `hams` | Nordic hamstring curl |
| `pistol_squat` | `bodyweight` | `quads` | Pistol squat |
| `standing_calf` | `bodyweight` | `calves` | Standing calf raise |
| `walking_lunge` | `bodyweight` | `quads` | Walking lunge |
| `wall_sit` | `bodyweight` | `quads` | Wall sit (seconds) |

### `core` — Core (17)

| Identifier | Equipment | Muscle | Name |
| --- | --- | --- | --- |
| `db_side_bend` | `dumbbell` | `obliques` | Dumbbell side bend |
| `russian_twist` | `dumbbell` | `obliques` | Russian twist |
| `farmer_walk` | `kettlebell` | `abs` | Farmer's walk |
| `turkish_getup` | `kettlebell` | `abs` | Turkish get-up |
| `cable_crunch` | `machine` | `abs` | Cable crunch |
| `pallof_press` | `machine` | `obliques` | Pallof press |
| `torso_rotation` | `machine` | `obliques` | Torso rotation machine |
| `ab_rollout` | `bodyweight` | `abs` | Ab rollout |
| `crunch` | `bodyweight` | `abs` | Crunch |
| `dead_bug` | `bodyweight` | `abs` | Dead bug |
| `hanging_leg_raise` | `bodyweight` | `abs` | Hanging leg raise |
| `hollow_hold` | `bodyweight` | `abs` | Hollow hold (seconds) |
| `mountain_climber` | `bodyweight` | `abs` | Mountain climber |
| `plank` | `bodyweight` | `abs` | Plank (seconds) |
| `reverse_crunch` | `bodyweight` | `abs` | Reverse crunch |
| `side_plank` | `bodyweight` | `obliques` | Side plank (seconds) |
| `toes_to_bar` | `bodyweight` | `abs` | Toes to bar |

---

Copyright © 2026 henri421. All rights reserved. See [LICENSE](LICENSE).
