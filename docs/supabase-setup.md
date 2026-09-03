# Connect Supabase (backend)

Do this once. Share the same project with your partner so you both see the same inquiries.

## 1. Create a free project

1. Open [https://supabase.com](https://supabase.com) and sign in (GitHub login is fine).
2. **New project** → name it `greenery` → set a database password (save it) → region close to you (e.g. Singapore) → **Create**.
3. Wait until the project is healthy.

## 2. Copy API keys

**Project Settings → API:**

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- `anon` `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (server only, never in the browser)

## 3. Copy database URLs

**Project Settings → Database → Connection string.**

Use the **URI** mode:

- **Session pooler** (port **6543**) → `DATABASE_URL`  
  Add `?pgbouncer=true` at the end if it is not there.
- **Session pooler** (port **5432**, same pooler host) → `DIRECT_URL`  
  Prisma uses this for `db push` / migrate. The `db.PROJECT.supabase.co` host often fails from home networks.

Replace `YOUR_PASSWORD` with the database password from step 1. URL-encode special characters (`@` → `%40`).

## 4. Local `.env`

In the project root, copy `.env.example` to `.env` and paste the five values.

```powershell
copy .env.example .env
```

Restart `npm run dev` after saving `.env`.

## 5. Create a staff login

1. Supabase dashboard → **Authentication → Users → Add user**
2. Email + password (this is `/admin/login`)
3. Confirm the user if the dashboard asks

Turn **off** “Confirm email” for local testing if login says email not confirmed: **Authentication → Providers → Email → Confirm email**.

## 6. Create tables and seed content

```powershell
npx prisma db push
npm run db:seed
```

Check **Table Editor** in Supabase: you should see `Inquiry`, `Room`, `Restaurant`, `Venue`, `Experience`, `GalleryImage`, `Setting`.

Then lock the tables so the public anon key cannot read them (the Next.js server still can):

```powershell
npm run db:rls
```

If that command cannot reach the database, paste [`prisma/rls.sql`](../prisma/rls.sql) into **Supabase → SQL Editor → Run**.

## 7. Photo storage (staff uploads)

Staff photos are stored in a public bucket so the guest site can load them.

1. **Storage → New bucket**
   - Name: `media`
   - Public bucket: **on**
2. **Storage → media → Policies** (or SQL Editor):

```sql
create policy "Public read media"
on storage.objects for select
using (bucket_id = 'media');

create policy "Staff upload media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'media');

create policy "Staff delete media"
on storage.objects for delete
to authenticated
using (bucket_id = 'media');
```

JPEG, PNG, and WebP up to 5MB. Uploads use the logged-in staff session (not the service role).

## 8. Auth URLs (before a public deploy)

**Authentication → URL configuration:**

- **Site URL** — local: `http://localhost:3000` — production: your Vercel URL (then the custom domain)
- **Redirect URLs** — include:
  - `http://localhost:3000/**`
  - `http://localhost:3000/admin/**`
  - `https://YOUR-PROJECT.vercel.app/**`

Update Site URL when you move from localhost to Vercel.

## 9. Try it

- Public site: [http://localhost:3000/book](http://localhost:3000/book) — submit an inquiry
- Admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- Inbox: [http://localhost:3000/admin/inquiries](http://localhost:3000/admin/inquiries)

## Partner

Send them `.env` **privately** (chat, not GitHub). They run `npm install`, paste `.env`, `npx prisma generate`, `npm run dev`. Do **not** commit `.env`.

If the project is **paused** (free tier inactivity), open the Supabase dashboard and resume it.
