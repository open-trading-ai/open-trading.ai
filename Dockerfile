# Static Angular site-ai → nginx on :8080
FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx nx build site-ai --configuration=production

FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY deploy/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/apps/site-ai/browser /usr/share/nginx/html
EXPOSE 8080
