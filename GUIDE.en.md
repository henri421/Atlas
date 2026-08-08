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
| **History** | Log of everything done, newest first, with per-set detail. Also holds **Backup & transfer**: JSON and CSV export, import. |
| **Progress** | Weekly summary, per-exercise records with estimated 1RM, body-weight log. |
| **Templates** | Template editor, exercise library, settings. |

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

### Planning

In Agenda, pick a day, then "Plan a session": either a strength template or a cardio outing.
The planned session shows on the calendar and in the Session tab on the day; starting it
flips its status from planned to completed.

## 4. What the app computes

- **Volume (tonnage)** — sum of `reps × load` over **completed sets only**. Unit: kg·rep.
- **Estimated 1RM** — Epley's formula: `1RM = load × (1 + reps / 30)`.
- **Per-exercise record** — the set with the highest estimated 1RM.
- **Load lifted** — on a **dumbbell** exercise the load written down is that of **one**
  dumbbell, so volume counts both. Barbell, machine and kettlebell values are already the
  total load.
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

**History** tab → **Backup & transfer**:

- **Export JSON** — a complete, re-importable backup. This is the one that matters.
- **Export CSV** — flat, for a spreadsheet or analysis.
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

> **From the app**, History tab, under Backup & transfer: "Copy the brief for an AI" puts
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
  "settings":   { "restDefault": 90, "restAuto": true, "sound": true, "rmFormula": "epley" }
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

94 exercises. Two dimensions: `mg` the muscle group, `eq` the equipment. Breakdown by equipment: `barbell` 21, `dumbbell` 21, `kettlebell` 9, `machine` 23, `bodyweight` 20.

**Use `libId` values exactly as written below.** An unknown identifier is not rejected, but
the exercise becomes free-form: no translation, and record tracking is broken.

### `chest` — Chest (13)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `bench_bb` | `barbell` | Bench press |
| `decline_bench_bb` | `barbell` | Decline bench press |
| `incline_bench_bb` | `barbell` | Incline bench press |
| `bench_db` | `dumbbell` | Dumbbell bench press |
| `fly_db` | `dumbbell` | Dumbbell fly |
| `incline_bench_db` | `dumbbell` | Incline dumbbell press |
| `floor_press_kb` | `kettlebell` | Kettlebell floor press |
| `cable_crossover` | `machine` | Cable crossover |
| `chest_press_m` | `machine` | Chest press machine |
| `pec_deck` | `machine` | Pec deck |
| `chest_dip` | `bodyweight` | Chest dip |
| `decline_pushup` | `bodyweight` | Decline push-up |
| `pushup` | `bodyweight` | Push-up |

### `back` — Back (18)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `barbell_row` | `barbell` | Barbell row |
| `shrug_bb` | `barbell` | Barbell shrug |
| `deadlift` | `barbell` | Deadlift |
| `pendlay_row` | `barbell` | Pendlay row |
| `pullover_db` | `dumbbell` | Dumbbell pullover |
| `db_row` | `dumbbell` | Dumbbell row |
| `shrug_db` | `dumbbell` | Dumbbell shrug |
| `kb_row` | `kettlebell` | Kettlebell row |
| `kb_swing` | `kettlebell` | Kettlebell swing |
| `face_pull` | `machine` | Face pull |
| `lat_pulldown` | `machine` | Lat pulldown |
| `seated_row` | `machine` | Seated cable row |
| `straight_arm_pd` | `machine` | Straight-arm pulldown |
| `t_bar_row` | `machine` | T-bar row |
| `back_extension` | `bodyweight` | Back extension |
| `chinup` | `bodyweight` | Chin-up |
| `inverted_row` | `bodyweight` | Inverted row |
| `pullup` | `bodyweight` | Pull-up |

