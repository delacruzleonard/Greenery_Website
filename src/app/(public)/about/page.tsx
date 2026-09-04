import type { Metadata } from "next";
import Image from "next/image";
import { getAbout, getSiteMedia } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description: "The story of The Greenery Hotel and Resort in Baliwag, Bulacan.",
};

export default async function AboutPage() {
  const [media, about] = await Promise.all([getSiteMedia(), getAbout()]);
  return (
    <>
      <PageHero
        eyebrow="Since 2006"
        title="About"
        subtitle="A family estate for rest, gatherings, and green ground just north of Manila."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "About" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container className="grid items-start gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            {media.aboutImage.src ? (
              <Image
                src={media.aboutImage.src}
                alt={media.aboutImage.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            ) : null}
          </div>
          <div className="space-y-6 text-base leading-relaxed text-ink/75">
            <h2 className="font-display text-4xl text-forest">{about.headline}</h2>
            <p>{about.body}</p>
            <p>{about.grounds}</p>
            <p>{about.stays}</p>
            <p>{about.dining}</p>
            <p>{about.founders}</p>
            <p>{about.stewardship}</p>
            <p>{about.close}</p>
            <div className="pt-2">
              <Button href="/book" variant="brass">
                Inquire
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
