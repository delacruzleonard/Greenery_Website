import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/supabase/server";
import { isDatabaseConfigured } from "@/lib/prisma";

export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (!isDatabaseConfigured()) {
    return {
      error: NextResponse.json(
        { error: "Database is not configured. Add DATABASE_URL in .env" },
        { status: 503 },
      ),
    };
  }
  return { user };
}
