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

export function Intro({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <FadeIn>
          <SectionHeader eyebrow="Baliwag, Bulacan" title={title} subtitle={subtitle} />
        </FadeIn>
        <FadeIn className="mt-16" delay={0.1}>
          <IconRow items={amenities} />
        </FadeIn>
      </Container>
    </section>
  );
}
