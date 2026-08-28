import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/content/rooms";
import { restaurants } from "@/content/dining";
import { eventsTeaserImage } from "@/content/gallery";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

const pillars = [
  {
    title: "Stay",
    href: "/stay",
    copy: `${rooms.length} ways to overnight — hotel rooms, American-inspired villas, and a grand villa for fifteen.`,
    image: rooms[1].images[0],
  },
  {
    title: "Dine",
    href: "/dining",
    copy: "Italian breakfast at Verdure, Japanese at Matsuri, Hong Kong seafood at Fortune — on the grounds.",
    image: restaurants[0].images[0],
  },
  {
    title: "Gather",
    href: "/events",
    copy: "Weddings, team building, and six themed venues across fifty hectares of lawn and water.",
    image: eventsTeaserImage,
  },
];

export function Pillars() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <FadeIn key={pillar.title} delay={index * 0.08}>
              <Link href={pillar.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={pillar.image.src}
                    alt={pillar.image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <h3 className="mt-6 font-display text-3xl text-forest">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{pillar.copy}</p>
                <span className="mt-4 inline-block text-[11px] tracking-[0.22em] uppercase text-brass">
                  Learn more
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
