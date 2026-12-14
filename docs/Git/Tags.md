---
title: Tags
sidebar_position: 1
description: Supprimer en masse les tags Git locaux et distants.
tags: [git]
type: memo
last_reviewed: 2026-12-11
---


### Gérer les Tags d'un dépôt git
#### Supprimer tous les Tags "remote"

```bash
git tag | xargs -L 1 | xargs git push origin --delete
```

#### Supprimer tous les Tags "locaux"

```bash
git tag | xargs -L 1 | xargs git tag --delete
```
