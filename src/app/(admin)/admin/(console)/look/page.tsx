import { getSettingsMap } from "@/lib/cms";
import { LookEditor } from "@/components/admin/LookEditor";

export default async function AdminLookPage() {
  const settings = await getSettingsMap();
  return (
    <div>
      <p className="eyebrow">Site</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Look</h1>
      <p className="mt-2 max-w-xl text-sm text-ink/65">
        Photos, about story, house rules, and getting-here copy guests see on the public site.
      </p>
      <LookEditor initial={settings} />
    </div>
  );
}
