# TaskPulse - Full-Stack Task Management Platform

A modern, production-grade Task Management application built with Next.js App Router, Prisma ORM 7, Neon PostgreSQL, and Better Auth. Features full CRUD operations, live analytics, responsive desktop & mobile layouts, and dark/light theme support.

---

## Tech Stack

* **Framework:** [Next.js 16.5.3 App Router](https://nextjs.org/) (React 19, Turbopack, Cache Components, Partial Prefetching)
* **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode)
* **Database:** [Neon PostgreSQL](https://neon.tech/) (Serverless Postgres with pooling)
* **ORM:** [Prisma ORM 7](https://www.prisma.io/) (`@prisma/client` + `@prisma/adapter-pg`, configured via `prisma7.config.ts`)
* **Authentication:** [Better Auth](https://www.better-auth.com/) (HTTP-only session cookies with salted password hashing)
* **Validation:** [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/) (`@hookform/resolvers`)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Theming:** [next-themes](https://github.com/pacocoursey/next-themes) (Light, Dark, and System modes)

---

## Features

1. **Public Landing Page:** SaaS marketing page with live UI preview, feature breakdown, and tech stack badges.
2. **Authentication:** Registration, sign-in, and sign-out powered by Better Auth with HTTP-only session cookies persisted in PostgreSQL.
3. **Task Dashboard:**
   * Full CRUD operations (create, view, edit, complete, delete).
   * Dual view modes: Card Grid View and Table View.
   * One-click completion toggle with `completedAt` timestamp tracking.
   * Search by title, description, or tags; filter by status and priority; sort by created date, due date, or title.
4. **Statistics & Analytics:** Metric cards and `/dashboard/analytics` with completion rate, priority distribution, and recent activity.
5. **Profile & Account Management:** Profile overview, task count, inline display name editing, and sign-out at `/dashboard/profile`.
6. **Responsive UI & Theme Toggle:** Desktop sidebar, mobile navigation drawer, and hydration-safe dark/light mode toggle.
7. **Authenticated REST API:** Endpoints under `/api/tasks`, `/api/tasks/[id]`, `/api/tasks/stats`, and `/api/profile`.

---

## Database Schema (Prisma ORM)

Defined in [`prisma/schema.prisma`](prisma/schema.prisma) with Better Auth models (`User`, `Session`, `Account`, `Verification`) and `Task`:

* **`TaskStatus`:** `TODO`, `IN_PROGRESS`, `COMPLETED`
* **`TaskPriority`:** `LOW`, `MEDIUM`, `HIGH`, `URGENT`
* **`Task`:** `id`, `title`, `description`, `status`, `priority`, `dueDate`, `completedAt`, `tags`, `userId` (FK → `User`), `createdAt`, `updatedAt`, with indexes on `userId`, `status`, `priority`, `dueDate`, and `createdAt`.

---

## REST API Reference

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/sign-up/email` | Register a new user | No |
| `POST` | `/api/auth/sign-in/email` | Sign in with email and password | No |
| `POST` | `/api/auth/sign-out` | End active user session | Yes |
| `GET` | `/api/auth/get-session` | Retrieve active user session | Yes |
| `GET` | `/api/tasks` | List tasks (`search`, `status`, `priority`, `sortBy`, `sortOrder`) | Yes |
| `POST` | `/api/tasks` | Create a new task (Zod validated) | Yes |
| `GET` | `/api/tasks/:id` | Retrieve single task by ID | Yes |
| `PATCH` | `/api/tasks/:id` | Update task fields / toggle completion | Yes |
| `DELETE` | `/api/tasks/:id` | Delete task permanently | Yes |
| `GET` | `/api/tasks/stats` | Aggregate task statistics and counts | Yes |
| `GET` | `/api/profile` | Fetch user profile and task counts | Yes |
| `PATCH` | `/api/profile` | Update profile display name | Yes |

---

## Getting Started

### 1. Prerequisites
* Node.js v20+ (tested on v24)
* npm
* A [Neon PostgreSQL](https://console.neon.tech/) project (or any PostgreSQL database)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your values:

```bash
# PowerShell
Copy-Item .env.example .env

# macOS / Linux / Git Bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | Pooled PostgreSQL connection string used at runtime by Prisma & the app |
| `DATABASE_URL_UNPOOLED` | Direct (unpooled) connection string recommended for migrations and admin tasks |
| `NEON_BRANCH` | Active Neon branch name (e.g. `main`) |
| `BETTER_AUTH_SECRET` | Random 32-byte secret (generate with `openssl rand -hex 32`) |
| `BETTER_AUTH_URL` | Base URL for Better Auth trusted origins (e.g. `http://localhost:3000`) |
| `NEXT_PUBLIC_APP_URL` | Public app URL used by the auth client (e.g. `http://localhost:3000`) |

> **Never commit `.env` or share database credentials.** `.gitignore` excludes `.env*` while keeping `.env.example` tracked.

### 4. Push Schema & Generate Prisma Client
This project uses `prisma7.config.ts` instead of the default `prisma.config.ts`, so pass `--config prisma7.config.ts`:

```bash
npx prisma db push --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

### 5. View Database Tables
* **Local GUI (Prisma Studio):**
  ```bash
  npx prisma studio --config prisma7.config.ts
  ```
  Opens at [http://localhost:5555](http://localhost:5555) (for local development only).
* **Neon Console (Web):** Open your project at [console.neon.tech](https://console.neon.tech/), select your branch, and click **Tables** in the left sidebar.

### 6. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 7. Verify Build, Lint & Integration Tests
```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

With the server running against a dev/test database, you can run the integration test suite:
```bash
node test-app.mjs
```
*(Note: `test-app.mjs` creates a test user and sample tasks in the database configured in `.env`.)*

---

## Security & Upgrade Notes

* Upgraded from Next.js `16.4.0` to `16.5.3` (`eslint-config-next` matched at `16.5.3`) to address a published security advisory.
* Enabled `experimental.agentUpgrade: "security"` in [`next.config.ts`](next.config.ts).
* Fixed prerender error handling in `src/app/api/tasks/stats/route.ts` by calling `await connection()` outside `try/catch`.
* Fixed React 19 `react-hooks/set-state-in-effect` ESLint errors in `src/app/dashboard/profile/page.tsx` and `src/components/theme-toggle.tsx`.
