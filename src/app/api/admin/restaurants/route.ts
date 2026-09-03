import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  return NextResponse.json(await prisma.restaurant.findMany({ orderBy: { name: "asc" } }));
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!body.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  const row = await prisma.restaurant.update({
    where: { slug: body.slug },
    data: {
      name: body.name,
      cuisine: body.cuisine,
      phone: body.phone,
      hours: body.hours,
      summary: body.summary,
      description: body.description,
    },
  });
  return NextResponse.json(row);
}
