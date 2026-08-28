import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "House Rules",
  description: "Stay policies at The Greenery Hotel and Resort.",
};

const rules = [
  "Walk-ins are not allowed. Please reserve at least two to three days before your target date.",
  `Check-in is ${site.checkIn}. Check-out is ${site.checkOut}.`,
  "Cooking and bringing food from outside are not allowed. Dine at Verdure, Matsuri, Fortune, or the minimart.",
  "Children six years old and below stay free, maximum of two free children per transaction.",
  "Guests seven years old and above are charged the regular extra-person rate where applicable.",
  "A 20% discount applies for seniors and PWD, as qualified.",
  "Published rates are VAT exclusive and confirmed only after inquiry.",
  "Pets are not allowed on staycations.",
];

export default function HouseRulesPage() {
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
