import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { AdminKpis } from "@/components/admin/AdminKpis";

export default async function AdminHomePage() {
  let newCount = 0;
  let stay = 0;
  let dining = 0;
  let event = 0;
  let team = 0;
  let dbOk = isDatabaseConfigured();

  if (dbOk) {
    try {
      [newCount, stay, dining, event, team] = await Promise.all([
        prisma.inquiry.count({ where: { status: "new" } }),
        prisma.inquiry.count({ where: { intent: "staycation" } }),
        prisma.inquiry.count({ where: { intent: "dining" } }),
        prisma.inquiry.count({ where: { intent: "event" } }),
        prisma.inquiry.count({ where: { intent: "team-building" } }),
      ]);
    } catch {
      dbOk = false;
    }
  }

  const cards = [
    { label: "New inquiries", value: newCount, emphasize: true },
    { label: "Staycation", value: stay },
    { label: "Dining", value: dining },
    { label: "Events", value: event },
    { label: "Team building", value: team },
  ];

  return (
    <div>
      <p className="eyebrow">Overview</p>
      <h1 className="mt-2 font-display text-4xl text-forest">Dashboard</h1>
      {!isSupabaseConfigured() || !dbOk ? (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/70">
          Connect Supabase, then run <code className="text-leaf">npx prisma db push</code> and{" "}
          <code className="text-leaf">npm run db:seed</code>. Counts stay at zero until the database is live.
        </p>
      ) : (
        <p className="mt-3 max-w-xl text-sm text-ink/60">
          New requests land in Inquiries. Confirm by email or phone — there is no payment step.
          Replace Unsplash photos in Look, Stays, Dining, Events, Experiences, and Gallery before you share the public URL widely.
        </p>
      )}
      <AdminKpis cards={cards} />
    </div>
  );
}
