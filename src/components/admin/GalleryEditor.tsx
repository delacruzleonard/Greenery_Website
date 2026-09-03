"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";

type Item = { id: string; src: string; alt: string; category: string };

const inputClass =
  "h-11 border border-hairline bg-ivory px-3 text-sm transition-colors duration-200 focus:border-leaf";

export function GalleryEditor({ items }: { items: Item[] }) {
  const [rows, setRows] = useState(items);
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");
  const [category, setCategory] = useState("grounds");
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);

  async function add() {
    setAdding(true);
    const response = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src, alt, category }),
    });
    setAdding(false);
    if (!response.ok) return;
    const row = await response.json();
    setRows((current) => [row, ...current]);
    setSrc("");
    setAlt("");
  }

  async function remove(id: string) {
    setRemoving(id);
    const response = await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
    setRemoving(null);
    if (!response.ok) return;
    setRows((current) => current.filter((row) => row.id !== id));
  }

  return (
    <div className="mt-8">
      <form
        className="grid gap-3 border border-hairline bg-paper p-6 md:grid-cols-4"
        onSubmit={(event) => {
          event.preventDefault();
          add();
        }}
      >
        <input
          placeholder="Image URL"
          className={`${inputClass} md:col-span-2`}
          value={src}
          onChange={(event) => setSrc(event.target.value)}
          required
        />
        <input
          placeholder="Alt text"
          className={inputClass}
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
          required
        />
        <select
          className={inputClass}
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {["grounds", "stay", "dining", "events", "pools"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="md:col-span-4">
          <Button type="submit" disabled={adding}>
            {adding ? "Adding…" : "Add photo"}
          </Button>
        </div>
      </form>
      {rows.length === 0 ? (
        <AdminEmpty>No gallery photos yet. Add an image URL above.</AdminEmpty>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex items-center justify-between gap-4 border border-hairline bg-paper px-4 py-3 text-sm transition-colors hover:bg-sage/30"
            >
              <span className="min-w-0 truncate">
                {row.category} — {row.alt}
              </span>
              <button
                type="button"
                className="text-moss hover:text-forest disabled:opacity-50"
                disabled={removing === row.id}
                onClick={() => remove(row.id)}
              >
                {removing === row.id ? "Removing…" : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
