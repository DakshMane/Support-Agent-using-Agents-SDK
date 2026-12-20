# Supportly

Supportly is an AI-powered customer support workspace built with Next.js. It uses a multi-agent support team to route conversations, answer technical questions, inspect billing details, and escalate requests to a human.

## Features

- Email and password authentication
- Persistent, per-user conversations
- Streaming AI responses
- Agent handoffs between triage, billing, shipping, and technical specialists
- Tool usage indicators and agent attribution in chat
- Conversation rename and delete actions
- Human-support escalation flow
- PostgreSQL persistence with Prisma
- Responsive support chat interface

## Tech stack

- [Next.js 16](https://nextjs.org/) and React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma](https://www.prisma.io/) and PostgreSQL
- [Better Auth](https://www.better-auth.com/) for authentication
- [OpenAI Agents](https://openai.github.io/openai-agents-js/) with Google Gemini models
- [TanStack Query](https://tanstack.com/query/latest) for client data fetching
- [Tailwind CSS](https://tailwindcss.com/) and Base UI

## Prerequisites

Install the following before setup:

- Node.js 20 or newer
- npm (included with Node.js)
- Docker with Docker Compose
- A Google AI API key with access to Gemini

## Local setup

### 1. Clone the repository

```bash
git clone  https://github.com/DakshMane/Support-Agent-using-Agents-SDK.git
cd supportly
```

### 2. Start PostgreSQL

The included Compose file starts PostgreSQL 17 on port `5432`:

```bash
docker compose up -d db
```

This creates a database named `supportly` with the username and password `supportly`.

### 3. Configure environment variables

Create `.env` in the repository root:

```dotenv
DATABASE_URL="postgresql://supportly:supportly@localhost:5432/supportly"
GOOGLE_GENERATIVE_AI_API_KEY="your_google_ai_api_key"

# Recommended in production
BETTER_AUTH_SECRET="a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
```

- `DATABASE_URL` is required by Prisma and the application database adapter.
- `GOOGLE_GENERATIVE_AI_API_KEY` is required for the Gemini-backed support agents.
- `BETTER_AUTH_SECRET` should be a strong random value in production.
- `BETTER_AUTH_URL` should be the public URL of the application in production.

### 4. Install dependencies

```bash
npm install
```

### 5. Apply database migrations

```bash
npx prisma migrate deploy
npx prisma generate
```

To create and apply migrations while developing schema changes, use:

```bash
npx prisma migrate dev
npx prisma generate
```

### 6. Start the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Create an account from the sign-up page, then start a new chat.

## Using Supportly

1. Sign up or sign in.
2. Select **New chat**.
3. Ask a support question.
4. The triage agent will answer directly or hand the request to a specialist.
5. View agent and tool activity while the response streams.
6. Rename or delete conversations from the sidebar.
7. Ask to speak with a human to start a support escalation.

Example prompts:

- “Show me my recent invoices.”
- “What is the status of invoice INV-1001?”
- “Track order ORD-1001.”
- “My app crashes when it starts.”
- “I would like to speak with a human representative.”

## Data behavior

Billing and shipping tools use an in-memory mock store in `modules/ai/data/mock-store.ts`. Invoice, refund, order, and knowledge-base operations are demonstration behavior and are reset when the application process restarts.

Conversations, messages, authentication records, and escalation data are stored in PostgreSQL.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run contract:emit` | Emit the Prisma contract |
| `npx prisma migrate dev` | Create and apply a local Prisma migration |
| `npx prisma migrate deploy` | Apply committed migrations |
| `npx prisma generate` | Generate the Prisma client |

## Project structure

```text
app/                    Next.js pages and API routes
modules/auth/           Authentication actions and forms
modules/chat/           Main chat application UI
modules/conversations/  Conversation actions and hooks
modules/messages/       Message actions and streaming hooks
modules/tickets/        Human escalation ticket actions
modules/ai/             Agents, prompts, guardrails, tools, and model runner
lib/                    Auth, database, and shared utilities
prisma/                 Prisma schema and migrations
components/ui/          Reusable interface components
public/                 Static assets
```

## Agent routing

```mermaid
flowchart LR
    User --> Triage[Support Triage Agent]
    Triage -->|Invoices or refunds| Billing[Billing Agent]
    Triage -->|Orders or tracking| Shipping[Shipping Agent]
    Triage -->|Bugs or how-to| Technical[Technical Agent]
    Triage -->|Simple question| Triage
    Billing --> Human[Human escalation ticket]
    Shipping --> Human
    Technical --> Human
```

## Production deployment

Before deploying:

1. Provision a managed PostgreSQL database.
2. Set `DATABASE_URL` to the managed database connection string.
3. Set `GOOGLE_GENERATIVE_AI_API_KEY`.
4. Set `BETTER_AUTH_SECRET` to a strong random value.
5. Set `BETTER_AUTH_URL` to the deployed application URL.
6. Apply migrations and build the application:

```bash
npx prisma migrate deploy
npm run build
npm run start
```

A Next.js-compatible platform such as Vercel can run the application, but PostgreSQL must remain accessible from the deployed environment.

## Troubleshooting

### Database connection fails

- Confirm Docker is running: `docker compose ps`
- Start PostgreSQL: `docker compose up -d db`
- Verify the database URL in `.env`
- Check port `5432` for conflicts

### AI requests fail

- Confirm `GOOGLE_GENERATIVE_AI_API_KEY` is set
- Confirm the key has access to the configured Gemini model
- Restart `npm run dev` after changing `.env`

### Authentication behaves unexpectedly

- Confirm `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` are configured for the environment
- Clear cookies for `localhost:3000` and sign in again
- Verify database migrations have been applied

### Stop local infrastructure

```bash
docker compose down
```

To remove the database volume and all local data:

```bash
docker compose down -v
```

## Security notes

- Never commit `.env` or API keys.
- Use a generated secret for `BETTER_AUTH_SECRET` in production.
- Replace demonstration mock data and refund behavior with authenticated business integrations before real-world use.
- Keep model, database, and tool permissions limited to the required scope.
