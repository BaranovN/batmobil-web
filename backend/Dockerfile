# backend/Dockerfile (заменить на содержимое ниже)
FROM node:20-bullseye-slim

WORKDIR /app

# Копируем package.json и package-lock.json и ставим зависимости в образ (не копируем node_modules с хоста)
COPY package*.json ./

RUN npm ci --omit=dev --no-audit --no-fund || npm install --no-audit --no-fund

# Копируем весь код после установки зависимостей
COPY . .

# Генерируем Prisma Client внутри образа (для linux)
RUN npx prisma generate || true

EXPOSE 4000
CMD ["node", "src/index.js"]