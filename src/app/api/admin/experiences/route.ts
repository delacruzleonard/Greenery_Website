import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { uniqueSlug } from "@/lib/slug";
import { unsplash } from "@/lib/images";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  return NextResponse.json(
    await prisma.experience.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
  );
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "New experience").trim() || "New experience";
  const used = (await prisma.experience.findMany({ select: { slug: true } })).map((row) => row.slug);
  const max = await prisma.experience.aggregate({ _max: { sortOrder: true } });
  const slug = uniqueSlug(name, used);
  const row = await prisma.experience.create({
    data: {
      slug,
      name,
      summary: "",
      description: "",
      cta: "Learn more",
      href: "/book",
      image: { src: unsplash("photo-1576013551627-0cc20b96c2a7"), alt: name },
      featured: false,
      sortOrder: (max._max.sortOrder ?? 0) + 1,
    },
  });
  return NextResponse.json(row, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (Array.isArray(body.order)) {
    await prisma.$transaction(
      body.order.map((slug: string, index: number) =>
        prisma.experience.update({ where: { slug }, data: { sortOrder: index } }),
      ),
    );
    return NextResponse.json({ ok: true });
  }
  if (!body.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  const row = await prisma.experience.update({
    where: { slug: body.slug },
    data: {
      name: body.name,
      summary: body.summary,
      description: body.description,
      cta: body.cta,
      href: body.href,
      featured: Boolean(body.featured),
      ...(body.image !== undefined ? { image: body.image } : {}),
      ...(body.sortOrder !== undefined ? { sortOrder: Number(body.sortOrder) } : {}),
    },
  });
  return NextResponse.json(row);
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  await prisma.experience.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
