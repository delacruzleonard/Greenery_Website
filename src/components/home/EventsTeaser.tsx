import Image from "next/image";
import type { GalleryImage } from "@/lib/images";
import { eventOccasions } from "@/content/venues";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function EventsTeaser({ image }: { image: GalleryImage }) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-forest/55" />
      <Container className="relative flex min-h-[70vh] items-center py-24">
        <FadeIn className="max-w-xl text-ivory">
          <p className="eyebrow text-brass">Weddings & gatherings</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
            Celebrate among the trees
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ivory/85">
            Gardens, a pavilion, a country barn, and a floating gazebo — for weddings, birthdays,
            anniversaries, and corporate days. We confirm dates and rates after you inquire. No walk-ins
            or payments online.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/70">{eventOccasions.join(" · ")}</p>
          <div className="mt-8">
            <Button href="/events" variant="brass">
              Plan your event
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
