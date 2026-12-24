# Valdes Ombilingo - Portfolio

[English](./README.md) | **Français**

Portfolio personnel de Valdes Ombilingo, développeur web et marketeur digital basé à Kinshasa, en République démocratique du Congo. Le site présente mon parcours professionnel, mes compétences et mes études de cas en développement web et marketing digital.

**Site en ligne :** [valdesombilingo.com](https://valdesombilingo.com)

## Fonctionnalités

- Pages adaptatives rendues côté serveur, avec une navigation accessible.
- Présentation du parcours professionnel et des projets.
- Lecteur audio interactif avec WaveSurfer.js.
- Formulaire de contact avec envoi par e-mail, validation et protection anti-spam.
- Mesure d'audience Google Analytics soumise au consentement et gestion des préférences de cookies.
- Référencement naturel avec métadonnées, sitemap et robots.txt.

## Technologies

| Domaine | Technologie |
| --- | --- |
| Environnement d'exécution | Node.js 24 |
| Backend | AdonisJS 7, TypeScript, Lucid ORM, VineJS |
| Rendu et interface | Edge, Tailwind CSS 4, Unpoly, Alpine.js |
| Outils de compilation | Vite, TypeScript |
| Base de données | SQLite (better-sqlite3) |
| E-mail | AdonisJS Mail (SMTP) |
| Protection anti-bot | Cloudflare Turnstile, AdonisJS Limiter |
| Qualité du code | ESLint, Prettier, Japa |

Consulter [package.json](./package.json) pour les dépendances déclarées et [package-lock.json](./package-lock.json) pour les versions verrouillées.

## Démarrage

### Prérequis

- Node.js 24.x et npm.
- Git.
- Un compte SMTP de test ou un serveur de messagerie local compatible TLS pour tester les envois.
- Les clés de test Cloudflare Turnstile pour tester le formulaire en local.

SQLite ne nécessite pas de serveur de base de données séparé.

### Installation locale

```bash
git clone https://github.com/valdesombilingo/my-portfolio-adonis.git
cd my-portfolio-adonis
npm ci
cp .env.example .env
```

Sous Windows PowerShell, utiliser `Copy-Item .env.example .env` à la place de `cp .env.example .env`.

Configurer l'environnement comme indiqué ci-dessous, puis initialiser l'application :

```bash
node ace generate:key
node ace migration:run
```

```bash
npm run dev
```

Ou : `node ace serve --watch`

Ouvrir [http://localhost:3333](http://localhost:3333).

### Variables d'environnement

Copier [.env.example](./.env.example) et renseigner les valeurs requises par [start/env.ts](./start/env.ts). Ne jamais versionner le fichier `.env` ni les identifiants de production.

| Variables | Utilité |
| --- | --- |
| `TZ`, `NODE_ENV`, `PORT`, `HOST`, `LOG_LEVEL` | Configuration de l'environnement d'exécution |
| `APP_KEY`, `APP_URL` | Clé secrète et URL de base de l'application |
| `SESSION_DRIVER` | Stockage des sessions (cookie par défaut dans l'exemple) |
| `SQLITE_DB_PATH` | Chemin absolu facultatif vers la base SQLite |
| `MAIL_MAILER`, `MAIL_FROM_NAME`, `MAIL_FROM_ADDRESS` | Transport et expéditeur des e-mails |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD` | Connexion et authentification SMTP |
| `LIMITER_STORE` | Stockage des limites d'envoi ; utiliser `database` pour les rendre persistantes |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES` | Widget Turnstile et vérification côté serveur |

Ajouter `SMTP_USERNAME` et `SMTP_PASSWORD` au fichier `.env` local : ces variables sont requises par le schéma d'environnement, même si elles ne figurent pas dans l'exemple actuel. La [configuration mail](./config/mail.ts) utilise TLS implicite (`secure: true`) ; choisir un service SMTP et un port compatibles.

En développement local, utiliser les [clés de test officielles Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) avec `NODE_ENV=development` et `TURNSTILE_HOSTNAMES=localhost,127.0.0.1`. Ne jamais utiliser ces clés en production. Utiliser un bac à sable SMTP qui intercepte les messages sans les livrer : le contrôleur de contact indique actuellement un destinataire de production.

Par défaut, la base SQLite est créée dans `tmp/db.sqlite3`. Les migrations initialisent les tables nécessaires, notamment celle des limites d'envoi.

## Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarrer le serveur de développement avec HMR |
| `node ace serve --watch` | Démarrer le serveur avec redémarrage automatique |
| `npm run build` | Générer la version de production |
| `npm start` | Démarrer l'application depuis son dossier de production |
| `npm run test` | Lancer le gestionnaire de tests Japa |
| `npm run lint` | Exécuter ESLint |
| `npm run typecheck` | Vérifier les types TypeScript |
| `npm run format` | Formater les fichiers avec Prettier |

Exécuter le lint, la vérification des types et le build avant la publication des modifications. Le gestionnaire de tests est configuré, mais cela ne garantit pas une couverture automatisée.

## Structure du projet

```text
app/             Contrôleurs, services, validateurs et middlewares
config/          Configuration de l'application et des paquets
database/        Migrations et schéma de base de données
public/          Ressources statiques
resources/
  css/           Thème et styles réutilisables
  js/            Comportement côté client
  views/         Layouts Edge, composants, pages et e-mails
start/           Routes, middlewares, environnement et limiteurs
tests/           Configuration et suites de tests
```

## Sécurité et confidentialité

Le formulaire de contact utilise la validation côté serveur, la protection CSRF, la vérification Cloudflare Turnstile, un champ honeypot, la limitation des envois basée sur la base de données et la prévention des soumissions en double. Ces mécanismes se complètent.

La mesure d'audience nécessite le consentement du visiteur. Consulter la [politique de confidentialité](https://valdesombilingo.com/confidentialite) pour plus de détails. Ne jamais exposer les secrets de l'application, les identifiants SMTP ni les clés secrètes Turnstile.

## Déploiement

Le site de production est hébergé sur Hostinger. Générer la version de production avec `npm run build` puis déployer le dossier `build/` avec Node.js 24.

Utiliser les variables d'environnement de production fournies par l'hébergeur. Installer les dépendances de production dans l'application déployée et configurer le point d'entrée (le build contient `server.cjs`, qui délègue à `bin/server.js`).

En production, définir `SQLITE_DB_PATH` avec un chemin absolu accessible en écriture, situé hors du dossier de déploiement et de la racine web publique. Conserver et sauvegarder cette base entre les déploiements. Exécuter les commandes suivantes dans le dossier de l'application déployée, après toute sauvegarde nécessaire de la base :

```bash
npm ci --omit=dev
node ace migration:run --force
npm start
```

Utiliser le gestionnaire de processus de l'hébergeur pour démarrer ou redémarrer l'application. Vérifier l'état des migrations et le formulaire de contact après le déploiement.

## Gestion des versions

Les versions stables sont identifiées par des tags sémantiques et documentées dans les [Releases GitHub](https://github.com/valdesombilingo/my-portfolio-adonis/releases). La branche `main` représente le code de production ; `develop` et les branches de fonctionnalités servent aux évolutions.

## Licence

Aucune licence open source n'a été accordée. Le projet est déclaré `UNLICENSED` dans package.json.

## Auteur

**Valdes Ombilingo** - Développeur web et marketeur digital.

- [Portfolio](https://valdesombilingo.com)
- [GitHub](https://github.com/valdesombilingo)
- [LinkedIn](https://www.linkedin.com/in/valdes-ombilingo-b94a72359)
- [Instagram](https://www.instagram.com/valdes__val)
