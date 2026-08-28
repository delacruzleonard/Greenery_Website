import { unsplash, type GalleryImage } from "@/lib/images";

export type Venue = {
  slug: string;
  name: string;
  capacity: string;
  setting: string;
  summary: string;
  description: string;
  image: GalleryImage;
};

export const venues: Venue[] = [
  {
    slug: "pavilion",
    name: "Pavilion",
    capacity: "Up to 300 guests",
    setting: "Grand ballroom",
    summary: "A formal indoor hall for weddings, galas, and large corporate programmes.",
    description:
      "The Pavilion is the estate’s grand ballroom — elegant enough for a seated wedding of three hundred, and practical enough for conferences that need a single, climate-controlled room.",
    image: {
      src: unsplash("photo-1519167758481-83f550bb49b3"),
      alt: "Grand ballroom set for a celebration",
    },
  },
  {
    slug: "lighthouse",
    name: "Lighthouse",
    capacity: "Open-air gatherings",
    setting: "Open-air landmark",
    summary: "Breezy, photogenic, and one of the most recognizable silhouettes on the property.",
    description:
      "The Lighthouse is an open-air venue with a refreshing, cinematic backdrop. Couples use it for ceremonies and prenups; companies use it when they want the grounds, not a ballroom, to do the talking.",
    image: {
      src: unsplash("photo-1507003211169-0a1dd7228f2d"),
      alt: "Lighthouse against open sky",
    },
  },
  {
    slug: "country-red-barn",
    name: "Country Red Barn",
    capacity: "Up to 120 guests",
    setting: "Rustic indoor-outdoor",
    summary: "The Instagram-famous barn for rustic weddings, debuts, and country-style parties.",
    description:
      "The Country Red Barn is where most themed celebrations land. It holds about 120 guests and gives the American-inspired estate its most photogenic interior — timber, red siding, and lawns just beyond the doors.",
    image: {
      src: unsplash("photo-1464146072230-91cabc968266"),
      alt: "Red country barn",
    },
  },
  {
    slug: "clubhouse",
    name: "Clubhouse",
    capacity: "Intimate to mid-size",
    setting: "Pool and river view",
    summary: "Seminars, smaller weddings, and gatherings that look out over the infinity pool.",
    description:
      "The Clubhouse overlooks the infinity pool and the river beyond. It suits seminars, intimate receptions, and any programme that should feel close to the water.",
    image: {
      src: unsplash("photo-1600607687644-c7171b42498b"),
      alt: "Clubhouse overlooking water",
    },
  },
  {
    slug: "verdure-private-dining",
    name: "Verdure Private Dining",
    capacity: "30 to 80 guests",
    setting: "Restaurant private room",
    summary: "An elegant, flexible dining room for rehearsals, board lunches, and small receptions.",
    description:
      "When the guest list is tighter, Verdure’s private dining room holds thirty to eighty. Service stays in-house, and the Italian kitchen can shape the menu around the occasion.",
    image: {
      src: unsplash("photo-1414235077428-338989a2e8c0"),
      alt: "Private dining table",
    },
  },
  {
    slug: "gardens",
    name: "Open Gardens",
    capacity: "Lawn and landscape",
    setting: "Outdoor estate",
    summary: "Manicured lawns for garden ceremonies, team building, and prenuptial photography.",
    description:
      "The open garden is the reason many guests never feel crowded on fifty hectares. It hosts outdoor ceremonies, obstacle courses, and the kind of wide shots that make prenup albums look like another country.",
    image: {
      src: unsplash("photo-1558904541-efad38442a85"),
      alt: "Manicured resort gardens",
    },
  },
];

export const eventOccasions = [
  "Weddings",
  "Debuts",
  "Prenuptial shoots",
  "Team building",
  "Corporate functions",
  "Family reunions",
];
