# AGENTS.md

Instructions pour les agents IA (Claude, Gemini, Codex, Copilot…) qui lisent ou modifient ce dépôt.

## Le projet

Wiki technique personnel (aide-mémoires d'administration système, scripting, conteneurs, sécurité, IaC), publié sur https://wiki.xscale.fr avec Docusaurus 3. Langue du contenu : français.

- Consulter le wiki sans cloner : https://wiki.xscale.fr/llms.txt (sommaire), https://wiki.xscale.fr/llms-full.txt (tout le contenu).
- Déploiement : GitHub Actions (`.github/workflows/deploy.yml`) à chaque push sur `main`, vers GitHub Pages.

## Structure

```text
docs/<Chapitre>/<Page>.md       pages du wiki, un dossier par chapitre
docs/<Chapitre>/_category_.json libellé et position du chapitre dans le menu
docs/Archive/                   pages obsolètes : ne pas enrichir, ne pas citer comme référence
docs/tags.yml                   liste fermée des tags autorisés
src/plugins/llms.js             génère llms.txt et llms-full.txt au build (exclut Archive)
```

Le menu (`sidebars.js`) est généré automatiquement depuis l'arborescence : ne rien y déclarer.

## Modèle de page

```yaml
---
title: LVM
sidebar_position: 5
description: "Une phrase qui dit ce que contient la page."   # guillemets si la phrase contient « : »
tags: [linux, stockage]        # uniquement des clés de docs/tags.yml
type: memo                     # memo | procedure | lexique | concept
last_reviewed: 2026-12-11      # date de dernière relecture du contenu
---
```

- Extension `.md` ; `.mdx` uniquement si la page utilise du JSX (onglets, composants, `import`). Les encadrés `:::note`, `:::tip`, `:::warning`, `:::danger` fonctionnent en `.md`.
- Titres de section à partir de `###` (le `title` sert de titre de page).
- Code toujours en blocs ```` ``` ````, jamais en blocs indentés de 4 espaces (non reconnus par Docusaurus 3, rendus comme du texte).
- Chaque bloc de code indique son langage : `bash`, `powershell`, `batch`, `python`, `perl`, `hcl`, `yaml`, `json`, `ini`, `systemd`, ou `text` pour une sortie de commande ou un contenu sans coloration.
- Un langage absent du jeu Prism par défaut doit être ajouté à `prism.additionalLanguages` dans `docusaurus.config.js`.

## Règles

- Un nouveau tag doit d'abord être ajouté à `docs/tags.yml` : sinon le build échoue (`onInlineTags: 'throw'`).
- Nouveau dossier dans `docs/` : créer son `_category_.json` (`{ "label": "X", "position": N }`) et éviter les positions en double. Vérification : `python3 .claude/skills/wiki-structure/scripts/sync_structure.py docs`.
- Fins de ligne Unix (LF) uniquement, imposées par `.gitattributes`.
- Déplacer une page change son URL : vérifier les liens qui pointent vers elle.
- Archiver une page = la déplacer dans `docs/Archive/` (pas de suppression sans accord).
- Avant de proposer un changement : `npm run build` doit réussir (les liens cassés font échouer le build).
