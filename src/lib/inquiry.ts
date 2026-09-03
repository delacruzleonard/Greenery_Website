export const INQUIRY_INTENTS = [
  "staycation",
  "dining",
  "event",
  "team-building",
] as const;

export type InquiryIntent = (typeof INQUIRY_INTENTS)[number];

export const INQUIRY_STATUSES = ["new", "contacted", "confirmed", "declined"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export type InquiryInput = {
  intent?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: string | number;
  children?: string | number;
  room?: string;
  name?: string;
  email?: string;
  phone?: string;
  notes?: string;
  website?: string;
};

export type ValidInquiry = {
  intent: InquiryIntent;
  checkIn: string | null;
  checkOut: string | null;
  adults: number;
  children: number;
  roomSlug: string | null;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

export function isHoneypotFilled(input: InquiryInput) {
  return Boolean(input.website && input.website.trim().length > 0);
}

export function parseInquiry(input: InquiryInput): { ok: true; data: ValidInquiry } | { ok: false; error: string } {
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const phone = (input.phone ?? "").trim();
  if (!name || !email || !phone) {
    return { ok: false, error: "Name, email, and phone are required." };
  }
  if (!email.includes("@")) {
    return { ok: false, error: "A valid email is required." };
  }
  const intent = input.intent ?? "staycation";
  if (!INQUIRY_INTENTS.includes(intent as InquiryIntent)) {
    return { ok: false, error: "Invalid inquiry type." };
  }
  const adults = Number(input.adults ?? 1);
  const children = Number(input.children ?? 0);
  if (!Number.isFinite(adults) || adults < 1) {
    return { ok: false, error: "At least one adult is required." };
  }
  return {
    ok: true,
    data: {
      intent: intent as InquiryIntent,
      checkIn: input.checkIn?.trim() || null,
      checkOut: input.checkOut?.trim() || null,
      adults,
      children: Number.isFinite(children) ? Math.max(0, children) : 0,
      roomSlug: input.room?.trim() || null,
      name,
      email,
      phone,
      notes: (input.notes ?? "").trim(),
    },
  };
}
