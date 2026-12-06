# Cloudflare integration scaffold (future phase)

The public GitHub Pages frontend has no database binding. This folder is preparation only and does not expose a working API.

When enabling it later:

1. Create the D1 database and set its ID in `wrangler.toml`.
2. Apply `migrations/0001_initial.sql`.
3. Implement authenticated owner/admin operations, public RSVP and moderated guestbook endpoints in `src/index.js`.
4. Add input validation, request size limits, rate limits, spam controls, retention rules and privacy notice.
5. Set the Worker API URL in the frontend configuration and test the complete flow before publishing.

Do not put Cloudflare secrets or private guest details in this static repository.
