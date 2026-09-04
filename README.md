# The Greenery

Hotel and resort site for **The Greenery** in Baliwag, Bulacan — public marketing pages plus a staff admin in **one** Next.js app.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Public site works without a database (content falls back to `src/content/`). Admin login and inquiry inbox need Supabase — follow [docs/supabase-setup.md](docs/supabase-setup.md). Deploy: [docs/deploy.md](docs/deploy.md). Go-live: [docs/launch.md](docs/launch.md).

```bash
copy .env.example .env
npx prisma generate
npx prisma db push
npm run db:seed
```

Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## Stack

- Next.js App Router, Tailwind CSS v4, Framer Motion
- Supabase Postgres + Auth (free tier)
- Prisma
- Vitest (`npm test`)

## Tests

Cases live in [docs/test-cases](docs/test-cases). GitHub Actions runs `npm test` on pull requests.

---

## Progress

### Phase 1 — Frontend site (done)

Guest marketing site: stay, dining, experiences, events, book, contact, gallery.

### Phase 2 — Admin + inquiries (done in repo; connect Supabase to go live)

| Sprint | Status | Notes |
| --- | --- | --- |
| 0 Test harness | Done | Vitest, `docs/test-cases`, `.github/workflows/test.yml` |
| 1 Admin auth | Done | `/admin/login` via Supabase Auth, no public header |
| 2 Database | Done | Prisma schema + seed (run against your Supabase project) |
| 3 Inquiries | Done | `POST /api/inquiries`, honeypot, admin inbox + status |
| 4 Content admin | Done | Stays, dining, events, gallery, settings |
| 5 Public from DB | Done | Pages read Prisma with content fallback; `robots` disallows `/admin` |

**Staff routes:** `/admin` `/admin/inquiries` `/admin/stays` `/admin/dining` `/admin/events` `/admin/gallery` `/admin/settings`

### Later

- Optional Resend email on new inquiry
- File uploads (currently image URLs)

There is no payment or live calendar in this product. Staff confirm stays by email or phone.

## GitHub

Repo: [delacruzleonard/Greenery_Website](https://github.com/delacruzleonard/Greenery_Website)

Do not commit `.env`. Partner gets keys privately and uses the same Supabase project.
