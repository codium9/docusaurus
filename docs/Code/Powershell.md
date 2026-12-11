---
title: Powershell
sidebar_position: 3
description: "Gérer les variables d'environnement en PowerShell : ajout, remplacement, suppression."
tags: [scripting, powershell, windows]
type: memo
last_reviewed: 2026-12-11
---

### Variable d'environnement

#### Remplacer et/ou supprimer une variable d'environnement
```powershell
    $actualpath = $Env:Path
    $newpath = $path.replace("C:\WINDOWS\System32\OpenSSH\;","")
    $env:Path = $newpath
```

#### Ajouter une variable d'environnement
```powershell
    $actualpath = $Env:Path
    $addPath = 'C:\Program Files\Oracle\VirtualBox'
    $env:Path += ";$addpath"
```
