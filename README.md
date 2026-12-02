# open-trading.ai

Institutional Angular site for [open-trading.ai](https://open-trading.ai)
(`www` CNAME serves the same app).

## App

- Nx workspace with Angular app **`site-ai`** (not named `www`)
- Brand kit under `brand/` (OT mark, tokens, voice, motion)
- Routes: `/` (hero, live-demo slot, features, risk) and `/about`
- Static container: multi-stage `Dockerfile` → nginx on port **8080**

## Local

```bash
npm ci
npm start
npm run lint
npm run build
```

## Container

```bash
docker compose build
docker compose up
# http://localhost:8088
```

Image: `ghcr.io/open-trading-ai/site-ai:latest`

## Deploy

1. **Image** — push to `dev` (or run **Publish site-ai image** in Actions).
   That builds and pushes `ghcr.io/open-trading-ai/site-ai:latest`.
   Lint/build CI alone does **not** publish a container.
2. **VPS** — from `/srv/itc-vps` (after uploading Makefile/compose stubs):

```bash
cd /srv/itc-vps
make upload-ot-site-ai   # once, if stubs not on the VPS yet
make update-ot-site-ai   # pull image + recreate container
make update-apache       # if Apache confs changed
```

Use **`make update-ot-site-ai`**, not a bare `update-ot-site-ai` shell command.
