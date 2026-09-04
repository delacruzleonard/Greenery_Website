import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { slug } = await params;
  const body = await request.json().catch(() => ({}));
  if (body.name !== undefined && String(body.name).trim() === "") {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  const data: Prisma.RoomUpdateInput = {};
  if (body.name !== undefined) data.name = body.name;
  if (body.shortName !== undefined) data.shortName = body.shortName;
  if (body.category !== undefined) data.category = body.category;
  if (body.occupancy !== undefined) data.occupancy = body.occupancy;
  if (body.priceNote !== undefined) data.priceNote = body.priceNote;
  if (body.summary !== undefined) data.summary = body.summary;
  if (body.description !== undefined) data.description = body.description;
  if (body.fromPrice !== undefined) data.fromPrice = Number(body.fromPrice);
  if (body.maxGuests !== undefined) data.maxGuests = Number(body.maxGuests);
  if (body.features !== undefined) data.features = body.features;
  if (body.amenities !== undefined) data.amenities = body.amenities;
  if (body.rates !== undefined) data.rates = body.rates;
  if (body.images !== undefined) data.images = body.images;
  if (body.availabilityNote !== undefined) data.availabilityNote = String(body.availabilityNote);
  const row = await prisma.room.update({ where: { slug }, data });
  return NextResponse.json(row);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { slug } = await params;
  await prisma.room.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
