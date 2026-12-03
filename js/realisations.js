/* Stocke les réalisations et gère leurs filtres et fenêtres de détail. */
/* ===== DONNÉES : DUPLIQUER UN OBJET POUR AJOUTER UN PROJET ===== */
const projets = [
    {
        "id": "mycloud-ludik-serious",
        "title": "MyCloud × Ludik&Serious · Infrastructure multisite sur Proxmox",
        "period": "BTS 2 · 2026-2027",
        "categories": [
            "Réseau",
            "Systèmes",
            "Sécurité"
        ],
        "summary": "Infrastructure de deux sites sur 13 VM Proxmox : pare-feu Stormshield et OPNsense, Active Directory, intranet, mail, téléphonie, NAS, site web HTTPS en DMZ, supervision Zabbix et sauvegardes croisées.",
        "technologies": [
            "Proxmox",
            "Stormshield",
            "OPNsense",
            "Windows Server",
            "Debian",
            "Apache",
            "MariaDB",
            "Postfix",
            "Dovecot",
            "Asterisk",
            "Nextcloud",
            "Zabbix",
            "cron",
            "rsync",
            "SSH/SCP"
        ],
        "context": "TP de deuxième année de BTS SIO, en collaboration SISR et SLAM, réalisé en binôme (équipe SUPERCELL) : maquette de l’infrastructure de MyCloud pour son client Ludik&Serious, répartie entre le siège de Pau et le datacenter de Bayonne. Commencé au lycée, poursuivi à distance.",
        "objective": "Mettre en place une infrastructure multisite fonctionnelle sur Proxmox, protéger ses données par des sauvegardes automatisées, tester leur restauration et documenter l’ensemble.",
        "steps": [
            "Répartition des rôles : mon binôme sur la téléphonie et les postes clients, moi sur le reste de l’infrastructure.",
            "Création des 13 machines virtuelles sur Proxmox et des ponts réseau de chaque zone.",
            "Configuration des pare-feu Stormshield et OPNsense en refus par défaut, avec NAT et redirections de ports.",
            "Services de Pau : Active Directory, DNS et DHCP, intranet Apache, PHP et MariaDB, messagerie Postfix et Dovecot, messagerie instantanée Prosody (XMPP) et NAS Nextcloud.",
            "Serveur web du client en DMZ (Apache, PHP 8.4) passé en HTTPS, relié à une base MariaDB isolée dans la zone BDD.",
            "Supervision Zabbix 7.0 du site et de la base (ports 80 et 3306), avec alerte en cas de panne.",
            "Sauvegardes de nuit avec cron : base Ludik exportée à 0 h 30 (mariadb-dump) puis envoyée au NAS de Pau à 1 h, configuration Asterisk archivée à 2 h (tar), données Nextcloud copiées à 3 h (rsync), ainsi que les fichiers du site.",
            "Transferts sécurisés par SCP/SSH, avec des clés ed25519, sur le port 2222.",
            "Sauvegardes croisées entre Pau et Bayonne, et coffre de sauvegarde MC-BKP-BAY avec un disque dédié de 50 Go.",
            "Tests de restauration : base Ludik restaurée dans une base de test et données vérifiées, fichiers du site extraits et vérifiés, configuration Asterisk restaurée et vérifiée.",
            "Suivi du projet sur un tableau Kanban, schéma réseau au format A4 et documentation technique."
        ],
        "difficulty": [
            "Les sauvegardes de nuit n’arrivaient pas : le 25 novembre, ludik.sql datait encore du 14. ls -l a montré la date du fichier, crontab -l que la tâche existait, et uptime que la VM n’était allumée que depuis 45 minutes. Les VM étaient éteintes la nuit. J’ai relancé les sauvegardes à la main puis laissé les VM allumées : la nuit suivante, le fichier était daté de 01:00. Une tâche planifiée qui existe ne prouve pas qu’elle s’exécute : il faut vérifier la date des fichiers produits.",
            "Une règle « pass all » placée en tête du pare-feu Stormshield court-circuitait toutes les autres règles : il a fallu la retirer pour revenir au refus par défaut.",
            "Après le passage de la carte WAN d’OPNsense en E1000, l’option « Block private networks » s’était recochée et bloquait le réseau de la salle : je l’ai décochée.",
            "Le réseau du lycée ne donnait Internet qu’aux adresses DHCP : les serveurs ont été installés en les branchant temporairement sur vmbr0.",
            "Pendant l’installation web de Zabbix, la vérification « System locale » échouait : j’ai installé le paquet locales, ajouté en_US.UTF-8 dans /etc/locale.gen, lancé locale-gen puis redémarré Apache."
        ],
        "contribution": "J’ai pris en charge l’infrastructure hors téléphonie et postes clients, dont toute la chaîne de sauvegarde et de restauration. J’ai testé la restauration des données ; la reconstruction complète d’un serveur et la restauration complète d’une VM n’ont pas été testées. La documentation date du 19 novembre : le passage du site en HTTPS et la sauvegarde des fichiers du site ont été ajoutés le 26 novembre.",
        "improvements": [
            "Sauvegardes complètes des machines virtuelles avec vzdump, l’outil de sauvegarde de Proxmox.",
            "Tests réguliers de restauration complète d’une machine virtuelle."
        ],
        "skills": [
            1,
            4,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/mycloud.pdf",
        "group": "Systèmes & services",
        "architecture": [
            "Pau, le siège (192.168.10.0/24) : pare-feu Stormshield (MC-FW-PAU), Active Directory, DNS et DHCP (MC-AD-PAU), intranet, mail et chat (MC-SRV-PAU), téléphonie Asterisk (MC-TEL-PAU), NAS Nextcloud (MC-NAS-PAU) et deux postes Windows 11 joints au domaine.",
            "Bayonne, le datacenter : pare-feu OPNsense (MC-FW-BAY) et trois zones isolées. LAN 192.168.20.0/24 : supervision Zabbix, coffre de sauvegardes et poste des techniciens. DMZ 192.168.30.0/24 : serveur web de Ludik&Serious en HTTPS. BDD 192.168.40.0/24 : base MariaDB.",
            "Segmentation par ponts Proxmox, un par zone, sans VLAN : les pare-feu filtrent entre les zones, en refus par défaut.",
            "DNS : zone mycloud.local sur l’Active Directory à Pau, Unbound intégré à OPNsense à Bayonne. DHCP : Active Directory à Pau, OPNsense à Bayonne.",
            "NAT pour l’accès à Internet, et redirections de ports : 80 et 443 pour le site, 2222 vers SSH pour les sauvegardes entre les sites."
        ],
        "mediaTitle": "Schémas et captures",
        "media": [
            {
                "src": "../assets/img/realisations/mycloud-schema-reseau.webp",
                "alt": "Schéma réseau MyCloud : sites de Pau et de Bayonne"
            },
            {
                "src": "../assets/img/realisations/mycloud-schema-flux.webp",
                "alt": "Schéma réseau MyCloud, page 2"
            }
        ],
        "docs": [
            {
                "href": "../assets/docs/realisations/mycloud-documentation.pdf",
                "label": "Ouvrir la documentation technique (PDF)"
            },
            {
                "href": "../assets/docs/realisations/mycloud-schema-reseau.pdf",
                "label": "Ouvrir le schéma réseau (PDF)"
            }
        ],
        "docNote": "Les mots de passe de la maquette sont masqués dans la documentation publiée."
    },
    {
        "id": "ha-active-directory",
        "title": "NetVision · Haute disponibilité AD",
        "categories": [
            "Systèmes",
            "Réseau"
        ],
        "summary": "Deux contrôleurs de domaine et des services d’infrastructure.",
        "technologies": [
            "Windows Server 2025",
            "Active Directory",
            "DNS",
            "DHCP",
            "DFS",
            "GPO",
            "VirtualBox"
        ],
        "context": "TP sous VirtualBox : SRV-DC1 et SRV-DC2, client Windows 11 et domaine netvision.lan.",
        "objective": "Étudier la continuité de service avec deux contrôleurs de domaine.",
        "steps": [
            "Partage et organisation des données avec DFS-N / DFS-R",
            "Tests d’arrêt d’un contrôleur et de continuité des services",
            "OU Héros, utilisateurs, groupes et lecteurs réseau",
            "GPO de restriction de l’heure ; vérification avec gpupdate et gpresult",
            "Configuration des plages DHCP, réservations et paramètres de passerelle et DNS.",
            "Relation de bascule FO-NETVISION"
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "Mise en place des services AD, DNS, DHCP, DFS et GPO sur deux contrôleurs ; continuité vérifiée en arrêtant un DC.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/ha-active-directory.pdf",
        "group": "Systèmes & services"
    },
    {
        "id": "dns-bind9",
        "title": "DNS BIND9 & serveur web Apache",
        "categories": [
            "Réseau",
            "Systèmes"
        ],
        "summary": "Résolution de noms, zone inversée et validation depuis Windows.",
        "technologies": [
            "BIND9",
            "Debian",
            "Apache",
            "Windows 11"
        ],
        "context": "Infrastructure webinnovBI.lan : serveur DNS Debian/BIND9 et serveur Apache séparé.",
        "objective": "Associer des noms aux services et vérifier les résolutions DNS.",
        "steps": [
            "Création des zones directe et inversée",
            "Enregistrements DNS pour les services, dont www et ftp.",
            "Installation du serveur web Apache",
            "Tests depuis le client Windows 11"
        ],
        "difficulty": "Le serveur web utilisait le mauvais DNS. J’ai corrigé sa configuration pour interroger le serveur DNS du TP.",
        "skills": [
            1,
            2,
            5
        ],
        "contribution": "J’ai créé des zones directes et inverses, des enregistrements A/PTR et des VirtualHosts Apache, puis vérifié les réponses DNS et l’accès aux sites.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/dns-bind9.pdf",
        "group": "Systèmes & services"
    },
    {
        "id": "nextcloud-ldap",
        "title": "Nextcloud & Active Directory",
        "categories": [
            "Systèmes",
            "Web"
        ],
        "summary": "Connecter un service de fichiers à l’annuaire de l’organisation.",
        "technologies": [
            "Nextcloud",
            "LDAP",
            "Debian",
            "Active Directory"
        ],
        "context": "Projet d’intégration entre un serveur Debian et un serveur Windows.",
        "objective": "Relier Nextcloud à Active Directory via LDAP.",
        "steps": [
            "Service Nextcloud sur Debian",
            "Annuaire Active Directory sur Windows",
            "Connexion LDAP entre les deux environnements",
            "Connexion testée avec un utilisateur du domaine Active Directory."
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "J’ai installé et configuré Nextcloud sous Linux et travaillé sur l’accès web, le stockage et la résolution des problèmes du service.",
        "pdf": "nextcloud-ldap-notes.pdf",
        "pdfExpected": "assets/docs/realisations/nextcloud-ldap.pdf",
        "group": "Systèmes & services",
        "pdfLabel": "Ouvrir la documentation PDF"
    },
    {
        "id": "nas-lycee",
        "title": "NAS personnel · OpenMediaVault",
        "categories": [
            "Systèmes",
            "Réseau"
        ],
        "technologies": [
            "OpenMediaVault",
            "NAS",
            "SSD",
            "HDD"
        ],
        "summary": "Installer OpenMediaVault à la maison et y stocker mes fichiers sur un HDD, avec un SSD pour la rapidité du serveur.",
        "context": "Projet personnel : un serveur de stockage utilisé à la maison.",
        "objective": "Installer OpenMediaVault à la maison et y stocker mes fichiers sur un HDD, avec un SSD pour la rapidité du serveur.",
        "steps": [
            "Installation et configuration d’OpenMediaVault.",
            "Deux disques aux rôles distincts : SSD pour la rapidité du serveur et HDD pour le stockage des fichiers."
        ],
        "difficulty": "",
        "skills": [
            4,
            5
        ],
        "contribution": "Installer OpenMediaVault à la maison et y stocker mes fichiers sur un HDD, avec un SSD pour la rapidité du serveur.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/nas-lycee.pdf",
        "group": "Systèmes & services"
    },
    {
        "id": "samba-debian",
        "title": "Samba · Partages sous Debian",
        "categories": [
            "Systèmes",
            "Réseau"
        ],
        "technologies": [
            "Debian",
            "Samba",
            "SMB"
        ],
        "summary": "Partages de fichiers avec Samba sur Debian.",
        "context": "Travaux pratiques",
        "objective": "Partages de fichiers avec Samba sur Debian.",
        "steps": [
            "Debian",
            "Samba",
            "SMB"
        ],
        "contribution": "Partages de fichiers avec Samba sur Debian.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/samba-debian.pdf",
        "status": "Travaux pratiques",
        "group": "Systèmes & services"
    },
    {
        "id": "fedora",
        "title": "Fedora · Administration personnelle",
        "categories": [
            "Systèmes"
        ],
        "technologies": [
            "Fedora",
            "Linux",
            "Waydroid",
            "Bash"
        ],
        "summary": "Administrer mon environnement Linux et diagnostiquer le matériel de mon ordinateur.",
        "context": "Projet personnel à la maison.",
        "objective": "Administrer mon environnement Linux et diagnostiquer le matériel de mon ordinateur.",
        "steps": [
            "Paquets, services, permissions et fichiers de configuration",
            "Waydroid, diagnostic RAM/SSD et températures avec dmidecode, nvme et sensors"
        ],
        "contribution": "Administrer mon environnement Linux et diagnostiquer le matériel de mon ordinateur.",
        "difficulty": "Waydroid refusait de lancer son téléchargement (message « You must provide 'System OTA' and 'Vendor OTA' URLs ») : j'ai renseigné les URL OTA système et fournisseur, et le téléchargement a démarré.",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/fedora.pdf",
        "status": "Travaux pratiques",
        "group": "Systèmes & services"
    },
    {
        "id": "zabbix",
        "title": "Zabbix · Supervision de TechNova",
        "categories": [
            "Systèmes",
            "Réseau"
        ],
        "summary": "Superviser un serveur web Debian avec Zabbix 7.0 : ressources, disponibilité du site, alertes, tableau de bord et incident simulé.",
        "technologies": [
            "Zabbix 7.0",
            "Debian",
            "Apache",
            "stress-ng"
        ],
        "context": "TP de supervision pour la PME fictive TechNova : un serveur Zabbix surveille le serveur web SRV-WEB.",
        "objective": "Collecter les indicateurs du serveur, détecter les pannes du site et alerter avant qu’un problème n’affecte les utilisateurs.",
        "steps": [
            "Installation et configuration de l’agent Zabbix sur SRV-WEB (port 10050), avec démarrage automatique.",
            "Ajout de l’hôte dans le groupe TechNova avec le modèle Linux by Zabbix agent, puis vérification de la collecte : disponibilité, processeur, mémoire et stockage.",
            "Scénario web qui contrôle la page d’accueil chaque minute (code HTTP 200 attendu) et déclencheur « site HTTP indisponible ».",
            "Seuil processeur fixé à 80 % pendant 5 minutes ; un test de charge avec stress-ng a porté le processeur à 91,15 %.",
            "Seuil disque à 85 % d’espace utilisé : un fichier temporaire a porté le disque à 89,45 % et l’alerte s’est déclenchée. Seuil critique abaissé à 70 % pour la démonstration, avec la gravité Disaster.",
            "Tableau de bord « Supervision TechNova » : disponibilité, processeur, mémoire, incidents en cours et état HTTP."
        ],
        "difficulty": "",
        "contribution": "J’ai réalisé l’ensemble du TP, de l’installation de l’agent au tableau de bord, et documenté chaque étape avec mes captures.",
        "skills": [
            1,
            2,
            5
        ],
        "pdf": "",
        "pdfExpected": "",
        "group": "Systèmes & services",
        "period": "BTS 2 · 2026-2027",
        "results": [
            "Incident simulé : arrêt d’Apache sur SRV-WEB. Zabbix a détecté l’indisponibilité du site alors que l’agent restait joignable.",
            "Après le redémarrage d’Apache, l’alerte est passée de PROBLEM à RESOLVED : service revenu à OK trois minutes après la détection.",
            "Alertes disque à 70 % et 85 % détectées. Pour le processeur, la surcharge a été mesurée, mais l’alerte déclenchée après 5 minutes reste à capturer."
        ],
        "mediaTitle": "Schémas et captures",
        "media": [
            {
                "src": "../assets/img/realisations/zabbix-tableau-de-bord.webp",
                "alt": "Tableau de bord Supervision TechNova"
            },
            {
                "src": "../assets/img/realisations/zabbix-charge-processeur.webp",
                "alt": "Charge processeur mesurée à 91,15 %"
            },
            {
                "src": "../assets/img/realisations/zabbix-alerte-disque.webp",
                "alt": "Alerte disque détectée"
            },
            {
                "src": "../assets/img/realisations/zabbix-agent-port-10050.webp",
                "alt": "Agent Zabbix actif à l’écoute sur le port 10050"
            },
            {
                "src": "../assets/img/realisations/zabbix-incident-http.webp",
                "alt": "Incident HTTP détecté après l’arrêt d’Apache"
            },
            {
                "src": "../assets/img/realisations/zabbix-incident-resolu.webp",
                "alt": "Incident résolu après le redémarrage d’Apache"
            }
        ],
        "docs": [
            {
                "href": "../assets/docs/realisations/zabbix-technova.pdf",
                "label": "Ouvrir le compte rendu Zabbix (PDF)"
            }
        ]
    },
    {
        "id": "ansible",
        "title": "Ansible · Déploiement automatisé de NGINX et de BIND9",
        "period": "BTS 2 · 2026-2027",
        "categories": [
            "Systèmes"
        ],
        "summary": "Automatiser le déploiement de serveurs web NGINX et de deux serveurs DNS BIND9 sur Debian.",
        "technologies": [
            "Ansible",
            "Jinja2",
            "Debian 13",
            "NGINX",
            "BIND9",
            "VirtualBox"
        ],
        "context": "Deux TP d’automatisation en deuxième année : un poste de contrôle Ansible pilote quatre serveurs Debian, deux serveurs web et deux serveurs DNS, sous VirtualBox.",
        "objective": "Remplacer une installation manuelle par un déploiement automatisé et reproductible.",
        "steps": [
            "Préparation des serveurs : SSH, sudo, Python et clé SSH pour une connexion sans mot de passe.",
            "Inventaire en deux groupes, web et dns, et commandes ad hoc : ping, hostname, df et installation de paquets.",
            "TP 1 : playbook de déploiement de NGINX sur deux serveurs web, vérifié dans le navigateur.",
            "TP 2 : playbook de déploiement de BIND9 sur deux serveurs DNS, avec des templates Jinja2 qui lisent les adresses dans l’inventaire, des contrôles named-checkconf et named-checkzone, et un handler qui redémarre le service named.",
            "Tests DNS avec dig : les noms de la zone entreprise.local renvoient les bonnes adresses sur les deux serveurs.",
            "Idempotence vérifiée : un second lancement du playbook affiche changed=0."
        ],
        "difficulty": [
            "« sudo: not found » puis « sio is not in the sudoers file » : sudo a été installé et l’utilisateur ajouté au groupe sudo avec usermod -aG sudo sio.",
            "« Host key verification failed » : j’ai ajouté les empreintes des serveurs dans known_hosts avec ssh-keyscan."
        ],
        "contribution": "J’ai réalisé les deux TP : préparation des serveurs, inventaire, playbooks, tests DNS et vérification de l’idempotence.",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "",
        "group": "Systèmes & services"
    },
    {
        "id": "docker-infratech",
        "title": "Docker · Conteneurs pour InfraTech",
        "period": "BTS 2 · 2026-2027",
        "categories": [
            "Systèmes",
            "Web"
        ],
        "summary": "Publier un site dans un conteneur NGINX et construire une image personnalisée avec un Dockerfile, sur Debian 13.",
        "technologies": [
            "Docker",
            "NGINX",
            "Debian 13",
            "Dockerfile"
        ],
        "context": "Évaluation du 16 novembre 2026 pour l’entreprise fictive InfraTech, sur une machine virtuelle Debian 13 en ligne de commande.",
        "objective": "Utiliser Docker pour publier un site web et créer ses propres images.",
        "steps": [
            "Installation de Docker.",
            "Déploiement d’un conteneur NGINX nommé intratech-web, publié sur le port 8080.",
            "Montage du dossier du site (bind mount) : la page se modifie sans recréer le conteneur.",
            "Vérification du fonctionnement avec curl.",
            "Construction d’une image personnalisée avec un Dockerfile.",
            "Gestion des images et des conteneurs avec les commandes Docker (ps, images, inspect, exec)."
        ],
        "difficulty": [
            "L’installation de Docker échouait avec une erreur 404 Not Found : j’ai actualisé la liste des paquets avec apt update puis relancé l’installation.",
            "La construction de l’image échouait car j’avais oublié le contexte de construction : j’ai corrigé la commande en docker build -t intratech-web-modifiee:v1 ."
        ],
        "contribution": "J’ai réalisé ces étapes sur ma machine virtuelle. Les parties du sujet sur Docker Hub, l’image Debian 13 et Redis ne sont pas présentées ici.",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "",
        "group": "Systèmes & services"
    },
    {
        "id": "android-tv-adb",
        "title": "Administration et optimisation d’un équipement Android TV via ADB",
        "period": "Projet personnel · novembre 2026",
        "categories": [
            "Systèmes",
            "Réseau",
            "Maintenance"
        ],
        "summary": "Administrer à distance un décodeur Android 10 avec ADB et PowerShell : inventaire, sauvegarde, nettoyage réversible et réglages, sans modifier le firmware.",
        "technologies": [
            "ADB",
            "PowerShell",
            "Android 10",
            "Windows",
            "VLC",
            "FLauncher"
        ],
        "context": "Projet personnel sur un décodeur Android TV KH3 de mon foyer (Android 10, 2 Go de RAM), administré à distance depuis un PC Windows du même réseau local.",
        "objective": "Rendre l’équipement plus fluide et plus simple à utiliser sans modifier le firmware, en procédant comme sur un poste d’un parc : inventaire, sauvegarde, modifications réversibles et vérification.",
        "architecture": [
            "PC Windows : ADB (platform-tools) et scripts PowerShell.",
            "Réseau local : ADB sur TCP 5555, port vérifié avec Test-NetConnection.",
            "Décodeur KH3 : Android 10, architecture armeabi-v7a, écran 1280 × 720."
        ],
        "steps": [
            "Connexion ADB à distance depuis Windows (adb connect), après un test du port 5555.",
            "Inventaire : version d’Android, modèle, processeur, packages installés et désactivés, stockage (8,9 Go disponibles sur 12 Go) et mémoire.",
            "Sauvegarde de l’état initial avant modification : applications, réglages globaux et mémoire exportés par un script PowerShell.",
            "Désactivation réversible de 14 applications préinstallées inutiles (pm disable-user), avec un script qui contrôle chaque résultat et garde la liste des packages modifiés.",
            "Animations système réduites à 0,25×.",
            "Date et heure corrigées : fuseau Europe/Paris et synchronisation automatique réactivée.",
            "Installation de VLC via ADB ; installation et test d’OpenIPTV avec des playlists M3U transférées depuis le PC.",
            "FLauncher défini comme interface d’accueil, vérifié avec resolve-activity.",
            "Test du DNS privé AdGuard (DNS over TLS).",
            "Diagnostic de compatibilité des applications YouTube et Netflix."
        ],
        "difficulty": [
            "La commande date -s était refusée, car le shell ADB n’a pas les droits root : j’ai réglé le fuseau Europe/Paris et réactivé la synchronisation automatique, puis comparé l’heure Android à celle du PC.",
            "Avec le DNS privé, ping google.com échouait alors que ping 1.1.1.1 répondait : seule la résolution DNS posait problème. Après vérification et redémarrage, la résolution fonctionnait avec AdGuard.",
            "La commande d’optimisation bg-dexopt-job renvoyait une erreur NullPointerException sur ce firmware : je ne l’ai pas forcée."
        ],
        "results": [
            "14 applications désactivées, état disabled-user confirmé pour chacune.",
            "Animations à 0,25× et FLauncher confirmés par les commandes de vérification.",
            "Heure correcte et résolution DNS fonctionnelle avec AdGuard.",
            "VLC installé ; playlists M3U lues partiellement ; YouTube fonctionne depuis Chrome.",
            "525 Mo de mémoire libre mesurés après redémarrage, contre 81 à 139 Mo pendant les manipulations."
        ],
        "limits": [
            "Le firmware d’origine est conservé : pas d’accès root ni de migration du système.",
            "Les applications YouTube et Netflix pour Android TV présentent des limites de compatibilité sur cet équipement.",
            "La lecture des playlists M3U n’est que partielle.",
            "Seuls des flux publics ou autorisés ont été utilisés ; aucune donnée d’abonnement n’est publiée."
        ],
        "contribution": "Projet personnel réalisé seul : diagnostic, scripts PowerShell, réglages et vérifications.",
        "skills": [
            1,
            2,
            6
        ],
        "pdf": "",
        "pdfExpected": "",
        "docs": [
            {
                "href": "../assets/docs/realisations/android-tv-adb.pdf",
                "label": "Ouvrir la fiche technique (PDF)"
            }
        ],
        "docNote": "Les adresses IP, comptes et abonnements sont retirés de la fiche.",
        "group": "Systèmes & services"
    },
    {
        "id": "infrastructure-domaine",
        "title": "Infrastructure Windows/Linux · TP01",
        "categories": [
            "Réseau",
            "Systèmes"
        ],
        "summary": "Relier un routeur Debian, un domaine Active Directory et un client Windows 11.",
        "technologies": [
            "Debian 13",
            "Windows Server 2025",
            "Active Directory",
            "Windows 11",
            "NAT",
            "iptables"
        ],
        "context": "TP01 : infrastructure pédagogique composée de plusieurs machines Linux et Windows.",
        "objective": "Relier un routeur Debian, un domaine Active Directory et un client Windows 11.",
        "steps": [
            "Installation d’un serveur Debian 13 de base.",
            "Configuration d’un routeur Debian à deux interfaces et activation du routage.",
            "Windows Server 2025 en contrôleur de domaine ; client Windows 11 joint au domaine.",
            "Accès de chaque machine au réseau de la salle et à Internet."
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "Relier un routeur Debian, un domaine Active Directory et un client Windows 11.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/infrastructure-domaine.pdf",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "ap-fruit",
        "title": "AP FRUIT · Équipe Mangue",
        "categories": [
            "Réseau",
            "Sécurité",
            "Systèmes"
        ],
        "summary": "Deux pare-feu pfSense en cascade, une DMZ publiée par NAT et un LAN privé avec DNS BIND, sur Proxmox.",
        "technologies": [
            "pfSense",
            "Proxmox",
            "DMZ",
            "NAT",
            "BIND",
            "Windows 11"
        ],
        "context": "Projet noté d’ateliers professionnels, réalisé en binôme (équipe Mangue) du 24 septembre au 8 octobre 2026 sur Proxmox : cinq machines virtuelles réparties entre le réseau de la salle, une DMZ et un LAN.",
        "objective": "Séparer les réseaux et publier des services en contrôlant leurs communications.",
        "steps": [
            "Câblage virtuel Proxmox : deux cartes par pfSense, une par serveur, sur les réseaux Fmanguedmz et Fmanguelan.",
            "Configuration des deux pfSense : adresses, DNS Resolver en mode forwarding et double NAT sortant (le LAN est traduit en 10.3.3.200, puis en 172.31.4.96).",
            "Serveur public Debian 13 : Apache, OpenSSH et vsftpd en mode passif (ports 40000 à 40100) ; page et photo déposées par FTP depuis le poste développeur.",
            "Serveur privé : site métier limité au LAN par Apache (Require ip) et DNS BIND faisant autorité pour mangue.local et mangue.lan, les autres requêtes étant transmises au pare-feu.",
            "Publication HTTP du site public par redirection de port sur pfEXT, sans exposer SSH, FTP ni l’administration.",
            "Filtrage final par source et par port sur les deux pare-feu, suppression de la règle Default allow LAN et blocage journalisé du reste.",
            "Bonus : proxy Squid et filtre SquidGuard pour bloquer reddit.com."
        ],
        "difficulty": [
            "La VM 2261 avait hérité de quatre interfaces mal affectées : j’ai gardé deux cartes par pfSense et une par serveur, en vérifiant les adresses MAC.",
            "« No route to host » : le poste et le pfSense interne n’étaient pas sur les bons réseaux Proxmox. J’ai replacé la VM 2265 sur Fmanguelan et le WAN de pfINT sur Fmanguedmz.",
            "Les adresses IP répondaient mais pas les noms : j’ai vérifié resolv.conf, le DNS amont et le forwarding.",
            "FTP connecté sans listing : j’ai vérifié les ports passifs 40000 à 40100 et les droits du dossier web."
        ],
        "skills": [
            1,
            4,
            5
        ],
        "contribution": "J’ai réalisé la configuration technique et les essais de l’infrastructure dans le cadre du binôme Mangue.",
        "pdf": "ap-fruit.pdf",
        "pdfExpected": "assets/docs/realisations/ap-fruit.pdf",
        "group": "Réseaux & cybersécurité",
        "documentNote": "Les fichiers de configuration présentés sont des exemples réécrits à partir de mes notes de TP. Le bonus SquidGuard n’est pas présenté comme validé.",
        "period": "BTS 2 · 2026-2027",
        "architecture": [
            "Réseau de la salle (172.31.0.0/21) → pfSense externe pfEXTmangue : WAN 172.31.4.96, DMZ 10.3.3.1/8.",
            "DMZ 10.0.0.0/8 : serveur public swebmangue 10.3.3.100 (Apache, SSH, vsftpd).",
            "pfSense interne pfINTmangue : WAN 10.3.3.200, LAN 192.168.3.1/24.",
            "LAN 192.168.3.0/24 : serveur privé sprivemangue 192.168.3.100 (Apache, BIND) et poste développeur Windows 11 192.168.3.254."
        ],
        "results": [
            "Depuis le poste Windows, mangue.local répond 10.3.3.100 et prive.mangue.lan répond 192.168.3.100.",
            "Depuis le PC, Reddit est bloqué et Wikipédia fonctionne. L’import de la blacklist de Toulouse n’ayant pas été confirmé, le bonus n’est pas présenté comme validé."
        ],
        "mediaTitle": "Captures du TP",
        "media": [
            {
                "src": "../assets/img/realisations/ap-fruit-console-pfext.webp",
                "alt": "Console du pfSense externe : WAN 172.31.4.96/21 et LAN 10.3.3.1/8"
            },
            {
                "src": "../assets/img/realisations/ap-fruit-tests-dns.webp",
                "alt": "Poste Windows : tests DNS et configuration IP de pcmangue"
            },
            {
                "src": "../assets/img/realisations/ap-fruit-site-prive.webp",
                "alt": "Site privé affiché depuis le poste du LAN, avant la correction des accents"
            }
        ],
        "pdfLabel": "Ouvrir la documentation technique (PDF)"
    },
    {
        "id": "pare-feu-pfsense",
        "title": "pfSense · Sécurisation complète d’un réseau",
        "categories": [
            "Sécurité",
            "Réseau"
        ],
        "summary": "Configurer le filtrage, les accès, la détection d’intrusions et la continuité WAN dans un TP individuel.",
        "technologies": [
            "pfSense",
            "Suricata",
            "pfBlockerNG",
            "NAT",
            "NTP",
            "Debian",
            "Apache",
            "Windows 11",
            "Kali Linux"
        ],
        "context": "WAN, LAN et DMZ avec pfSense, serveur Debian/Apache en DMZ, client Windows 11 et VM Kali.",
        "objective": "Configurer le filtrage, les accès, la détection d’intrusions et la continuité WAN dans un TP individuel.",
        "steps": [
            "NAT, redirections de ports et règles de filtrage par interface.",
            "NTP, blocage SSH avec journalisation, portail captif et limitation de bande passante.",
            "IDS/IPS Suricata, filtrage DNS avec pfBlockerNG et bascule WAN.",
            "Étude du cadre légal de conservation des journaux et des recommandations ANSSI pour les pare-feu."
        ],
        "difficulty": "",
        "skills": [
            1,
            5,
            6
        ],
        "contribution": "Configurer le filtrage, les accès, la détection d’intrusions et la continuité WAN dans un TP individuel.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/pare-feu-pfsense.pdf",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "dmz-mangue",
        "title": "Serveur Debian en DMZ · Mangue",
        "categories": [
            "Réseau",
            "Sécurité",
            "Systèmes"
        ],
        "technologies": [
            "Debian 13",
            "Apache",
            "SSH",
            "vsftpd",
            "pfSense"
        ],
        "summary": "Publier des services web, SSH et FTP dans un réseau séparé du LAN.",
        "context": "Travaux pratiques",
        "objective": "Publier des services web, SSH et FTP dans un réseau séparé du LAN.",
        "steps": [
            "Debian 13, Apache, SSH et vsftpd sur swebmangue",
            "Règles FTP du LAN vers la DMZ et tests depuis les réseaux"
        ],
        "contribution": "Publier des services web, SSH et FTP dans un réseau séparé du LAN.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/dmz-mangue.pdf",
        "status": "Travaux pratiques",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "portail-captif",
        "title": "pfSense · Portail captif",
        "categories": [
            "Réseau",
            "Sécurité"
        ],
        "technologies": [
            "pfSense",
            "Captive Portal",
            "NeverSSL"
        ],
        "summary": "Mettre en place un accès réseau avec authentification et tester la redirection.",
        "context": "Travaux pratiques",
        "objective": "Mettre en place un accès réseau avec authentification et tester la redirection.",
        "steps": [
            "Utilisateur invite et port 8002",
            "Règles d’accès et test avec NeverSSL"
        ],
        "contribution": "Mettre en place un accès réseau avec authentification et tester la redirection.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/portail-captif.pdf",
        "status": "Travaux pratiques",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "traffic-shaper",
        "title": "pfSense · Limitation de débit",
        "categories": [
            "Réseau"
        ],
        "technologies": [
            "pfSense",
            "QoS",
            "HTTP/HTTPS"
        ],
        "summary": "Limiter le trafic web à 1 Mbit/s avec les limiters de pfSense.",
        "context": "Travaux pratiques",
        "objective": "Limiter le trafic web à 1 Mbit/s avec les limiters de pfSense.",
        "steps": [
            "Limiters Up_1M et Down_1M sur HTTP/HTTPS",
            "Réinitialisation des connexions et mesure du débit"
        ],
        "contribution": "Limiter le trafic web à 1 Mbit/s avec les limiters de pfSense.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/traffic-shaper.pdf",
        "status": "Travaux pratiques",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "cisco-packet-tracer",
        "title": "Réseau Cisco Packet Tracer",
        "categories": [
            "Réseau"
        ],
        "summary": "Adressage et routage dans un environnement simulé.",
        "technologies": [
            "Cisco Packet Tracer",
            "IPv4",
            "IPv6",
            "Routage statique"
        ],
        "context": "Travaux pratiques de simulation réseau.",
        "objective": "Construire un plan d’adressage et comprendre le routage statique.",
        "steps": [
            "Découpage en sous-réseaux IPv4 et IPv6",
            "Configuration du routage statique entre plusieurs routeurs Cisco simulés.",
            "Simulation du réseau"
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "J’ai pratiqué l’adressage IPv4/IPv6 et le routage statique dans un réseau simulé avec Cisco Packet Tracer.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/cisco-packet-tracer.pdf",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "reseau-bac-pro",
        "title": "Infrastructure réseau · Bac Pro",
        "categories": [
            "Systèmes",
            "Réseau"
        ],
        "technologies": [
            "Windows Server",
            "IPv4"
        ],
        "summary": "Un projet de groupe réunissant réseau, serveurs et documentation.",
        "context": "Projet réseau de trois semaines réalisé en groupe au lycée, décrit dans mon CV.",
        "objective": "Un projet de groupe réunissant réseau, serveurs et documentation.",
        "steps": [
            "Adressage IP et schéma réseau",
            "Windows Server, gestion des utilisateurs et GPO",
            "Accès distant et documentation technique"
        ],
        "difficulty": "",
        "skills": [
            4,
            5
        ],
        "contribution": "J’ai travaillé en groupe sur les services du réseau et la documentation technique.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/reseau-bac-pro.pdf",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "kali-metasploitable",
        "title": "Audit de sécurité · Laboratoire Kali",
        "categories": [
            "Sécurité"
        ],
        "technologies": [
            "Kali Linux",
            "Nmap",
            "searchsploit",
            "CVE"
        ],
        "summary": "Identifier des services exposés et étudier une vulnérabilité dans un laboratoire pédagogique.",
        "context": "Audit pédagogique d’une VM cible depuis Kali Linux, dans un environnement de TP autorisé.",
        "objective": "Identifier des services exposés et étudier une vulnérabilité dans un laboratoire pédagogique.",
        "steps": [
            "Nmap : découverte des ports, identification des services, versions et système d’exploitation.",
            "Recherche de vulnérabilités et de CVE avec les scripts vuln et searchsploit."
        ],
        "contribution": "Identifier des services exposés et étudier une vulnérabilité dans un laboratoire pédagogique.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/kali-metasploitable.pdf",
        "status": "Travaux pratiques",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "passe-ton-hack",
        "title": "Passe ton hack d’abord · Challenge cyber national",
        "categories": [
            "Sécurité"
        ],
        "technologies": [
            "CTF",
            "HTTP/HTTPS",
            "JavaScript",
            "Python"
        ],
        "summary": "Première série d’épreuves validée : environ 15 challenges de cybersécurité.",
        "context": "Capture The Flag (CTF) : des épreuves pratiques de sécurité informatique.",
        "objective": "Comprendre le fonctionnement des applications et travailler ma méthode de résolution de problèmes.",
        "steps": [
            "Analyse et logique web : inspecteur du navigateur, analyse des requêtes HTTP/HTTPS, manipulation des paramètres et des en-têtes.",
            "Scripting et automatisation : scripts courts en JavaScript et Python pour tester des cas limites ou automatiser des requêtes simultanées.",
            "Résolution de problèmes : analyse du fonctionnement des applications, détection de failles de logique et compréhension de la sécurisation côté serveur."
        ],
        "contribution": "Première série d’épreuves validée : environ 15 challenges de cybersécurité.",
        "difficulty": "",
        "skills": [
            6
        ],
        "pdf": "",
        "pdfExpected": "",
        "status": "Challenge national",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "cisco-routeurs-physiques",
        "title": "Cisco · Routeurs physiques et console série",
        "summary": "Raccorder plusieurs routeurs Cisco et les configurer en ligne de commande depuis un PC.",
        "context": "Travaux pratiques",
        "objective": "Raccorder plusieurs routeurs Cisco et les configurer en ligne de commande depuis un PC.",
        "steps": [
            "Raccordement physique des routeurs pour constituer un réseau.",
            "Connexion du PC au routeur par câble console série.",
            "Configuration des équipements depuis leur interface en ligne de commande."
        ],
        "technologies": [
            "Cisco",
            "Console série",
            "CLI"
        ],
        "categories": [
            "Réseau"
        ],
        "group": "Réseaux & cybersécurité",
        "contribution": "Raccorder plusieurs routeurs Cisco et les configurer en ligne de commande depuis un PC.",
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "pdf": "",
        "status": "Travaux pratiques"
    },
    {
        "id": "diagnostic-infrastructure",
        "title": "Dépannage · Réseau et virtualisation",
        "summary": "Identifier la cause d’un incident et corriger la configuration à partir de trois situations rencontrées en TP.",
        "context": "Travaux pratiques",
        "objective": "Identifier la cause d’un incident et corriger la configuration à partir de trois situations rencontrées en TP.",
        "steps": [
            "Deux VM clonées partageaient la même adresse MAC et ne communiquaient pas : régénération de l’adresse MAC.",
            "Un masque DMZ en /8 au lieu de /24 provoquait des conflits sur pfSense : correction en /24.",
            "Une VM passait à l’état « Avortée » par manque de RAM sur l’hôte : réduction de la mémoire allouée par VM."
        ],
        "technologies": [
            "VirtualBox",
            "pfSense",
            "MAC",
            "IPv4",
            "RAM"
        ],
        "categories": [
            "Réseau",
            "Systèmes"
        ],
        "group": "Réseaux & cybersécurité",
        "contribution": "Identifier la cause d’un incident et corriger la configuration à partir de trois situations rencontrées en TP.",
        "difficulty": "Deux VM clonées avaient la même adresse MAC et ne communiquaient pas : j'ai régénéré l'adresse MAC de l'une d'elles. Une VM passait aussi à l'état « Avortée » faute de RAM sur l'hôte : j'ai réduit la mémoire allouée aux VM.",
        "skills": [
            1,
            2
        ],
        "pdf": "",
        "status": "Travaux pratiques"
    },
    {
        "id": "wazuh-siem",
        "title": "Wazuh · SIEM/XDR et réponse aux incidents",
        "period": "BTS 2 · 2026-2027",
        "categories": [
            "Sécurité",
            "Systèmes"
        ],
        "summary": "Déployer un SIEM/XDR, évaluer la sécurité de deux serveurs, puis détecter et bloquer automatiquement une attaque par force brute SSH.",
        "technologies": [
            "Wazuh",
            "Debian",
            "Windows Server",
            "Kali Linux",
            "Hydra",
            "MITRE ATT&CK"
        ],
        "context": "Activités de cybersécurité sur l’entreprise fictive CUB. Sa DSI veut superviser la sécurité de deux serveurs, CubAD (Active Directory sous Windows) et CubDHCP (DHCP sous Debian), avec un serveur Wazuh et une machine Kali de test, dans un laboratoire isolé.",
        "objective": "Centraliser les événements de sécurité, repérer les configurations vulnérables, puis détecter et contrer une attaque.",
        "steps": [
            "Installation de Wazuh sur un serveur Debian avec le script officiel : serveur (manager), indexeur et tableau de bord.",
            "Déploiement des agents sur CubAD (Windows) et CubDHCP (Debian), puis vérification de leur remontée et de leurs versions.",
            "Centralisation et analyse des journaux dans le tableau de bord.",
            "Évaluation des configurations avec le module SCA, basé sur les référentiels CIS, et correction de configurations vulnérables en suivant les remédiations proposées.",
            "Détection des vulnérabilités et recherche des CVE associées.",
            "Chasse aux menaces et rapprochement des événements avec les tactiques et techniques MITRE ATT&CK.",
            "Simulation d’une attaque par force brute SSH contre CubDHCP depuis Kali Linux avec Hydra, dans le laboratoire.",
            "Identification des événements et des alertes générés, avec leur règle et leur niveau.",
            "Réponse active : blocage temporaire de l’adresse IP de la machine de test pendant 180 secondes (commande firewall-drop, règle 5763), puis vérification du blocage."
        ],
        "difficulty": "",
        "contribution": "J’ai réalisé les trois activités : installation du SIEM et des agents, évaluation et correction des configurations avec chasse aux menaces, puis simulation d’attaque et réponse active. Ce projet m’a fait pratiquer le travail d’un analyste SOC : surveiller, qualifier une alerte et réagir.",
        "skills": [
            1,
            2
        ],
        "pdf": "",
        "pdfExpected": "",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "alpy",
        "title": "ALPY · DynFi, Samba AD et WordPress",
        "period": "BTS 1 · 2025-2026",
        "categories": [
            "Réseau",
            "Systèmes",
            "Sécurité"
        ],
        "summary": "Routeurs-pare-feu DynFi, contrôleur de domaine Samba AD et site WordPress sous NGINX, avec plusieurs pannes diagnostiquées et corrigées.",
        "technologies": [
            "DynFi",
            "Samba AD",
            "NGINX",
            "WordPress",
            "MariaDB",
            "phpMyAdmin"
        ],
        "context": "Projet de BTS SIO réalisé au printemps 2026 : infrastructure d’entreprise combinant des routeurs-pare-feu DynFi, un contrôleur de domaine Samba et un serveur web.",
        "objective": "Configurer les routeurs-pare-feu et les services réseau, mettre en place l’annuaire Samba AD et publier un site WordPress sous NGINX.",
        "steps": [
            "Configuration des routeurs-pare-feu DynFi : redirections NAT et règles de filtrage.",
            "Mise en place d’un contrôleur de domaine Samba AD et de stratégies de groupe.",
            "Paramètres du navigateur Edge appliqués par préférences de registre, les anciens modèles d’administration Edge Legacy n’étant pas pris en compte.",
            "Déploiement de WordPress sous NGINX avec MariaDB, et publication de phpMyAdmin par un lien symbolique.",
            "Configuration des accès d’administration à distance, SSH et RDP."
        ],
        "difficulty": "RDP restait inaccessible alors que le ping passait : les redirections NAT du routeur n’avaient pas de règle de filtrage associée, je l’ai ajoutée. gpupdate échouait à cause des permissions du SYSVOL : je les ai réinitialisées avec samba-tool ntacl sysvolreset. Après un changement d’adresse IP du serveur, WordPress ne fonctionnait plus correctement : j’ai mis à jour siteurl et home dans la table wp_options. SSH n’était pas installé sur le serveur de base de données : j’ai installé openssh-server.",
        "contribution": "J’ai configuré les routeurs DynFi, l’annuaire Samba AD et le serveur web, puis diagnostiqué et corrigé les pannes décrites ci-dessus.",
        "skills": [
            1,
            2,
            5
        ],
        "pdf": "",
        "pdfExpected": "",
        "docs": [
            {
                "href": "../assets/docs/realisations/alpy-procedure-dynfi.pdf",
                "label": "Ouvrir la procédure d’installation DynFi (PDF)"
            }
        ],
        "docNote": "Les mots de passe sont masqués dans la procédure publiée.",
        "group": "Réseaux & cybersécurité"
    },
    {
        "id": "epicerie-du-monde",
        "title": "Site de l’Épicerie du monde",
        "categories": [
            "Web"
        ],
        "summary": "Un site React avec WordPress en CMS headless, de Figma au déploiement Netlify.",
        "technologies": [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Netlify",
            "WordPress"
        ],
        "context": "Stage dans une épicerie de spécialités à Pau, du 25 mai au 26 juin 2026.",
        "objective": "Renforcer la présence en ligne de l’entreprise avec un site vitrine.",
        "steps": [
            "Maquette Figma",
            "Premier jet Builder.io",
            "Adaptation du code dans VS Code avec GitHub Copilot",
            "Mise en forme avec Tailwind CSS",
            "Utilisation de WordPress comme CMS headless pour le site React.",
            "Tests et déploiement Netlify"
        ],
        "difficulty": "Le widget Trustindex se lançait avant que son conteneur React soit prêt. J’ai ajusté le script pour le lancer après l’apparition du conteneur.",
        "skills": [
            2,
            3,
            4,
            5,
            6
        ],
        "contribution": "J’ai conçu et développé les quatre pages du site, réalisé les tests et publié le résultat. Le gérant a validé le site.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/epicerie-du-monde.pdf",
        "group": "Web & bases de données"
    },
    {
        "id": "pile-lemp",
        "title": "LIVRIO · Application web en HTTPS",
        "categories": [
            "Systèmes",
            "Web"
        ],
        "summary": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "technologies": [
            "Debian",
            "Proxmox",
            "NGINX",
            "PHP-FPM",
            "MariaDB",
            "HTTPS",
            "OpenSSL"
        ],
        "context": "Sujet de bibliothèque LIVRIO, déployé sur une VM Debian sous Proxmox.",
        "objective": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "steps": [
            "Installation de NGINX, PHP-FPM et MariaDB sur Debian.",
            "Mise en place de l’application web, de sa base de données et des droits Linux.",
            "Création d’un certificat auto-signé avec OpenSSL et configuration de HTTPS."
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/pile-lemp.pdf",
        "group": "Web & bases de données"
    },
    {
        "id": "lemp-demenagement",
        "title": "Entreprise de déménagement · Pile LEMP",
        "categories": [
            "Systèmes",
            "Web"
        ],
        "summary": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "technologies": [
            "Debian",
            "Proxmox",
            "NGINX",
            "PHP-FPM",
            "MariaDB",
            "HTTPS",
            "OpenSSL"
        ],
        "context": "Second sujet : hébergement du site d’une entreprise de déménagement sur Debian/Proxmox.",
        "objective": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "steps": [
            "Installation de NGINX, PHP-FPM et MariaDB sur Debian.",
            "Mise en place de l’application web, de sa base de données et des droits Linux.",
            "Création d’un certificat auto-signé avec OpenSSL et configuration de HTTPS."
        ],
        "difficulty": "",
        "skills": [
            1,
            5
        ],
        "contribution": "Déployer une application avec NGINX, PHP-FPM, MariaDB et un certificat HTTPS auto-signé.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/lemp-demenagement.pdf",
        "group": "Web & bases de données"
    },
    {
        "id": "programmation",
        "title": "Programmation · Exercices Python et SQL",
        "categories": [
            "Web",
            "Systèmes"
        ],
        "technologies": [
            "Python",
            "SQL"
        ],
        "summary": "Pratiquer les bases de Python et les requêtes SQL dans les exercices de formation.",
        "context": "Travaux pratiques",
        "objective": "Pratiquer les bases de Python et les requêtes SQL dans les exercices de formation.",
        "steps": [
            "Exercices Python : ensembles, congruences et petits programmes",
            "Création de bases et d’utilisateurs ; manipulation de données avec SQL."
        ],
        "contribution": "Pratiquer les bases de Python et les requêtes SQL dans les exercices de formation.",
        "difficulty": "",
        "skills": [
            2,
            6
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/programmation.pdf",
        "status": "Travaux pratiques",
        "group": "Web & bases de données"
    },
    {
        "id": "veille-github-actions",
        "title": "Veille automatisée · GitHub Actions",
        "period": "Projet personnel · 2026",
        "categories": [
            "Web",
            "Sécurité"
        ],
        "summary": "Automatiser la collecte de ma veille sur la sécurité des objets connectés et la publier chaque jour sur ce portfolio.",
        "technologies": [
            "GitHub Actions",
            "Python",
            "API Gemini",
            "RSS",
            "JSON",
            "GitHub Pages"
        ],
        "context": "Ma veille technologique porte sur la sécurité des objets connectés. Pour la garder à jour, j’ai automatisé sa collecte directement dans le dépôt GitHub de ce portfolio.",
        "objective": "Récupérer chaque jour les publications utiles de sources reconnues, les trier, les résumer et mettre à jour la page Veille sans intervention manuelle.",
        "steps": [
            "Workflow GitHub Actions planifié chaque matin, et relancé à chaque mise à jour du dépôt.",
            "Script Python qui lit les flux RSS du CERT-FR, de la CISA, du NCSC, du Department of Justice, de Cloudflare, de BleepingComputer et de The Hacker News.",
            "Filtrage par mots-clés pour ne garder que les objets connectés : caméras, routeurs, NAS, botnets, équipements industriels.",
            "Contrôle de pertinence, résumé et traduction en quatre langues avec l’API Gemini ; la clé est stockée dans les secrets GitHub, jamais dans le code.",
            "Mise à jour du fichier de données, enregistrement dans le dépôt et publication automatique sur GitHub Pages.",
            "Tests automatiques du script avant chaque collecte, et tableau de l’état des sources sur la page Veille."
        ],
        "difficulty": "Le workflow était placé à la racine du dépôt et ne s’exécutait jamais : je l’ai déplacé dans .github/workflows. Le filtre retenait aussi des alertes sans lien avec les objets connectés, par exemple sur des VPN : je l’ai resserré et j’ai ajouté un contrôle de pertinence.",
        "contribution": "J’ai conçu cette automatisation avec l’aide d’assistants IA, puis je l’ai déployée, configurée (secrets, permissions, publication), testée et corrigée.",
        "link": {
            "url": "https://github.com/IB-sio/portfolio-imrane-boumaza",
            "label": "Voir le dépôt GitHub"
        },
        "skills": [
            3,
            6
        ],
        "pdf": "",
        "pdfExpected": "",
        "group": "Web & bases de données"
    },
    {
        "id": "robot-esp32-c3",
        "title": "Robot piloté par téléphone",
        "categories": [
            "Robotique"
        ],
        "technologies": [
            "ESP32-C3",
            "Bluetooth",
            "Dabble",
            "Servomoteur"
        ],
        "summary": "D’un châssis récupéré à un robot piloté avec Dabble sur mon téléphone.",
        "context": "J’ai commencé avec micro:bit et la programmation par blocs, puis choisi l’ESP32-C3 pour adapter du code issu de la documentation à mon projet.",
        "objective": "D’un châssis récupéré à un robot piloté avec Dabble sur mon téléphone.",
        "steps": [
            "J’ai examiné le moteur et testé sa puissance pour choisir les batteries, puis ajouté leur support et les composants de commande.",
            "ESP32-C3, module Bluetooth, plaque d’essai et application Dabble",
            "Propulsion par les roues arrière et direction des roues avant par servomoteur"
        ],
        "difficulty": "Le servomoteur d’origine était hors service. Son remplaçant était trop petit pour le support : j’ai adapté sa fixation avec un collier de serrage et stabilisé la plaque d’essai.",
        "skills": [
            4
        ],
        "contribution": "J’ai adapté la mécanique, le câblage et le code pour commander l’avance, le recul et la direction depuis mon téléphone en Bluetooth.",
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/robot-esp32-c3.pdf",
        "media": [
            {
                "src": "../assets/img/realisations/robot-esp32-vue-ensemble.webp",
                "alt": "Vue d’ensemble : support de batterie, plaque d’essai, câblage et mécanisme de direction."
            },
            {
                "src": "../assets/img/realisations/robot-esp32-mecanique.webp",
                "alt": "Détail du train avant : mécanisme de direction et implantation de la plaque d’essai."
            },
            {
                "src": "../assets/img/realisations/robot-esp32-cablage.webp",
                "alt": "Module de commande des moteurs : borniers et fils de liaison avec le montage."
            },
            {
                "src": "../assets/img/realisations/robot-esp32-carte.webp",
                "alt": "Carte de commande installée sur la plaque d’essai, avant le câblage."
            }
        ],
        "group": "Robotique & maintenance"
    },
    {
        "id": "robot-suiveur-ligne",
        "title": "Robot suiveur de ligne",
        "categories": [
            "Robotique"
        ],
        "technologies": [
            "Robotique",
            "Capteurs"
        ],
        "summary": "Construire un robot équipé de capteurs pour suivre une ligne noire sur un circuit.",
        "context": "Projet de section européenne mené avec des partenaires en Italie et en Serbie. Label national de qualité eTwinning obtenu le 16 juillet 2024 pour le projet « Ardubots RACE – Robotics Arduino Challenge in Europe », au lycée Saint-Cricq.",
        "objective": "Construire un robot équipé de capteurs pour suivre une ligne noire sur un circuit.",
        "steps": [
            "Détection de la ligne noire par des capteurs de suivi de ligne",
            "Commande des moteurs pour suivre le circuit"
        ],
        "difficulty": "",
        "skills": [
            4
        ],
        "contribution": "J’ai participé à la construction d’un robot capable de suivre une ligne noire.",
        "pdf": "label-national-qualite-etwinning-2024.pdf",
        "pdfExpected": "assets/docs/realisations/label-national-qualite-etwinning-2024.pdf",
        "group": "Robotique & maintenance",
        "media": [
            {
                "src": "../assets/img/realisations/robot-suiveur-ligne-circuit.webp",
                "alt": "Robot suiveur de ligne sur le circuit — extrait de la vidéo fournie."
            }
        ],
        "video": {
            "src": "../assets/videos/robot-suiveur-ligne-demonstration.mp4",
            "poster": "../assets/img/realisations/robot-suiveur-ligne-circuit.webp"
        },
        "pdfLabel": "Voir le label eTwinning (PDF)"
    },
    {
        "id": "maintenance-pc",
        "title": "Maintenance · Diagnostic de PC",
        "categories": [
            "Maintenance",
            "Systèmes"
        ],
        "technologies": [
            "Windows",
            "Linux",
            "Dual boot",
            "PowerShell",
            "Macrium Reflect",
            "Acronis",
            "CrystalDiskInfo"
        ],
        "summary": "Montage, diagnostic, installation Windows/Linux et dual boot. Clonage de disques avec Macrium Reflect et Acronis ; contrôle de l’état des disques avec CrystalDiskInfo. Préparation automatisée de postes avec PowerShell chez InfoDirect.",
        "context": "Pratique au lycée et en stages chez InfoDirect et MatFormatique.",
        "objective": "Diagnostiquer des pannes, réparer des postes et accompagner les utilisateurs.",
        "steps": [
            "Installation de Windows et Linux, y compris en dual boot",
            "Montage, démontage et nettoyage de PC fixes ; démontage de portables",
            "Fiches clients, suivi des interventions et conseil",
            "Clés USB bootables, paramètres BIOS/UEFI et vérification de l’état des disques.",
            "Création avec l’aide de l’IA et utilisation d’un script PowerShell : installation de logiciels, mises à jour Windows et configuration de Chrome par défaut sur les nouveaux postes clients.",
            "Réduire les manipulations répétitives pour préparer les postes plus rapidement et pouvoir effectuer d’autres interventions en parallèle."
        ],
        "contribution": "J’ai monté des ordinateurs et des configurations complètes en stage, installé des systèmes et pratiqué le clonage et la maintenance matérielle.",
        "difficulty": "Préparer chaque nouveau PC client à la main obligeait à répéter les mêmes installations et réglages : j'ai créé, avec l'aide de l'IA, un script PowerShell qui installe les logiciels, lance les mises à jour Windows et définit Chrome par défaut, puis je l'ai utilisé chez InfoDirect.",
        "skills": [
            2,
            6
        ],
        "pdf": "",
        "pdfExpected": "assets/docs/realisations/maintenance-pc.pdf",
        "status": "Travaux pratiques",
        "media": [
            {
                "src": "../assets/img/realisations/maintenance-pc-montage.webp",
                "alt": "Montage des composants dans un boîtier de PC"
            },
            {
                "src": "../assets/img/realisations/maintenance-pc-cablage.webp",
                "alt": "Câblage à l’arrière du boîtier"
            },
            {
                "src": "../assets/img/realisations/maintenance-pc-assemble.webp",
                "alt": "Configuration de PC montée en stage"
            },
            {
                "src": "../assets/img/realisations/maintenance-setup.webp",
                "alt": "Vue d’ensemble d’un poste monté en stage"
            }
        ],
        "group": "Robotique & maintenance"
    }
];
/* ===== AFFICHAGE ET INTERACTIONS ===== */
(() => {
    'use strict';
    const names = {
        1: 'Gérer le patrimoine informatique',
        2: 'Répondre aux incidents et aux demandes d’assistance et d’évolution',
        3: 'Développer la présence en ligne de l’organisation',
        4: 'Travailler en mode projet',
        5: 'Mettre à disposition des utilisateurs un service informatique',
        6: 'Organiser son développement professionnel'
    };
    const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    /* ===== TABLEAU DE SYNTHÈSE (MÊME SOURCE DE DONNÉES) ===== */
    const tbody = document.getElementById('competences-body');
    if (tbody) {
        projets.forEach((project) => {
            const row = document.createElement('tr');
            row.innerHTML = `<th scope="row"><a href="realisations.html#${project.id}">${escapeHTML(project.title)}</a></th>` + Object.keys(names).map((key) => `<td>${project.skills.includes(Number(key)) ? '<span class="check" aria-hidden="true">✓</span><span class="sr-only">Mobilisée</span>' : '<span aria-hidden="true">—</span><span class="sr-only">Non mobilisée</span>'}</td>`).join('');
            tbody.append(row);
        });
    }
    const grid = document.getElementById('projects-grid');
    const featured = document.getElementById('featured-projects');
    const onCompetences = document.body.dataset.page === 'competences';
    if (!grid && !onCompetences) return;
    // Un seul composant et les mêmes données pour les deux pages.
    document.body.insertAdjacentHTML('beforeend', "<dialog id=\"project-dialog\" aria-labelledby=\"project-title\"><div class=\"dialog-bar\"><span class=\"eyebrow\">FICHE / RÉALISATION</span><button class=\"icon-button\" id=\"close-project\" type=\"button\" autofocus aria-label=\"Fermer la fiche du projet\">Fermer ×</button></div><div id=\"project-detail\" class=\"dialog-content\"></div></dialog><dialog id=\"gallery-dialog\" aria-label=\"Galerie de captures\"><div class=\"dialog-bar\"><button type=\"button\" class=\"icon-button\" data-gallery-prev aria-label=\"Image précédente\">←</button><span class=\"gallery-counter\"></span><button type=\"button\" class=\"icon-button\" data-gallery-next aria-label=\"Image suivante\">→</button><button type=\"button\" class=\"icon-button\" data-gallery-close>Fermer</button></div><figure><img class=\"gallery-large\" alt=\"\"><figcaption class=\"gallery-caption\"></figcaption></figure></dialog>");
    const dialog = document.getElementById('project-dialog');
    const detail = document.getElementById('project-detail');
    let opener = null, savedScroll = null, closing = false, closeTimer = null;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    function lockPage() {
        if (savedScroll) return;
        const body = document.body;
        savedScroll = {x: scrollX, y: scrollY, top: body.style.top, padding: body.style.paddingInlineEnd};
        const gap = Math.max(0, innerWidth - document.documentElement.clientWidth);
        const padding = parseFloat(getComputedStyle(body).paddingInlineEnd) || 0;
        body.style.top = '-' + savedScroll.y + 'px';
        body.style.paddingInlineEnd = (padding + gap) + 'px';
        body.classList.add('project-scroll-locked', 'modal-open');
    }
    function unlockPage() {
        if (!savedScroll) return;
        const position = savedScroll; savedScroll = null;
        document.body.classList.remove('project-scroll-locked', 'modal-open');
        document.body.style.top = position.top;
        document.body.style.paddingInlineEnd = position.padding;
        window.scrollTo({left: position.x, top: position.y, behavior: 'instant'});
    }
    function closeProject() {
        if (!dialog.open || closing) return;
        closing = true;
        if (reducedMotion.matches) { dialog.close(); return; }
        dialog.classList.add('is-closing');
        closeTimer = setTimeout(() => dialog.close(), 200);
    }
    reducedMotion.addEventListener('change', () => {
        if (reducedMotion.matches && closing) { clearTimeout(closeTimer); dialog.close(); }
    });
    const featuredIds = ['mycloud-ludik-serious', 'zabbix', 'alpy', 'ap-fruit'];
    // Only match tools actually listed in a project's data. No substitute logos.
    const toolIcons = [
        [/^Windows Server/i,'windowsserver'], [/^Windows 11$|^Windows$/i,'windowsserver'],
        [/^Debian/i,'debian'], [/^VirtualBox$/i,'virtualbox'], [/^pfSense$/i,'pfsense'],
        [/^Proxmox$/i,'proxmox'], [/^Apache$/i,'apache'], [/^NGINX$/i,'nginx'],
        [/^MariaDB$/i,'mariadb'], [/^Nextcloud$/i,'nextcloud'], [/^Kali Linux$/i,'kalilinux'],
        [/^Cisco/i,'cisco'], [/^React$/i,'react'], [/^TypeScript$/i,'typescript'],
        [/^Vite$/i,'vite'], [/^Tailwind CSS$/i,'tailwindcss'], [/^Netlify$/i,'netlify']
    ];
    function toolVisual(project) {
        const used = new Set();
        const logos = project.technologies.flatMap(tech => {
            const icon = toolIcons.find(([pattern]) => pattern.test(tech))?.[1];
            if (!icon || used.has(icon) || used.size >= 3) return [];
            used.add(icon);
            return [`<img src="../assets/icons/outils/${icon}.svg" alt="${escapeHTML(tech)}" width="40" height="40" loading="lazy">`];
        });
        return `<span class="project-tools">${logos.length ? logos.join('') : project.technologies.slice(0,2).map(t=>`<span class="tool-label">${escapeHTML(t)}</span>`).join('')}</span>`;
    }
    // Simplified topology, based only on supplied project descriptions.
    // NetVision machine addresses were confirmed in the previous discussion.
    function architecture(id) {
        const box = (x,y,w,lines) => `<g><rect x="${x}" y="${y}" width="${w}" height="${lines.length*22+20}" rx="6"/>${lines.map((t,i)=>`<text x="${x+w/2}" y="${y+25+i*22}" text-anchor="middle">${escapeHTML(t)}</text>`).join('')}</g>`;
        const line = d => `<path d="${d}"/>`;
        let content='',height=330;
        if (id==='mycloud-ludik-serious') {
            height=410;
            content=box(20,10,320,['Internet simulé · réseau de la salle'])+line('M180 52V70H94V90M180 70H266V90')+
                box(16,90,156,['PAU · Stormshield','LAN 192.168.10.0/24'])+box(188,90,156,['Bayonne · OPNsense','LAN · DMZ · BDD'])+
                line('M94 154V172M266 154V172')+
                box(16,172,156,['AD · DNS · DHCP','Intranet · Mail · Chat','Asterisk · NAS'])+box(188,172,156,['Zabbix · Sauvegardes','Web HTTPS (DMZ)','MariaDB (BDD)'])+
                line('M94 258V282H266V258M180 282V300')+
                box(20,300,320,['Sauvegardes croisées','SCP/SSH · port 2222 · ed25519']);
        } else if (id==='wazuh-siem') {
            height=400;
            content=box(20,10,320,['Serveur Wazuh · Debian','Manager · Indexeur · Tableau de bord'])+
                line('M180 74V94H94V114M180 94H266V114')+
                box(16,114,156,['CubAD · Windows','Agent Wazuh'])+box(188,114,156,['CubDHCP · Debian','Agent Wazuh'])+
                line('M266 178V214')+box(188,214,156,['Kali · test Hydra (SSH)'])+
                line('M266 256V292')+box(20,292,320,['Réponse active · IP bloquée 180 s']);
        } else if (id==='ha-active-directory') {
            height=350;
            content=box(20,10,320,['VirtualBox · netvision.lan'])+line('M180 52V72H94V90M180 72H266V90')+
                box(16,90,156,['SRV-DC1','172.31.3.49'])+box(188,90,156,['SRV-DC2','172.31.3.62'])+
                line('M94 154V174H266V154M180 174V190')+box(20,190,320,['AD · DNS · DHCP','DFS · GPO'])+
                line('M180 254V274')+box(20,274,320,['Client Windows 11']);
        } else if(id==='pare-feu-pfsense') {
            height=370;
            content=box(20,10,320,['WAN'])+line('M180 52V72')+box(20,72,320,['pfSense'])+
                line('M180 114V134H94V154M180 134H266V154')+
                box(16,154,156,['LAN','Windows 11'])+box(188,154,156,['DMZ','Debian · Apache'])+
                box(20,245,320,['VM Kali'])+`<text x="180" y="322" text-anchor="middle">Composant de test</text>`;
        } else if(id==='ap-fruit') {
            height=420;
            content=box(20,10,320,['Réseau de la salle · 172.31.0.0/21'])+line('M180 52V70')+
                box(20,70,320,['pfEXTmangue · pfSense externe','WAN 172.31.4.96 · NAT HTTP'])+line('M180 134V152')+
                box(20,152,320,['DMZ 10.0.0.0/8','swebmangue · Apache · SSH · FTP'])+line('M180 216V234')+
                box(20,234,320,['pfINTmangue · pfSense interne','WAN 10.3.3.200 · filtrage LAN'])+line('M180 298V316H94V334M180 316H266V334')+
                box(16,334,156,['sprivemangue','Apache · BIND'])+box(188,334,156,['pcmangue','Windows 11']);
        } else if(id==='kali-metasploitable') {
            height=350;
            content=box(20,10,320,['Kali Linux'])+line('M180 52V85')+box(20,85,320,['Nmap','Ports · Services · OS'])+line('M180 149V182')+
                box(20,182,320,['VM cible'])+line('M180 224V257')+box(20,257,320,['CVE · searchsploit']);
        } else if(id==='infrastructure-domaine') {
            height=400;
            content=box(20,10,320,['Réseau de la salle · Internet'])+line('M180 52V72')+
                box(20,72,320,['Routeur Debian','Deux interfaces réseau'])+
                line('M180 136V158H12V348M12 186H28M12 267H28M12 348H28')+
                box(28,164,316,['Windows Server 2025 · AD'])+
                box(28,245,316,['Client Windows 11'])+box(28,326,316,['Serveur Debian 13']);
        } else {
            const sequences = {
                'ap-fruit':[['Réseau de la salle'],['pfSense externe'],['DMZ · Serveur web public'],['pfSense interne'],['LAN · Web interne · DNS','Windows 11']],
                'infrastructure-domaine':[['Réseau de la salle · Internet'],['Routeur Debian','Deux interfaces réseau'],['Windows Server 2025 · AD','Client Windows 11'],['Serveur Debian 13']],
                'pile-lemp':[['Proxmox'],['VM Debian'],['NGINX · PHP-FPM','MariaDB'],['HTTPS · OpenSSL']],
                'lemp-demenagement':[['Proxmox'],['VM Debian'],['NGINX · PHP-FPM','MariaDB'],['HTTPS · OpenSSL']],
                'dmz-mangue':[['pfSense'],['DMZ · Debian 13'],['Apache · SSH · vsftpd']],
                'nas-lycee':[['OpenMediaVault'],['SSD · Système','HDD · Stockage']],
                'zabbix':[['Serveur Zabbix 7.0'],['SRV-WEB · Debian · Apache','Agent Zabbix · port 10050'],['Scénario web · HTTP 200','Seuils processeur et disque'],['Tableau de bord Supervision TechNova']],
                'alpy':[['Routeurs-pare-feu DynFi','NAT · filtrage'],['Samba AD · contrôleur de domaine','Stratégies de groupe'],['NGINX · WordPress','MariaDB · phpMyAdmin'],['Administration à distance · SSH · RDP']]
            };
            const rows=sequences[id];if(!rows)return '';
            let y=10;
            rows.forEach((labels,i)=>{content+=box(20,y,320,labels);y+=labels.length*22+20;if(i<rows.length-1){content+=line(`M180 ${y}V${y+22}`);y+=22;}});
            height=y+16;
        }
        return `<figure class="architecture"><svg viewBox="0 0 360 ${height}" role="img" aria-label="Schéma simplifié du projet" xmlns="http://www.w3.org/2000/svg">${content}</svg><figcaption>Schéma simplifié à partir des éléments du projet.</figcaption></figure>`;
    }
    function renderFeatured() {
        if(!featured)return;
        featured.innerHTML=featuredIds.map(id=>{
            const project=projets.find(p=>p.id===id);
            return `<article class="card project-card featured-card"><h3>${escapeHTML(project.title)}</h3>${architecture(id)}<p>${escapeHTML(project.summary)}</p><button type="button" class="button small" data-project="${id}" aria-haspopup="dialog">Voir le projet<span class="sr-only"> : ${escapeHTML(project.title)}</span></button></article>`;
        }).join('');
    }

    /* ===== CARTES ET FILTRAGE ===== */
    function render(category = 'Tout') {
        const visible = projets.filter((project) => category === 'Tout' || project.categories.includes(category));
        grid.innerHTML = '';
        let previousGroup='';
        visible.forEach((project) => {
            if(project.group!==previousGroup){const heading=document.createElement('h2');heading.className='project-group-heading';heading.id='domaine-'+['Systèmes & services','Réseaux & cybersécurité','Web & bases de données','Robotique & maintenance'].indexOf(project.group);heading.textContent=project.group;grid.append(heading);previousGroup=project.group;}
            const card = document.createElement('article');
            card.className = 'card project-card';
            card.innerHTML = `<span class="eyebrow">${project.categories.map(escapeHTML).join(' / ')}</span><div class="project-icon" aria-hidden="true">${toolVisual(project)}</div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.summary)}</p><div class="badges">${project.technologies.slice(0,4).map((tech) => `<span class="badge">${escapeHTML(tech)}</span>`).join('')}</div><button type="button" class="button small" data-project="${project.id}">Voir le projet<span class="sr-only"> : ${escapeHTML(project.title)}</span></button>`;
            if(project.media?.length){const photo=document.createElement('img');photo.className='project-cover';photo.src=project.media[0].src;photo.alt=project.media[0].alt;photo.loading='lazy';card.querySelector('.project-icon').replaceWith(photo);}
            if(project.period){const period=document.createElement('span');period.className='badge project-period';period.textContent=project.period;card.querySelector('h3').before(period);}
            if(project.status==='En cours d’apprentissage'){const status=document.createElement('span');status.className='badge';status.textContent=project.status;card.querySelector('h3').before(status);}
            if(project.id==='epicerie-du-monde'){const logo=document.createElement('img');logo.className='company-logo';logo.src='../assets/img/stages/epicerie-du-monde-logo.webp';logo.alt='Logo de l’Épicerie du monde';logo.width=64;logo.height=64;card.querySelector('.project-icon').replaceWith(logo);} grid.append(card);
        });
        document.getElementById('result-count').textContent = visible.length + (visible.length > 1 ? ' réalisations' : ' réalisation') + ' / ' + category;
    }
    document.querySelectorAll('[data-filter]').forEach((button) => {
        button.addEventListener('click', () => {
            document.querySelectorAll('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
            render(button.dataset.filter);
        });
    });
    document.querySelectorAll('.domain-links a').forEach(link => link.addEventListener('click', () => {
        document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === 'Tout')));
        render('Tout');
    }));
    /* ===== DIALOGUE NATIF : FOCUS, ÉCHAP ET RETOUR ===== */
    function openProject(id, source = null) {
        const project = projets.find((item) => item.id === id);
        if (!project) return;
        opener = source || document.activeElement;
        const difficultyTitle = ['diagnostic-infrastructure', 'fedora', 'maintenance-pc'].includes(project.id) ? 'Problème rencontré et solution' : 'Difficultés et solutions';
        detail.innerHTML = `${project.period?`<p class="eyebrow">${escapeHTML(project.period)}</p>`:''}<h2 id="project-title">${escapeHTML(project.title)}</h2><div class="badges">${project.technologies.map((tech) => `<span class="badge">${escapeHTML(tech)}</span>`).join('')}</div><h3>Contexte</h3><p>${escapeHTML(project.context)}</p><h3>Objectif</h3><p>${escapeHTML(project.objective)}</p>${project.architecture?.length?`<h3>Architecture</h3><ul>${project.architecture.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>`:''}<h3>Étapes et composants du projet</h3><ol>${project.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join('')}</ol>${Array.isArray(project.difficulty) ? (project.difficulty.length ? `<h3>${escapeHTML(difficultyTitle)}</h3><ul>${project.difficulty.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>` : '') : (project.difficulty && !project.difficulty.startsWith('[À COMPLÉTER') && !project.difficulty.startsWith('Les difficultés rencontrées restent') ? `<h3>${escapeHTML(difficultyTitle)}</h3><p>${escapeHTML(project.difficulty)}</p>` : '')}${project.results?.length?`<h3>Tests et résultats</h3><ul>${project.results.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>`:''}${project.contribution && project.contribution !== project.objective && !project.contribution.startsWith('[À COMPLÉTER') ? `<h3>Ma contribution et les résultats</h3><p>${escapeHTML(project.contribution)}</p>` : ''}${project.improvements?.length?`<h3>Améliorations envisagées</h3><ul>${project.improvements.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>`:''}${project.limits?.length?`<h3>Limites techniques</h3><ul>${project.limits.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>`:''}<h3>Compétences du Bloc 1</h3><ul>${project.skills.map((id) => `<li>${names[id]}</li>`).join('')}</ul><p class="notice">Retrouvez la correspondance complète avec le Bloc 1 sur la page Compétences.</p>`;
        const diagram = architecture(project.id);
        if (diagram) detail.querySelector('.badges').insertAdjacentHTML('afterend', diagram);
        if(project.video){const figure=document.createElement('figure');figure.className='project-video';figure.innerHTML=`<video controls playsinline preload="metadata" poster="${escapeHTML(project.video.poster)}" aria-label="Démonstration du robot suiveur de ligne"><source src="${escapeHTML(project.video.src)}" type="video/mp4"></video><figcaption>Démonstration du robot suiveur de ligne</figcaption>`;detail.append(figure);}
        if(project.media?.length){const gallery=document.createElement('div');gallery.className='project-media-grid';gallery.innerHTML=project.media.map(m=>`<figure><button class="gallery-trigger" type="button" data-gallery="${escapeHTML(m.src)}" aria-label="${escapeHTML(m.alt)}"><img src="${escapeHTML(m.src)}" alt="${escapeHTML(m.alt)}" loading="lazy"></button><figcaption>${escapeHTML(m.alt)}</figcaption></figure>`).join('');const heading=document.createElement('h3');heading.textContent=project.mediaTitle||'Photos du projet';detail.append(heading,gallery);}
        if (project.documentNote) { const note = document.createElement('p'); note.className = 'notice'; note.textContent = project.documentNote; detail.append(note); }
        if (project.pdf && /^[a-z0-9-]+\.pdf$/i.test(project.pdf)) {
            const link = document.createElement('a');
            link.className = 'button';
            link.href = '../assets/docs/realisations/' + project.pdf + (project.id === 'ap-fruit' ? '?v=20261203-1' : '');
            link.target = '_blank'; link.rel = 'noopener noreferrer';
            link.textContent = project.pdfLabel || 'Ouvrir la documentation PDF';
            detail.append(link);
        }
        if (project.docs?.length) {
            if (project.docNote) { const note = document.createElement('p'); note.className = 'notice'; note.textContent = project.docNote; detail.append(note); }
            project.docs.filter(d => /^\.\.\/assets\/docs\/[a-z0-9/-]+\.pdf$/i.test(d.href)).forEach(d => { const link = document.createElement('a'); link.className = 'button'; link.href = d.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = d.label; detail.append(link); });
        }
        if (project.link && /^https:\/\//.test(project.link.url)) {
            const link = document.createElement('a'); link.className = 'button'; link.href = project.link.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = project.link.label; detail.append(link);
        }
        if (project.id === 'epicerie-du-monde') {
            const link = document.createElement('a'); link.className = 'button'; link.href = 'stages.html#stage-1'; link.textContent = 'Lire le bilan du stage'; detail.append(link);
        }
        closing = false; clearTimeout(closeTimer); dialog.classList.remove('is-closing');
        lockPage();
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
        if (!onCompetences) history.replaceState(history.state, '', '#' + project.id);
    }
    [grid, featured].filter(Boolean).forEach(container => container.addEventListener('click', event => {
        const button = event.target.closest('[data-project]');
        if (button) openProject(button.dataset.project, button);
    }));
    if (onCompetences) {
        document.addEventListener('click', event => {
            const link = event.target.closest('a[href]');
            if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const target = new URL(link.href, location.href);
            if (target.origin !== location.origin || !target.pathname.endsWith('/realisations.html')) return;
            const id = target.hash.slice(1);
            if (!projets.some(project => project.id === id)) return;
            event.preventDefault(); openProject(id, link);
        });
        document.querySelectorAll('main a[href*="realisations.html#"]').forEach(link => {
            link.setAttribute('aria-haspopup', 'dialog'); link.setAttribute('aria-controls', 'project-dialog');
        });
    }
    document.getElementById('close-project').addEventListener('click', closeProject);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeProject();
    });
    dialog.addEventListener('close', () => {
        clearTimeout(closeTimer); closing = false; dialog.classList.remove('is-closing');
        detail.querySelectorAll('video').forEach(video => video.pause());
        unlockPage();
        if (!onCompetences) history.replaceState(history.state, '', location.pathname + location.search);
        if (opener?.isConnected) opener.focus({preventScroll: true});
    });
    if (grid) {
        render();
        renderFeatured();
        if (location.hash) openProject(location.hash.slice(1));
        window.addEventListener('hashchange', () => { if (location.hash) openProject(location.hash.slice(1)); });
    }
})();
