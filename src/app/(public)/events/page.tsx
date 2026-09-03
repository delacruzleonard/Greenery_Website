import type { Metadata } from "next";
import Image from "next/image";
import { eventOccasions } from "@/content/venues";
import { getVenues, getSiteMedia } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Weddings, debuts, team building, and six themed venues at The Greenery Hotel and Resort, Baliwag.",
};

export default async function EventsPage() {
  const [venues, media] = await Promise.all([getVenues(), getSiteMedia()]);
  return (
    <>
      <PageHero
        eyebrow="Weddings & gatherings"
        title="Events"
        subtitle="Six theme-based venues on a 50-hectare estate — pavilion, lighthouse, country barn, clubhouse, private dining, and gardens."
        image={media.eventsTeaser}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Events" },
        ]}
      />
      <section className="bg-ivory py-20">
        <Container>
          <SectionHeader
            title="Made for every occasion"
            subtitle={eventOccasions.join(" · ")}
          />
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {venues.map((venue, index) => (
              <FadeIn key={venue.slug} delay={index * 0.05}>
                <article>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={venue.image.src}
                      alt={venue.image.alt}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 30vw, 50vw"
                    />
                  </div>
                  <p className="eyebrow mt-5">{venue.setting}</p>
                  <h3 className="mt-2 font-display text-3xl text-forest">{venue.name}</h3>
                  <p className="mt-1 text-sm text-moss">{venue.capacity}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{venue.description}</p>
                </article>
              </FadeIn>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button href="/book?intent=event">Plan your event</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
