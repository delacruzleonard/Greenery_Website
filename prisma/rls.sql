-- Lock PostgREST (anon / authenticated) off Greenery tables.
-- Prisma uses the database owner role and still reads/writes.
-- Do not FORCE ROW LEVEL SECURITY (that would block the owner too).
--
-- Apply:
--   npx prisma db execute --file prisma/rls.sql
-- Or paste into Supabase → SQL Editor → Run.

REVOKE ALL ON TABLE "Inquiry", "Room", "Restaurant", "Venue", "Experience", "GalleryImage", "Setting" FROM anon, authenticated, PUBLIC;

ALTER TABLE "Inquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Room" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Restaurant" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Venue" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Experience" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "GalleryImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Setting" ENABLE ROW LEVEL SECURITY;
