---
title: Firewall
sidebar_position: 3
description: "firewalld : état, services actifs, ajout d'un service dans la zone public."
tags: [linux, reseau, securite]
type: memo
last_reviewed: 2026-12-11
---


### Etat Firewall
```bash
firewall-cmd --state
```

### Liste des services actifs
```bash
firewall-cmd --list-services
```

### Ajouter un service (zone public)
```bash
firewall-cmd --zone=public --permanent --add-service=http
```
puis
```bash
systemctl restart firewalld.service
```

