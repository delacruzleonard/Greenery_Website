import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { VenueEditor } from "@/components/admin/VenueEditor";

export default async function AdminEventsPage() {
  const rows = isDatabaseConfigured()
    ? await prisma.venue.findMany({ orderBy: { name: "asc" } }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Events</h1>
      <VenueEditor items={JSON.parse(JSON.stringify(rows))} />
    </div>
  );
}
