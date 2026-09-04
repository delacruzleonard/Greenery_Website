import { NextResponse } from "next/server";
import { isHoneypotFilled, parseInquiry } from "@/lib/inquiry";
import { getSettingsMap } from "@/lib/cms";
import { sendInquiryEmails } from "@/lib/inquiry-email";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  if (isHoneypotFilled(body)) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  const parsed = parseInquiry(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Reservations inbox is not connected yet. Please email or call the resort." },
      { status: 503 },
    );
  }
  const row = await prisma.inquiry.create({
    data: {
      intent: parsed.data.intent,
      checkIn: parsed.data.checkIn,
      checkOut: parsed.data.checkOut,
      adults: parsed.data.adults,
      children: parsed.data.children,
      roomSlug: parsed.data.roomSlug,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      notes: parsed.data.notes,
      status: "new",
    },
  });
  const settings = await getSettingsMap();
  await sendInquiryEmails(row, settings.roomsEmail);
  return NextResponse.json({ id: row.id, status: row.status }, { status: 201 });
}
