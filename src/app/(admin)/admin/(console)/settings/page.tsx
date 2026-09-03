import { getSettingsMap } from "@/lib/cms";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export default async function AdminSettingsPage() {
  const settings = await getSettingsMap();
  return (
    <div>
      <p className="eyebrow">Site</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Settings</h1>
      <SettingsEditor initial={settings} />
    </div>
  );
}
