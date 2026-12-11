---
title: Registry
sidebar_position: 2
description: "Authentifier Docker sur une registry : token base64 dans ~/.docker/config.json."
tags: [conteneurs, docker]
type: memo
last_reviewed: 2026-12-11
---

### Paramétrage docker registry
#### Générer un token b64
```bash
read -p "Utilisateur : " user && read -sp "Mot de passe / Token : " pass && echo && echo -n "$user:$pass" | base64 && unset user pass
```

#### Renseigner le token dans le fichier `.docker/config.json`
```json
{
  "auths": {
    "https://docker-registry.example.com": {
      "auth": "TOKEN_B64"
    }
  }
}