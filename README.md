# open-trading.ai

Institutional Angular site for [open-trading.ai](https://open-trading.ai)
(`www` CNAME serves the same app).

## App

- Nx workspace with Angular app **`site-ai`** (not named `www`)
- Brand kit under `brand/` (OT mark, tokens, voice)
- Static container: multi-stage `Dockerfile` → nginx on port **8080**

## Local

```bash
npm ci
npx nx serve site-ai
npx nx build site-ai
```

## Container

```bash
docker compose build
docker compose up
# http://localhost:8088
```

Image tag default: `ghcr.io/open-trading-ai/site-ai:latest`.
