import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getRoomBySlug, getRooms, getSettingsMap } from "@/lib/cms";
import { formatFromPrice } from "@/lib/format";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { RoomGallery } from "@/components/stay/RoomGallery";
import { RoomSidebar } from "@/components/stay/RoomSidebar";
import { RoomCard } from "@/components/stay/RoomCard";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) return { title: "Stay" };
  return {
    title: room.name,
    description: room.summary,
  };
}

export default async function RoomDetailPage({ params }: Props) {
  const { slug } = await params;
  const room = await getRoomBySlug(slug);
  if (!room) notFound();
  const all = await getRooms();
  const settings = await getSettingsMap();
  const related = all.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        compact
        title={room.name}
        eyebrow={room.category}
        subtitle={`${room.occupancy} · ${formatFromPrice(room.fromPrice)}`}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/stay", label: "Stay" },
          { label: room.name },
        ]}
      />
      <Container className="pb-8">
        <RoomGallery images={room.images} />
      </Container>
      <section className="bg-ivory py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <p className="text-base leading-relaxed text-ink/75 md:text-lg">{room.description}</p>
            {room.availabilityNote ? (
              <p className="mt-6 border border-brass/40 bg-paper px-4 py-3 text-sm text-forest">
                {room.availabilityNote}
              </p>
            ) : null}
            <ul className="mt-8 space-y-3 text-sm text-forest">
              {room.features.map((feature) => (
                <li key={feature} className="border-b border-hairline pb-3">
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <p className="eyebrow">Indicative rates</p>
              <dl className="mt-4 space-y-2">
                {room.rates.map((rate) => (
                  <div key={rate.label} className="flex justify-between gap-4 text-sm">
                    <dt className="text-ink/70">{rate.label}</dt>
                    <dd className="text-forest">{rate.amount}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-ink/55">{settings.ratesDisclaimer}</p>
            </div>
          </div>
          <RoomSidebar room={room} />
        </Container>
      </section>
      <section className="border-t border-hairline bg-ivory py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-3xl text-forest">Other stays</h2>
            <Link href="/stay" className="text-[11px] tracking-[0.2em] uppercase text-brass">
              All rooms
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {related.slice(0, 3).map((item) => (
              <RoomCard key={item.slug} room={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