### `shoulders` — Shoulders (12)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `ohp_bb` | `barbell` | Overhead press |
| `push_press` | `barbell` | Push press |
| `upright_row` | `barbell` | Upright row |
| `ohp_db` | `dumbbell` | Dumbbell shoulder press |
| `front_raise` | `dumbbell` | Front raise |
| `lateral_raise` | `dumbbell` | Lateral raise |
| `reverse_fly` | `dumbbell` | Reverse fly |
| `kb_press` | `kettlebell` | Kettlebell overhead press |
| `cable_lat_raise` | `machine` | Cable lateral raise |
| `rear_delt_m` | `machine` | Rear delt machine |
| `shoulder_press_m` | `machine` | Shoulder press machine |
| `pike_pushup` | `bodyweight` | Pike push-up |

### `arms` — Arms (16)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `barbell_curl` | `barbell` | Barbell curl |
| `close_grip_bench` | `barbell` | Close-grip bench press |
| `ez_curl` | `barbell` | EZ-bar curl |
| `skull_crusher` | `barbell` | Skull crusher |
| `db_curl` | `dumbbell` | Dumbbell curl |
| `hammer_curl` | `dumbbell` | Hammer curl |
| `incline_curl` | `dumbbell` | Incline dumbbell curl |
| `oh_triceps_ext` | `dumbbell` | Overhead triceps extension |
| `kickback` | `dumbbell` | Triceps kickback |
| `kb_curl` | `kettlebell` | Kettlebell curl |
| `cable_curl` | `machine` | Cable curl |
| `preacher_curl_m` | `machine` | Preacher curl machine |
| `rope_pushdown` | `machine` | Rope pushdown |
| `triceps_pushdown` | `machine` | Triceps pushdown |
| `diamond_pushup` | `bodyweight` | Diamond push-up |
| `triceps_dip` | `bodyweight` | Triceps dip |

### `legs` — Legs (22)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `back_squat` | `barbell` | Back squat |
| `calf_raise_bb` | `barbell` | Barbell calf raise |
| `lunge_bb` | `barbell` | Barbell lunge |
| `front_squat` | `barbell` | Front squat |
| `hip_thrust` | `barbell` | Hip thrust |
| `rdl_bb` | `barbell` | Romanian deadlift |
| `bulgarian_split` | `dumbbell` | Bulgarian split squat |
| `lunge_db` | `dumbbell` | Dumbbell lunge |
| `rdl_db` | `dumbbell` | Dumbbell RDL |
| `step_up` | `dumbbell` | Step-up |
| `goblet_squat` | `kettlebell` | Goblet squat |
| `kb_lunge` | `kettlebell` | Kettlebell lunge |
| `hack_squat` | `machine` | Hack squat |
| `hip_abduction` | `machine` | Hip abduction |
| `leg_curl` | `machine` | Leg curl |
| `leg_extension` | `machine` | Leg extension |
| `leg_press` | `machine` | Leg press |
| `seated_calf` | `machine` | Seated calf raise |
| `bw_squat` | `bodyweight` | Bodyweight squat |
| `nordic_curl` | `bodyweight` | Nordic hamstring curl |
| `standing_calf` | `bodyweight` | Standing calf raise |
| `walking_lunge` | `bodyweight` | Walking lunge |

### `core` — Core (13)

| Identifier | Equipment | Name |
| --- | --- | --- |
| `ab_rollout` | `barbell` | Ab rollout |
| `db_side_bend` | `dumbbell` | Dumbbell side bend |
| `russian_twist` | `dumbbell` | Russian twist |
| `farmer_walk` | `kettlebell` | Farmer's walk |
| `turkish_getup` | `kettlebell` | Turkish get-up |
| `cable_crunch` | `machine` | Cable crunch |
| `torso_rotation` | `machine` | Torso rotation machine |
| `crunch` | `bodyweight` | Crunch |
| `hanging_leg_raise` | `bodyweight` | Hanging leg raise |
| `hollow_hold` | `bodyweight` | Hollow hold |
| `mountain_climber` | `bodyweight` | Mountain climber |
| `plank` | `bodyweight` | Plank |
| `side_plank` | `bodyweight` | Side plank |

---

Copyright © 2026 henri421. All rights reserved. See [LICENSE](LICENSE).
