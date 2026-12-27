# Signup and profile directory

![Angular](https://img.shields.io/badge/Angular-17425B?style=flat) ![Express](https://img.shields.io/badge/Express-16685F?style=flat) ![MongoDB](https://img.shields.io/badge/MongoDB-474779?style=flat) ![Bun](https://img.shields.io/badge/Bun-774654?style=flat)

A classroom signup flow that validates a form and displays profiles from MongoDB.

![Signup and profile directory preview](screenshots/screenshot1.jpg)

## Getting started

Use Bun 1.5 and Node.js 20.19 for this Angular 17 project.

Set `DB_CONNECTION_URL` in `backend/.env` to a local MongoDB URI. The API uses port 8000. Open http://localhost:4200. Use synthetic data only. The profile directory is public and exposes contact information. New passwords are hashed with scrypt. Existing plaintext records need a separate reset or migration before use. The production frontend expects a same-origin `/api` route.

```sh
bun install --frozen-lockfile
bun run setup
bun run dev
```

Run `bun run build` to create a production build.

[License](LICENSE)
