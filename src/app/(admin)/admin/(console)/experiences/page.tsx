import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { ExperienceEditor } from "@/components/admin/ExperienceEditor";

export default async function AdminExperiencesPage() {
  const rows = isDatabaseConfigured()
    ? await prisma.experience.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }).catch(() => [])
    : [];

  return (
    <div>
      <p className="eyebrow">Content</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Experiences</h1>
      <ExperienceEditor items={JSON.parse(JSON.stringify(rows))} />
    </div>
  );
}
