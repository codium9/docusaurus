---
title: Curl
sidebar_position: 1
description: Répondre automatiquement « yes » à un script lancé via curl.
tags: [scripting, curl]
type: memo
last_reviewed: 2026-12-11
---

### Passage du "yes" lors de l'exécution d'un shell
```bash
sh -c "$(curl -fsSL https://starship.rs/install.sh)" -y -f
```

Valider que ca fonctionne avec d'autres outils que curl
