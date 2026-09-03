"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

const labels: Record<string, string> = {
  announcement: "Announcement bar",
  roomsEmail: "Rooms email",
  globe: "Globe",
  sun: "Sun",
  landline: "Landline",
};

export function SettingsEditor({ initial }: { initial: Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function save() {
    setSaving(true);
    const response = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    setMessage(response.ok ? "Saved" : "Could not save");
  }

  const fields = ["announcement", "roomsEmail", "globe", "sun", "landline"];

  return (
    <form
      className="mt-8 max-w-xl space-y-4 border border-hairline bg-paper p-6"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      {fields.map((field) => (
        <label key={field} className="block text-[11px] uppercase tracking-widest text-moss">
          {labels[field] ?? field}
          <input
            className="mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf"
            value={values[field] ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, [field]: event.target.value }))}
          />
        </label>
      ))}
      {message ? <p className="text-sm text-leaf">{message}</p> : null}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save settings"}
      </Button>
    </form>
  );
}
