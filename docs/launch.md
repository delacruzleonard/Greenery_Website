# Go live checklist

Inquiry-only. No payments on the site.

## Vercel

- [ ] Production Deployment Protection is off (or “Preview only”) so guests do not hit a Vercel login wall
- [ ] Env vars match [deploy.md](./deploy.md), including `NEXT_PUBLIC_SITE_URL`
- [ ] Latest `main` deploy is Ready

## Supabase

- [ ] Auth Site URL is the live domain (`*.vercel.app` or `thegreenery.ph`)
- [ ] Staff user exists (Authentication → Users)
- [ ] Public `media` bucket + the three storage policies in [supabase-setup.md](./supabase-setup.md)
- [ ] After this release: `npx prisma db push` and `npm run db:seed` locally so `availabilityNote` and new About/Look settings exist

## Email (optional)

- [ ] Resend account + verified domain (or Resend onboarding address for tests)
- [ ] `RESEND_API_KEY` and `EMAIL_FROM` on Vercel
- [ ] Submit `/book` and confirm guest + rooms-email messages arrive

## Content

- [ ] Replace Unsplash photos in `/admin/look`, stays, dining, events, experiences, gallery
- [ ] Read `/about` — founders and estate copy should match the real Greenery story
- [ ] Set any stay availability notes on `/admin/stays`

## Smoke test

1. Guest: `/book` → thank you
2. Staff: `/admin/inquiries` shows the row
3. Guest and rooms email (if Resend is set)
4. Staff: change a stay photo and an availability note → public `/stay/[slug]` updates
5. `/robots.txt` disallows `/admin`

Custom domain `thegreenery.ph` can wait until `*.vercel.app` is healthy.
