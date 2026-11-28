---
name: free-for-dev
description: Guide and architectural directory of zero-cost developer infrastructure, cloud hosting, serverless databases, authentication, storage, email, monitoring, and AI APIs inspired by free-for.dev.
---

# Free For Dev (`free-for.dev`) Zero-Cost Infrastructure Skill

Inspired by the curated community index at [free-for.dev](https://free-for.dev) (created by R.I. Pienaar), this skill guides developers, makers, and startups in launching and hosting full-featured, production-ready web applications entirely on generous developer free tiers ($0/month).

## When to Use

- Architecting MVPs, side projects, SaaS applications, or prototypes with $0 upfront infrastructure cost.
- Selecting the best free-tier database, authentication provider, file storage, email service, or hosting platform.
- Understanding service quotas, inactive database sleep policies, cold-start tradeoffs, and rate limits.
- Upgrading or migrating services smoothly without vendor lock-in when scaling beyond free tiers.

---

## 🏆 The Battle-Tested $0 Modern Full-Stack Blueprints

### Blueprint A: Modern Next.js / React SaaS Stack
- **Hosting / Frontend**: **Vercel** (Hobby plan: 100GB bandwidth, serverless functions) or **Cloudflare Pages** (unlimited bandwidth).
- **Database**: **Neon** (Serverless Postgres: 0.5 GB storage, instant branching) or **Supabase** (Postgres, 500 MB DB, auto-generated REST/GraphQL APIs).
- **Authentication**: **Clerk** (up to 10,000 monthly active users free) or **Kinde** (up to 10,000 MAU free).
- **Object Storage**: **Cloudflare R2** (10 GB free storage, **0 egress fees** forever) or **UploadThing** (2 GB free).
- **Transactional Email**: **Resend** (3,000 emails/month free, modern React Email templates).
- **Analytics & Flags**: **PostHog** (1,000,000 events/month, session replay, feature flags).
- **Error Tracking**: **Sentry** (5,000 errors/month, performance tracing).

### Blueprint B: High-Throughput Edge / Global Stack
- **Edge Compute**: **Cloudflare Workers** (100,000 requests/day free).
- **Edge Database**: **Turso** (libSQL/SQLite: 500 databases, 9 GB total storage, global edge replication).
- **Edge Cache / Key-Value**: **Upstash Redis** (10,000 commands/day, serverless REST API) or **Cloudflare KV**.
- **Edge AI**: **Cloudflare Workers AI** or **Groq Cloud** (ultra-fast Llama 3 / Mixtral inference).

---

## 🗂️ Curated Free-Tier Service Directory

### 1. Web Hosting & Compute (PaaS / Edge)

| Service | Free Tier Limits | Key Advantages |
| :--- | :--- | :--- |
| **Cloudflare Pages / Workers** | Unlimited bandwidth (Pages); 100k requests/day (Workers) | Fastest global network, zero egress cost |
| **Vercel** | 100 GB bandwidth, serverless functions, automatic preview deploys | Gold standard DX for Next.js |
| **Netlify** | 100 GB bandwidth, 300 build minutes/month | Great form handling and split testing |
| **Render** | 750 free instance hours/month for web services, static sites free | Full Docker container support (spins down after inactivity) |
| **Koyeb** | Free nano instance (512MB RAM), worldwide deployment | True micro-VMs without sleep on active HTTP |

### 2. Databases & Backend-as-a-Service (BaaS)

| Service | Free Tier Limits | Gotchas & Inactivity Notes |
| :--- | :--- | :--- |
| **Neon** | 0.5 GB Postgres, branching, scale to zero compute | Autosuspends after 5 min of inactivity (resumes in ~500ms) |
| **Supabase** | 2 projects, 500 MB Postgres, 1 GB file storage, Auth, Realtime | Pauses database after 7 days of inactivity (unpause with 1 click) |
| **Turso** | 9 GB total storage, 500 databases, embedded replica support | Zero sleep latency, instant SQLite speed |
| **MongoDB Atlas** | 512 MB M0 Shared Cluster | Good for document models, never pauses |
| **Upstash Redis** | 10,000 commands/day, 256 MB storage | HTTP-based REST API, serverless friendly |

### 3. Authentication & User Management

| Service | Free Tier Limits | Special Features |
| :--- | :--- | :--- |
| **Clerk** | 10,000 Monthly Active Users (MAU) | Prebuilt beautiful UI components, MFA, social logins |
| **Kinde** | 10,000 MAU, unlimited social connections | Built-in feature flags, user permissions & roles |
| **Supabase Auth** | 50,000 MAU free | Deep row-level security (RLS) integration in Postgres |
| **Firebase Auth** | 50,000/month phone SMS or unlimited email/social | Native Google ecosystem support |

### 4. File & Object Storage

| Service | Free Tier Limits | Why Choose It |
| :--- | :--- | :--- |
| **Cloudflare R2** | 10 GB storage/month, 1M Class A operations, 10M Class B | **$0 egress fees** (unlike AWS S3 which charges for downloads) |
| **UploadThing** | 2 GB storage | Custom-built for Next.js & React with instant prebuilt upload buttons |
| **Supabase Storage** | 1 GB storage, 2 GB egress/month | Integrated with Postgres RLS policies |

### 5. Transactional Email & Messaging

| Service | Free Tier Limits | Notes |
| :--- | :--- | :--- |
| **Resend** | 3,000 emails/month, 100 emails/day, 1 domain | Build email templates with React (`@react-email/components`) |
| **Brevo (Sendinblue)**| 300 emails/day (9,000/month) | Good volume for growing newsletters |
| **Plunk** | 3,000 emails/month | Open-source friendly, simple REST API |

### 6. Analytics, Logging & Monitoring

| Service | Free Tier Limits | Highlights |
| :--- | :--- | :--- |
| **PostHog** | 1,000,000 events/month, 5,000 session recordings | Product analytics, heatmaps, A/B testing, session replays |
| **Sentry** | 5,000 errors/month, 10,000 performance units | Instant crash diagnostics with source map stack traces |
| **Better Stack** | 10 monitors, 3-minute checks, status page | Uptime monitoring and automated alerts via email/SMS |
| **Axiom** | 0.5 TB log ingest/month, 30 days retention | Lightning-fast serverless log analysis |

### 7. AI & LLM Inference APIs

| Service | Free Tier Quotas | Model Support |
| :--- | :--- | :--- |
| **Google AI Studio** | Generous free requests/min (RPM) | Gemini 1.5 Flash, Gemini 1.5 Pro |
| **Groq Cloud** | High tokens-per-second free rate limits | Llama 3 70B, Llama 3 8B, Mixtral |
| **Cloudflare Workers AI**| 10,000 neurons/day free | Llama 3, Whisper transcription, embeddings |
| **OpenRouter** | Free-tier access to open models | Qwen, Mistral, Gemma free endpoints |

---

## ⚠️ Important Free-Tier Survival Rules

1. **Avoid Inactivity Dormancy**:
   - Supabase pauses databases after 7 days without queries. Set up a simple cron job (via GitHub Actions or cron-job.org) that runs `SELECT 1;` every 3 days if your project has low initial traffic.
2. **Watch Egress Bandwidth**:
   - Always place assets behind **Cloudflare CDN** or use **Cloudflare R2** to prevent surprise egress costs.
3. **Prevent Webhook Spam**:
   - Use Upstash Ratelimit or Cloudflare Turnstile on public form endpoints to prevent exhausting free API limits.
4. **Environment Isolation**:
   - Use Neon's instant branch creation to get free isolated staging environments for each git branch without spinning up paid databases.
