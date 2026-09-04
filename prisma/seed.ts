import { PrismaClient } from "@prisma/client";
import { rooms } from "../src/content/rooms";
import { restaurants } from "../src/content/dining";
import { venues } from "../src/content/venues";
import {
  aboutImage,
  eventsTeaserImage,
  galleryItems,
  homeHeroImage,
} from "../src/content/gallery";
import { experiences } from "../src/content/experiences";
import { site } from "../src/content/site";
import { brand } from "../src/content/brand";

const prisma = new PrismaClient();

async function main() {
  for (const room of rooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: {},
      create: {
        slug: room.slug,
        name: room.name,
        shortName: room.shortName,
        category: room.category,
        occupancy: room.occupancy,
        maxGuests: room.maxGuests,
        fromPrice: room.fromPrice,
        priceNote: room.priceNote,
        summary: room.summary,
        description: room.description,
        features: room.features,
        amenities: room.amenities,
        images: room.images,
        rates: room.rates,
        availabilityNote: room.availabilityNote,
      },
    });
  }

  for (const restaurant of restaurants) {
    await prisma.restaurant.upsert({
      where: { slug: restaurant.slug },
      update: {},
      create: {
        slug: restaurant.slug,
        name: restaurant.name,
        cuisine: restaurant.cuisine,
        eyebrow: restaurant.eyebrow,
        summary: restaurant.summary,
        description: restaurant.description,
        highlights: restaurant.highlights,
        phone: restaurant.phone,
        phoneHref: restaurant.phoneHref,
        hours: restaurant.hours,
        images: restaurant.images,
      },
    });
  }

  for (const venue of venues) {
    await prisma.venue.upsert({
      where: { slug: venue.slug },
      update: {},
      create: {
        slug: venue.slug,
        name: venue.name,
        capacity: venue.capacity,
        setting: venue.setting,
        summary: venue.summary,
        description: venue.description,
        image: venue.image,
      },
    });
  }

  const existingGallery = await prisma.galleryImage.count();
  if (existingGallery === 0) {
    await prisma.galleryImage.createMany({
      data: galleryItems.map((item, index) => ({
        src: item.src,
        alt: item.alt,
        category: item.category,
        sortOrder: index,
      })),
    });
  }

  for (const [index, item] of experiences.entries()) {
    await prisma.experience.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        slug: item.slug,
        name: item.name,
        summary: item.summary,
        description: item.description,
        cta: item.cta,
        href: item.href,
        image: item.image,
        featured: Boolean(item.featured),
        sortOrder: index,
      },
    });
  }

  const settings: { key: string; value: string }[] = [
    { key: "announcement", value: site.announcement },
    { key: "roomsEmail", value: site.contact.roomsEmail },
    { key: "globe", value: site.contact.globe },
    { key: "sun", value: site.contact.sun },
    { key: "landline", value: site.contact.landline },
    { key: "homeHeroSrc", value: homeHeroImage.src },
    { key: "homeHeroAlt", value: homeHeroImage.alt },
    { key: "stayHeroSrc", value: homeHeroImage.src },
    { key: "stayHeroAlt", value: homeHeroImage.alt },
    { key: "eventsTeaserSrc", value: eventsTeaserImage.src },
    { key: "eventsTeaserAlt", value: eventsTeaserImage.alt },
    { key: "aboutImageSrc", value: aboutImage.src },
    { key: "aboutImageAlt", value: aboutImage.alt },
    { key: "aboutHeadline", value: brand.aboutHeadline },
    { key: "aboutBody", value: brand.aboutBody },
    { key: "aboutGrounds", value: brand.aboutGrounds },
    { key: "aboutStays", value: brand.aboutStays },
    { key: "aboutDining", value: brand.aboutDining },
    { key: "aboutFounders", value: brand.aboutFounders },
    { key: "aboutStewardship", value: brand.aboutStewardship },
    { key: "aboutClose", value: brand.aboutClose },
    { key: "houseRules", value: brand.houseRules },
    { key: "gettingHereCar", value: brand.gettingHereCar },
    { key: "gettingHereTransit", value: brand.gettingHereTransit },
    { key: "ratesDisclaimer", value: site.ratesDisclaimer },
    { key: "checkIn", value: site.checkIn },
    { key: "checkOut", value: site.checkOut },
    { key: "introTitle", value: brand.introTitle },
    { key: "introSubtitle", value: brand.introSubtitle },
  ];
  const refreshCopy = new Set([
    "aboutHeadline",
    "aboutBody",
    "aboutGrounds",
    "aboutStays",
    "aboutDining",
    "aboutFounders",
    "aboutStewardship",
    "aboutClose",
    "houseRules",
    "gettingHereCar",
    "gettingHereTransit",
    "introTitle",
    "introSubtitle",
  ]);
  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: refreshCopy.has(setting.key) ? { value: setting.value } : {},
      create: setting,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
