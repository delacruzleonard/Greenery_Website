# The Greenery

Hotel and resort site for **The Greenery** (Sabang, Baliwag, Bulacan): public marketing pages plus a staff admin in **one** Next.js app.

Inquiry-only. There is **no payment** and no live booking calendar. Guests submit `/book`; staff confirm by email or phone.

Repo: [delacruzleonard/Greenery_Website](https://github.com/delacruzleonard/Greenery_Website)

---

## For a partner changing the code

Read this map before editing. Guest pages, staff screens, and APIs live in different folders on purpose.

### Folder map

```
src/app/(public)/     Guest site (home, stay, dining, book, …)
src/app/(admin)/      Staff console + /admin/login
src/app/api/          Route handlers (inquiries, admin PATCH/POST)
src/app/layout.tsx    Root HTML, fonts, tab icon metadata
src/proxy.ts          Auth gate for /admin/* (Next.js 16 proxy, not middleware.ts)

src/components/layout/   Header, footer, announcement bar
src/components/brand/    Site logo (BrandLogo)
src/components/home/     Home-only sections
src/components/admin/    Staff editors
src/components/forms/    Inquiry form
src/components/ui/       Buttons, container, heroes

src/content/          Fallback copy and photos if the database is empty
src/lib/cms.ts        Loads Prisma when DATABASE_URL is set, else src/content
src/lib/supabase/     Auth client, server client, storage uploads
prisma/               Database schema, seed, RLS SQL
docs/                 Deploy, Supabase, launch checklist
public/images/        Brand files (logo.png, favicon.ico)
```

### What to edit for common jobs

| You want to… | Start here |
| --- | --- |
| Change a **guest page** layout | `src/app/(public)/…/page.tsx` plus the component it imports |
| Change **nav links** | `src/content/navigation.ts` |
| Change **default copy** (used until staff overwrite in admin) | `src/content/*.ts`, `src/content/brand.ts` |
| Change **live copy/photos** on the deployed site | Staff `/admin` (Look, Stays, Dining, …) — not Git, unless you are replacing the brand mark |
| Change the **lighthouse logo / browser tab icon** | `public/images/logo.png`, `public/favicon.ico`, `src/app/icon.png`, and `src/app/apple-icon.png`. Do not put `favicon.ico` in `src/app/` (Next cannot decode that ICO). |
| Change **who can open /admin** | Supabase Auth users + `src/proxy.ts` |
| Change **how inquiries save or email** | `src/app/api/inquiries/route.ts`, `src/lib/inquiry-email.ts` |
| Change **database shape** | `prisma/schema.prisma` then `npx prisma db push` |

**Do not** put a new `middleware.ts` at the repo root. This Next.js version uses `src/proxy.ts`.

**Do not** commit `.env`. Share keys privately. Same Supabase project for both of you.

### Content vs CMS

- `src/content/` is the **code fallback** (and the seed source).
- Production reads **Postgres** via Prisma when `DATABASE_URL` is set (`src/lib/cms.ts`).
- Staff photo uploads go to the public Supabase Storage bucket `media` (`src/lib/supabase/storage.ts`). That is **not** the site logo. Look/Stays photos never replace the header mark.

### Brand logo vs Vercel tab icon

The header uses `BrandLogo` → `/images/logo.png`. The **browser tab** uses `/favicon.ico` (file: `public/favicon.ico`). Uploading a photo in admin or changing a Vercel project avatar will not change either. Replace the files in the table above and deploy. Hard-refresh the tab once so the old Vercel triangle is not cached.

---

## Run locally

```bash
npm install
copy .env.example .env
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Public pages work without a database. Admin login and the inquiry inbox need Supabase: [docs/supabase-setup.md](docs/supabase-setup.md).

```bash
npx prisma db push
npm run db:seed
npm run db:rls
```

Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## Stack

- Next.js 16 App Router, Tailwind CSS v4, Framer Motion
- Supabase Postgres + Auth + Storage
- Prisma 6
- Resend (optional guest + staff inquiry emails)
- Vitest (`npm test`)

## Deploy

Env vars and Vercel notes: [docs/deploy.md](docs/deploy.md). Go-live checklist: [docs/launch.md](docs/launch.md).

`NEXT_PUBLIC_SITE_URL` must be the live origin (`https://….vercel.app` until `thegreenery.ph` is attached). Favicon and sitemap links use that origin.

## Tests

Cases live in [docs/test-cases](docs/test-cases). GitHub Actions runs `npm test` on pull requests.
