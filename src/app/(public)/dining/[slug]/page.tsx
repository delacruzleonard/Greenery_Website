import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRestaurantBySlug, getRestaurants } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { RoomGallery } from "@/components/stay/RoomGallery";
import { Button } from "@/components/ui/Button";
import { AmenityIcon } from "@/components/ui/IconRow";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const restaurants = await getRestaurants();
  return restaurants.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlug(slug);
  if (!restaurant) return { title: "Dining" };
  return { title: restaurant.name, description: restaurant.summary };
}

export default async function DiningDetailPage({ params }: Props) {
  const { slug } = await params;
  const restaurant = await getRestaurantBySlug(slug);
  if (!restaurant) notFound();

  return (
    <>
      <PageHero
        compact
        eyebrow={restaurant.eyebrow}
        title={restaurant.name}
        subtitle={restaurant.cuisine}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/dining", label: "Dining" },
          { label: restaurant.name },
        ]}
      />
      <Container className="pb-8">
        <RoomGallery images={restaurant.images} />
      </Container>
      <section className="bg-ivory py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="max-w-2xl">
            <p className="text-base leading-relaxed text-ink/75 md:text-lg">{restaurant.description}</p>
            <ul className="mt-8 space-y-3 text-sm text-forest">
              {restaurant.highlights.map((item) => (
                <li key={item} className="border-b border-hairline pb-3">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="border border-hairline bg-paper p-8">
            <p className="eyebrow">Reserve a table</p>
            <div className="mt-6 flex items-start gap-3 text-sm text-forest">
              <AmenityIcon name="utensils" className="mt-0.5 h-5 w-5" />
              <span>{restaurant.cuisine}</span>
            </div>
            <div className="mt-4 text-sm leading-relaxed text-ink/70">{restaurant.hours}</div>
            <a href={restaurant.phoneHref} className="mt-4 block text-sm text-leaf hover:underline">
              {restaurant.phone}
            </a>
            <div className="mt-8 space-y-3">
              <Button href={`/book?intent=dining`} className="w-full">
                Discover menu
              </Button>
              <Button href={restaurant.phoneHref} variant="outline" className="w-full">
                Call restaurant
              </Button>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
