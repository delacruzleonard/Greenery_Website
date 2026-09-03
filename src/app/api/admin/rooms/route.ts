import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const rows = await prisma.room.findMany({ orderBy: { fromPrice: "asc" } });
  return NextResponse.json(rows);
}
