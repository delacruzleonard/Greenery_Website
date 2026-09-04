"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";
import { AdminToast } from "@/components/admin/AdminToast";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { PhotoStrip } from "@/components/admin/ImagePicker";
import type { GalleryImage } from "@/lib/images";

type DiningRow = {
  slug: string;
  name: string;
  cuisine: string;
  phone: string;
  hours: string;
  summary: string;
  description: string;
  images: GalleryImage[];
};

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function DiningEditor({ items }: { items: DiningRow[] }) {
  const [rows, setRows] = useState(items);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [pendingDelete, setPendingDelete] = useState<DiningRow | null>(null);

  function update(slug: string, patch: Partial<DiningRow>) {
    setRows((current) => current.map((row) => (row.slug === slug ? { ...row, ...patch } : row)));
  }

  async function persistImages(slug: string, images: GalleryImage[]) {
    const response = await fetch("/api/admin/restaurants", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, images }),
    });
    setMessage(response.ok ? "Photos saved" : "Could not save photos");
  }

  async function save(row: DiningRow) {
    setSaving(row.slug);
    const response = await fetch("/api/admin/restaurants", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    setSaving(null);
    setMessage(response.ok ? `Saved ${row.name}` : "Could not save");
  }

  async function add() {
    const response = await fetch("/api/admin/restaurants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New restaurant" }),
    });
    if (!response.ok) return;
    const row = await response.json();
    setRows((current) => [...current, { ...row, images: row.images ?? [] }]);
    setMessage("Added a restaurant");
  }

  async function remove(row: DiningRow) {
    const response = await fetch(`/api/admin/restaurants?slug=${row.slug}`, { method: "DELETE" });
    setPendingDelete(null);
    if (!response.ok) return;
    setRows((current) => current.filter((item) => item.slug !== row.slug));
    setMessage(`Removed ${row.name}`);
  }

  if (!rows.length) {
    return (
      <div>
        <AdminEmpty>Seed the database first to edit restaurants.</AdminEmpty>
        <Button className="mt-4" type="button" onClick={add}>
          Add restaurant
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <Button type="button" variant="outline" onClick={add}>
        Add restaurant
      </Button>
      {rows.map((row) => (
        <form
          key={row.slug}
          className="border border-hairline bg-paper p-6"
          onSubmit={(event) => {
            event.preventDefault();
            save(row);
          }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl text-forest">{row.name || row.slug}</h2>
            <Link
              href={`/dining/${row.slug}`}
              target="_blank"
              className="text-[11px] uppercase tracking-widest text-brass hover:text-leaf"
            >
              View on site
            </Link>
          </div>
          <div className="mt-5">
            <PhotoStrip
              images={Array.isArray(row.images) ? row.images : []}
              folder={`dining/${row.slug}`}
              onChange={(images) => update(row.slug, { images })}
              onPersist={(images) => persistImages(row.slug, images)}
              removeBody="Remove this photo from the restaurant? The public page updates after it saves."
            />
          </div>
          {["name", "cuisine", "phone", "hours"].map((field) => (
            <label key={field} className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
              {field}
              <input
                className={inputClass}
                value={String(row[field as keyof DiningRow] ?? "")}
                onChange={(event) => update(row.slug, { [field]: event.target.value })}
              />
            </label>
          ))}
          <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
            Summary
            <textarea
              className={areaClass}
              rows={2}
              value={row.summary}
              onChange={(event) => update(row.slug, { summary: event.target.value })}
            />
          </label>
          <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
            Description
            <textarea
              className={areaClass}
              rows={4}
              value={row.description}
              onChange={(event) => update(row.slug, { description: event.target.value })}
            />
          </label>
          <div className="mt-5 flex gap-3">
            <Button type="submit" disabled={saving === row.slug}>
              {saving === row.slug ? "Saving…" : "Save"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setPendingDelete(row)}>
              Delete
            </Button>
          </div>
        </form>
      ))}
      <AdminToast message={message} />
      {pendingDelete ? (
        <ConfirmDialog
          title="Delete this restaurant?"
          body={`“${pendingDelete.name}” will disappear from dining pages.`}
          onConfirm={() => remove(pendingDelete)}
          onCancel={() => setPendingDelete(null)}
        />
      ) : null}
    </div>
  );
}
