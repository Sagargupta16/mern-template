# CLAUDE.md

> Stacks on the workspace root `CLAUDE.md`, which loads by itself. Only what the code does not show.

MERN starter (JWT auth, email OTP, rate limiting), the public GitHub template this workspace scaffolds new repos from. It is not deployed anywhere itself. A change here reaches every repo scaffolded later, so keep it generic.

## Run and check

```
npm run install-all                  # root, server/ and client/ (three npm trees, no workspaces)
cp server/.env.example server/.env   # then fill values
npm run dev                          # client on :3000, server on :5000
docker compose up -d --build         # production image plus mongo on :5000 (needs server/.env)
```

No test suite. Before a PR: `npm --prefix client run lint`, `npm run build`, `node --check server/index.js`. CI (`ci.yml`) runs those, then builds the compose stack with an empty `server/.env` and curls `/health`, `/` and `/token-check` (401).

## Not visible in the code

- npm, not pnpm: `install-all` and the root scripts are npm-wired. Keep it npm unless all three trees move at once.
- `server/.env.example` is the source of truth for env var names.
- Node is pinned in three places that must move together: `.nvmrc`, `.github/workflows/ci.yml` and `ARG NODE_VERSION` in `Dockerfile`. They disagree today: the first two are on 26, the `Dockerfile` on 24 (checked 2026-12-29).

## Gotchas

- The server exits if `DB_CONNECTION_STRING` is missing or Mongo is unreachable, so fill `server/.env` before `npm run dev`.
- The Vite proxy forwards only `/auth`, `/users`, `/token-check` and `/health`. A new backend prefix goes into `client/vite.config.js`, or the client gets 404s in dev.
- A new route that touches the database needs `limiter` before any database-hitting middleware (CodeQL `js/missing-rate-limiting`). `/users` already gets it through `router.use(limiter)`; adding it per route too would count each request twice.
- A body value that reaches a Mongoose query must be a plain string: coerce it like `toSafeString` in `authController.js`, or reject it with 400 like `updateUser`. Wrap user-controlled values in `sanitizeLog()` before logging them.
- Keep new API routes above the production static serving and SPA fallback in `server/index.js`.
- In Docker the server runs as `node`, and `/app/server` is the only writable directory (winston writes `combined.log` there). Installs use `--ignore-scripts`, which works because bcrypt ships prebuilt binaries; a new native dependency needs `npm rebuild <pkg>` after `npm ci`.
- The client bundle calls `VITE_API_URL` or `http://localhost:5000`, so keep the compose `5000:5000` mapping or set the variable at build time.
- Signup verification and password reset fail at send time without a real `EMAIL_ID` and `EMAIL_PASSWORD`.
