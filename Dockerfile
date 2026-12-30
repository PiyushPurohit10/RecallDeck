FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

FROM mongo:8.0
WORKDIR /app
COPY --from=build /usr/local/bin/node /usr/local/bin/node
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json deploy.sh ./
COPY server ./server
COPY shared ./shared
ENV NODE_ENV=production PORT=10000
EXPOSE 10000
USER mongodb
ENTRYPOINT ["/bin/sh", "/app/deploy.sh"]
