import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { uniqueSlug } from "@/lib/slug";
import { toTelHref } from "@/lib/cms";
import { site } from "@/content/site";
import { unsplash } from "@/lib/images";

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
      images: [{ src: unsplash("photo-1414235077428-338989a2e8c0"), alt: name }],
    },
  });
  return NextResponse.json(row, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  if (!body.slug) return NextResponse.json({ error: "slug required" }, { status: 400 });
  const phone = body.phone !== undefined ? String(body.phone) : undefined;
  const row = await prisma.restaurant.update({
    where: { slug: body.slug },
    data: {
      name: body.name,
      cuisine: body.cuisine,
      phone,
      hours: body.hours,
      summary: body.summary,
      description: body.description,
      ...(body.images !== undefined ? { images: body.images } : {}),
      ...(phone !== undefined ? { phoneHref: toTelHref(phone, site.contact.globeHref) } : {}),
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
  await prisma.restaurant.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
