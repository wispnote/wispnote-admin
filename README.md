# WispNote Admin

The admin panel for [WispNote](https://wispnote.app). It approves or rejects people waiting for access and turns feature flags on and off.

It talks to the WispNote Postgres database directly, so the [product repo](https://github.com/wispnote/wispnote) carries no admin endpoints.

| Path | What | Stack |
| --- | --- | --- |
| `apps/api` | HTTP API; in production it also serves the web app | Node 22, TypeScript, Express 5, pg, nodemailer |
| `apps/web` | Dashboard | Vite, React 18, antd 5, TanStack Query |

## Run

Start the WispNote database first (`make up` in the `wispnote` repo), then:

```bash
cp .env.example .env
npm install
npm run admin:hash -- 'your password'   # put the output in ADMIN_PASSWORD_HASH
npm run dev
```

Also set `ADMIN_EMAIL` and a `JWT_SECRET` of at least 32 characters in `.env`. The API runs on http://127.0.0.1:8100 and the dashboard on http://localhost:5173.

For production, `npm run build && npm start` or the `Dockerfile` serve both from one port.

## Sign-in

There is one admin, set by `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH`. No sign-up, no user table. Login returns a 12-hour JWT and is rate limited per IP.

## Mail

With `MAIL_PROVIDER=mock` (the default), approve and reject mails are only logged. Set it to `smtp` and fill the `SMTP_*` values to send them.

## Database

The backend owns the schema through Flyway; this repo never runs migrations. It reads and updates the `member` and `feature_flag` tables.
