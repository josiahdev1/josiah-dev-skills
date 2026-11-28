---
name: engineering-skills
description: "Engineering standards for building full-stack apps with Next.js, Supabase, and Vercel. Use when designing application architecture (Server/Client Components, Server Actions, Route Handlers), database models and migrations, backend logic (auth, RBAC, validation, caching, background jobs, uploads), CI/CD and deployment, performance tuning, or writing tests and doing code review."
---

# Technical Skills
Engineering practices, technologies, and tools I use to build applications with **Next.js**, **Supabase**, and **Vercel**.

---

## Engineering Skills
How I design, build, secure, test, and deploy software across the modern full-stack web ecosystem.

### Software Architecture
Application structure, design patterns, and maintainability
- Server & Client Component Architecture (React Server Components / RSC)
- Service Layer Architecture (Server Actions & Route Handlers)
- REST & RPC API Architecture
- SOLID Principles
- Separation of Concerns
- Scalable Full-Stack Application Design

### Database Engineering
Reliable data models and efficient database operations with Supabase (PostgreSQL)
- Database Design & Relational Modeling (PostgreSQL)
- Database Normalization
- SQL Query Optimization
- Database Indexing (B-Tree, GIN, GiST)
- ACID Transactions
- Foreign Keys & Constraints
- Database Migrations (Supabase CLI / Prisma / Drizzle)
- Concurrency & Race Condition Handling
- Pagination (Keyset / Cursor-based & Offset)

### DevOps & Deployment
Automated delivery and production operations with Vercel & Supabase
- CI/CD Pipelines (Vercel Git Integration & GitHub Actions)
- Preview Deployments & Branch Environments (Vercel Previews & Supabase Branching)
- Environment Variable & Secret Management
- Zero-Downtime Production Deployment
- Edge & Serverless Runtime Configuration
- Custom Domain & DNS Management
- SSL/TLS & HTTPS Management
- Logging, Analytics & Web Vitals Monitoring (Vercel Observability)

### Backend Engineering
Business logic, access rules, and background processing
- Authentication & Session Management (Supabase Auth, SSR Cookie Sessions)
- Role-Based Access Control (RBAC) & Claims
- Input & Form Validation (Server Actions with Zod)
- Rate Limiting (Upstash / Vercel Edge Middleware)
- Data Caching & Revalidation (`unstable_cache`, `revalidateTag`, `revalidatePath`)
- Background Jobs & Queues (Supabase pg_cron, Database Webhooks, Inngest / QStash)
- Third-Party API Integration (REST & Webhooks)
- File & Asset Upload Handling (Supabase Storage with Signed URLs)
- Transactional Emails & Event Notifications (Resend / Supabase Auth Hooks)

### Security & Next.js / Edge Boundaries
Secure application behavior and common vulnerability prevention
- **Server vs. Client Component Boundaries**: Keep secrets, database queries, and privileged logic inside Server Components, Server Actions, and Route Handlers. Never pass sensitive server-only objects or tokens across the `"use client"` serialization boundary.
- **Server Actions & Route Handlers Verification**: Authenticate every mutating or private endpoint with `await supabase.auth.getUser()` (never rely solely on `getSession()` on the server), authorize by role/ownership using `app_metadata` or database tables (never `user_metadata`), and parse all inputs with Zod schemas.
- **Environment & Secret Quarantine**: Prefix only public/publishable config with `NEXT_PUBLIC_*`. Quarantine `SUPABASE_SERVICE_ROLE_KEY`, webhook signing secrets, and third-party API keys strictly to server-only modules (e.g., `import "server-only"`).
- **Open Redirect Prevention**: Validate any `next`, `redirectTo`, or callback URL parameter to allow only relative paths starting with `/` (rejecting `//`, protocol-relative URLs, and external origins).
- **Row-Level Security (Postgres RLS Policies in Supabase)**: Enforce strict `USING` and `WITH CHECK` policies on every exposed table; treat application-layer checks as defense-in-depth alongside RLS.
- **OWASP, IDOR / BOLA Prevention**: Verify resource ownership/tenant scope on every read and write via RLS and verified session user IDs.
- **CSRF, Headers & Session Handling**: Rely on Next.js Server Actions origin checks, configure strict security headers (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`), refresh `@supabase/ssr` HTTP-only cookie sessions in `middleware.ts` / `proxy.ts`, and revoke server sessions on logout (`supabase.auth.signOut({ scope: "global" })`).
- **XSS & SQL Injection Prevention**: Avoid `dangerouslySetInnerHTML` and untrusted URL schemes (`javascript:`); use parameterized Supabase/Postgres queries or typed ORMs exclusively.
- **Secure Authentication**: Use PKCE flow, HTTP-only cookies, short-lived JWTs, and MFA where appropriate.

### Performance & Scalability
Efficient queries, loading, and application growth
- Query Optimization with Postgres EXPLAIN ANALYZE
- N+1 Query Prevention
- Application Caching (Next.js Data Cache, Full Route Cache)
- Edge Middleware & CDN Asset Caching
- Asset & Script Optimization (`next/image`, `next/font`)
- Streaming SSR & Suspense Boundaries
- Serverless & Edge Autoscaling (Vercel Serverless Functions)

### Testing & Code Quality
Verification, collaboration, and maintainable code
- Unit Testing (Vitest / Jest)
- Integration & Component Testing (React Testing Library)
- End-to-End (E2E) & API Testing (Playwright)
- Regression Testing
- Git Branching & Pull Request Workflows
- Code Review & Static Analysis (ESLint, Prettier, TypeScript)
- Debugging (React DevTools, Vercel Function Logs, Supabase Query Inspector)

---

## Related Skills
- Master Router: [../SKILL.md](../SKILL.md)
- Frontend UI & `shadcn/ui`: [../frontend-design/SKILL.md](../frontend-design/SKILL.md)
- Supabase Auth, CLI & Security Checklist: [../supabase/SKILL.md](../supabase/SKILL.md)
- Postgres Indexing, RLS & Query Performance: [../supabase-postgres-best-practices/SKILL.md](../supabase-postgres-best-practices/SKILL.md)
- Supabase Realtime & SSR Helpers: [../supabase-realtime-data/SKILL.md](../supabase-realtime-data/SKILL.md)
- Security Audit & Verification Pipeline: [../security-audit/SKILL.md](../security-audit/SKILL.md)
