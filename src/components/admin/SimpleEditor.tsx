"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";

type Item = { slug: string; [key: string]: string };

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function SimpleEditor({
  endpoint,
  items,
  fields,
}: {
  endpoint: string;
  items: Item[];
  fields: string[];
}) {
  const [rows, setRows] = useState(items);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  function update(slug: string, key: string, value: string) {
    setRows((current) => current.map((row) => (row.slug === slug ? { ...row, [key]: value } : row)));
  }

  async function save(row: Item) {
    setSaving(row.slug);
    setMessage("");
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    setSaving(null);
    setMessage(response.ok ? `Saved ${row.slug}` : "Could not save");
  }

  if (!rows.length) {
    return (
      <AdminEmpty>
        Seed the database first (<code className="text-leaf">npm run db:seed</code>) to edit these records.
      </AdminEmpty>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {message ? <p className="text-sm text-leaf">{message}</p> : null}
      {rows.map((row) => (
        <form
          key={row.slug}
          className="border border-hairline bg-paper p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(28,58,46,0.05)]"
          onSubmit={(event) => {
            event.preventDefault();
            save(row);
          }}
        >
          <p className="text-[11px] uppercase tracking-widest text-moss">{row.slug}</p>
          {fields.map((field) => (
            <label key={field} className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
              {field}
              {field === "summary" || field === "description" ? (
                <textarea
                  className={areaClass}
                  rows={field === "description" ? 4 : 2}
                  value={row[field] ?? ""}
                  onChange={(event) => update(row.slug, field, event.target.value)}
                />
              ) : (
                <input
                  className={inputClass}
                  value={row[field] ?? ""}
                  onChange={(event) => update(row.slug, field, event.target.value)}
                />
              )}
            </label>
          ))}
          <div className="mt-5">
            <Button type="submit" disabled={saving === row.slug}>
              {saving === row.slug ? "Saving…" : "Save"}
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
