# Atlas — guida all'uso e istruzioni per un'IA

Atlas è un diario di allenamento: pesi, corsa e mountain bike. Una sola pagina HTML, senza
installazione, senza account, senza server.

[Français](GUIDE.fr.md) · [English](GUIDE.en.md) · **Italiano**

---

## 1. Principi

1. **Tutto resta sul dispositivo.** Le sessioni sono scritte nell'archiviazione locale del
   browser. Nulla viene trasmesso, non esistono account né sincronizzazione.
2. **Funziona offline.** Una volta installata la pagina, non serve alcuna connessione.
3. **Il backup è manuale.** È il prezzo del tutto-locale, ed è il punto più importante di
   questa guida: vedere la sezione 5.

## 2. Installazione

Aprire <https://henri421.github.io/Atlas/>, poi:

- **iPhone** — obbligatoriamente da **Safari**: pulsante Condividi, poi «Aggiungi a Home».
  L'invito non compare mai da solo, e l'installazione da Chrome o Firefox su iOS non
  funziona.
- **Android** — in Chrome: menu ⋮, poi «Installa applicazione».

## 3. Le cinque schede

| Scheda | Ruolo |
| --- | --- |
| **Sessione** | Avviare una sessione da una scheda, da zero, o ripetere l'ultima. Inserimento serie per serie. Registra anche le uscite di corsa e MTB. |
| **Agenda** | Calendario mensile: pallini per le sessioni svolte, pianificazione a una data futura, avvio il giorno stesso. |
| **Storico** | Diario di tutto ciò che è stato fatto, dal più recente, con il dettaglio delle serie. Contiene anche **Backup e trasferimento**: esportazione JSON e CSV, importazione. |
| **Progressi** | Riepilogo settimanale, record per esercizio con 1RM stimato, diario del peso corporeo. |
| **Schede** | Editor delle schede, libreria esercizi, impostazioni. |

### Registrare una sessione

Caricare una scheda dalla scheda Sessione. Ogni esercizio è precompilato con i carichi e le
ripetizioni della volta precedente, con un promemoria del tipo «ultima volta: 4×8 a 60 kg».
Regolare con i pulsanti − e +, poi confermare ogni serie con ✓. Il timer di recupero parte da
solo alla conferma, **subito sotto l'esercizio interessato**; la durata si imposta per
esercizio. Se scorrendo il conto alla rovescia esce dallo schermo, ricompare in basso.

**Superserie.** Due o più esercizi possono concatenarsi senza recupero tra loro: trazioni e
poi dip, per esempio. Il gruppo è incorniciato da un filetto blu, i suoi esercizi portano le
etichette A1, A2… e l'intestazione indica il giro in corso. Il recupero parte solo dopo
l'ultimo esercizio del gruppo. Per collegare due esercizi, usare «Superserie con il
successivo» sotto l'esercizio — il pulsante c'è sia nell'editor delle schede sia durante la
sessione; lo stesso pulsante scollega.

In fondo: lo sforzo percepito (RPE, da 1 a 10), una nota libera, poi **Salva**.

### Pianificare

Nell'Agenda, scegliere un giorno, poi «Pianifica una sessione»: una scheda di pesi o
un'uscita cardio. La sessione pianificata compare sul calendario e nella scheda Sessione il
giorno stesso; avviarla ne cambia lo stato da pianificata a svolta.

## 4. Cosa calcola l'applicazione

- **Volume (tonnellaggio)** — somma di `ripetizioni × carico` sulle **sole serie
  confermate**. Unità: kg·rip.
- **1RM stimato** — formula di Epley: `1RM = carico × (1 + ripetizioni / 30)`.
- **Record per esercizio** — la serie con il 1RM stimato più alto.
- **Carico sollevato** — su un esercizio con **manubri** il carico annotato è quello di
  **un** manubrio: il volume li conta quindi entrambi. Con bilanciere, macchina e
  kettlebell il valore annotato è già il carico totale.
- **Cruscotto** — scheda Progressi: settimana in corso, prossimo impegno, tendenze per
  settimana, mese o anno, ripartizione per gruppo muscolare, equilibrio spinta/trazione,
  passi cardio distinti tra uscite facili e intervalli, forza relativa, carico acuto su
  cronico e un calcolatore di 1RM a sette formule.
