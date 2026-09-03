"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Item = { id: string; src: string; alt: string; category: string };

export function GalleryEditor({ items }: { items: Item[] }) {
  const [rows, setRows] = useState(items);
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");
  const [category, setCategory] = useState("grounds");

  async function add() {
    const response = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ src, alt, category }),
    });
    if (!response.ok) return;
    const row = await response.json();
    setRows((current) => [row, ...current]);
    setSrc("");
    setAlt("");
  }

  async function remove(id: string) {
    const response = await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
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
          className="h-11 border border-hairline px-3 text-sm md:col-span-2"
          value={src}
          onChange={(event) => setSrc(event.target.value)}
          required
        />
        <input
          placeholder="Alt text"
          className="h-11 border border-hairline px-3 text-sm"
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
          required
        />
        <select
          className="h-11 border border-hairline px-3 text-sm"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {["grounds", "stay", "dining", "events", "pools"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="md:col-span-4">
          <Button type="submit">Add photo</Button>
        </div>
      </form>
      <ul className="mt-8 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-4 border border-hairline bg-paper px-4 py-3 text-sm">
            <span className="min-w-0 truncate">
              {row.category} — {row.alt}
            </span>
            <button type="button" className="text-moss hover:text-forest" onClick={() => remove(row.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
