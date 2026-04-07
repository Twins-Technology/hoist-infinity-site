# Node Hosting Deploy

This project is a Next.js application and should be deployed on hosting that supports persistent Node.js processes.

## Required environment

- Node.js `20.9.0` or newer
- npm
- Ability to run a long-lived Node.js app

## Upload these files

Upload the project source, especially:

- `app/`
- `components/`
- `hooks/`
- `lib/`
- `public/`
- `styles/`
- `package.json`
- `package-lock.json`
- `next.config.mjs`
- `postcss.config.mjs`
- `tsconfig.json`
- `next-env.d.ts`
- `middleware.ts`
- `.env.example`
- `ecosystem.config.cjs`

Do not upload:

- `node_modules/`
- `.next/`
- local log files
- `.env.local`

## Production env variables

Create a production `.env` with at least:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

## Server commands

Run these commands on the hosting server inside the project folder:

```bash
npm install
npm run build
npm run start
```

## PM2 option

If the hosting supports PM2:

```bash
npm install
npm run build
pm2 start ecosystem.config.cjs
pm2 save
```

## Reverse proxy

Point your domain or reverse proxy to:

- host: `127.0.0.1`
- port: `3000`

If your hosting gives you a different port, set `PORT` before starting the app.

## Quick note

This is a Node.js app, not static hosting. It must run with a process manager or a hosting panel that keeps the Node process alive.