- **1RM del calcolatore** — sette formule a scelta, o la loro media. Il monitoraggio nel
  tempo resta su Epley qualunque sia la formula mostrata: cambiarla in corsa deformerebbe
  la tendenza.
- **Passo** — durata divisa per distanza, in min/km. In una seduta descritta blocco per
  blocco, **i recuperi sono esclusi**: il passo è quello di lavoro.
- **Svolgimento di un'uscita** — campo `intervals`, un blocco per ripetizione (`distance`
  in km, `duration` e `recovery` in minuti, in numeri). Sei blocchi da 0,4 km descrivono un
  6 × 400 m; un'uscita continua sta in un blocco. Quando c'è, lo svolgimento prevale sulla
  distanza e sulla durata totali.
- **Durata di una sessione di pesi** — misurata automaticamente tra l'avvio e il salvataggio,
  correggibile prima di confermare. Le sessioni registrate prima del 2026-08-07 non hanno
  orari: la loro durata resta sconosciuta e vengono escluse dalle medie invece di contare
  zero. La durata del cardio resta inserita a mano.

## 5. Backup — da non rimandare

L'archiviazione del browser può essere svuotata senza preavviso. **Su iOS il sistema cancella
i dati di un'applicazione web dopo qualche settimana senza aperture.** Non esiste alcuna
copia altrove: senza esportazione, i dati sono persi definitivamente.

Scheda **Storico** → **Backup e trasferimento**:

