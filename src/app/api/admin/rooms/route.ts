import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { uniqueSlug } from "@/lib/slug";
import { sharedStayAmenities } from "@/content/rooms";
import { unsplash } from "@/lib/images";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const rows = await prisma.room.findMany({ orderBy: { fromPrice: "asc" } });
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "New stay").trim() || "New stay";
  const used = (await prisma.room.findMany({ select: { slug: true } })).map((row) => row.slug);
  const slug = uniqueSlug(name, used);
  const row = await prisma.room.create({
    data: {
      slug,
      name,
      shortName: name.split(" ")[0] || name,
      category: "Hotel Stay",
      occupancy: "Up to 2 guests",
      maxGuests: 2,
      fromPrice: 0,
      priceNote: "",
      summary: "",
      description: "",
      features: [],
      amenities: sharedStayAmenities,
      images: [{ src: unsplash("photo-1611892440504-42a792e24d32"), alt: name }],
      rates: [],
      availabilityNote: "",
    },
  });
  return NextResponse.json(row, { status: 201 });
}
