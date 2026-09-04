import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getRestaurants } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "Verdure Italian, Matsuri Japanese, and Fortune Hongkong Seafood at The Greenery, Baliwag.",
};

export default async function DiningPage() {
  const restaurants = await getRestaurants();
  return (
    <>
      <PageHero
        eyebrow="On the estate"
        title="Dining"
        subtitle="Three kitchens, one estate. Overnight guests breakfast at Verdure. Day diners are welcome — reserve a table directly with each restaurant."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Dining" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="space-y-20">
          {restaurants.map((restaurant, index) => (
            <FadeIn key={restaurant.slug}>
              <article
                className={`grid items-center gap-10 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <Link href={`/dining/${restaurant.slug}`} className="group relative block aspect-[5/4] overflow-hidden bg-ivory">
                  {restaurant.images[0]?.src ? (
                    <Image
                      src={restaurant.images[0].src}
                      alt={restaurant.images[0].alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                  ) : null}
                </Link>
                <div>
                  <p className="eyebrow">{restaurant.cuisine}</p>
                  <h2 className="mt-3 font-display text-4xl text-forest">{restaurant.name}</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/75">{restaurant.summary}</p>
                  <p className="mt-4 text-sm text-moss">{restaurant.hours}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href={`/dining/${restaurant.slug}`} variant="brass">
                      Discover
                    </Button>
                    <Button href={`/book?intent=dining`} variant="outline">
                      Inquire
                    </Button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </Container>
      </section>
    </>
  );
}
