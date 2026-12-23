# Contributing

Follow the [README](README.md) to get the site running. Read the [brand guidelines](BRAND_GUIDELINES.md) before changing anything visible.

## Make a change

1. Create a branch from `main`, such as `fix/contact-errors`.
2. Keep the change to one topic.
3. Run the checks:

   ```bash
   npm run lint
   npm test
   npm run build
   ```

4. For visual changes, check both themes, phone width, keyboard use and reduced motion.
5. Open a pull request that says what changed and why. Add before and after screenshots if it is visible.

Write commit messages as a short instruction: "Fix React Router routes on Vercel".

## Frontend

- Use function components, with styles in a CSS Module beside the component.
- Look in `src/components/ui` before making a new control.
- Use the tokens in [global.css](src/styles/global.css). If you need a new illustration or effect color, add it to [palette.css](src/styles/palette.css). Lint fails on raw colors.
- Canvas drawing and native color inputs can't read CSS tokens directly, so use [colors.js](src/styles/colors.js) there.
- Read site content through the `public…Service` objects with `usePublicData`, so pages update when the API responds.
- Animations in JavaScript must respect `useReducedMotion`.

### Add a public page

1. Create the page in `src/pages`.
2. Add a lazy import and a route in [App.jsx](src/App.jsx).
3. Add it to [workspaceFiles.js](src/components/common/workspaceFiles.js) to show it in the sidebar and path bar.

### Add a component to the library

Add an entry to [catalog.jsx](src/pages/componentLab/catalog.jsx) with its description, controls and example code.

## Tests

Tests use Vitest and Testing Library. Put them in a `__tests__` folder and name them `*.test.jsx`. Test what a visitor sees and does, and find elements by role or label. For components that contain links, use `renderWithRouter` from [src/test/utils.jsx](src/test/utils.jsx).

Admin tests are in `src/admin/__tests__`. They replace only the network, so they check what is really sent to the API.

Backend tests run with `mvn test` in `backend`, against an in-memory database.

## Backend

Requests pass from controller to service to repository.

- Put public reads under `/api` and anything that changes content under `/api/admin`. Only `/api/admin` requires a login.
- Accept request DTOs, validate them, and return `ApiResponse`.
- Throw `ResourceNotFoundException` or `BadRequestException` and let `GlobalExceptionHandler` build the response.
- Update [docs/API.md](docs/API.md) when an endpoint changes.

Hibernate updates the database tables at startup, so changing an entity can change a real database. Test against a separate one.

## Don't commit

- `.env` or any password, key or token
- Build output, logs or uploaded files
- Backup copies of source folders; use a branch instead
