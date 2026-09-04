import { Prisma } from "@prisma/client";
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
  const data: Prisma.ExperienceUpdateInput = {};
  if (body.name !== undefined) data.name = body.name;
  if (body.summary !== undefined) data.summary = body.summary;
  if (body.description !== undefined) data.description = body.description;
  if (body.cta !== undefined) data.cta = body.cta;
  if (body.href !== undefined) data.href = body.href;
  if (body.featured !== undefined) data.featured = Boolean(body.featured);
  if (body.image !== undefined) data.image = body.image;
  if (body.sortOrder !== undefined) data.sortOrder = Number(body.sortOrder);
  const row = await prisma.experience.update({
    where: { slug: body.slug },
    data,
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
