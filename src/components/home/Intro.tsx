import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IconRow } from "@/components/ui/IconRow";
import { FadeIn } from "@/components/ui/FadeIn";

const amenities = [
  { icon: "waves", label: "Infinity pools" },
  { icon: "home", label: "Villas" },
  { icon: "utensils", label: "Dining" },
  { icon: "party", label: "Events" },
  { icon: "lake", label: "Lake" },
  { icon: "garden", label: "Garden" },
];

export function Intro() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeader
            eyebrow="Baliwag, Bulacan"
            title="Where American-inspired living meets fifty hectares of green"
            subtitle={`Founded in ${site.founded} as an events place, The Greenery grew into a hotel, resort, and gathering ground — farmhouse villas, a mini railroad, two infinity pools, and kitchens from Italy, Japan, and Hong Kong. ${site.travelTime}.`}
          />
        </FadeIn>
        <FadeIn className="mt-16" delay={0.1}>
          <IconRow items={amenities} />
        </FadeIn>
      </Container>
    </section>
  );
}
