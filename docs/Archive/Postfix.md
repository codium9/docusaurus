---
title: Postfix
sidebar_position: 7
---



### Afficher la mailqueue
```
mailq
```
ou
```
postqueue -p
```


### Purger la mailqueue
```
postsuper -d ALL <incoming|active|deferred>
```


### Forcer les envoie de mails
```
postqueue -f
```




