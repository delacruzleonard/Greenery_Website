import { Resend } from "resend";
import { publicSiteUrl } from "@/lib/cms";
import type { Inquiry } from "@prisma/client";

export async function sendInquiryEmails(inquiry: Inquiry, roomsEmail: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return;

  const resend = new Resend(key);
  const adminUrl = `${publicSiteUrl()}/admin/inquiries`;
  const dates = [inquiry.checkIn, inquiry.checkOut].filter(Boolean).join(" → ") || "Dates to confirm";

  const guestText = [
    `Dear ${inquiry.name},`,
    "",
    "Thank you for writing to The Greenery Hotel and Resort.",
    "We have received your inquiry. We do not take walk-ins or payments on the website.",
    "Our reservations team will confirm dates, rates, and availability by email or phone.",
    "",
    `Intent: ${inquiry.intent}`,
    `Dates: ${dates}`,
    "",
    "With regards,",
    "The Greenery — Sabang, Baliwag, Bulacan",
  ].join("\n");

  const staffText = [
    "New inquiry (no payment taken).",
    "",
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    `Intent: ${inquiry.intent}`,
    `Dates: ${dates}`,
    `Guests: ${inquiry.adults} adults, ${inquiry.children} children`,
    `Stay: ${inquiry.roomSlug || "—"}`,
    `Notes: ${inquiry.notes || "—"}`,
    "",
    `Inbox: ${adminUrl}`,
  ].join("\n");

  try {
    await resend.emails.send({
      from,
      to: inquiry.email,
      subject: "We received your inquiry — The Greenery",
      text: guestText,
    });
    await resend.emails.send({
      from,
      to: roomsEmail,
      replyTo: inquiry.email,
      subject: `Inquiry: ${inquiry.name} (${inquiry.intent})`,
      text: staffText,
    });
  } catch (error) {
    console.error("Inquiry email failed", error);
  }
}
