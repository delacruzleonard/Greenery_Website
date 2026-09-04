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

  async function persistPhoto(
    prefix: "homeHero" | "stayHero" | "eventsTeaser" | "aboutImage",
    src: string,
    alt: string,
  ) {
    const response = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        [`${prefix}Src`]: src,
        [`${prefix}Alt`]: alt,
      }),
    });
    setMessage(response.ok ? "Photos saved" : "Could not save photos");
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

  const aboutFields = [
    ["aboutHeadline", "Headline", 1],
    ["aboutBody", "Place", 5],
    ["aboutGrounds", "Grounds", 4],
    ["aboutStays", "Stays", 4],
    ["aboutDining", "Dining and recreation", 4],
    ["aboutFounders", "Founders", 5],
    ["aboutStewardship", "Stewardship", 3],
    ["aboutClose", "Closing", 3],
  ] as const;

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
              <a href={photo.href} target="_blank" className="text-[11px] uppercase tracking-widest text-brass" rel="noreferrer">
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
                onChange={(image) => {
                  const previous = values[`${photo.key}Src`] ?? "";
                  setPhoto(photo.key, image.src, image.alt);
                  if (image.src !== previous) void persistPhoto(photo.key, image.src, image.alt);
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-2xl space-y-4 border border-hairline bg-paper p-6">
        <p className="text-[11px] uppercase tracking-widest text-moss">Home intro</p>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Title
          <input
            className={inputClass}
            value={values.introTitle ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, introTitle: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Subtitle
          <textarea
            className={areaClass}
            rows={4}
            value={values.introSubtitle ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, introSubtitle: event.target.value }))}
          />
        </label>
      </div>
      <div className="max-w-2xl space-y-4 border border-hairline bg-paper p-6">
        <p className="text-[11px] uppercase tracking-widest text-moss">About copy</p>
        {aboutFields.map(([key, label, rows]) => (
          <label key={key} className="block text-[11px] uppercase tracking-widest text-moss">
            {label}
            {rows === 1 ? (
              <input
                className={inputClass}
                value={values[key] ?? ""}
                onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
              />
            ) : (
              <textarea
                className={areaClass}
                rows={rows}
                value={values[key] ?? ""}
                onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
              />
            )}
          </label>
        ))}
      </div>
      <div className="max-w-2xl space-y-4 border border-hairline bg-paper p-6">
        <p className="text-[11px] uppercase tracking-widest text-moss">House rules and arriving</p>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          House rules (one per line)
          <textarea
            className={areaClass}
            rows={8}
            value={values.houseRules ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, houseRules: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Getting here — by car (one step per line)
          <textarea
            className={areaClass}
            rows={4}
            value={values.gettingHereCar ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, gettingHereCar: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Getting here — public transport
          <textarea
            className={areaClass}
            rows={3}
            value={values.gettingHereTransit ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, gettingHereTransit: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Check-in
          <input
            className={inputClass}
            value={values.checkIn ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, checkIn: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Check-out
          <input
            className={inputClass}
            value={values.checkOut ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, checkOut: event.target.value }))}
          />
        </label>
        <label className="block text-[11px] uppercase tracking-widest text-moss">
          Rates disclaimer
          <textarea
            className={areaClass}
            rows={3}
            value={values.ratesDisclaimer ?? ""}
            onChange={(event) => setValues((current) => ({ ...current, ratesDisclaimer: event.target.value }))}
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
