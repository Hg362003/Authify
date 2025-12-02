FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
# Install all dependencies (including dev) so Prisma CLI is available
RUN npm ci

COPY prisma ./prisma
COPY src ./src
COPY .env ./

RUN npx prisma generate

EXPOSE 4000

# Run migrations on container start, then launch the server
CMD ["sh", "-c", "npx prisma migrate deploy && node src/server.js"]


