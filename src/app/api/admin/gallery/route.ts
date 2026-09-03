import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  return NextResponse.json(
    await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
  );
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!body.src || !body.alt || !body.category) {
    return NextResponse.json({ error: "src, alt, and category are required" }, { status: 400 });
  }
  const max = await prisma.galleryImage.aggregate({ _max: { sortOrder: true } });
  const row = await prisma.galleryImage.create({
    data: {
      src: body.src,
      alt: body.alt,
      category: body.category,
      sortOrder: (max._max.sortOrder ?? 0) + 1,
    },
  });
  return NextResponse.json(row, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!Array.isArray(body.order)) {
    return NextResponse.json({ error: "order required" }, { status: 400 });
  }
  await prisma.$transaction(
    body.order.map((id: string, index: number) =>
      prisma.galleryImage.update({ where: { id }, data: { sortOrder: index } }),
    ),
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  await prisma.galleryImage.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
