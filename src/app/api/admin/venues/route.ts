import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { uniqueSlug } from "@/lib/slug";
import { unsplash } from "@/lib/images";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  return NextResponse.json(await prisma.venue.findMany({ orderBy: { name: "asc" } }));
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "New venue").trim() || "New venue";
  const used = (await prisma.venue.findMany({ select: { slug: true } })).map((row) => row.slug);
  const slug = uniqueSlug(name, used);
  const row = await prisma.venue.create({
    data: {
      slug,
      name,
      capacity: "",
      setting: "",
      summary: "",
      description: "",
      image: { src: unsplash("photo-1519167758481-83f550bb49b3"), alt: name },
    },
  });
  return NextResponse.json(row, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!body.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  const data: Prisma.VenueUpdateInput = {};
  if (body.name !== undefined) data.name = body.name;
  if (body.capacity !== undefined) data.capacity = body.capacity;
  if (body.setting !== undefined) data.setting = body.setting;
  if (body.summary !== undefined) data.summary = body.summary;
  if (body.description !== undefined) data.description = body.description;
  if (body.image !== undefined) data.image = body.image;
  const row = await prisma.venue.update({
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
  await prisma.venue.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
