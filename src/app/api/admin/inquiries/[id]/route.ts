import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { INQUIRY_STATUSES } from "@/lib/inquiry";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const status = body.status as (typeof INQUIRY_STATUSES)[number];
  if (!INQUIRY_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const row = await prisma.inquiry.update({
    where: { id },
    data: { status },
  });
  return NextResponse.json(row);
}
