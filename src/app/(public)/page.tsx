import { HomeHero } from "@/components/home/HomeHero";
import { Intro } from "@/components/home/Intro";
import { Pillars } from "@/components/home/Pillars";
import { SignaturePlaces } from "@/components/home/SignaturePlaces";
import { DiningTeaser } from "@/components/home/DiningTeaser";
import { EventsTeaser } from "@/components/home/EventsTeaser";
import { InquiryStrip } from "@/components/home/InquiryStrip";
import { getRestaurants, getRooms } from "@/lib/cms";

export default async function HomePage() {
  const [rooms, restaurants] = await Promise.all([getRooms(), getRestaurants()]);

  return (
    <>
      <HomeHero />
      <Intro />
      <Pillars rooms={rooms} restaurants={restaurants} />
      <SignaturePlaces />
      <DiningTeaser restaurants={restaurants} />
      <EventsTeaser />
      <InquiryStrip rooms={rooms.map((room) => ({ slug: room.slug, name: room.name }))} />
    </>
  );
}
