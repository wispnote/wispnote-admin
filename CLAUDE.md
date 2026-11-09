# WispNote Admin

Private admin panel for WispNote. Separate from the open-source monorepo in `../wispnote` on
purpose: the product repo gets no admin endpoints. This repo will talk to the WispNote
Postgres database directly; today it has no database connection at all.

| Path | What | Stack |
| --- | --- | --- |
| `apps/api` | Admin HTTP API, serves the built web app in production | Node 22, TypeScript, Express 5, jsonwebtoken, zod, bcryptjs |
| `apps/web` | Admin dashboard | Vite, React 18, TypeScript, antd 5, TanStack Query, react-router, react-hook-form + yup |

## Running

```
cp .env.example .env            # then fill ADMIN_PASSWORD_HASH and JWT_SECRET
npm run admin:hash -- 'password' # prints the bcrypt hash for ADMIN_PASSWORD_HASH
npm install
npm run dev                     # api on http://127.0.0.1:8100, web on http://localhost:5173
```

The web dev server proxies `/api` to the API. `npm run build && npm start` builds both and
serves the web bundle from the API on one origin, which is how the Docker image runs.

## Auth

One admin account, defined by `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` in the environment.
There is no registration and no user table. `POST /api/auth/login` returns a JWT (HS256, signed
with `JWT_SECRET`, 12 h) that the web app keeps in `localStorage` and sends as
`Authorization: Bearer <token>`. The `isAuth` middleware in `utils/authentication-helper.ts`
verifies it and checks the email against the configured admin; nothing is stored server side,
so logout is client side only. Login is rate limited per IP. Unknown emails still run a bcrypt
compare against a dummy hash so both failure branches take the same time.

## Conventions

### API layout

Mirrors `merakserhat/bilfind_backend`. Kebab-case file names, one folder per concern under
`apps/api/src`:

| Path | Role |
| --- | --- |
| `index.ts` | Builds the Express app, mounts one router per domain under `/api/<domain>`, then the web app, 404 and error handler |
| `routes/<domain>.ts` | `express.Router()`, one line per endpoint. Wiring only: path, middleware (`isAuth`, rate limit), handler |
| `controllers/<domain>/<verb>-<name>-handler.ts` | One default-exported handler per endpoint. Validates the body with a zod schema declared in the file, holds the business logic, responds through `ApiHelper`. Throws `ApiError`; Express 5 forwards async rejections to the error handler |
| `clients/<domain>-client.ts` | Data access, one static class per table or external system. All SQL lives here once `pg` arrives |
| `models/<domain>-model.ts` | `T`-prefixed types shared by controllers and clients |
| `utils/` | `config`, `api-helper` (`ApiError`, `ApiHelper`, 404 and error middleware), `authentication-helper` (JWT sign, `isAuth`), `hashing-helper`, `logging`, `validation-helper`, `web-static`, `error-codes` |

Routes never contain logic. Controllers never run SQL; they call clients.

### Web

Same as `../wispnote/apps/desktop/CLAUDE.md` where they apply:

- `T`-prefixed types, `Name.hooks.ts`, `Name.types.ts`, `Name.constants.ts`, `views/` for
  sub-components, a barrel `index.ts` per module.
- Function components, default-exported at the bottom. No inline functions in JSX; name the
  handler.
- Optional JSX renders with `cond && (...)`, never a ternary ending in `: null`.
- Absolute imports by top-level folder (`api/...`, `pages/...`). Aliases live in
  `apps/web/vite.aliases.ts` and must match `paths` in `tsconfig.app.json`.
- Server state through TanStack Query hooks named `use[Action][Domain]`.
- Responses are `{ result }`; errors are `{ errorCode, errorMessage }`, same shapes as the
  WispNote backend so types can be copied across.
- No comments in `apps/web/src`.
- Prettier: single quotes, width 100, trailing commas es5.

## Docs

Design notes go in `.ai/docs/` (gitignored). The analysis that led to this repo is at
`../wispnote-admin-analysis.md` until it moves here. Never create a markdown file unless asked.
