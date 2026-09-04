import type { Metadata } from "next";
import { getSettingsMap } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "House Rules",
  description: "Stay policies at The Greenery Hotel and Resort.",
};

export default async function HouseRulesPage() {
  const settings = await getSettingsMap();
  const rules = settings.houseRules.split("\n").map((line) => line.trim()).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow="Before you arrive"
        title="House rules"
        crumbs={[
          { href: "/", label: "Home" },
          { label: "House Rules" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="max-w-3xl">
          <ol className="space-y-5">
            {rules.map((rule, index) => (
              <li key={rule} className="flex gap-4 border-b border-hairline pb-5 text-sm leading-relaxed text-ink/80">
                <span className="eyebrow text-brass">{String(index + 1).padStart(2, "0")}</span>
                {rule}
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
