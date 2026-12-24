FROM node:18-slim

WORKDIR /app

COPY backend/package*.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY backend ./

CMD ["node", "server.js"]
