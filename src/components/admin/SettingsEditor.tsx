"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function SettingsEditor({ initial }: { initial: Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const [message, setMessage] = useState("");

  async function save() {
    const response = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setMessage(response.ok ? "Saved" : "Could not save");
  }

  const fields = ["announcement", "roomsEmail", "globe", "sun", "landline"];

  return (
    <form
      className="mt-8 max-w-xl space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      {fields.map((field) => (
        <label key={field} className="block text-[11px] uppercase tracking-widest text-moss">
          {field}
          <input
            className="mt-2 h-11 w-full border border-hairline px-3 text-sm text-ink"
            value={values[field] ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, [field]: event.target.value }))}
          />
        </label>
      ))}
      {message ? <p className="text-sm text-leaf">{message}</p> : null}
      <Button type="submit">Save settings</Button>
    </form>
  );
}
