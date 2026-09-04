"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";
import { AdminToast } from "@/components/admin/AdminToast";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImagePicker } from "@/components/admin/ImagePicker";
import type { GalleryImage } from "@/lib/images";

type ExperienceRow = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  cta: string;
  href: string;
  featured: boolean;
  sortOrder: number;
  image: GalleryImage;
};

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function ExperienceEditor({ items }: { items: ExperienceRow[] }) {
  const [rows, setRows] = useState(items);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [pendingDelete, setPendingDelete] = useState<ExperienceRow | null>(null);

  function update(slug: string, patch: Partial<ExperienceRow>) {
    setRows((current) => current.map((row) => (row.slug === slug ? { ...row, ...patch } : row)));
  }

  async function persistImage(slug: string, image: GalleryImage) {
    const response = await fetch("/api/admin/experiences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, image }),
    });
    setMessage(response.ok ? "Photos saved" : "Could not save photos");
  }

  async function save(row: ExperienceRow) {
    setSaving(row.slug);
    const response = await fetch("/api/admin/experiences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
    });
    setSaving(null);
    setMessage(response.ok ? `Saved ${row.name}` : "Could not save");
  }

  async function add() {
    const response = await fetch("/api/admin/experiences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New experience" }),
    });
    if (!response.ok) return;
    const row = await response.json();
    setRows((current) => [...current, { ...row, image: row.image ?? { src: "", alt: "" } }]);
    setMessage("Added an experience");
  }

  async function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setRows(next);
    await fetch("/api/admin/experiences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: next.map((row) => row.slug) }),
    });
  }

  async function remove(row: ExperienceRow) {
    const response = await fetch(`/api/admin/experiences?slug=${row.slug}`, { method: "DELETE" });
    setPendingDelete(null);
    if (!response.ok) return;
    setRows((current) => current.filter((item) => item.slug !== row.slug));
    setMessage(`Removed ${row.name}`);
  }

  if (!rows.length) {
    return (
      <div>
        <AdminEmpty>Seed the database first to edit experiences.</AdminEmpty>
        <Button className="mt-4" type="button" onClick={add}>
          Add experience
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <Button type="button" variant="outline" onClick={add}>
        Add experience
      </Button>
      {rows.map((row, index) => (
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
            <div className="flex gap-3">
              <button type="button" className="text-[11px] uppercase tracking-widest text-moss" onClick={() => move(index, -1)}>
                Up
              </button>
              <button type="button" className="text-[11px] uppercase tracking-widest text-moss" onClick={() => move(index, 1)}>
                Down
              </button>
              <Link
                href="/experiences"
                target="_blank"
                className="text-[11px] uppercase tracking-widest text-brass hover:text-leaf"
              >
                View on site
              </Link>
            </div>
          </div>
          <div className="mt-5">
            <ImagePicker
              value={row.image ?? { src: "", alt: "" }}
              folder={`experiences/${row.slug}`}
              onChange={(image) => {
                const previous = row.image?.src ?? "";
                update(row.slug, { image });
                if (image.src !== previous) void persistImage(row.slug, image);
              }}
            />
          </div>
          <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
            Name
            <input
              className={inputClass}
              value={row.name}
              onChange={(event) => update(row.slug, { name: event.target.value })}
            />
          </label>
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
          <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
            Button label
            <input
              className={inputClass}
              value={row.cta}
              onChange={(event) => update(row.slug, { cta: event.target.value })}
            />
          </label>
          <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
            Button link
            <input
              className={inputClass}
              value={row.href}
              onChange={(event) => update(row.slug, { href: event.target.value })}
            />
          </label>
          <label className="mt-4 flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={row.featured}
              onChange={(event) => update(row.slug, { featured: event.target.checked })}
            />
            Show on home (signature places)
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
          title="Delete this experience?"
          body={`“${pendingDelete.name}” will leave the experiences page and home row.`}
          onConfirm={() => remove(pendingDelete)}
          onCancel={() => setPendingDelete(null)}
        />
      ) : null}
    </div>
  );
}
