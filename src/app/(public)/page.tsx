import { HomeHero } from "@/components/home/HomeHero";
import { Intro } from "@/components/home/Intro";
import { Pillars } from "@/components/home/Pillars";
import { SignaturePlaces } from "@/components/home/SignaturePlaces";
import { DiningTeaser } from "@/components/home/DiningTeaser";
import { EventsTeaser } from "@/components/home/EventsTeaser";
import { InquiryStrip } from "@/components/home/InquiryStrip";
import { getExperiences, getRestaurants, getRooms, getSettingsMap, getSiteMedia } from "@/lib/cms";

export default async function HomePage() {
  const [rooms, restaurants, experiences, media, settings] = await Promise.all([
    getRooms(),
    getRestaurants(),
    getExperiences(),
    getSiteMedia(),
    getSettingsMap(),
  ]);

  return (
    <>
      <HomeHero image={media.homeHero} />
      <Intro title={settings.introTitle} subtitle={settings.introSubtitle} />
      <Pillars rooms={rooms} restaurants={restaurants} eventsImage={media.eventsTeaser} />
      <SignaturePlaces places={experiences.filter((item) => item.featured)} />
      <DiningTeaser restaurants={restaurants} />
      <EventsTeaser image={media.eventsTeaser} />
      <InquiryStrip rooms={rooms.map((room) => ({ slug: room.slug, name: room.name }))} />
    </>
  );
}
