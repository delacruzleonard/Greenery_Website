"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { INQUIRY_INTENTS, INQUIRY_STATUSES } from "@/lib/inquiry";
import { Button } from "@/components/ui/Button";
import { staffEase } from "@/lib/motion";
import { cn } from "@/lib/cn";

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

const pill: Record<string, string> = {
  new: "border-brass/40 bg-brass/10 text-forest",
  contacted: "border-moss/30 bg-sage text-forest",
  confirmed: "border-leaf/40 bg-leaf/10 text-leaf",
  declined: "border-hairline bg-ivory text-ink/50",
};

function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex px-2 py-1 text-[10px] tracking-[0.14em] uppercase border",
        pill[status] ?? "border-hairline text-moss",
      )}
    >
      {status}
    </span>
  );
}

export function InquiryTable({ initial, roomsEmail }: { initial: Row[]; roomsEmail: string }) {
  const reduce = useReducedMotion();
  const [rows, setRows] = useState(initial);
  const [intent, setIntent] = useState("all");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState<Row | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) =>
          (intent === "all" || row.intent === intent) &&
          (status === "all" || row.status === status),
      ),
    [rows, intent, status],
  );

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function setRowStatus(id: string, next: string) {
    setSavingId(id);
    const response = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setSavingId(null);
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
          className="h-10 border border-hairline bg-paper px-3 text-sm transition-colors focus:border-leaf"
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
          className="h-10 border border-hairline bg-paper px-3 text-sm transition-colors focus:border-leaf"
        >
          <option value="all">All statuses</option>
          {INQUIRY_STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 overflow-x-auto border border-hairline bg-paper">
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
                className="cursor-pointer border-t border-hairline transition-colors duration-150 hover:bg-sage/40"
                onClick={() => setOpen(row)}
              >
                <td className="px-3 py-3">{new Date(row.createdAt).toLocaleDateString()}</td>
                <td className="px-3 py-3">{row.name}</td>
                <td className="px-3 py-3">{row.intent}</td>
                <td className="px-3 py-3">
                  <StatusPill status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-ink/55">
            No inquiries match these filters yet. New requests from /book appear here.
          </p>
        ) : null}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key={open.id}
            className="fixed inset-0 z-40 flex justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <button
              type="button"
              aria-label="Close inquiry"
              className="absolute inset-0 bg-forest/20"
              onClick={() => setOpen(null)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              initial={reduce ? false : { x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { x: 16, opacity: 0 }}
              transition={{ duration: 0.22, ease: staffEase }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-hairline bg-paper p-6 shadow-[-12px_0_40px_rgba(28,58,46,0.08)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl text-forest">{open.name}</h2>
                  <p className="mt-1 text-sm text-ink/70">
                    {open.email} · {open.phone}
                  </p>
                </div>
                <button type="button" className="text-sm text-moss hover:text-forest" onClick={() => setOpen(null)}>
                  Close
                </button>
              </div>
              <p className="mt-4 text-sm">
                {open.intent} · {open.checkIn || "—"} to {open.checkOut || "—"} · {open.adults} adults,{" "}
                {open.children} children · {open.roomSlug || "no room"}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{open.notes || "No notes."}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {INQUIRY_STATUSES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={savingId === open.id}
                    onClick={() => setRowStatus(open.id, item)}
                    className={cn(
                      "px-3 py-2 text-[11px] tracking-[0.16em] uppercase border transition-colors duration-150 disabled:opacity-50",
                      open.status === item ? "bg-leaf text-ivory border-leaf" : "border-hairline hover:border-forest",
                    )}
                  >
                    {savingId === open.id && open.status !== item ? "…" : item}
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
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
