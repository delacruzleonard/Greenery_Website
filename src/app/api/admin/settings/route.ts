import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

const SETTING_KEYS = [
  "announcement",
  "roomsEmail",
  "globe",
  "sun",
  "landline",
  "homeHeroSrc",
  "homeHeroAlt",
  "stayHeroSrc",
  "stayHeroAlt",
  "eventsTeaserSrc",
  "eventsTeaserAlt",
  "aboutImageSrc",
  "aboutImageAlt",
  "aboutHeadline",
  "aboutBody",
  "aboutGrounds",
  "aboutStays",
  "aboutDining",
  "aboutFounders",
  "aboutStewardship",
  "aboutClose",
  "houseRules",
  "gettingHereCar",
  "gettingHereTransit",
  "ratesDisclaimer",
  "checkIn",
  "checkOut",
  "introTitle",
  "introSubtitle",
] as const;

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const rows = await prisma.setting.findMany();
  return NextResponse.json(Object.fromEntries(rows.map((row) => [row.key, row.value])));
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  for (const key of SETTING_KEYS) {
    if (body[key] !== undefined) {
      await prisma.setting.upsert({
        where: { key },
        update: { value: body[key] },
        create: { key, value: body[key] },
      });
    }
  }
  return NextResponse.json({ ok: true });
}
