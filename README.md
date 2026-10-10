# TaskPulse - Full-Stack Task Management Platform

A modern, production-grade Task Management application built for a developer skills assessment. Features full CRUD operations, live analytics, responsive desktop & mobile layouts, dark/light theme toggle, and database persistence powered by **Neon PostgreSQL** with **Better Auth** authentication.

---

## 🛠 Tech Stack

* **Framework:** [Next.js App Router](https://nextjs.org/) (Next.js 16 + React 19)
* **Language:** [TypeScript](https://www.typescriptlang.org/) (strict mode)
* **Database:** [Neon PostgreSQL](https://neon.tech/) (Serverless Postgres with native pooling)
* **ORM:** [Prisma ORM 7](https://www.prisma.io/) (`@prisma/client` + `@prisma/adapter-pg`)
* **Authentication:** [Better Auth](https://www.better-auth.com/) (Session-based auth with salted password hashing)
* **Validation:** [Zod](https://zod.dev/) & [React Hook Form](https://react-hook-form.com/) (`@hookform/resolvers`)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Theming:** [next-themes](https://github.com/pacocoursey/next-themes) (Light, Dark, and System modes)

---

## ✨ Features

1. **Public Landing Page:**
   * Modern SaaS design with value proposition, live UI mockup, feature breakdown, and tech stack badges.
2. **Authentication:**
   * Secure registration and login powered by Better Auth.
   * HTTP-only session cookies and password encryption stored in Neon PostgreSQL.
3. **Task Dashboard:**
   * **Full CRUD Operations:** Create, view, edit, complete, and delete tasks.
   * **Dual View Modes:** Card Grid View and dense Table View.
   * **Instant Status Toggle:** One-click task completion checkbox with strikethrough styling and `completedAt` timestamp tracking.
   * **Search & Filters:** Real-time search by title, description, or tags; status filtering (All, To Do, In Progress, Completed); priority filtering (All, Low, Medium, High, Urgent).
   * **Sorting:** Sort by creation date (newest/oldest), due date (earliest/latest), and title (A-Z).
4. **Task Statistics & Analytics:**
   * Summary metric cards for Total Tasks, Completed, In Progress, and Overdue tasks.
   * Dedicated `/dashboard/analytics` view with completion rate progress bars, priority distribution, and recent activity.
5. **Responsive Layouts:**
   * Desktop sidebar with workspace navigation, database connection indicator, and profile quick actions.
   * Mobile navigation with responsive slide-over drawer.
6. **Profile & Account Management:**
   * Account summary, member join date, total tasks created, and inline display name editing.
   * Secure sign-out action with redirect to login.
7. **REST API Endpoints:**
   * Fully authenticated endpoints under `/api/tasks`, `/api/tasks/[id]`, `/api/tasks/stats`, and `/api/profile`.

---

## 🗄️ Database Schema (Prisma ORM)

```prisma
model User {
  id            String    @id @default(cuid())
  name          String
  email         String    @unique
  emailVerified Boolean   @default(false)
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  sessions      Session[]
  accounts      Account[]
  tasks         Task[]
  @@map("user")
}

model Session {
  id        String   @id @default(cuid())
  expiresAt DateTime
  token     String   @unique
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  ipAddress String?
  userAgent String?
  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@index([userId])
  @@map("session")
}

model Task {
  id          String       @id @default(cuid())
  title       String
  description String?
  status      TaskStatus   @default(TODO)
  priority    TaskPriority @default(MEDIUM)
  dueDate     DateTime?
  completedAt DateTime?
  tags        String?
  userId      String
  user        User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  @@index([userId])
  @@index([status])
  @@index([priority])
  @@index([dueDate])
  @@index([createdAt])
  @@map("task")
}

enum TaskStatus {
  TODO
  IN_PROGRESS
  COMPLETED
}

enum TaskPriority {
  LOW
  MEDIUM
  HIGH
  URGENT
}
```

---

## 🔌 REST API Reference

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/sign-up/email` | Register a new user | No |
| `POST` | `/api/auth/sign-in/email` | Sign in with email and password | No |
| `POST` | `/api/auth/sign-out` | End active user session | Yes |
| `GET` | `/api/auth/get-session` | Retrieve active user session | Yes |
| `GET` | `/api/tasks` | List tasks (supports `search`, `status`, `priority`, `sortBy`, `sortOrder`) | Yes |
| `POST` | `/api/tasks` | Create a new task (Zod validated) | Yes |
| `GET` | `/api/tasks/:id` | Retrieve single task by ID | Yes |
| `PATCH` | `/api/tasks/:id` | Update task fields / toggle completion | Yes |
| `DELETE` | `/api/tasks/:id` | Delete task permanently | Yes |
| `GET` | `/api/tasks/stats` | Aggregate task statistics and counts | Yes |
| `GET` | `/api/profile` | Fetch user profile and task counts | Yes |
| `PATCH` | `/api/profile` | Update profile display name | Yes |

---

## 🚀 Getting Started

### 1. Prerequisites
* Node.js v20+ or v24
* npm, pnpm, or bun

### 2. Environment Variables
Create or verify `.env` contains:

```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"
BETTER_AUTH_SECRET="<32-character-secret>"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Database Migration & Client Generation
```bash
npx prisma db push
npx prisma generate
```

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Running Production Build
```bash
npm run build
npm run start
```

### 6. Running Integration Tests
```bash
node test-app.mjs
```
The automated test suite verifies:
* Public landing page rendering
* Better Auth user registration & session generation
* Session verification
* Task creation with Zod validation
* Filter queries (Status, Priority, Search text)
* Task updates and `completedAt` timestamp setting
* Task analytics aggregation
* Profile retrieval & display name updates
* Task deletion and database consistency
