import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { searchParams } = new URL(request.url);
  const intent = searchParams.get("intent");
  const status = searchParams.get("status");
  const rows = await prisma.inquiry.findMany({
    where: {
      ...(intent ? { intent } : {}),
      ...(status ? { status } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(rows);
}
