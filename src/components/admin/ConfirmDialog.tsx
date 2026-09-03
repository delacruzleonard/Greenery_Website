"use client";

import { Button } from "@/components/ui/Button";

export function ConfirmDialog({
  title,
  body,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: {
  title: string;
  body: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest/40 px-6">
      <div className="w-full max-w-md border border-hairline bg-paper p-6 shadow-[0_16px_40px_rgba(28,58,46,0.12)]">
        <h2 className="font-display text-2xl text-forest">{title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">{body}</p>
        <div className="mt-6 flex gap-3">
          <Button type="button" onClick={onConfirm}>
            {confirmLabel}
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
