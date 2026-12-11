# MEMORY

## Contexte et objectif
Wiki technique personnel Docusaurus 3 (https://wiki.xscale.fr, dépôt codium9/docusaurus, déployé par GitHub Actions sur GitHub Pages).
Objectif : base de connaissance structurée, consultable par un humain et par des IA (Claude, Gemini…).
Conventions détaillées : voir AGENTS.md (versionné, commun à toutes les IA).

## Architecture et décisions
- 2026-12-11 : chapitres gardés : Code, Docker, Git, Kubernetes, Linux, Microsoft, Security, Terraform. AWS et Middleware déplacés dans docs/Archive/ (pages renumérotées, préfixe AWS_).
- 2026-12-11 : en-tête commun (description, tags, type, last_reviewed) sur les 21 pages gardées ; last_reviewed = date du tri, pas une relecture de contenu.
- 2026-12-11 : tags en liste fermée docs/tags.yml + onInlineTags: 'throw' (cohérence humains/IA).
- 2026-12-11 : langage sur tous les blocs de code + prism.additionalLanguages (bash, batch, hcl, ini, perl, powershell, systemd) : Docusaurus 3 ne les charge pas par défaut.
- 2026-12-11 : plugin local src/plugins/llms.js (postBuild) → build/llms.txt et build/llms-full.txt, ordre de la sidebar, Archive exclue. Choisi plutôt qu'une dépendance externe.
- 2026-12-11 : AGENTS.md versionné pour toutes les IA ; CLAUDE.md (importe AGENTS.md et MEMORY.md).
- 2026-12-11 : exception à la règle utilisateur, propre à ce projet : CLAUDE.md, MEMORY.md et .claude/ sont versionnés (ne pas les ajouter au .gitignore).
- 2026-12-11 : pages renommées de .mdx en .md (aucun JSX utilisé ; meilleure compatibilité Obsidian / Basic Memory / outils ; URLs inchangées). .mdx réservé aux pages avec JSX.
- Skills sauvegardés dans le dépôt privé codium9/skills (perso/ et etagere/), recopie manuelle.

## État actuel et points en suspens
- Rien n'est commité : l'utilisateur gère git.
- À faire : faire évoluer le skill wiki-structure pour vérifier les nouvelles conventions (frontmatter, tags, langage des blocs).
- L'utilisateur évalue Basic Memory (MCP) de son côté. Proposés et en attente : carte mentale générée (Mermaid) + skill de capture « note ça ».
- Idées non lancées : regroupement des chapitres par domaines, redirections, rétroliens, contenu obsolète à revoir.

## Conventions et pièges connus
- Fichiers CRLF mélangés : toute édition doit conserver les fins de ligne du fichier.
- YAML : une description contenant « : » doit être entre guillemets ; idem pour les descriptions de tags.yml contenant une virgule (mapping en ligne).
- Un dossier ne contenant qu'une page homonyme (Terraform/Terraform) devient un item "doc" dans la sidebar, pas une catégorie.
- ugrep (alias grep) ne trouve rien dans les gros HTML minifiés de build/ : utiliser python pour vérifier le rendu.
