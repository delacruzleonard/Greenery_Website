import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { getGalleryItems } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Grounds, stays, dining, events, and pools at The Greenery, Baliwag.",
};

export default async function GalleryPage() {
  const items = await getGalleryItems();
  return (
    <>
      <PageHero
        eyebrow="Look closer"
        title="Gallery"
        subtitle="Placeholder photography for layout — official estate photos can drop in without changing the page."
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Gallery" },
        ]}
      />
      <section className="bg-ivory pb-24">
        <Container>
          <GalleryGrid items={items} />
        </Container>
      </section>
    </>
  );
}
