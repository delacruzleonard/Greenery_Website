import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { GalleryEditor } from "@/components/admin/GalleryEditor";

export default async function AdminGalleryPage() {
  const items = isDatabaseConfigured()
    ? await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Gallery</h1>
      <GalleryEditor items={JSON.parse(JSON.stringify(items))} />
    </div>
  );
}
