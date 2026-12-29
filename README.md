# Aastha Nikhare: portfolio

The portfolio of Aastha Nikhare, a UI and Frontend Developer. The public site is styled as a code editor workspace, with dark and light themes. A private admin area manages the content through a Spring Boot API.

## What's inside

- **Public site:** home, about, projects, blog, journey and contact pages
- **Component library:** a `/components` page where you can change each component's props and copy its code
- **Admin area:** `/admin`, for editing projects, posts, skills, experience, testimonials, messages and more
- **API:** a REST API with JWT login, backed by PostgreSQL

## Tech stack

| Part | Built with |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, Framer Motion, CSS Modules |
| Backend | Java 17, Spring Boot 3.4, Spring Security, JPA/Hibernate |
| Database | PostgreSQL on Supabase |
| Checks | Vitest, Testing Library, Oxlint, GitHub Actions |

## Run the site

You need [Node.js](https://nodejs.org) 24, the version CI uses.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. If that port is busy, Vite uses the next one and prints the address. You don't need the backend to work on the public site: projects, blog posts, experience and skills have bundled content in [src/data](src/data). Without the backend, the contact form and admin login won't work.

## Run the backend

You need Java 17 or later, Maven and a Supabase project (or another PostgreSQL database).

1. Copy the example settings, then fill in your own values. If you already have a `.env`, edit that instead.

   ```bash
   cp .env.example .env
   ```

2. Before the first run, choose your admin email and password. See [Admin login](#admin-login).

3. Start the API:

   ```bash
   cd backend
   mvn spring-boot:run
   ```

The API runs at `http://localhost:8080/api`. It reads `.env` from the project root, and Hibernate creates or updates the tables when it starts.

### Settings

| Variable | Used by | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Frontend | API address. Defaults to `http://localhost:8080/api` |
| `SUPABASE_DB_URL` | Backend | JDBC connection string, starting with `jdbc:postgresql://` |
| `SUPABASE_DB_USERNAME` | Backend | Database user |
| `SUPABASE_DB_PASSWORD` | Backend | Database password |
| `APP_JWT_SECRET` | Backend | Signs admin logins. Use a random value of at least 32 characters |
| `APP_ADMIN_EMAIL`, `APP_ADMIN_PASSWORD` | Backend | The first admin account. Used only when the database has no users |

Without a long enough `APP_JWT_SECRET`, the API makes a temporary key and everyone is signed out when it restarts.

Anything starting with `VITE_` is included in the public site, so never put a secret in one.

### Admin login

If the database has no users, the API creates one admin from `APP_ADMIN_EMAIL` and `APP_ADMIN_PASSWORD` in `.env`. There is no default login. Changing these later doesn't change an existing account, and the admin area has no password change screen.

Sign in at `/admin/login` on the address Vite printed, such as `http://localhost:5173/admin/login`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Serves the built site locally |
| `npm test` | Runs the tests once |
| `npm run test:watch` | Runs the tests as you edit |
| `npm run lint` | Checks for raw colors, then runs Oxlint |

GitHub Actions runs lint, tests and a build on every push and pull request. Run the backend tests with `mvn test` in `backend`. They use a temporary in-memory database. CI runs them too, and checks that the container builds.

## Project structure

```text
src/
  admin/        Admin area and the shared content service
  components/   UI parts, cards, page sections and icons
  data/         Bundled content
  hooks/        Shared React hooks
  pages/        One component per public page
  services/     API client and blog service
  styles/       Global styles and color tokens
backend/        Spring Boot API
public/         Files served as they are
scripts/        Project checks
```

## Deploy

The site and the backend deploy together, as one Vercel project. [vercel.json](vercel.json) sends `/api` and `/uploads` to the backend and everything else to the site. The backend runs from [backend/Dockerfile](backend/Dockerfile), near the database in Tokyo.

1. In Vercel, open the project's **Settings > Environment Variables** and add `SUPABASE_DB_URL`, `SUPABASE_DB_USERNAME`, `SUPABASE_DB_PASSWORD` and `APP_JWT_SECRET`. Use the values from your own `.env`.
2. If `VITE_API_BASE_URL` is set there, delete it. [.env.production](.env.production) already points to `/api`.
3. Push a branch to get a test version. Merge to `main` to update the live site.

The backend sleeps after five quiet minutes, so the next request takes longer. Until it answers, the site shows its bundled content.

The hosted backend never changes the database tables. Run it locally once after changing an entity, and turn on row level security for any new table.

To host the backend elsewhere, build the same Dockerfile, set `VITE_API_BASE_URL` to its address, including `/api`, and set `APP_CORS_ALLOWED_ORIGIN_PATTERNS` to the site's address.

## More documentation

- [Brand guidelines](BRAND_GUIDELINES.md): logo, color, type, motion and voice
- [Architecture](docs/ARCHITECTURE.md): how the parts fit together, and known limits
- [API reference](docs/API.md): endpoints and response format
- [Contributing](CONTRIBUTING.md): how to make and check a change
- [Security](SECURITY.md): reporting a problem and handling secrets

## Rights

© Aastha Nikhare. All rights reserved. This repository has no open source license, so please ask before reusing the code, design or content.
