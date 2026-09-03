import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { InquiryTable } from "@/components/admin/InquiryTable";
import { getPublicContact } from "@/lib/cms";

export default async function AdminInquiriesPage() {
  const [rows, contact] = await Promise.all([
    isDatabaseConfigured()
      ? prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }).catch(() => [])
      : Promise.resolve([]),
    getPublicContact(),
  ]);

  return (
    <div>
      <p className="eyebrow">Leads</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Inquiries</h1>
      <InquiryTable initial={rows} roomsEmail={contact.roomsEmail} />
    </div>
  );
}
