# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Environment and production configuration

- `.env.example` contains placeholders only. For a standalone local checkout,
  copy it to `.env.local`; never replace Lovable's generated `.env` in the editor.
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and the project identifier
  are public browser configuration. Never prefix private credentials with `VITE_`.
- Lovable Cloud supplies the matching server URL/publishable key, privileged
  server key, `LOVABLE_API_KEY`, and managed cron secret. Do not request, commit,
  or replace a Cloud service key manually.
- Mail, WhatsApp, Razorpay, and Shiprocket credentials are optional until those
  integrations are connected. Configure them through supported connectors or
  secure project secrets, not repository files. Google sign-in does not require
  the mail integration or an app-level Google client secret.
- Google and Lovable OAuth must be tested on a Lovable-hosted preview or published
  site. A standalone localhost server does not serve the managed OAuth broker.
- Keep `vite.config.ts` on the managed TanStack/Cloudflare configuration. Do not
  add other hosting rewrites, duplicate framework plugins, or external SSR modules.
- Publish after code or server-secret changes to update the published app;
  preview picks them up before publication.
- The platform manages `.gitignore` and refused automated changes. For local
  checkouts, protect additional private variants using `.git/info/exclude`:

```gitignore
.env
.env.*
!.env.example
```

These rules do not untrack existing files. Keep the generated, public-only Cloud
`.env` untouched and store private credentials through secure settings instead.

### Safe distributable source ZIP

After saving/committing the source, use:

```sh
git archive --worktree-attributes --format=zip --output=/tmp/storva-source.zip HEAD
```

The `.gitattributes` export rules exclude actual `.env` files (including nested
and environment-specific variants), repository metadata, and local build caches.
The placeholder `.env.example` remains included. Do not ZIP the working directory
directly: an arbitrary ZIP command does not respect these export rules.
