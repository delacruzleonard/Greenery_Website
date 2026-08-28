import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { aboutImage } from "@/content/gallery";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "The story of The Greenery Hotel and Resort in Baliwag, Bulacan.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Since 2006"
        title="About"
        subtitle="A family vision for a nature retreat just north of Manila."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "About" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <h2 className="font-display text-4xl text-forest">A fifty-hectare American-inspired estate</h2>
            <p className="mt-6 text-base leading-relaxed text-ink/75">
              The Greenery began in {site.founded} as an events place. Over the years it grew into the hotel and resort guests know today: farmhouse villas, a mini railroad, infinity pools, a lighthouse and barn, and three international restaurants — still on the same land in Sabang, Baliwag.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              It was founded by {site.founders.couple}, whose idea of hospitality was to let people step out of the city without leaving Luzon. Their daughter, {site.founders.president}, now serves as President.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              What started as sketches on whatever paper was at hand is now a landscape people use for staycations, weddings, and team days — green first, always.
            </p>
            <div className="mt-8">
              <Button href="/stay" variant="brass">
                See accommodations
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
