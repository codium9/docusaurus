---
title: Python
sidebar_position: 4
description: "Snippets Python : serveur HTTP rapide, écriture dans un fichier."
tags: [scripting, python]
type: memo
last_reviewed: 2026-12-11
---



### Créer un serveur HTTP en Python

Avec Python 2 : 

```bash
python -m SimpleHTTPServer port 
```

Avec Python 3 : 
```bash
python -m http.server port 
```

> Credit : Matt
> http://doc.callmematthi.eu

### Ecrire dans un fichier

```py
#!/usr/bin/python

text_file = open("/tmp/send.txt", "w")
text_file.write(strMsg)
text_file.close()
```
