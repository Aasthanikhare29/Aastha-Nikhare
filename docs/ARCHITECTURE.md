# Architecture

The project has two parts that deploy separately: a React single-page site and a Spring Boot API with a PostgreSQL database.

```text
Browser (React)  ->  /api (Spring Boot)  ->  PostgreSQL (Supabase)
      |                      |
 localStorage          uploads folder
```

Supabase is used only as a PostgreSQL host. The site never connects to it directly.

## Frontend

[App.jsx](../src/App.jsx) chooses between the public site and the admin area by path. Every page except home loads when it is first visited.

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/projects`, `/projects/:id` | Project list and details |
| `/blog`, `/blog/:slug` | Blog list and post |
| `/journey` | Experience timeline |
| `/contact` | Contact form |
| `/components` | Component library |
| `/admin/*` | Admin area |

`/skills`, `/things-i-love` and `/testimonials` are old addresses that redirect to home.

The blog code uses the name "challenges" (`Challenges.jsx`, `src/components/challenges`). They are the same feature.

### How content loads

[adminDataService.js](../src/admin/services/adminDataService.js) supplies the public pages:

1. A page reads content from `localStorage`, so it can show something at once.
2. The service asks the API for that content, once per page load.
3. When the API answers, the service saves the result and sends a `portfolio:data` event.
4. `usePublicData` hears the event and the page updates.

If the API can't be reached, the page keeps what it has. Projects, blog posts, experience and skills can also use bundled content from `src/data`.

### How the admin area saves

[adminContent.js](../src/admin/services/adminContent.js) loads lists from `/api/admin`, so drafts and hidden items are included. A change is sent to the API first and appears on screen only once the API accepts it. If it is refused, the form stays open with the reason. Only published items are copied to `localStorage`; messages never are.

### Themes

A small script in [index.html](../index.html) sets the theme before the first paint, which avoids a flash of the wrong one. The choice is saved as `portfolio-theme`. Until a visitor chooses, the site follows their system setting.

### Outside services

- Google Fonts, for Geist, Geist Mono and Caveat
- `github-contributions-api.jogruber.de`, for the GitHub activity chart

## Backend

| Package | Job |
| --- | --- |
| `controller` | Endpoints |
| `service`, `service.impl` | Application logic |
| `repository` | Database access |
| `entity` | Database tables |
| `dto` | Request and response shapes |
| `security` | JWT creation, checking and error responses |
| `config` | Security rules, first-run data and schema fixes |
| `exception` | Turns errors into consistent responses |
| `util` | File uploads and JSON conversion |

At startup:

1. Hibernate creates or updates tables to match the entities.
2. `DataInitializer` adds an admin, a profile and site settings if they are missing.
3. `SchemaFixRunner` widens some text columns and makes slugs unique.

There is no migration tool, so table changes have no history and no rollback.

## Known limits

- **Uploads are stored on the server's disk** and need permanent storage.
- **Some profile fields aren't shown on the site yet:** years of experience, projects completed, hero heading, short intro, about image, the button link and second button, personal values, interests and achievements.
- **Extra form fields are stored as JSON.** Fields without their own column go in `extra`, limited to the names each request class allows. They can't be searched or sorted in SQL.
- **CI doesn't run the backend tests.** Run `mvn test` in `backend`.
