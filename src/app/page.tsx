import { HomeHero } from "@/components/home/HomeHero";
import { Intro } from "@/components/home/Intro";
import { Pillars } from "@/components/home/Pillars";
import { SignaturePlaces } from "@/components/home/SignaturePlaces";
import { DiningTeaser } from "@/components/home/DiningTeaser";
import { EventsTeaser } from "@/components/home/EventsTeaser";
import { InquiryStrip } from "@/components/home/InquiryStrip";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Pillars />
      <SignaturePlaces />
      <DiningTeaser />
      <EventsTeaser />
      <InquiryStrip />
    </>
  );
}