- **Esporta JSON** — backup completo e reimportabile. È quello che conta.
- **Esporta CSV** — in forma piatta, per un foglio di calcolo o un'analisi.
- **Incolla un piano di un'IA** — incolla direttamente il JSON restituito da un
  assistente, senza passare da un file. I delimitatori ```` ```json ```` e il testo attorno
  vengono ignorati.
- **Importa un file JSON** — un backup o un piano: lo stesso pulsante legge entrambi.

In entrambi i casi segue la scelta: **Unisci** (aggiunge ciò che manca, non sovrascrive
nulla) o **Sostituisci** (cancella i dati attuali). Per un piano ricevuto da un'IA prendere
**Unisci** — Sostituisci cancellerebbe lo storico.

L'applicazione mostra la data dell'ultima esportazione e la richiede dopo due settimane.

---

# Istruzioni per un'IA

Questa sezione si rivolge a un assistente incaricato di scrivere un piano di allenamento da
importare in Atlas, oppure di leggere un'esportazione.

> **Dall'applicazione**, scheda Storico, sotto Backup e trasferimento: «Copia le istruzioni
> per un'IA» mette il testo negli appunti, «Scarica le istruzioni (.md)» salva lo stesso
> contenuto come `atlas_prompt_<lingua>.md`, da allegare come file se l'assistente lo
> accetta. È una versione condensata di quanto segue, nella lingua corrente e con l'elenco
> completo degli identificativi degli esercizi. Non contiene alcun dato di allenamento:
> perché l'IA veda lo storico, fornire anche un'esportazione JSON.

## A. Formato dei file

Tutte le date sono in formato **ISO `AAAA-MM-GG`**. I carichi sono in **chilogrammi**, le
durate in **minuti**, le distanze in **chilometri**, i recuperi in **secondi**.

Un'esportazione JSON completa ha questa forma:

```json
{
  "app": "atlas",
  "version": 3,
  "exported": "2026-07-30T09:41:13.000Z",
  "templates":  [ /* schede di allenamento */ ],
  "history":    [ /* sessioni svolte */ ],
  "planned":    [ /* sessioni pianificate */ ],
  "bodyweight": [ { "date": "2026-07-30", "value": 78.4 } ],
  "settings":   { "restDefault": 90, "restAuto": true, "sound": true, "rmFormula": "epley" }
}
```

**Per essere accettato all'importazione, un file deve contenere almeno uno dei due array
`templates` o `history`.** Tutti gli altri campi sono facoltativi — un piano di allenamento
può quindi limitarsi a `{ "templates": [ … ] }`.

## B. Scrivere un piano di allenamento

Un piano è un array di schede. Ogni scheda descrive una sessione tipo, riutilizzabile.

```json
{
  "templates": [
    {
      "id": "ipertrofia-alto-a",
      "name": "Alto A — ipertrofia",
      "exercises": [
        { "libId": "incline_bench_bb", "name": "Panca inclinata",   "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "barbell_row",      "name": "Rematore",          "sets": 4, "reps": 8,  "weight": 0, "rest": 120 },
        { "libId": "lateral_raise",    "name": "Alzate laterali",   "sets": 3, "reps": 15, "weight": 0, "rest": 60 },
        { "libId": "ez_curl",          "name": "Curl con bilanciere EZ", "sets": 3, "reps": 12, "weight": 0, "rest": 60 }
      ]
    }
  ]
}
```

### Campi di un esercizio

| Campo | Tipo | Ruolo |
| --- | --- | --- |
| `libId` | testo o `null` | Identificativo nella libreria (sezione D). Consente la visualizzazione tradotta e il tracciamento dei record da una sessione all'altra. `null` per un esercizio libero. |
| `name` | testo | Mostrato se `libId` è `null`, o se l'identificativo è sconosciuto. Indicarlo sempre. |
| `sets` | intero ≥ 1 | Numero di serie. |
| `reps` | intero ≥ 0 | Ripetizioni previste per serie. |
| `weight` | numero | Carico iniziale in kg. **Mettere `0` a corpo libero**, o per lasciare che sia l'utente a inserirlo. |
| `rest` | intero o `null` | Recupero in secondi. `null` applica l'impostazione generale (90 s di default). |
| `linkNext` | booleano | `true` concatena questo esercizio con il successivo senza recupero (superserie). Facoltativo, `false` per impostazione predefinita. |

Una scheda accetta anche `archived: true`: sparisce allora dalla schermata di avvio senza
sparire dallo storico. Utile per le schede settimanali che si accumulano.

### Superserie

Per concatenare più esercizi, mettere `linkNext: true` su ciascuno **tranne l'ultimo** del
gruppo. Il recupero parte solo alla fine, con la durata impostata su quest'ultimo esercizio —
il `rest` degli altri membri viene ignorato. Dare lo stesso numero di serie a tutti i membri:
il contatore dei giri prende il massimo del gruppo.

```json
{ "exercises": [
    { "libId": "pullup", "name": "Trazioni", "sets": 4, "reps": 6, "weight": 0, "linkNext": true },
    { "libId": "chest_dip", "name": "Dip", "sets": 4, "reps": 8, "weight": 0, "rest": 120 }
] }
```

### Regole da rispettare

1. **Preferire sempre un `libId` della libreria** a un esercizio libero. È ciò che collega
   una sessione alla successiva: senza, niente precompilazione dei carichi, niente record,
   niente tendenza.
2. **Il nome della scheda dev'essere unico.** All'importazione in modalità unione, una scheda
   viene ignorata silenziosamente se il suo `id` **o** il suo `name` (confrontato in
   minuscolo) esiste già. È la trappola più comune: un piano chiamato «Push» non comparirà,
   perché una scheda «Push» è inclusa di serie.
3. **L'`id` è libero** ma dev'essere unico e stabile. In sua assenza viene generato
   automaticamente.
4. **Niente elastici**: la libreria copre solo bilanciere, manubri, kettlebell, macchina e
   corpo libero.
5. I valori vengono normalizzati all'importazione: `sets` è portato ad almeno 1, i numeri non
   validi diventano 0. Meglio fornire valori corretti che farci affidamento.

### Pianificare sessioni a date precise

L'array `planned` colloca le sessioni sul calendario. Il `templateId` deve corrispondere
all'`id` di una scheda presente nello stesso file o già nell'applicazione.

```json
{
  "planned": [
    { "date": "2026-08-03", "kind": "strength", "templateId": "ipertrofia-alto-a", "name": "Alto A — ipertrofia" },
    { "date": "2026-08-05", "kind": "cardio",   "activity": "run",  "subtype": "interval" },
    { "date": "2026-08-07", "kind": "cardio",   "activity": "bike", "subtype": "ride" }
  ]
}
```

`activity` vale `run`, `bike`, `swim`, `row`, `walk` o `skitour`. `subtype` vale `interval`, `tempo` o `steady` per la corsa,
`ride` o `interval` per la MTB.

## C. Leggere un'esportazione dello storico

### Sessione di pesi

```json
{
  "id": "k3f9a2",
  "kind": "strength",
  "name": "Push",
  "date": "2026-07-28",
  "startedAt": "2026-07-28T18:04:11.000Z",
  "endedAt": "2026-07-28T19:16:02.000Z",
  "rpe": 8,
  "note": "spalla destra sensibile",
  "exercises": [
    {
      "libId": "incline_bench_bb",
      "name": "Panca inclinata",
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

**`done` è il campo decisivo.** Una serie a `false` era prevista ma non è stata svolta: non
conta né nel volume né nei record. Un'analisi che lo ignora sovrastima il carico di lavoro.

### Uscita cardio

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

Le misure cardio sono memorizzate **come testo**, non come numeri, e possono essere vuote. La
virgola decimale è accettata in inserimento: convertire prima di ogni calcolo.

### Esportazione CSV

Una riga per serie di pesi, per uscita cardio e per pesata. Le intestazioni sono in francese:

```
date, type, activite, sous_type, exercice, serie, reps, charge_kg, termine,
repos_s, duree_min, distance_km, allure_min_km, fc_moy, temp_c, denivele_m,
poids_kg, rpe, note, duree_seance_min, superset
```

Ovvero: data, tipo, attività, sottotipo, esercizio, numero di serie, ripetizioni, carico in
kg, completata, recupero in secondi, durata in minuti, distanza in km, passo in min/km,
frequenza cardiaca media, temperatura in °C, dislivello in m, peso corporeo in kg, RPE, nota.

`type` vale `muscu` (pesi), `cardio` o `poids` (pesata), e determina quali altre colonne sono
compilate. `termine` vale `1` o `0` e corrisponde a `done`.

### Analisi utili

- **Volume per sessione** — `Σ ripetizioni × carico` sulle serie con `termine = 1`.
- **Progressione su un esercizio** — filtrare per `libId` (o `exercice` nel CSV), ordinare
  per data, seguire il 1RM stimato: `carico × (1 + ripetizioni / 30)`.
- **Equilibrio del piano** — incrociare i `libId` con la colonna `mg` della sezione D per
  verificare che nessun gruppo muscolare sia trascurato.
- **Costanza** — confrontare le date di `planned` con quelle di `history`.

## D. Libreria esercizi

94 esercizi. Due dimensioni: `mg` il gruppo muscolare, `eq` l'attrezzo. Ripartizione per attrezzo: `barbell` 21, `dumbbell` 21, `kettlebell` 9, `machine` 23, `bodyweight` 20.

**Usare i `libId` esattamente come scritti qui sotto.** Un identificativo sconosciuto non
viene rifiutato, ma l'esercizio diventa libero: niente traduzione, e il tracciamento dei
record si interrompe.

### `chest` — Pettorali (13)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `decline_bench_bb` | `barbell` | Panca declinata |
| `incline_bench_bb` | `barbell` | Panca inclinata |
| `bench_bb` | `barbell` | Panca piana |
| `fly_db` | `dumbbell` | Croci su panca |
| `bench_db` | `dumbbell` | Panca con manubri |
| `incline_bench_db` | `dumbbell` | Panca inclinata con manubri |
| `floor_press_kb` | `kettlebell` | Floor press con kettlebell |
| `chest_press_m` | `machine` | Chest press |
| `cable_crossover` | `machine` | Croci ai cavi |
| `pec_deck` | `machine` | Pectoral machine |
| `chest_dip` | `bodyweight` | Dip per pettorali |
| `pushup` | `bodyweight` | Piegamenti |
| `decline_pushup` | `bodyweight` | Piegamenti declinati |

### `back` — Schiena (18)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `pendlay_row` | `barbell` | Pendlay row |
| `barbell_row` | `barbell` | Rematore con bilanciere |
| `shrug_bb` | `barbell` | Scrollate con bilanciere |
| `deadlift` | `barbell` | Stacco da terra |
| `pullover_db` | `dumbbell` | Pullover con manubrio |
| `db_row` | `dumbbell` | Rematore con manubrio |
| `shrug_db` | `dumbbell` | Scrollate con manubri |
| `kb_row` | `kettlebell` | Rematore con kettlebell |
| `kb_swing` | `kettlebell` | Swing con kettlebell |
| `face_pull` | `machine` | Face pull |
| `lat_pulldown` | `machine` | Lat machine |
| `straight_arm_pd` | `machine` | Pulldown a braccia tese |
| `seated_row` | `machine` | Pulley basso |
| `t_bar_row` | `machine` | Rematore a T |
| `back_extension` | `bodyweight` | Iperestensioni |
| `inverted_row` | `bodyweight` | Rematore inverso |
| `pullup` | `bodyweight` | Trazioni prone |
| `chinup` | `bodyweight` | Trazioni supine |

### `shoulders` — Spalle (12)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `ohp_bb` | `barbell` | Military press |
| `push_press` | `barbell` | Push press |
| `upright_row` | `barbell` | Tirate al mento |
| `reverse_fly` | `dumbbell` | Alzate a 90 gradi |
| `front_raise` | `dumbbell` | Alzate frontali |
| `lateral_raise` | `dumbbell` | Alzate laterali |
| `ohp_db` | `dumbbell` | Lento avanti con manubri |
| `kb_press` | `kettlebell` | Military press con kettlebell |
| `cable_lat_raise` | `machine` | Alzate laterali ai cavi |
| `rear_delt_m` | `machine` | Macchina deltoidi posteriori |
| `shoulder_press_m` | `machine` | Shoulder press |
| `pike_pushup` | `bodyweight` | Piegamenti pike |

### `arms` — Braccia (16)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `barbell_curl` | `barbell` | Curl con bilanciere |
| `ez_curl` | `barbell` | Curl con bilanciere EZ |
| `skull_crusher` | `barbell` | French press |
| `close_grip_bench` | `barbell` | Panca presa stretta |
| `hammer_curl` | `dumbbell` | Curl a martello |
| `db_curl` | `dumbbell` | Curl con manubri |
| `incline_curl` | `dumbbell` | Curl su panca inclinata |
| `oh_triceps_ext` | `dumbbell` | French press con manubrio |
| `kickback` | `dumbbell` | Kickback |
| `kb_curl` | `kettlebell` | Curl con kettlebell |
| `cable_curl` | `machine` | Curl ai cavi |
| `preacher_curl_m` | `machine` | Curl alla panca Scott |
| `triceps_pushdown` | `machine` | Push down ai cavi |
| `rope_pushdown` | `machine` | Push down con corda |
| `triceps_dip` | `bodyweight` | Dip per tricipiti |
| `diamond_pushup` | `bodyweight` | Piegamenti diamante |

### `legs` — Gambe (22)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `lunge_bb` | `barbell` | Affondi con bilanciere |
| `calf_raise_bb` | `barbell` | Calf raise con bilanciere |
| `front_squat` | `barbell` | Front squat |
| `hip_thrust` | `barbell` | Hip thrust |
| `back_squat` | `barbell` | Squat |
| `rdl_bb` | `barbell` | Stacco rumeno |
| `lunge_db` | `dumbbell` | Affondi con manubri |
| `bulgarian_split` | `dumbbell` | Affondo bulgaro |
| `rdl_db` | `dumbbell` | Stacco rumeno con manubri |
| `step_up` | `dumbbell` | Step-up |
| `kb_lunge` | `kettlebell` | Affondi con kettlebell |
| `goblet_squat` | `kettlebell` | Goblet squat |
| `hip_abduction` | `machine` | Abduttori |
| `seated_calf` | `machine` | Calf raise da seduto |
| `hack_squat` | `machine` | Hack squat |
| `leg_curl` | `machine` | Leg curl |
| `leg_extension` | `machine` | Leg extension |
| `leg_press` | `machine` | Leg press |
| `walking_lunge` | `bodyweight` | Affondi in camminata |
| `standing_calf` | `bodyweight` | Calf raise in piedi |
| `nordic_curl` | `bodyweight` | Nordic curl |
| `bw_squat` | `bodyweight` | Squat a corpo libero |

### `core` — Core (13)

| Identificativo | Attrezzo | Nome |
| --- | --- | --- |
| `ab_rollout` | `barbell` | Ab rollout |
| `db_side_bend` | `dumbbell` | Flessioni laterali |
| `russian_twist` | `dumbbell` | Russian twist |
| `farmer_walk` | `kettlebell` | Farmer walk |
| `turkish_getup` | `kettlebell` | Turkish get-up |
| `cable_crunch` | `machine` | Crunch ai cavi |
| `torso_rotation` | `machine` | Torsioni busto |
| `crunch` | `bodyweight` | Crunch |
| `hollow_hold` | `bodyweight` | Hollow hold |
| `mountain_climber` | `bodyweight` | Mountain climber |
| `plank` | `bodyweight` | Plank |
| `side_plank` | `bodyweight` | Plank laterale |
| `hanging_leg_raise` | `bodyweight` | Sollevamento gambe alla sbarra |

---

Copyright © 2026 henri421. Tutti i diritti riservati. Vedere [LICENSE](LICENSE).
