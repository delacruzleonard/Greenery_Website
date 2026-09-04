"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";
import { AdminToast } from "@/components/admin/AdminToast";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { PhotoStrip } from "@/components/admin/ImagePicker";
import { staffItem, staffStagger } from "@/lib/motion";
import { sharedStayAmenities } from "@/content/rooms";
import type { Amenity, GalleryImage } from "@/lib/images";

type RoomRow = {
  slug: string;
  name: string;
  occupancy: string;
  fromPrice: number;
  summary: string;
  description: string;
  priceNote: string;
  images: GalleryImage[];
  features: string[];
  amenities: Amenity[];
  rates: { label: string; amount: string }[];
  availabilityNote: string;
};

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function RoomEditor({ rooms }: { rooms: RoomRow[] }) {
  const reduce = useReducedMotion();
  const [items, setItems] = useState(rooms);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [pendingDelete, setPendingDelete] = useState<RoomRow | null>(null);

  function update(slug: string, patch: Partial<RoomRow>) {
    setItems((current) => current.map((item) => (item.slug === slug ? { ...item, ...patch } : item)));
  }

  async function persistImages(slug: string, images: GalleryImage[]) {
    const response = await fetch(`/api/admin/rooms/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ images }),
    });
    setMessage(response.ok ? "Photos saved" : "Could not save photos");
  }

  async function save(room: RoomRow) {
    setSaving(room.slug);
    const response = await fetch(`/api/admin/rooms/${room.slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(room),
    });
    const body = await response.json().catch(() => ({}));
    setSaving(null);
    setMessage(response.ok ? `Saved ${room.name}` : body.error || "Could not save");
  }

  async function addStay() {
    const response = await fetch("/api/admin/rooms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New stay" }),
    });
    if (!response.ok) {
      setMessage("Could not add stay");
      return;
    }
    const row = await response.json();
    setItems((current) => [
      ...current,
      {
        ...row,
        images: row.images ?? [],
        features: row.features ?? [],
        amenities: row.amenities ?? sharedStayAmenities,
        rates: row.rates ?? [],
        availabilityNote: row.availabilityNote ?? "",
      },
    ]);
    setMessage("Added a stay — edit and save");
  }

  async function remove(room: RoomRow) {
    const response = await fetch(`/api/admin/rooms/${room.slug}`, { method: "DELETE" });
    setPendingDelete(null);
    if (!response.ok) {
      setMessage("Could not delete");
      return;
    }
    setItems((current) => current.filter((item) => item.slug !== room.slug));
    setMessage(`Removed ${room.name}`);
  }

  if (!items.length) {
    return (
      <div>
        <AdminEmpty>
          Seed the database to edit rooms (<code className="text-leaf">npm run db:seed</code>).
        </AdminEmpty>
        <Button className="mt-4" type="button" onClick={addStay}>
          Add stay
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      className="mt-8 space-y-6"
      initial="hidden"
      animate="visible"
      variants={reduce ? undefined : staffStagger}
    >
      <Button type="button" variant="outline" onClick={addStay}>
        Add stay
      </Button>
      {items.map((room) => (
        <motion.form
          key={room.slug}
          variants={reduce ? undefined : staffItem}
          className="border border-hairline bg-paper p-6 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(28,58,46,0.05)]"
          onSubmit={(event) => {
            event.preventDefault();
            save(room);
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl text-forest">{room.name || room.slug}</h2>
            <Link
              href={`/stay/${room.slug}`}
              target="_blank"
              className="text-[11px] uppercase tracking-widest text-brass hover:text-leaf"
            >
              View on site
            </Link>
          </div>
          <div className="mt-5">
            <PhotoStrip
              images={Array.isArray(room.images) ? room.images : []}
              folder={`rooms/${room.slug}`}
              onChange={(images) => update(room.slug, { images })}
              onPersist={(images) => persistImages(room.slug, images)}
            />
          </div>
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
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Features (one per line)
            <textarea
              className={areaClass}
              rows={4}
              value={(room.features ?? []).join("\n")}
              onChange={(event) =>
                update(room.slug, {
                  features: event.target.value.split("\n").map((line) => line.trim()).filter(Boolean),
                })
              }
            />
          </label>
          <p className="mt-4 text-[11px] uppercase tracking-widest text-moss">Amenities</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {sharedStayAmenities.map((item) => {
              const on = (room.amenities ?? []).some((a) => a.label === item.label);
              return (
                <label key={item.label} className="flex items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={(event) => {
                      const current = room.amenities ?? [];
                      update(room.slug, {
                        amenities: event.target.checked
                          ? [...current, item]
                          : current.filter((a) => a.label !== item.label),
                      });
                    }}
                  />
                  {item.label}
                </label>
              );
            })}
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-widest text-moss">Indicative rates</p>
          {(room.rates ?? []).map((rate, index) => (
            <div key={index} className="mt-2 grid grid-cols-[1fr_1fr_auto] gap-2">
              <input
                className={inputClass}
                placeholder="Label"
                value={rate.label}
                onChange={(event) => {
                  const rates = [...(room.rates ?? [])];
                  rates[index] = { ...rates[index], label: event.target.value };
                  update(room.slug, { rates });
                }}
              />
              <input
                className={inputClass}
                placeholder="Amount"
                value={rate.amount}
                onChange={(event) => {
                  const rates = [...(room.rates ?? [])];
                  rates[index] = { ...rates[index], amount: event.target.value };
                  update(room.slug, { rates });
                }}
              />
              <button
                type="button"
                className="mt-2 text-[11px] uppercase tracking-widest text-moss"
                onClick={() => update(room.slug, { rates: (room.rates ?? []).filter((_, i) => i !== index) })}
              >
                Remove
              </button>
            </div>
          ))}
          <Button
            type="button"
            variant="ghost"
            className="mt-2"
            onClick={() => update(room.slug, { rates: [...(room.rates ?? []), { label: "", amount: "" }] })}
          >
            Add rate row
          </Button>
          <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
            Availability note (optional)
            <textarea
              className={areaClass}
              rows={2}
              placeholder="e.g. Family villa held Dec 20–24 — inquire for other dates"
              value={room.availabilityNote ?? ""}
              onChange={(event) => update(room.slug, { availabilityNote: event.target.value })}
            />
          </label>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button type="submit" disabled={saving === room.slug}>
              {saving === room.slug ? "Saving…" : "Save stay"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setPendingDelete(room)}>
              Delete
            </Button>
          </div>
        </motion.form>
      ))}
      <AdminToast message={message} />
      {pendingDelete ? (
        <ConfirmDialog
          title="Delete this stay?"
          body={`“${pendingDelete.name}” will disappear from the guest site.`}
          onConfirm={() => remove(pendingDelete)}
          onCancel={() => setPendingDelete(null)}
        />
      ) : null}
    </motion.div>
  );
}
