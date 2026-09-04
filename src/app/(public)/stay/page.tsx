import type { Metadata } from "next";
import { sharedStayAmenities } from "@/content/rooms";
import { getRooms, getSettingsMap, getSiteMedia } from "@/lib/cms";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { IconRow } from "@/components/ui/IconRow";
import { RoomCard } from "@/components/stay/RoomCard";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Stay",
  description:
    "Hotel rooms, American-inspired villas, corporate rooms, and a grand villa at The Greenery, Baliwag.",
};

export default async function StayPage() {
  const [rooms, media, settings] = await Promise.all([getRooms(), getSiteMedia(), getSettingsMap()]);
  return (
    <>
      <PageHero
        eyebrow="Accommodations"
        title="Stay"
        subtitle={`All stays include breakfast, pool access, and resort entrance. Check-in ${settings.checkIn} · Check-out ${settings.checkOut}.`}
        image={media.stayHero}
        crumbs={[
          { href: "/", label: "Home" },
          { label: "Stay" },
        ]}
      />
      <section className="bg-ivory py-20">
        <Container>
          <FadeIn>
            <p className="eyebrow text-center">Included with every room</p>
            <div className="mt-12">
              <IconRow items={sharedStayAmenities} />
            </div>
          </FadeIn>
          <div className="mt-20 grid gap-14 md:grid-cols-2">
            {rooms.map((room) => (
              <FadeIn key={room.slug}>
                <RoomCard room={room} />
              </FadeIn>
            ))}
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-ink/60">
            {settings.ratesDisclaimer} No walk-ins. Outside food and cooking are not allowed.
          </p>
        </Container>
      </section>
    </>
  );
}
