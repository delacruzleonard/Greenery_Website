"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { AdminEmpty } from "@/components/admin/AdminEmpty";
import { AdminToast } from "@/components/admin/AdminToast";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { uploadMedia } from "@/lib/supabase/storage";

type Item = { id: string; src: string; alt: string; category: string; sortOrder?: number };

const inputClass =
  "h-11 border border-hairline bg-ivory px-3 text-sm transition-colors duration-200 focus:border-leaf";

export function GalleryEditor({ items }: { items: Item[] }) {
  const [rows, setRows] = useState(items);
  const [alt, setAlt] = useState("");
  const [category, setCategory] = useState("grounds");
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState<Item | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function add(file: File) {
    setAdding(true);
    try {
      const src = await uploadMedia(file, "gallery");
      const response = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src, alt: alt || file.name, category }),
      });
      if (!response.ok) throw new Error("Could not add");
      const row = await response.json();
      setRows((current) => [...current, row]);
      setAlt("");
      setMessage("Photo added");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Could not add photo");
    }
    setAdding(false);
  }

  async function persistOrder(next: Item[]) {
    setRows(next);
    await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: next.map((row) => row.id) }),
    });
  }

  function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    persistOrder(next);
  }

  async function remove(item: Item) {
    setRemoving(item.id);
    const response = await fetch(`/api/admin/gallery?id=${item.id}`, { method: "DELETE" });
    setRemoving(null);
    setPending(null);
    if (!response.ok) return;
    setRows((current) => current.filter((row) => row.id !== item.id));
    setMessage("Photo removed");
  }

  return (
    <div className="mt-8">
      <form
        className="grid gap-3 border border-hairline bg-paper p-6 md:grid-cols-4"
        onSubmit={(event) => {
          event.preventDefault();
          fileRef.current?.click();
        }}
      >
        <input
          placeholder="Alt text"
          className={`${inputClass} md:col-span-2`}
          value={alt}
          onChange={(event) => setAlt(event.target.value)}
        />
        <select className={inputClass} value={category} onChange={(event) => setCategory(event.target.value)}>
          {["grounds", "stay", "dining", "events", "pools"].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div>
          <Button type="submit" disabled={adding}>
            {adding ? "Uploading…" : "Upload photo"}
          </Button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) add(file);
            event.target.value = "";
          }}
        />
      </form>

      {rows.length ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row, index) => (
            <li key={row.id} className="border border-hairline bg-paper p-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                {row.src ? <Image src={row.src} alt={row.alt} fill className="object-cover" sizes="320px" /> : null}
              </div>
              <p className="mt-2 text-sm text-ink">{row.alt}</p>
              <p className="text-[11px] uppercase tracking-widest text-moss">{row.category}</p>
              <div className="mt-2 flex gap-2 text-[10px] uppercase tracking-widest text-moss">
                <button type="button" onClick={() => move(index, -1)}>
                  Left
                </button>
                <button type="button" onClick={() => move(index, 1)}>
                  Right
                </button>
                <button type="button" disabled={removing === row.id} onClick={() => setPending(row)}>
                  {removing === row.id ? "…" : "Delete"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <AdminEmpty>No gallery photos yet. Upload the first one above.</AdminEmpty>
      )}
      <AdminToast message={message} />
      {pending ? (
        <ConfirmDialog
          title="Remove this photo?"
          body={`“${pending.alt}” will leave the public gallery.`}
          onConfirm={() => remove(pending)}
          onCancel={() => setPending(null)}
        />
      ) : null}
    </div>
  );
}
