import type { Metadata } from "next";
import Image from "next/image";
import { getExperiences } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Infinity pools, floating gazebo, lighthouse, gardens, lake activities, and more at The Greenery.",
};

export default async function ExperiencesPage() {
  const experiences = await getExperiences();
  const hero = experiences[0]?.image;
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Experiences"
        subtitle="Walk the estate, swim the river-like infinity edge, or take the lake. Most of what guests come for is already on the grounds."
        image={hero}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Experiences" },
        ]}
      />
      <section className="bg-ivory py-20 md:py-28">
        <Container className="space-y-20">
          {experiences.map((item, index) => (
            <FadeIn key={item.slug}>
              <article
                className={`grid items-center gap-10 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>
                <div>
                  <h2 className="font-display text-4xl text-forest">{item.name}</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/75">{item.description}</p>
                  <div className="mt-8">
                    <Button href={item.href} variant="brass">
                      {item.cta}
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
