# Installation and deployment

## Requirements
- Node.js 20+ with npm, or Bun 1.1+ (the lockfile `bun.lock` is the source of truth)
- Python 3.10+ with Playwright, only for the browser journey test
- A Lovable Cloud backend (or a compatible Postgres + Auth + Storage project)

## Install and run locally
```sh
bun install                 # or: npm install  (.npmrc sets legacy-peer-deps, needed by npm 10)
cp .env.example .env        # set VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_SUPABASE_PROJECT_ID
bun run dev                 # or: npm run dev  → http://localhost:8080
bun run build               # production build
```
Server-only values (see [ENVIRONMENT.md](ENVIRONMENT.md)) must be available to the server process; in Lovable
Cloud they are managed as secrets automatically.

## Database
Apply the migrations in order:
1. `drizzle/migrations/0000_storva_base_schema.sql` — tables, functions, triggers, row-level security, grants,
   and the original four plan rows (replaced by migration 0003).
2. `drizzle/migrations/0001_modules_7_to_15.sql` — designer, GST/shipping, invoices, notifications, analytics,
   rate limits, audit log and storage policies.
3. `drizzle/migrations/0002_ai_price_suggestion_tool.sql` — allows the AI price-suggestion tool on basic AI plans.

4. Public pricing is 3 plans: Free ₹0 (25 products), Growth ₹249, Pro ₹899 per month (see `drizzle/migrations/` 0000–0012 and `src/lib/plans.ts`).

Then:
5. Create a **private** storage bucket named `product-images` with a 5 MB file limit (the policies in 0001 apply to it).
6. Schedule `POST /api/public/jobs/notifications` hourly at minute 5 (`5 * * * *`) using the platform's managed
   cron schedule (Lovable Cloud does this; it is already active in this project).
7. Enable email/password sign-in (keep email confirmation on) and Google sign-in (the primary login method).
8. Apply `drizzle/migrations/0014_verified_mobile_number.sql`, enable the Phone provider with an SMS provider, and read `docs/MOBILE-VERIFICATION.md`. Mobile verification is mandatory and the dashboard stays closed until the SMS provider works.

`database/schema.legacy.sql` and `database/legacy-migrations/` are the original export kept for reference;
they are already included in the migrations above — do not run both.

## Deploy
- **Lovable:** click Publish in the editor. The app deploys to an edge runtime; secrets stay in Lovable Cloud.
- **Self-hosted:** `npm run build` produces a Nitro server build in `dist/`; deploy it with
  `npx nitro deploy --prebuilt` (edge / Cloudflare Workers target) and set every server-only variable as a secret.

After deploying:
1. Open `https://<domain>/api/public/health` and confirm `"database": true`.
2. Register the Razorpay webhook (see ENVIRONMENT.md) and connect Gmail / WhatsApp if needed.
3. Sign up, set your shop link under Products, add a product and place a test order at `/shop/<link>`.

## Google sign-in (what works where)
- **Lovable preview and published domains** (`*.lovable.app`, `*.lovableproject.com`, and custom domains connected in Lovable):
  "Continue with Google" goes through Lovable's managed OAuth broker (`/~oauth/initiate`, served by Lovable hosting) and
  returns to `<origin>/login`, which restores the session and continues to the page the visitor wanted (default `/dashboard`).
  Google credentials are managed by Lovable Cloud — there is no Google client ID or secret in this repository and none is
  needed in `.env`. Inside the editor preview (an iframe) sign-in opens in a popup and the session is shared with the editor.
- **`localhost`, `127.0.0.1`, `*.localhost` and private LAN addresses:** Google sign-in is **not supported**. The
  broker route does not exist on a standalone dev server, and the app deliberately does not fall back to the database
  client's own OAuth (that would bypass the managed broker). The login page shows a note saying so and tapping the Google button
  explains it; use email + password (or the email login link) locally.
- **Any other host** (self-hosted, Cloudflare/Vercel without Lovable): also **not supported**. The app only skips the broker on
  the local hosts above, so on other non-Lovable domains the Google button would reach a 404 at `/~oauth/initiate`.
  Use Lovable hosting for Google sign-in, or use email sign-in.
- Return path is always lowercase `/login` (see `LOGIN_PATH` in `src/lib/auth-redirect.ts`). `/login` is never used as a post-login
  destination, so `?redirect=/login` falls back to `/dashboard` instead of looping.

