import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { DiningEditor } from "@/components/admin/DiningEditor";

export default async function AdminDiningPage() {
  const rows = isDatabaseConfigured()
    ? await prisma.restaurant.findMany({ orderBy: { name: "asc" } }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Dining</h1>
      <DiningEditor items={JSON.parse(JSON.stringify(rows))} />
    </div>
  );
}
