---
title: Init
sidebar_position: 4
description: "systemd : lister les services et créer une unité de service (RedHat/CentOS)."
tags: [linux, systemd]
type: memo
last_reviewed: 2026-12-11
---


### Afficher les services systemd
```bash
systemctl list-dependencies
```

### Créer un service (RedHat/Centos)
```bash
vim /etc/systemd/system/gammu.service
```
```systemd
	# Systemd unit file for Gammu
	[Unit]
	Description=Gammu SMS
	After=network.target
	
	[Service]
	Type=forking
	
	ExecStart=/etc/init.d/gammu-smsd-init start
	ExecStop=/etc/init.d/gammu-smsd-init stop
	
	User=gammu
	Group=gammu
	
	[Install]
	WantedBy=multi-user.target
```

Activation du service
 ```bash
 systemctl start gammu.service
 ```
 ```bash
 systemctl enable gammu.service
 ```




