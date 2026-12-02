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

VPS TLS and Apache stubs live in `itc-vps` (`ot-site-ai`). Publish the image,
then `make upload-ot-site-ai` / `make update-ot-site-ai` on the VPS host.
