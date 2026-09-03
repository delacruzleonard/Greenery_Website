import { getSettingsMap } from "@/lib/cms";
import { LookEditor } from "@/components/admin/LookEditor";

export default async function AdminLookPage() {
  const settings = await getSettingsMap();
  return (
    <div>
      <p className="eyebrow">Site</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Look</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/65">
        Photos and about copy guests see on home, stay, events, and about.
      </p>
      <LookEditor initial={settings} />
    </div>
  );
}
