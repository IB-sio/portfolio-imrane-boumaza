# Laboratoires systèmes, réseaux et sécurité

Synthèse des projets pédagogiques présentés dans le [portfolio](https://www.imraneboumaza.com/pages/realisations.html), en distinguant les réalisations et les pistes d'apprentissage. Ce document est une description technique, pas un export des configurations originales ni une nouvelle preuve de test.

## 1. MyCloud — Infrastructure multisite (BTS SIO 2)

**Contexte :** projet scolaire en binôme de 13 machines virtuelles sur Proxmox. Mon rôle portait principalement sur l'infrastructure hors téléphonie et postes clients.

**Architecture logique :** deux sites, pare-feu Stormshield et OPNsense, services d'annuaire, réseau de supervision, DMZ web HTTPS, zone base de données isolée et stockage de sauvegarde.

**Travaux :** segmentation et filtrage, AD/DNS/DHCP, services Linux, supervision Zabbix, sauvegardes automatisées avec cron, rsync et transferts SSH. Tests de restauration de la base, des fichiers web et d'une configuration de téléphonie.

**Difficulté documentée :** des sauvegardes planifiées ne s'exécutaient pas lorsque les VM étaient éteintes ; diagnostic à partir des dates de fichiers, des tâches cron et du temps de fonctionnement.

## 2. NetVision — Haute disponibilité Active Directory

**Contexte :** laboratoire VirtualBox avec deux contrôleurs Windows Server 2025 et un client Windows 11.

**Travaux :** AD DS, DNS, DHCP, relation de bascule DHCP, DFS, unités d'organisation, groupes et GPO.

**Validation documentée :** arrêt d'un contrôleur pour vérifier la continuité ; contrôles de l'application des stratégies et des services.

## 3. Ansible — Déploiement de NGINX et BIND9

**Contexte :** quatre serveurs Debian et un poste de contrôle, en TP.

**Travaux :** inventaire web/DNS, playbooks, templates Jinja2, vérification des configurations DNS et handler de redémarrage.

**Validation documentée :** consultation des sites, résolution DNS avec dig sur les deux serveurs, second lancement du playbook sans changement (changed=0).

## 4. Zabbix — Supervision de TechNova

**Contexte :** surveillance d'un serveur web Debian avec Zabbix 7.0.

**Travaux :** agent, collecte CPU/mémoire/disque, tableau de bord et disponibilité HTTP.

**Validation documentée :** simulation d'un arrêt Apache, détection de l'indisponibilité puis résolution après rétablissement du service.

## 5. Wazuh — Détection et réponse

**Contexte :** laboratoire scolaire isolé avec serveurs Windows et Debian.

**Travaux :** déploiement du SIEM et des agents, centralisation des événements, évaluation des configurations CIS, recherche de vulnérabilités, analyse des alertes et réponse active.

**Validation documentée :** détection d'un scénario d'attaque SSH simulé dans le laboratoire et vérification de la réponse active.

## 6. InfraTech — Docker

**Contexte :** évaluation pratique sous Debian 13.

**Travaux :** lancement d'un conteneur NGINX, publication du site, montage de fichiers, construction d'une image à l'aide d'un Dockerfile.

**Validation documentée :** accès HTTP vérifié avec curl.

## Suite

Les prochaines réalisations envisagées (non réalisées à ce jour) sont l'infrastructure décrite en code avec Terraform, l'automatisation des réseaux et un laboratoire cloud. Les configurations originales ne seront publiées qu'après vérification, anonymisation et contrôle des droits de publication. Les preuves et détails existants sont accessibles depuis les fiches de réalisations du portfolio.
