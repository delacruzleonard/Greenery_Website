import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/content/experiences";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function SignaturePlaces({ places }: { places: Experience[] }) {
  return (
    <section className="bg-sage/60 py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="On the grounds"
          title="Signature places"
          subtitle="The landmarks guests come to walk, photograph, and celebrate among — a short analog to destination adventures, all inside the estate."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place, index) => (
            <FadeIn key={place.slug} delay={index * 0.05}>
              <Link href="/experiences" className="group block">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={place.image.src}
                    alt={place.image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 30vw, 50vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl text-forest">{place.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{place.summary}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
