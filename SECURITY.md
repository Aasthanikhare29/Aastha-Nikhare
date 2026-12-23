# Security

## Report a problem

Please don't open a public issue. Send the details privately through the site's contact page or, if it is available, "Report a vulnerability" in this repository's Security tab.

Include what you found, how to reproduce it and what someone could do with it. Please don't open, change or delete other people's data while testing.

Only the latest version on `main` is maintained.

## Handling secrets

- Keep secrets in `.env`, which Git ignores, or in your host's environment settings.
- Never put a secret in a `VITE_` variable. Those are included in the public site.
- Deleting a secret from the code doesn't remove it from Git history. If one is ever committed, replace it at the provider first, then clean up.

## Before going live

- [ ] Set your own admin email and password before the first run
- [ ] Set `APP_JWT_SECRET` to a random value of at least 32 characters
- [ ] Use a database password that has never been committed
- [ ] Limit `APP_CORS_ALLOWED_ORIGIN_PATTERNS` to your own site
- [ ] Serve the site and the API over HTTPS

## How access works

- Admin passwords are stored as BCrypt hashes.
- Logging in returns a JWT that lasts 24 hours. The browser keeps it in `localStorage`, so preventing script injection matters.
- Every `/api/admin` endpoint requires that token. Every account is an admin; there are no other roles.
- Uploads are limited to 10MB and an approved list of file extensions. They are saved under random names, and anyone with the link can open them.
