"use client";

import { useMemo, useState } from "react";
import { INQUIRY_INTENTS, INQUIRY_STATUSES } from "@/lib/inquiry";
import { Button } from "@/components/ui/Button";

type Row = {
  id: string;
  intent: string;
  status: string;
  name: string;
  email: string;
  phone: string;
  checkIn: string | null;
  checkOut: string | null;
  adults: number;
  children: number;
  roomSlug: string | null;
  notes: string;
  createdAt: string | Date;
};

export function InquiryTable({ initial, roomsEmail }: { initial: Row[]; roomsEmail: string }) {
  const [rows, setRows] = useState(initial);
  const [intent, setIntent] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState<Row | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) =>
          (intent === "all" || row.intent === intent) &&
          (status === "all" || row.status === status),
      ),
    [rows, intent, status],
  );

  async function setRowStatus(id: string, next: string) {
    const response = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (!response.ok) return;
    const updated = await response.json();
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...updated } : row)));
    setOpen((current) => (current?.id === id ? { ...current, ...updated } : current));
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-3">
        <select
          value={intent}
          onChange={(event) => setIntent(event.target.value)}
          className="h-10 border border-hairline bg-paper px-3 text-sm"
        >
          <option value="all">All intents</option>
          {INQUIRY_INTENTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-10 border border-hairline bg-paper px-3 text-sm"
        >
          <option value="all">All statuses</option>
          {INQUIRY_STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 overflow-x-auto border border-hairline">
        <table className="w-full text-left text-sm">
          <thead className="bg-sage/50 text-[11px] tracking-[0.16em] uppercase text-moss">
            <tr>
              <th className="px-3 py-3">When</th>
              <th className="px-3 py-3">Guest</th>
              <th className="px-3 py-3">Intent</th>
              <th className="px-3 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr
                key={row.id}
                className="cursor-pointer border-t border-hairline hover:bg-paper"
                onClick={() => setOpen(row)}
              >
                <td className="px-3 py-3">{new Date(row.createdAt).toLocaleDateString()}</td>
                <td className="px-3 py-3">{row.name}</td>
                <td className="px-3 py-3">{row.intent}</td>
                <td className="px-3 py-3">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-sm text-ink/55">No inquiries yet.</p>
        ) : null}
      </div>
      {open ? (
        <div className="mt-8 border border-hairline bg-paper p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-forest">{open.name}</h2>
              <p className="mt-1 text-sm text-ink/70">
                {open.email} · {open.phone}
              </p>
            </div>
            <button type="button" className="text-sm text-moss" onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
          <p className="mt-4 text-sm">
            {open.intent} · {open.checkIn || "—"} to {open.checkOut || "—"} · {open.adults} adults,{" "}
            {open.children} children · {open.roomSlug || "no room"}
          </p>
          <p className="mt-3 text-sm text-ink/75">{open.notes || "No notes."}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {INQUIRY_STATUSES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRowStatus(open.id, item)}
                className={`px-3 py-2 text-[11px] tracking-[0.16em] uppercase border ${
                  open.status === item ? "bg-leaf text-ivory border-leaf" : "border-hairline"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-6">
            <Button
              href={`mailto:${roomsEmail}?subject=${encodeURIComponent(`Inquiry from ${open.name}`)}`}
              variant="brass"
            >
              Open email
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
