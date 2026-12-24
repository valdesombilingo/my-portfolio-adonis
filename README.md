# Valdes Ombilingo - Portfolio

**English** | [Français](./README.fr.md)

Personal portfolio of Valdes Ombilingo, a web developer and digital marketer based in Kinshasa, Democratic Republic of the Congo. The website presents my professional background, skills, and project case studies in web development and digital marketing.

**Live website:** [valdesombilingo.com](https://valdesombilingo.com)

## Features

- Responsive, server-rendered pages with accessible navigation.
- Professional background and project case studies.
- Interactive audio playback with WaveSurfer.js.
- Contact form with email delivery, input validation, and anti-spam protection.
- Consent-based Google Analytics tracking and cookie preferences.
- Search engine optimization with metadata, sitemap, and robots.txt.

## Tech stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js 24 |
| Backend | AdonisJS 7, TypeScript, Lucid ORM, VineJS |
| Rendering and UI | Edge, Tailwind CSS 4, Unpoly, Alpine.js |
| Build tools | Vite, TypeScript |
| Database | SQLite (better-sqlite3) |
| Email | AdonisJS Mail (SMTP) |
| Bot protection | Cloudflare Turnstile, AdonisJS Limiter |
| Code quality | ESLint, Prettier, Japa |

See [package.json](./package.json) for the dependency declarations and [package-lock.json](./package-lock.json) for the locked versions.

## Getting started

### Prerequisites

- Node.js 24.x and npm.
- Git.
- An SMTP test account or a TLS-enabled local mail service for testing email delivery.
- Cloudflare Turnstile test keys for local contact form testing.

SQLite does not require a separate database server.

### Local installation

```bash
git clone https://github.com/valdesombilingo/my-portfolio-adonis.git
cd my-portfolio-adonis
npm ci
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp .env.example .env`.

Configure the environment as described below, then initialize the application:

```bash
node ace generate:key
node ace migration:run
```

```bash
npm run dev
```

Or: `node ace serve --watch`

Open [http://localhost:3333](http://localhost:3333).

### Environment variables

Copy [.env.example](./.env.example) and set the values required by [start/env.ts](./start/env.ts). Do not commit `.env` or production credentials.

| Variables | Purpose |
| --- | --- |
| `TZ`, `NODE_ENV`, `PORT`, `HOST`, `LOG_LEVEL` | Runtime configuration |
| `APP_KEY`, `APP_URL` | Application secret and base URL |
| `SESSION_DRIVER` | Session storage (cookie by default in the example) |
| `SQLITE_DB_PATH` | Optional absolute path to the SQLite database |
| `MAIL_MAILER`, `MAIL_FROM_NAME`, `MAIL_FROM_ADDRESS` | Mail transport and sender |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD` | SMTP connection and authentication |
| `LIMITER_STORE` | Rate limiter storage; use `database` for persistent limits |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET`, `TURNSTILE_HOSTNAMES` | Turnstile widget and server-side verification |

Add `SMTP_USERNAME` and `SMTP_PASSWORD` to the local `.env`: they are required by the environment schema even though they are not listed in the current example. The [mail configuration](./config/mail.ts) uses implicit TLS (`secure: true`), so choose a compatible SMTP service and port.

For local development, use the official [Turnstile testing keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) with `NODE_ENV=development` and `TURNSTILE_HOSTNAMES=localhost,127.0.0.1`. Do not use test keys in production. Use an SMTP sandbox that captures outgoing messages without delivering them: the contact controller currently specifies a production recipient.

By default, the SQLite database is created at `tmp/db.sqlite3`. Database migrations initialize the required tables, including the rate limiting store.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with HMR |
| `node ace serve --watch` | Start the development server with automatic restarts |
| `npm run build` | Build the production application |
| `npm start` | Start the application from its production directory |
| `npm run test` | Run the Japa test runner |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm run format` | Format project files with Prettier |

Run linting, type checking, and the production build before releasing changes. The test runner is configured in the project; automated test coverage should not be assumed.

## Project structure

```text
app/             Controllers, services, validators, and middleware
config/          Application and package configuration
database/        Migrations and database schema
public/          Static assets
resources/
  css/           Theme and reusable styles
  js/            Client-side behavior
  views/         Edge layouts, components, pages, and emails
start/           Routes, middleware, environment, and rate limiters
tests/           Test configuration and test suites
```

## Security and privacy

The contact form uses server-side input validation, CSRF protection, Cloudflare Turnstile verification, a honeypot, database-backed rate limiting, and duplicate submission prevention. These controls complement each other.

Analytics requires the visitor's consent. See the site's [privacy policy](https://valdesombilingo.com/confidentialite) for details. Never expose application secrets, SMTP credentials, or Turnstile secret keys.

## Deployment

The production website is hosted on Hostinger. Build the application with `npm run build` and deploy the generated `build/` directory using the Node.js 24 runtime.

Use production environment variables supplied by the hosting platform. Install production dependencies in the deployed application, and configure the startup entry point (the build includes `server.cjs`, which delegates to `bin/server.js`).

In production, set `SQLITE_DB_PATH` to an absolute, writable path outside the deployment directory and public web root. Preserve and back up this database across deployments. Run the following commands in the deployed application directory after taking any necessary database backup:

```bash
npm ci --omit=dev
node ace migration:run --force
npm start
```

Use the hosting platform's process management to start or restart the application. Verify the migration status and contact form after deployment.

## Versioning

Stable versions are identified by semantic version tags and documented in [GitHub Releases](https://github.com/valdesombilingo/my-portfolio-adonis/releases). The `main` branch reflects the production codebase; `develop` and feature branches are used for ongoing changes.

## License

No open-source license has been granted. The project is marked `UNLICENSED` in package.json.

## Author

**Valdes Ombilingo** - Web developer and digital marketer.

- [Portfolio](https://valdesombilingo.com)
- [GitHub](https://github.com/valdesombilingo)
- [LinkedIn](https://www.linkedin.com/in/valdes-ombilingo-b94a72359)
- [Instagram](https://www.instagram.com/valdes__val)
