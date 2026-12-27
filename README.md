# maxxx.dev

My home page. Next.js exports it as static files, and nginx serves them from a container.

## Run it

```bash
docker compose up -d --build
```

Open http://localhost:8024. Set `SITE_PORT` to use another port.

The container starts again after a crash and whenever Docker starts. After `docker compose stop` it stays off until you start it. On a Mac, switch on "Start Docker Desktop when you sign in" so that it also comes back after a reboot.

To install the newest system updates in the image:

```bash
docker compose build --pull --no-cache && docker compose up -d
```

Docker answers only on this computer. Put a tunnel or a reverse proxy with HTTPS in front of it.

## Change it

- Links, email, photo and jobs: `components/pages/landing/profile.ts`
- Text and layout: `components/pages/landing/LandingPage.tsx`

With Node.js 26: `npm ci`, then `npm run dev`. Run `npm run check` before a commit.

## Deploy

```bash
deploy/deploy.sh
```

It builds and starts the site on the home server. The Cloudflare tunnel reaches it at `http://maxxx-dev:8080`. Run it about once a month, because it also installs system updates.
