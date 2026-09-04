import Image from "next/image";
import Link from "next/link";
import type { Restaurant } from "@/content/dining";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";

export function DiningTeaser({ restaurants }: { restaurants: Restaurant[] }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Three kitchens"
          title="Filipino and international tables"
          subtitle="Day diners are welcome. Overnight guests take breakfast at Verdure. Italian, Japanese, and Chinese kitchens sit on the same estate."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {restaurants.map((restaurant, index) => (
            <FadeIn key={restaurant.slug} delay={index * 0.08}>
              <Link href={`/dining/${restaurant.slug}`} className="group block">
                <div className="relative aspect-[5/4] overflow-hidden">
                  {restaurant.images[0] ? (
                    <Image
                      src={restaurant.images[0].src}
                      alt={restaurant.images[0].alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  ) : null}
                </div>
                <p className="eyebrow mt-5">{restaurant.cuisine}</p>
                <h3 className="mt-2 font-display text-3xl text-forest">{restaurant.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{restaurant.summary}</p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
