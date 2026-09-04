import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { uniqueSlug } from "@/lib/slug";
import { toTelHref } from "@/lib/cms";
import { site } from "@/content/site";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  return NextResponse.json(await prisma.restaurant.findMany({ orderBy: { name: "asc" } }));
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "New restaurant").trim() || "New restaurant";
  const used = (await prisma.restaurant.findMany({ select: { slug: true } })).map((row) => row.slug);
  const slug = uniqueSlug(name, used);
  const row = await prisma.restaurant.create({
    data: {
      slug,
      name,
      cuisine: "",
      eyebrow: "",
      summary: "",
      description: "",
      highlights: [],
      phone: "",
      phoneHref: "",
      hours: "",
      images: [],
    },
  });
  return NextResponse.json(row, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!body.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  const data: Prisma.RestaurantUpdateInput = {};
  if (body.name !== undefined) data.name = body.name;
  if (body.cuisine !== undefined) data.cuisine = body.cuisine;
  if (body.hours !== undefined) data.hours = body.hours;
  if (body.summary !== undefined) data.summary = body.summary;
  if (body.description !== undefined) data.description = body.description;
  if (body.images !== undefined) data.images = body.images;
  if (body.phone !== undefined) {
    const phone = String(body.phone);
    data.phone = phone;
    data.phoneHref = toTelHref(phone, site.contact.globeHref);
  }
  const row = await prisma.restaurant.update({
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
  await prisma.restaurant.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
