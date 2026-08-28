import { unsplash, type GalleryImage } from "@/lib/images";

export type Restaurant = {
  slug: string;
  name: string;
  cuisine: string;
  eyebrow: string;
  summary: string;
  description: string;
  highlights: string[];
  phone: string;
  phoneHref: string;
  hours: string;
  images: GalleryImage[];
};

export const restaurants: Restaurant[] = [
  {
    slug: "verdure",
    name: "Verdure",
    cuisine: "Italian",
    eyebrow: "All-day Italian",
    summary:
      "Italian plates beside the front office — and where stay guests sit down to breakfast.",
    description:
      "Verdure is the first table many guests find: the Italian restaurant shares the front office, so lunch can begin while rooms are prepared. Breakfast for in-house guests is served here. The room is suited to both a quiet couple’s meal and a private dining gathering of thirty to eighty.",
    highlights: [
      "Breakfast for staying guests",
      "Italian lunch and dinner",
      "Private dining for 30–80 guests",
      "Day diners welcome",
    ],
    phone: "(044) 762-5123 / 0968 877 9068",
    phoneHref: "tel:+63447625123",
    hours: "Breakfast, lunch, and dinner · Inquire for private dining",
    images: [
      { src: unsplash("photo-1414235077428-338989a2e8c0"), alt: "Italian dining table" },
      { src: unsplash("photo-1559339352-11d035aa65de"), alt: "Pasta and wine" },
      { src: unsplash("photo-1517248135467-4c7edcad34c4"), alt: "Restaurant interior" },
      { src: unsplash("photo-1466978913421-dad2ebd01d17"), alt: "Outdoor dining" },
      { src: unsplash("photo-1424847651672-bf20a4b2726f"), alt: "Italian antipasti" },
    ],
  },
  {
    slug: "matsuri",
    name: "Matsuri",
    cuisine: "Japanese",
    eyebrow: "Japanese kitchen",
    summary:
      "A Japanese kitchen near the entrance — sushi, donburi, and a quiet table after the drive from Manila.",
    description:
      "Matsuri sits by the entrance of the estate, easy to find whether you are staying overnight or coming only to dine. It is the place for Japanese cravings in Baliwag: a hole-in-the-wall feel inside a very large resort, with its own reservation line for tables and groups.",
    highlights: [
      "Japanese specialties",
      "Near the resort entrance",
      "Open to day diners",
      "Separate restaurant reservations",
    ],
    phone: "795-3903 / 0928 367 1008",
    phoneHref: "tel:+639283671008",
    hours: "Lunch and dinner · Call to reserve",
    images: [
      { src: unsplash("photo-1579871494447-9811cf80d66c"), alt: "Sushi platter" },
      { src: unsplash("photo-1553621042-f6e147245754"), alt: "Japanese restaurant counter" },
      { src: unsplash("photo-1611143669185-af224c5e3252"), alt: "Ramen bowl" },
      { src: unsplash("photo-1580822184713-fc5400c5b6fc"), alt: "Sashimi" },
      { src: unsplash("photo-1563612116625-3013242fd57e"), alt: "Japanese dining setting" },
    ],
  },
  {
    slug: "fortune",
    name: "Fortune Hongkong Seafood",
    cuisine: "Chinese",
    eyebrow: "Hong Kong seafood",
    summary:
      "Cantonese-style seafood and banquet tables for family celebrations on the grounds.",
    description:
      "Fortune Hongkong Seafood is the estate’s Chinese table — seafood, shared dishes, and the kind of long lunch that suits birthdays and clan gatherings. Reserve directly with the restaurant for larger parties; stay guests often make it their evening meal after a day by the pools.",
    highlights: [
      "Hong Kong seafood",
      "Family-style sharing plates",
      "Banquet-friendly",
      "Day diners welcome",
    ],
    phone: "(044) 762-5122 / 0968 897 9416",
    phoneHref: "tel:+63447625122",
    hours: "Lunch and dinner · Banquets by reservation",
    images: [
      { src: unsplash("photo-1563245372-f21724e3856d"), alt: "Chinese seafood spread" },
      { src: unsplash("photo-1552566626-52f8b828add9"), alt: "Dim sum and tea" },
      { src: unsplash("photo-1526318896980-cf78c088247c"), alt: "Chinese banquet table" },
      { src: unsplash("photo-1590301157890-4810ed352733"), alt: "Steamed fish" },
      { src: unsplash("photo-1582878826629-29b7ad1cdc43"), alt: "Noodle dish" },
    ],
  },
];

export function getRestaurant(slug: string) {
  return restaurants.find((item) => item.slug === slug);
}
