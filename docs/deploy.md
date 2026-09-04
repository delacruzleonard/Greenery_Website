# Deploy to Vercel

The app is inquiry-only (no payments). Guests submit `/book`; staff confirm by email or phone in `/admin`.

You click through Vercel once. This file lists the env vars — do not put them in GitHub.

## 1. Import the repo

1. Open [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New → Project** → `delacruzleonard/Greenery_Website`.
3. Framework: Next.js. Root directory: `.` (leave default).
4. Do **not** deploy until the environment variables below are set.

Build command is already `prisma generate && next build` in `package.json`. Tables must already exist in Supabase (`npx prisma db push` + `npm run db:seed` locally). Vercel does not run seed.

## 2. Environment variables (Production)

Copy from local `.env` (never commit that file):

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Session pooler port **6543**, user `postgres.PROJECT_REF`, add `?pgbouncer=true` |
| `DIRECT_URL` | Session pooler port **5432**, same host and user |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://PROJECT_REF.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable / legacy anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret / legacy service_role (server only) |
| `NEXT_PUBLIC_SITE_URL` | Live origin, e.g. `https://YOUR-PROJECT.vercel.app` |
| `RESEND_API_KEY` | From [resend.com](https://resend.com) (optional until you want auto emails) |
| `EMAIL_FROM` | Verified sender, e.g. `The Greenery <bookings@your-domain>` |

Redeploy after saving env vars.

## 3. After the first URL works

1. Supabase **Authentication → URL configuration** → Site URL = `https://YOUR-PROJECT.vercel.app` (see [supabase-setup.md](./supabase-setup.md)).
2. Confirm RLS was applied (`npm run db:rls` or SQL Editor).
3. Create a staff user if you have not: **Authentication → Users → Add user**.
4. Create a public Storage bucket named `media` with staff upload policies (see [supabase-setup.md](./supabase-setup.md)).
5. Smoke test:
   - Live `/book` → submit an inquiry
   - Live `/admin/login` → inbox shows it
   - `/admin/look` and `/admin/stays` can save photos after the bucket exists
   - `/robots.txt` disallows `/admin`

Custom domain (`thegreenery.ph`) can wait until `*.vercel.app` is healthy.

## Partner

Share `.env` privately. Same Supabase project. Do not commit secrets.
