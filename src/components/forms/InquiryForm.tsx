"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const INTENTS = [
  { id: "staycation", label: "Staycation" },
  { id: "dining", label: "Dining" },
  { id: "event", label: "Event" },
  { id: "team-building", label: "Team building" },
] as const;

type Intent = (typeof INTENTS)[number]["id"];

const STORAGE_KEY = "greenery-inquiry";

type RoomChoice = { slug: string; name: string };

type Inquiry = {
  intent: Intent;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  room: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

function asIntent(value: string | null): Intent {
  return INTENTS.some((item) => item.id === value) ? (value as Intent) : "staycation";
}

export function InquiryForm({
  compact = false,
  rooms,
  roomsEmail,
  ratesDisclaimer = site.ratesDisclaimer,
}: {
  compact?: boolean;
  rooms: RoomChoice[];
  roomsEmail: string;
  ratesDisclaimer?: string;
}) {
  const params = useSearchParams();
  const fallbackSlug = rooms[0]?.slug ?? "";
  const empty: Inquiry = {
    intent: "staycation",
    checkIn: "",
    checkOut: "",
    adults: "2",
    children: "0",
    room: fallbackSlug,
    name: "",
    email: "",
    phone: "",
    notes: "",
  };
  const [form, setForm] = useState<Inquiry>(empty);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    let parsed: (Partial<Inquiry> & { submitted?: boolean }) | null = null;
    if (stored) {
      try {
        parsed = JSON.parse(stored);
      } catch {
        parsed = null;
      }
    }
    const base: Inquiry = parsed ? { ...empty, ...parsed } : empty;
    const fromUrl = Boolean(params.get("intent") || params.get("room") || params.get("checkIn"));
    setForm({
      ...base,
      intent: asIntent(params.get("intent") ?? base.intent),
      checkIn: params.get("checkIn") ?? base.checkIn,
      checkOut: params.get("checkOut") ?? base.checkOut,
      adults: params.get("adults") ?? base.adults,
      room: params.get("room") ?? base.room,
    });
    if (parsed?.submitted && !fromUrl) setSuccess(true);
  }, [params]);

  const mailto = useMemo(() => {
    const roomName = rooms.find((item) => item.slug === form.room)?.name ?? form.room;
    const body = [
      `Intent: ${form.intent}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Check-in: ${form.checkIn || "—"}`,
      `Check-out: ${form.checkOut || "—"}`,
      `Adults: ${form.adults}`,
      `Children: ${form.children}`,
      `Stay: ${roomName}`,
      `Notes: ${form.notes || "—"}`,
    ].join("\n");
    return `mailto:${roomsEmail}?subject=${encodeURIComponent(
      `Inquiry — ${form.intent} — ${form.name}`,
    )}&body=${encodeURIComponent(body)}`;
  }, [form, rooms, roomsEmail]);

  function update<K extends keyof Inquiry>(key: K, value: Inquiry[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formEl = event.currentTarget as HTMLFormElement;
    const website = (formEl.elements.namedItem("website") as HTMLInputElement | null)?.value;
    const response = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: form.intent,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        adults: form.adults,
        children: form.children,
        room: form.room,
        name: form.name,
        email: form.email,
        phone: form.phone,
        notes: form.notes,
        website,
      }),
    });
    setSubmitting(false);
    if (response.status === 200 || response.status === 201) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...form, submitted: true }));
      setSuccess(true);
      return;
    }
    const body = await response.json().catch(() => ({}));
    setError(body.error || "Could not send inquiry. Please call or email the resort.");
  }

  if (success) {
    return (
      <div className="border border-hairline bg-paper px-8 py-12 text-center">
        <p className="eyebrow">Request received</p>
        <h3 className="mt-4 font-display text-3xl text-forest">We’ll confirm within 1–2 business days</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/70">
          Your inquiry is with our reservations team. Open email if you also want a copy in your inbox.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={mailto} variant="primary">
            Open email draft
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              sessionStorage.removeItem(STORAGE_KEY);
              setSuccess(false);
            }}
          >
            Send another
          </Button>
        </div>
      </div>
    );
  }

  const field = "mt-2 h-12 w-full border border-hairline bg-paper px-3 text-sm text-ink focus:border-leaf";
  const label = "block text-[11px] tracking-[0.16em] uppercase text-moss";

  return (
    <form onSubmit={onSubmit} className={cn("relative", compact ? "" : "space-y-14")}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />
      <fieldset>
        <legend className="font-display text-3xl text-forest">How can we help?</legend>
        <div className="mt-6 flex flex-wrap gap-2">
          {INTENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => update("intent", item.id)}
              className={cn(
                "px-4 py-2 text-[11px] tracking-[0.18em] uppercase border rounded-[2px] transition-colors",
                form.intent === item.id
                  ? "bg-leaf text-ivory border-leaf"
                  : "border-hairline text-forest hover:border-forest",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={cn(compact ? "mt-10" : "")}>
        <legend className="font-display text-3xl text-forest">Stay dates</legend>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Check-in
            <input
              type="date"
              value={form.checkIn}
              onChange={(event) => update("checkIn", event.target.value)}
              className={field}
            />
          </label>
          <label className={label}>
            Check-out
            <input
              type="date"
              value={form.checkOut}
              onChange={(event) => update("checkOut", event.target.value)}
              className={field}
            />
          </label>
        </div>
      </fieldset>

      <fieldset className={cn(compact ? "mt-10" : "")}>
        <legend className="font-display text-3xl text-forest">Your party</legend>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <label className={label}>
            Adults
            <input
              type="number"
              min={1}
              max={20}
              value={form.adults}
              onChange={(event) => update("adults", event.target.value)}
              className={field}
            />
          </label>
          <label className={label}>
            Children
            <input
              type="number"
              min={0}
              max={10}
              value={form.children}
              onChange={(event) => update("children", event.target.value)}
              className={field}
            />
          </label>
          <label className={label}>
            Accommodation
            <select
              value={form.room}
              onChange={(event) => update("room", event.target.value)}
              className={field}
            >
              {rooms.map((room) => (
                <option key={room.slug} value={room.slug}>
                  {room.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className={cn(compact ? "mt-10" : "")}>
        <legend className="font-display text-3xl text-forest">Guest details</legend>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className={cn(label, "sm:col-span-2")}>
            Full name
            <input
              required
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              className={field}
            />
          </label>
          <label className={label}>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              className={field}
            />
          </label>
          <label className={label}>
            Phone
            <input
              required
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              className={field}
            />
          </label>
          <label className={cn(label, "sm:col-span-2")}>
            Notes
            <textarea
              rows={4}
              value={form.notes}
              onChange={(event) => update("notes", event.target.value)}
              className="mt-2 w-full border border-hairline bg-paper px-3 py-3 text-sm text-ink focus:border-leaf"
            />
          </label>
        </div>
      </fieldset>

      <div className={cn("flex flex-wrap items-center gap-4", compact ? "mt-10" : "")}>
        {error ? <p className="w-full text-sm text-red-800">{error}</p> : null}
        <Button type="submit">{submitting ? "Sending…" : "Submit inquiry"}</Button>
        <p className="max-w-sm text-xs leading-relaxed text-ink/55">{ratesDisclaimer}</p>
      </div>
    </form>
  );
}
