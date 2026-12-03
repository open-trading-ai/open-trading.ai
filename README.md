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

Keep the GHCR package **private**. Compose cannot pull with a PAT from `.env`
alone; the VPS logs into `ghcr.io` via `make login-ghcr-ot` before pull.

1. **Image** — push to `dev` (or run **Publish site-ai image** in Actions) so
   `ghcr.io/open-trading-ai/site-ai:latest` exists.
2. **Laptop** — upload stubs: `cd …/itc-vps && make upload-ot-site-ai`
   (and upload the updated Makefile / `make upload-apache` if needed).
3. **VPS** — `/srv/open-trading.ai/.env` (`chmod 600`) with:

```text
GHCR_USERNAME=OpenTradingAI
GHCR_TOKEN=<PAT with read:packages>
```

Package inherited access for OpenTradingAI / gRoussac is enough; keep the
package private. Compose stubs live under `/srv/itc-vps/open-trading.ai/`
(uploaded); the sibling `/srv/open-trading.ai/.env` is only for GHCR login.

4. Upload the **updated Makefile** from the laptop, then on the VPS:

```bash
cd /opt2/itc-vps && make upload   # or at least sync Makefile to the VPS
ssh itc-vps
cd /srv/itc-vps
make update-ot-site-ai   # docker login + pull + recreate
```

Run Make **on the VPS**, not on the laptop.
