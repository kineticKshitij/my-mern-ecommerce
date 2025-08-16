# MERN E‑commerce Starter

This repository is a starter MERN (MongoDB, Express, React, Node) application for an e‑commerce website. It provides a minimal but complete scaffold so you can iterate quickly.

What you'll find here
- Backend: Express API with JWT authentication, Mongoose models (User, Product, Order), basic middleware, and a seed script.
- Frontend: React app (Vite) with Home, Product, Cart pages, a shared axios client, and a Vite proxy for local development.
- Seed data: creates sample products and an admin user.

Quick start (PowerShell)
1. Start MongoDB (local or docker).
2. Backend

```powershell
cd D:\test\mern-ecommerce\backend
npm install
copy .env.example .env
# edit .env to set MONGO_URI and JWT_SECRET if needed
npm run seed   # creates admin user and sample products
npm run dev
```

3. Frontend

```powershell
cd D:\test\mern-ecommerce\client
npm install
npm run dev
```

Open your browser at http://localhost:5173 and the React app will proxy API requests to the backend on port 5000.

Admin credentials (from seeder)
- email: admin@example.com
- password: admin123

Next steps / Extensions
- Add payment integration (Stripe, PayPal).
- Add image upload and CDN support.
- Add product search, filters, and pagination.
- Harden security (rate limiting, helmet, input validation) and add tests.

Files of note
- `backend/src` - Express app and routes
- `backend/seed/seed.js` - seeder for admin and products
- `client/src` - React app
- `client/vite.config.js` - proxy config for /api to backend

If you want, I can now add: a cart persistence flow, Stripe checkout wiring (test mode), Dockerfiles, or unit tests — tell me which next.
I added Dockerfiles and a docker-compose configuration. To build and run with Docker Compose on the target machine:

```powershell
cd D:\test\mern-ecommerce
docker compose build
docker compose up -d
```

This will start MongoDB, the backend (port 5000) and the frontend served via nginx (port 5173 mapped to 80 in the container).
