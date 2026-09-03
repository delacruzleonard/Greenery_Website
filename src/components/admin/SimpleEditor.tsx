"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Item = { slug: string; [key: string]: string };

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
  const [message, setMessage] = useState("");

  function update(slug: string, key: string, value: string) {
    setRows((current) => current.map((row) => (row.slug === slug ? { ...row, [key]: value } : row)));
  }

  async function save(row: Item) {
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    setMessage(response.ok ? `Saved ${row.slug}` : "Could not save");
  }

  if (!rows.length) return <p className="mt-8 text-sm text-ink/60">Seed the database first.</p>;

  return (
    <div className="mt-8 space-y-8">
      {message ? <p className="text-sm text-leaf">{message}</p> : null}
      {rows.map((row) => (
        <form
          key={row.slug}
          className="border border-hairline bg-paper p-6"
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
                  className="mt-2 w-full border border-hairline px-3 py-2 text-sm text-ink"
                  rows={field === "description" ? 4 : 2}
                  value={row[field] ?? ""}
                  onChange={(event) => update(row.slug, field, event.target.value)}
                />
              ) : (
                <input
                  className="mt-2 h-11 w-full border border-hairline px-3 text-sm text-ink"
                  value={row[field] ?? ""}
                  onChange={(event) => update(row.slug, field, event.target.value)}
                />
              )}
            </label>
          ))}
          <div className="mt-5">
            <Button type="submit">Save</Button>
          </div>
        </form>
      ))}
    </div>
  );
}
