"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";

type RoomRow = {
  slug: string;
  name: string;
  occupancy: string;
  fromPrice: number;
  summary: string;
  description: string;
  priceNote: string;
};

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function RoomEditor({ rooms }: { rooms: RoomRow[] }) {
  const [items, setItems] = useState(rooms);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function save(room: RoomRow) {
    setSaving(room.slug);
    setMessage("");
    const response = await fetch(`/api/admin/rooms/${room.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(room),
    });
    const body = await response.json().catch(() => ({}));
    setSaving(null);
    if (!response.ok) {
      setMessage(body.error || "Could not save");
      return;
    }
    setMessage(`Saved ${room.name}`);
  }

  function update(slug: string, patch: Partial<RoomRow>) {
    setItems((current) => current.map((item) => (item.slug === slug ? { ...item, ...patch } : item)));
  }

  if (!items.length) {
    return (
      <AdminEmpty>
        Seed the database to edit rooms (<code className="text-leaf">npm run db:seed</code>).
      </AdminEmpty>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {message ? <p className="text-sm text-leaf">{message}</p> : null}
      {items.map((room) => (
        <form
          key={room.slug}
          className="border border-hairline bg-paper p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(28,58,46,0.05)]"
          onSubmit={(event) => {
            event.preventDefault();
            save(room);
          }}
        >
          <h2 className="font-display text-2xl text-forest">{room.slug}</h2>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Name
            <input
              className={inputClass}
              value={room.name}
              onChange={(event) => update(room.slug, { name: event.target.value })}
            />
          </label>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            From price (PHP)
            <input
              type="number"
              className={inputClass}
              value={room.fromPrice}
              onChange={(event) => update(room.slug, { fromPrice: Number(event.target.value) })}
            />
          </label>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Occupancy
            <input
              className={inputClass}
              value={room.occupancy}
              onChange={(event) => update(room.slug, { occupancy: event.target.value })}
            />
          </label>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Summary
            <textarea
              className={areaClass}
              rows={3}
              value={room.summary}
              onChange={(event) => update(room.slug, { summary: event.target.value })}
            />
          </label>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Description
            <textarea
              className={areaClass}
              rows={5}
              value={room.description}
              onChange={(event) => update(room.slug, { description: event.target.value })}
            />
          </label>
          <div className="mt-5">
            <Button type="submit" disabled={saving === room.slug}>
              {saving === room.slug ? "Saving…" : "Save stay"}
            </Button>
          </div>
        </form>
      ))}
    </div>
  );
}
