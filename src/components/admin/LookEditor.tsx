"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AdminToast } from "@/components/admin/AdminToast";
import { ImagePicker } from "@/components/admin/ImagePicker";

const areaClass =
  "mt-2 w-full border border-hairline bg-ivory px-3 py-2 text-sm text-ink transition-colors duration-200 focus:border-leaf";
const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function LookEditor({ initial }: { initial: Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function setPhoto(prefix: "homeHero" | "stayHero" | "eventsTeaser" | "aboutImage", src: string, alt: string) {
    setValues((current) => ({
      ...current,
      [`${prefix}Src`]: src,
      [`${prefix}Alt`]: alt,
    }));
  }

  async function save() {
    setSaving(true);
    const response = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    setMessage(response.ok ? "Look saved — refresh the public site" : "Could not save");
  }

  const photos = [
    { key: "homeHero" as const, label: "Home hero", href: "/" },
    { key: "stayHero" as const, label: "Stay listing hero", href: "/stay" },
    { key: "eventsTeaser" as const, label: "Events teaser / listing", href: "/events" },
    { key: "aboutImage" as const, label: "About photo", href: "/about" },
  ];

  return (
    <form
      className="mt-8 space-y-8"
      onSubmit={(event) => {
        event.preventDefault();
        save();
      }}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {photos.map((photo) => (
          <div key={photo.key} className="border border-hairline bg-paper p-6">
            <div className="flex items-baseline justify-between">
              <p className="text-[11px] uppercase tracking-widest text-moss">{photo.label}</p>
              <a
                href={photo.href}
                target="_blank"
                className="text-[11px] uppercase tracking-widest text-brass"
                rel="noreferrer"
              >
                View
              </a>
            </div>
            <div className="mt-4">
              <ImagePicker
                value={{
                  src: values[`${photo.key}Src`] ?? "",
                  alt: values[`${photo.key}Alt`] ?? "",
                }}
                folder={`look/${photo.key}`}
                onChange={(image) => setPhoto(photo.key, image.src, image.alt)}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-2xl border border-hairline bg-paper p-6">
        <p className="text-[11px] uppercase tracking-widest text-moss">About copy</p>
        <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
          Headline
          <input
            className={inputClass}
            value={values.aboutHeadline ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, aboutHeadline: event.target.value }))}
          />
        </label>
        <label className="mt-4 block text-[11px] uppercase tracking-widest text-moss">
          Body
          <textarea
            className={areaClass}
            rows={6}
            value={values.aboutBody ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, aboutBody: event.target.value }))}
          />
        </label>
      </div>
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save look"}
      </Button>
      <AdminToast message={message} />
    </form>
  );
}
