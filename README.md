# Authify API (Authify)

A small internship-ready backend + frontend demo implementing authentication, role-based access, and a tasks CRUD. Backend: Node.js + Express + Prisma (Postgres). Frontend: React (Vite).

## Quickstart (local, minimal)

1. Clone repo  
2. Copy `.env.example` to `.env` and fill values  
3. Install & migrate

   ```bash
   npm install
   npx prisma generate
   npx prisma migrate dev --name init
   npm run dev
   ```

Seed admin (optional):

```bash
node src/seed/admin.seed.js
```

Start frontend:

```bash
cd frontend
npm install
npm run dev
```

API endpoints

- POST /api/v1/auth/register — register
- POST /api/v1/auth/login — login
- GET /api/v1/tasks — list tasks (protected)
- POST /api/v1/tasks — create
- GET/PUT/DELETE /api/v1/tasks/:id — single task operations

Notes

- Access token is returned as `accessToken` on login. Frontend stores it in `localStorage` (simple demo). For production, use http-only secure cookies.
- Swagger spec available at `docs/openapi.yaml`.
- Postman collection available at `docs/postman_collection.json`.

Docker

Run `docker-compose up --build` to start Postgres + app. After that run migrations inside container or adapt startup to run `npx prisma migrate deploy`.


