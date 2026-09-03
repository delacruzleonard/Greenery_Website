import { PrismaClient } from "@prisma/client";
import { rooms } from "../src/content/rooms";
import { restaurants } from "../src/content/dining";
import { venues } from "../src/content/venues";
import { galleryItems } from "../src/content/gallery";
import { site } from "../src/content/site";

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
      data: galleryItems.map((item) => ({
        src: item.src,
        alt: item.alt,
        category: item.category,
      })),
    });
  }

  const settings: { key: string; value: string }[] = [
    { key: "announcement", value: site.announcement },
    { key: "roomsEmail", value: site.contact.roomsEmail },
    { key: "globe", value: site.contact.globe },
    { key: "sun", value: site.contact.sun },
    { key: "landline", value: site.contact.landline },
  ];
  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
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
