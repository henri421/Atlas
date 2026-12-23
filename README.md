# Atlas

Carnet d'entraînement personnel : musculation, course et VTT. Un seul fichier HTML,
sans build, sans compte, sans serveur.

**Guide complet** — [Français](GUIDE.fr.md) · [English](GUIDE.en.md) · [Italiano](GUIDE.it.md).
Il documente aussi les formats de données, pour qu'une IA puisse rédiger un plan
d'entraînement importable ou analyser un export d'historique.

**Aucune donnée d'entraînement ne quitte l'appareil.** Tout est écrit dans le stockage
local du navigateur. Le dépôt ne contient que du code — aucune séance, aucun poids,
aucune mesure. La sauvegarde se fait par export JSON manuel.

## Fonctions

- **Séance** — chargement d'un modèle, saisie série par série, préremplissage des
  dernières charges, minuteur de repos réglable par exercice, RPE et notes.
- **Agenda** — calendrier mensuel des séances réalisées et planification de séances
  futures, lançables le jour venu.
- **Historique** — journal unifié muscu et cardio, avec détail et volume.
- **Progrès** — récap hebdomadaire, records par exercice avec 1RM estimé (Epley),
  journal du poids de corps.
- **Modèles** — éditeur de modèles alimenté par une bibliothèque de 122 exercices
  classés par matériel, groupe musculaire et muscle principal.
- Interface en français, anglais et italien.

## Installation sur le téléphone

Servi en HTTPS, le fichier s'installe comme une application : icône dédiée, plein écran,
fonctionnement hors ligne.

- **Android (Chrome)** — menu ⋮ puis « Installer l'application ».
- **iOS** — obligatoirement depuis **Safari** : bouton Partager puis « Sur l'écran
  d'accueil ». L'invite n'apparaît pas d'elle-même, et l'installation depuis Chrome ou
  Firefox sur iPhone ne fonctionne pas.

Ouvert directement depuis le système de fichiers (`file://`), le service worker ne
s'enregistre pas : l'application fonctionne, mais sans mode hors ligne ni installation.

## Sauvegarde — à ne pas négliger

Le stockage du navigateur peut être vidé sans avertissement, **en particulier sur iOS où
le système efface les données d'une application web après quelques semaines
d'inactivité**. L'application affiche la date du dernier export et réclame une sauvegarde
au-delà de deux semaines. Onglet Modèles → Sauvegarde et transfert → Exporter JSON.

L'import propose deux modes : **fusion** (ajoute ce qui manque sans rien écraser) ou
**remplacement** (efface les données actuelles).

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'application entière : structure, styles, logique, dictionnaires |
| `sw.js` | Service worker, cache hors ligne du shell |
| `manifest.webmanifest` | Manifeste PWA, icônes incluses en base64 |
| `GUIDE.fr.md` · `GUIDE.en.md` · `GUIDE.it.md` | Guide d'utilisation et instructions pour une IA |
| `carnet_muscu_v1_archive.html` | Version 1, conservée pour archive |

La v2 reprend automatiquement les données de la v1 au premier lancement. Le fichier
d'archive garde son nom d'origine : l'application s'appelait « Carnet Muscu » à l'époque
de cette version.

## Droit d'auteur

Copyright © 2026 henri421. Tous droits réservés.

Le code est public pour que chacun puisse vérifier ce qu'il fait — en particulier
qu'aucune donnée d'entraînement ne part sur un serveur. Cette publication ne cède aucun
droit : la réutilisation, la modification et la redistribution ne sont pas autorisées.
Lire, exécuter l'application pour son propre usage et en garder une copie de sauvegarde
le sont. Voir [LICENSE](LICENSE).

### Polices

`index.html` embarque **Barlow** et **Barlow Condensed** (sous-ensemble latin), dessinées
par Jeremy Tribby, Copyright © 2017 The Barlow Project Authors
(<https://github.com/jpt/barlow>), distribuées sous **SIL Open Font License 1.1**
(<https://scripts.sil.org/OFL>). Elles sont incluses en base64 plutôt que chargées depuis
Google Fonts : l'application doit fonctionner hors ligne et n'émettre aucune requête vers
un tiers. La licence OFL de ces polices est indépendante du droit d'auteur ci-dessus, qui
ne porte que sur le code d'Atlas.
