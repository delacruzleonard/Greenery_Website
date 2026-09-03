# Sprint 2 — Prisma + Supabase seed

- [ ] `prisma/schema.prisma` uses `provider = "postgresql"`
- [ ] Models: Inquiry, Room, Restaurant, Venue, GalleryImage, Setting
- [ ] `npx prisma migrate deploy` applies against `DIRECT_URL` (Supabase)
- [ ] Tables appear in the Supabase Table Editor
- [ ] Seed creates 4 rooms, 3 restaurants, 6 venues, gallery categories
- [ ] Seed is idempotent (run twice, no duplicate slugs)
- [ ] `.env.example` lists all required keys with dummy values
