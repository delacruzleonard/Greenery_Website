import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { SimpleEditor } from "@/components/admin/SimpleEditor";

export default async function AdminEventsPage() {
  const rows = isDatabaseConfigured()
    ? await prisma.venue.findMany({ orderBy: { name: "asc" } }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Events</h1>
      <SimpleEditor
        endpoint="/api/admin/venues"
        items={JSON.parse(JSON.stringify(rows))}
        fields={["name", "capacity", "setting", "summary", "description"]}
      />
    </div>
  );
}
