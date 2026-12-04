# Imrane Boumaza — Systèmes, réseaux & infrastructures

Étudiant en deuxième année de **BTS SIO, option SISR** à Pau (2025–2027). Je m'intéresse à l'administration des systèmes Linux et Windows, à la virtualisation, à l'automatisation et à la sécurité des infrastructures.

**Objectif : alternance à partir de septembre 2027**, en cycle ingénieur (36 mois) ou en licence informatique (12 mois), selon mes admissions.

[Portfolio](https://www.imraneboumaza.com/) · [Réalisations techniques](https://www.imraneboumaza.com/pages/realisations.html) · [LinkedIn](https://www.linkedin.com/in/imrane-boumaza-7043633a7/)

## Projets sélectionnés

Les projets ci-dessous sont des réalisations pédagogiques et des travaux pratiques, et non des infrastructures de production.

| Projet | Technologies | Résultat documenté |
| --- | --- | --- |
| **MyCloud** — Infrastructure multisite | Proxmox, Stormshield, OPNsense, Debian, Active Directory, Zabbix | Maquette de 13 VM en binôme, segmentation, services, sauvegardes croisées et tests de restauration. |
| **NetVision** — Continuité des services AD | Windows Server 2025, DNS, DHCP, DFS, GPO | Deux contrôleurs de domaine et vérification de la continuité par arrêt d'un contrôleur. |
| **Ansible** — Déploiement automatisé | Debian 13, Ansible, Jinja2, NGINX, BIND9 | Deux serveurs web et deux serveurs DNS, validations de configuration et idempotence vérifiée. |
| **Zabbix** — Supervision | Zabbix 7.0, Debian, Apache | Suivi des ressources et de la disponibilité ; détection et résolution d'un incident HTTP simulé. |
| **Wazuh** — SIEM/XDR | Wazuh, Windows, Debian, CIS, MITRE ATT&CK | Agents, analyse des événements, évaluation des configurations et réponse active en laboratoire isolé. |
| **InfraTech** — Conteneurs | Docker, NGINX, Debian 13 | Publication d'un site conteneurisé et construction d'une image personnalisée lors d'un TP. |

[Lire la synthèse technique des laboratoires](docs/infrastructure-labs.md) · [Voir les fiches et les preuves disponibles dans le portfolio](https://www.imraneboumaza.com/pages/realisations.html)

## Domaines pratiqués

- **Systèmes :** Debian, Windows Server, Active Directory, DNS, DHCP, GPO, DFS, Apache, NGINX.
- **Réseaux :** Cisco, VLAN, routage, NAT, DMZ, pfSense, OPNsense, Stormshield.
- **Virtualisation et services :** Proxmox, VirtualBox, Nextcloud, MariaDB.
- **Automatisation et supervision :** Ansible, Jinja2, scripts, Zabbix, Docker (TP).
- **Sécurité :** durcissement, analyse des journaux, Wazuh (TP), sauvegardes et restauration.

Axes d'apprentissage : Terraform, cloud public, automatisation réseau et Kubernetes. Ces technologies ne sont pas présentées comme des projets déjà réalisés.

## À propos du dépôt

Ce dépôt contient le code source de mon portfolio, publié via GitHub Pages et disponible en français, anglais, arabe et chinois. Il sert de point d'entrée vers mon parcours et mes réalisations, sans publier de secrets ni de configurations sensibles supplémentaires.

<details>
<summary>Notes historiques de maintenance — octobre 2026</summary>

## Version du 8 octobre 2026

Cette version part de l’archive fournie. Six fichiers principaux ont été comparés au site en ligne et étaient identiques avant modification : `index.html`, `css/variables.css`, `pages/veille.html`, `pages/contact.html`, `js/realisations.js` et `js/contact.js`.

Les changements concernent la veille IoT et le formulaire avec pièce jointe, leurs traductions et leurs styles locaux. La palette est conservée. `pages/merci.html` est la nouvelle page de retour après l’envoi.

## Activer le formulaire FormSubmit

1. Publier les fichiers du portfolio sur le domaine habituel. Ouvrir `pages/contact.html` depuis le site en ligne, avec JavaScript activé.
2. Remplir le nom, une adresse de réponse valide et un message de test d’au moins 10 caractères. Cliquer sur « Envoyer le message », puis effectuer la vérification anti-robot de FormSubmit.
3. Dans la boîte de réception configurée, ouvrir l’email d’activation de FormSubmit. Regarder aussi dans les indésirables. Cliquer sur le lien ou bouton de confirmation (« Activate Form »).
4. Revenir au formulaire et envoyer un nouveau message de test, d’abord sans fichier, puis avec un petit PDF. Vérifier la réception effective du message et du fichier. L’activation ne remplace pas ce contrôle.
5. Après confirmation, FormSubmit fournit un identifiant aléatoire pour l’adresse d’envoi. Dans `js/contact.js`, remplacer uniquement la valeur de `FORMSUBMIT_RECIPIENT` par cet identifiant, sans le préfixe `https://formsubmit.co/`. Publier à nouveau le fichier. La même constante sert à construire l’URL du formulaire.

Cet identifiant masque l’adresse dans l’URL de traitement. L’adresse de contact reste volontairement visible ailleurs dans le portfolio.

Le formulaire utilise un envoi POST classique avec `multipart/form-data`. Les champs `_subject`, `_template`, `_captcha`, `_honey` et `_next` sont configurés. La redirection est construite automatiquement vers `merci.html` dans le même dossier et sur le même domaine ; la langue reste celle mémorisée dans le navigateur.

Un fichier facultatif est accepté : PDF, DOCX, PNG ou JPEG (extension `.jpg` ou `.jpeg`), au maximum 5 × 1024 × 1024 octets. Le navigateur vérifie le nombre, l’extension, le type MIME lorsqu’il est renseigné et la taille avant l’envoi. Ce contrôle côté navigateur ne remplace pas une analyse antivirus. La réception réelle, le CAPTCHA et l’activation dépendent du service FormSubmit.

Documentation consultée : <https://formsubmit.co/documentation>.

## Modifier la veille et les langues

La veille est dans `pages/veille.html`. Les traductions sont dans `js/i18n/fr.js`, `en.js`, `ar.js` et `zh.js`. Chaque nouveau texte doit avoir ses quatre versions. Les clés sont les textes français.

La date de dernière mise à jour et « environ 14 mois » sont calculées pour le 8 octobre 2026. Lors d’une prochaine mise à jour, vérifier à nouveau les échéances et modifier les quatre langues ensemble. Les sources et leur rôle sont listés dans `SOURCES-VEILLE.md`.

## Publier cette mise à jour

Conserver le dossier `assets` et tous les fichiers existants. Remplacer les fichiers modifiés et ajouter `pages/merci.html`. Sur GitHub Pages, envoyer le contenu du dossier `portfolio-imrane-boumaza` à la racine du dépôt existant, puis attendre la fin du déploiement. Ne pas changer le domaine personnalisé déjà configuré.

Après publication, contrôler les deux pages dans les quatre langues et faire le test de réception FormSubmit décrit ci-dessus.

</details>
