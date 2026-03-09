# 📊 Finance Tracker

A full-stack, real-time personal finance and budget management application. Track your expenses, manage multiple budgets, get real-time alerts, and analyze your financial health with interactive visualizations.


## ✨ Features

- **Enterprise-Grade Authentication:** Powered by [Scalekit](https://scalekit.com/) for secure B2B SSO and social logins.
- **Real-Time Alerts:** Instant notifications for budget thresholds using WebSockets (Socket.io) and Redis.
- **Interactive Dashboards:** Visual insights into your spending habits powered by Recharts.
- **Modern UI:** Built with Next.js 16, React 19, Tailwind CSS v4, and shadcn/ui for a polished, responsive, dark-mode-first experience.
- **Robust Backend:** Node.js/Express API with Prisma ORM and PostgreSQL (Neon).
- **Containerized:** Fully Dockerized frontend, backend, and Redis cache for seamless deployment.

---

## 🏗️ Architecture & Tech Stack

### Frontend
- **Framework:** Next.js (App Router, Turbopack) & React 19
- **Styling:** Tailwind CSS v4, framer-motion, shadcn/ui
- **Data Visualization:** Recharts
- **State & Real-time:** Socket.io-client, Axios, Context API

### Backend
- **Server:** Node.js with Express.js (TypeScript)
- **Database:** PostgreSQL (hosted on [Neon](https://neon.tech/))
- **ORM:** Prisma
- **Caching & Pub/Sub:** Redis
- **Auth:** Scalekit SDK, JWT

### DevOps
- **Containerization:** Docker & Docker Compose
- **Deployment Target:** AWS EC2 (Ubuntu)

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v20+)
- [Docker](https://www.docker.com/) (for running Redis locally)
- A [Scalekit](https://scalekit.com/) account
- A PostgreSQL database (e.g., [Neon](https://neon.tech/))

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/fintracker.git
cd fintracker
```

### 2. Environment Variables

**Backend (`backend/.env`)**
```env
PORT=5001
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
FRONTEND_URL="http://localhost:3000"
JWT_SECRET="your_super_secret_jwt_key"
REDIS_URL="redis://localhost:6379"

# Scalekit
SCALEKIT_ENVIRONMENT_URL="https://your-org.scalekit.dev"
SCALEKIT_CLIENT_ID="your_client_id"
SCALEKIT_CLIENT_SECRET="your_client_secret"
SCALEKIT_CALLBACK_URL="http://localhost:5001/api/auth/callback"
```

**Frontend** (No `.env` required by default for local dev, falls back to `http://localhost:5001`).

### 3. Run Backend
Start the Redis container, install dependencies, run migrations, and start the dev server.
```bash
# Start Redis
docker run -d -p 6379:6379 --name redis redis:7-alpine

cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### 4. Run Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
Access the application at `http://localhost:3000`.

---
### 5. Build and start the containers:
    ```bash
    docker compose up -d --build
    ```

---

## 📂 Project Structure

```text
fintracker/
├── backend/                # Express API & WebSocket Server
│   ├── prisma/             # Database schema & migrations
│   ├── src/
│   │   ├── config/         # App configurations (Prisma, Redis, Scalekit)
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth & validation
│   │   ├── routes/         # Express routers
│   │   └── services/       # Core business logic
│   └── Dockerfile          # Optimized backend image
│
├── frontend/               # Next.js Application
│   ├── app/                # Next.js App Router pages
│   ├── components/         # Reusable React components (shadcn)
│   ├── context/            # Global state (Auth)
│   ├── hooks/              # Custom React hooks (useSocket)
│   ├── lib/                # Utility functions & Axios setup
│   └── Dockerfile          # Multi-stage Next.js standalone image
│
└── docker-compose.yml      # Production orchestration
```

## 📄 License
This project is licensed under the MIT License.
