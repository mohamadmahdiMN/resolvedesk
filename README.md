# ResolveDesk

> A modern, multi-tenant customer-support platform with a public ticket portal, AI-assisted triage, and a production-style TypeScript backend.

ResolveDesk is a portfolio project built to demonstrate end-to-end product engineering: secure workspaces, public customer intake, persisted support workflows, and responsible AI assistance.

## Why it matters

Support teams need a single place to receive, prioritize, and resolve customer requests. ResolveDesk gives each company a private workspace while providing its customers with a public support form - no customer account required.

```text
Customer support form
        ↓
PostgreSQL ticket + customer record
        ↓
Groq AI triage (category, priority, reply draft)
        ↓
Private agent workspace
        ↓
Reply, resolve, or delete ticket
```

## Features

- **Multi-tenant workspaces** - each account creates an isolated company workspace.
- **Secure authentication** - email/password registration, signed JWT sessions, and server-side workspace access checks.
- **Public support portal** - share `/support/<company-slug>` with customers; they can submit tickets without logging in.
- **Real ticket workflow** - create, search, filter, update status, reply, and permanently delete tickets.
- **AI-assisted triage** - Groq analyzes tickets and recommends a category, priority, concise summary, and reply draft.
- **Data persistence** - tickets, customers, messages, users, and organizations are stored in PostgreSQL.
- **Responsive product UI** - refined agent dashboard, modal ticket creation, helpful empty states, and mobile-aware layout.

## Architecture

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Web app | Next.js 15, React, TypeScript | Agent dashboard and public customer portal |
| API | NestJS, TypeScript | Authentication, authorization, ticket APIs, AI orchestration |
| Database | PostgreSQL + TypeORM | Durable relational data and tenant-scoped records |
| Infrastructure | Docker Compose, Redis | Repeatable local services and future cache/queue capacity |
| AI | Groq API | Real ticket classification and reply suggestions |

## Run locally

### Prerequisites

- Node.js 20+
- Docker Desktop
- A free [Groq API key](https://console.groq.com/)

### 1. Start PostgreSQL and Redis

```bash
docker compose up -d
```

### 2. Configure the API

Copy `apps/api/.env.example` to `apps/api/.env`, then add your Groq key:

```env
GROQ_API_KEY=gsk_your_key_here
```

> Never commit `apps/api/.env`. It is already ignored by Git.

### 3. Start the API

```bash
cd apps/api
npm install
npm run start:dev
```

The API runs at `http://localhost:4000/api`.

### 4. Start the web app

In a second terminal, from the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Try the full workflow

1. Create an admin account and a company workspace.
2. Open the public support URL shown in the dashboard, for example `http://localhost:3000/support/company`.
3. Submit a ticket as a customer.
4. Return to the dashboard and refresh - the ticket is persisted and visible to the workspace.
5. Use **Analyze ticket** to generate an AI category, priority, and reply draft.
6. Save a reply, change ticket status, or delete a test ticket.

## API overview

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Creates a user and company workspace |
| `POST` | `/api/auth/login` | Returns a signed session token |
| `GET` | `/api/tickets` | Lists workspace tickets |
| `POST` | `/api/tickets` | Creates an agent ticket |
| `PATCH` | `/api/tickets/:id` | Updates status, category, or priority |
| `POST` | `/api/tickets/:id/messages` | Saves an agent reply/internal message |
| `POST` | `/api/tickets/:id/ai-analysis` | Runs real AI triage |
| `DELETE` | `/api/tickets/:id` | Deletes a ticket and its messages |
| `POST` | `/api/support/:slug/tickets` | Accepts a public customer ticket |

Authenticated ticket routes require a Bearer token and verify organization membership on the server.

## Deployment notes

For a free portfolio demo:

- Deploy the Next.js web app to **Vercel**.
- Deploy the NestJS API to **Render**.
- Use managed PostgreSQL such as **Neon** and a managed Redis provider such as **Upstash**.
- Configure `NEXT_PUBLIC_API_URL` in Vercel and the database/JWT/Groq variables in the API host.

Free service tiers have quotas and may sleep when idle; they are ideal for a portfolio demo, not a production SLA.

## Security and product roadmap

The current project correctly scopes authenticated ticket access to organization membership and keeps the AI key server-side. Before production use, add email verification, password reset, rate limiting and CAPTCHA for the public form, audit logs, robust database migrations, monitoring, and a transactional email provider.

## Author

Built by Mohamad Mahdi Mehralian as a full-stack engineering portfolio project.
