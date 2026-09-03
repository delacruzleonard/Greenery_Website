import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { RoomEditor } from "@/components/admin/RoomEditor";

export default async function AdminStaysPage() {
  const rooms = isDatabaseConfigured()
    ? await prisma.room.findMany({ orderBy: { fromPrice: "asc" } }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Stays</h1>
      <RoomEditor rooms={JSON.parse(JSON.stringify(rooms))} />
    </div>
  );
}
