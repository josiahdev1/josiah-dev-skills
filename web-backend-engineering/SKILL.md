---
name: web-backend-engineering
description: "Web and backend engineering standards covering APIs, auth/sessions, rate limiting, caching, servers, and multi-stack architectures (Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/NestJS/Express, Python/FastAPI/Django, ASP.NET Core, PostgreSQL, MySQL, MongoDB). Use when designing REST/RPC/GraphQL APIs, server security, caching, rate limiting, queues, database access, or deployment pipelines."
metadata:
  author: "Josiah Danielle Gallenero (Josiah)"
---

# Web & Backend Engineering Skill

> **Author:** Josiah Danielle Gallenero (**Josiah**)

Stack-agnostic engineering standards for building maintainable, high-throughput, secure web applications and backend services across **Next.js, React, Vue, Svelte, Laravel/PHP, Node.js/Express/NestJS, Python/FastAPI/Django, ASP.NET Core**, and **PostgreSQL / MySQL / MongoDB / Supabase**.

---

## 1. Frontend Framework Boundaries (Next.js, React, Vue, Svelte, Astro)
- **Server vs. Client Isolation**: Keep secrets, privileged database calls, and authorization logic on the server (Next.js Server Components/Actions/Route Handlers, Nuxt server routes, SvelteKit `+page.server.ts`, or dedicated backend APIs). Never leak server-only env vars into client bundles (`NEXT_PUBLIC_*`, `VITE_*`, `PUBLIC_*`).
- **Predictable State & Data Fetching**: Separate server-cache state (TanStack Query, SWR, SSR loaders) from ephemeral UI state. Avoid redundant client waterfalls; co-locate data requirements and stream or paginate large views.
- **Resilient UX**: Handle loading (zero-CLS skeletons), empty, and error states explicitly on every async boundary.

---

## 2. Backend & API Architecture (REST, RPC, GraphQL)
- **Strict Boundary Validation**: Validate and coerce every request body, query param, path param, and webhook payload at the API edge using typed schemas (`Zod`, `Pydantic`, Laravel `FormRequest`, `class-validator`, `FluentValidation`). Reject unknown/mass-assigned fields by default.
- **Consistent Contracts**: Use clear HTTP status codes, versioned or backward-compatible endpoints, structured error responses (never expose stack traces or raw SQL errors to clients), and idempotency keys on financial or side-effecting writes.
- **Thin Controllers, Cohesive Services**: Keep HTTP controllers/route handlers focused on auth, validation, and response mapping; place business rules and transactions inside testable service/domain modules.

---

## 3. Databases & Data Access (PostgreSQL, MySQL, MongoDB, SQLite)
- **Parameterized Queries Only**: Never concatenate user input into SQL (`DB::raw`, `queryRawUnsafe`, string-interpolated queries) or NoSQL filter objects (guard against MongoDB `$ne`/`$gt` operator injection).
- **Schema Integrity & Migrations**: Enforce `NOT NULL`, unique constraints, foreign keys, and check constraints at the database level. Commit reversible, ordered migrations (Supabase CLI, Prisma, Drizzle, Laravel Migrations, Alembic, EF Core).
- **Query Performance**: Index foreign keys and frequent filter/sort columns (composite and partial indexes), eliminate N+1 queries via eager loading/joins/batching, use cursor/keyset pagination for large collections, and pool connections with bounded timeouts.

---

## 4. Authentication, Sessions & Web Security
- **Verified Identity on Every Request**: Verify session cookies or JWT signatures, issuer, audience, and expiration server-side on every protected route. Never trust client-supplied user IDs, roles, or editable user metadata for authorization.
- **Tenant & Object-Level Authorization (BOLA / IDOR)**: Enforce ownership and tenant scoping in both application middleware/policies and database Row-Level Security (where supported).
- **Web Defense Baseline**:
  - **CSRF & Cookies**: Use `HttpOnly`, `Secure`, `SameSite=Lax/Strict` session cookies and framework CSRF protection/origin checks on state-changing requests.
  - **CORS & Redirects**: Configure explicit origin allowlists (never `*` with credentials) and restrict redirect parameters (`next`, `returnTo`) to relative paths.
  - **SSRF & Uploads**: Validate outbound URLs against private/metadata IP ranges (`169.254.169.254`, RFC1918) and store user uploads in isolated object storage with strict MIME/size limits.

---

## 5. Caching, Rate Limiting, Queues & Operations
- **Caching Strategy**: Cache read-heavy, bounded data at the right layer (HTTP `Cache-Control`/ETag, CDN, Redis, framework data cache) with explicit invalidation keys/tags—never cache personalized or private responses in shared caches.
- **Rate Limiting & Abuse Control**: Protect auth, search, webhook, and write endpoints with sliding-window or token-bucket rate limits (Redis/Upstash/edge WAF) and request payload size caps.
- **Background Jobs & Queues**: Offload slow work (emails, PDF/image processing, webhooks, reports) to durable queues (BullMQ, Laravel Queues, Celery, Hangfire, Inngest, `pg_cron`) with retry backoff, dead-letter queues, and idempotent consumers.
- **Observability & CI/CD**: Emit structured JSON logs with request correlation IDs (redacting tokens/passwords/PII), expose health/readiness endpoints, run automated lint/typecheck/test gates in CI, and deploy with zero-downtime migrations and rollback plans.

---

## Related Skills
- Master Router: [../SKILL.md](../SKILL.md)
- Universal Engineering Standards: [../engineering-skills/SKILL.md](../engineering-skills/SKILL.md)
- Frontend UI & Design Systems: [../frontend-design/SKILL.md](../frontend-design/SKILL.md)
- Mobile Engineering: [../mobile-engineering/SKILL.md](../mobile-engineering/SKILL.md)
- Supabase Platform & Postgres Best Practices: [../supabase/SKILL.md](../supabase/SKILL.md), [../supabase-postgres-best-practices/SKILL.md](../supabase-postgres-best-practices/SKILL.md)
- Defensive Security Audit Pipeline: [../security-audit/SKILL.md](../security-audit/SKILL.md)
- GitHub PR & Design Doc Workflows: [../github-writing-templates/SKILL.md](../github-writing-templates/SKILL.md)
