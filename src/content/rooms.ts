import { unsplash, type Amenity, type GalleryImage } from "@/lib/images";

export type Room = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  occupancy: string;
  maxGuests: number;
  fromPrice: number;
  priceNote: string;
  summary: string;
  description: string;
  features: string[];
  amenities: Amenity[];
  images: GalleryImage[];
  rates: { label: string; amount: string }[];
  availabilityNote: string;
};

export const sharedStayAmenities: Amenity[] = [
  { icon: "snowflake", label: "Air-conditioning" },
  { icon: "wifi", label: "Complimentary Wi-Fi" },
  { icon: "tv", label: "Cable TV" },
  { icon: "shower", label: "Hot & cold shower" },
  { icon: "coffee", label: "Breakfast included" },
  { icon: "waves", label: "Pool access" },
];

export const rooms: Room[] = [
  {
    slug: "hotel-room",
    name: "New Hotel Room",
    shortName: "Hotel",
    category: "Hotel Stay",
    occupancy: "Up to 4 guests",
    maxGuests: 4,
    fromPrice: 5000,
    priceNote: "1–2 guests from ₱5,000 · 3–4 guests from ₱7,500",
    summary:
      "A comfortable hotel stay for couples and small families, with breakfast and pool access included.",
    description:
      "The New Hotel rooms are designed for guests who want a restful stay without a full villa. Each room is air-conditioned, with a generous bathroom, television, and easy access to Verdure for breakfast. Maximum occupancy is four guests — ideal for couples, colleagues, or a compact family weekend.",
    features: [
      "Maximum of 4 persons",
      "Breakfast included",
      "Entrance fee and pool use included",
      "Check-in 2:00 PM · Check-out 12:00 NN",
      "Close to the front office and Verdure Italian Restaurant",
    ],
    amenities: sharedStayAmenities,
    images: [
      { src: unsplash("photo-1631049307264-da0ec9d70304"), alt: "Hotel bedroom with crisp linens" },
      { src: unsplash("photo-1611892440504-42a792e24d32"), alt: "Sunlit hotel room interior" },
      { src: unsplash("photo-1590490360182-c33d57733427"), alt: "Hotel bathroom details" },
      { src: unsplash("photo-1582719478250-c89cae4dc85b", 1200), alt: "Resort pool near the hotel wing" },
      { src: unsplash("photo-1566073771259-6a8506099945", 1200), alt: "Hotel corridor looking toward gardens" },
    ],
    rates: [
      { label: "1–2 persons", amount: "₱5,000 / night" },
      { label: "3–4 persons", amount: "₱7,500 / night" },
    ],
    availabilityNote: "",
  },
  {
    slug: "single-villa",
    name: "Single Villa",
    shortName: "Villa",
    category: "Private Villa",
    occupancy: "Up to 6 guests",
    maxGuests: 6,
    fromPrice: 7000,
    priceNote: "1–2 guests from ₱7,000 · 3–4 guests from ₱8,500",
    summary:
      "An American-inspired farmhouse villa with space to gather, rest, and step straight onto the grounds.",
    description:
      "Walking to the villas feels like entering a small American town — farmhouse façades, wide lawns, and a mini railroad that winds through the estate. The Single Villa is spacious, typically with two double beds, a large bathroom, a table for light meals, and a powerful air-conditioning unit. It is the signature stay for families and small groups who want privacy without leaving the resort.",
    features: [
      "Maximum of 6 persons",
      "American-style farmhouse setting",
      "Extra person ₱1,150 per night",
      "Breakfast, entrance, and pool included",
      "Ideal for families and small groups",
    ],
    amenities: [
      ...sharedStayAmenities,
      { icon: "home", label: "Private villa" },
      { icon: "users", label: "Living space" },
    ],
    images: [
      { src: unsplash("photo-1600596542815-ffad4c1539a9"), alt: "American-inspired villa exterior" },
      { src: unsplash("photo-1600585154340-be6161a56a0c"), alt: "Villa living area" },
      { src: unsplash("photo-1600607687939-ce8a6c25118c"), alt: "Bright villa bedroom" },
      { src: unsplash("photo-1600566753190-17f0baa2a6c3"), alt: "Villa kitchen nook" },
      { src: unsplash("photo-1602343168117-bb8ffe3e2e9f"), alt: "Garden path to the villas" },
    ],
    rates: [
      { label: "1–2 persons", amount: "₱7,000 / night" },
      { label: "3–4 persons", amount: "₱8,500 / night" },
      { label: "Extra person", amount: "₱1,150 / night" },
    ],
    availabilityNote: "",
  },
  {
    slug: "corporate-room",
    name: "Corporate Room",
    shortName: "Corporate",
    category: "Group Stay",
    occupancy: "Up to 8 guests",
    maxGuests: 8,
    fromPrice: 6080,
    priceNote: "Eight single beds · priced by headcount",
    summary:
      "Eight single beds for teams, seminars, and group outings that need to stay together.",
    description:
      "The Corporate Room is built for working groups and team-building weekends. Eight single beds keep colleagues in one space, with breakfast and pool access included. Rates scale with occupancy from three to eight guests — a practical option when the goal is camaraderie, not a private villa.",
    features: [
      "Eight single beds",
      "Maximum of 8 persons only",
      "Designed for teams and seminars",
      "Breakfast, entrance, and pool included",
      "Easy staging point for garden activities",
    ],
    amenities: [
      ...sharedStayAmenities,
      { icon: "users", label: "8 single beds" },
    ],
    images: [
      { src: unsplash("photo-1595576508898-0ad5c879a061"), alt: "Multiple-bed group room" },
      { src: unsplash("photo-1631049552057-403cdb8f0658"), alt: "Twin beds in a bright room" },
      { src: unsplash("photo-1522771739844-6a9f6d5f14af"), alt: "Simple hotel bedding" },
      { src: unsplash("photo-1560448204-e02f11c3d0e2"), alt: "Workspace table in the room" },
      { src: unsplash("photo-1497366216548-37526070297c"), alt: "Team gathering lounge" },
    ],
    rates: [
      { label: "3–4 persons", amount: "₱6,080 / night" },
      { label: "5 persons", amount: "₱7,230 / night" },
      { label: "6 persons", amount: "₱8,380 / night" },
      { label: "7 persons", amount: "₱9,530 / night" },
      { label: "8 persons", amount: "₱10,680 / night" },
    ],
    availabilityNote: "",
  },
  {
    slug: "grand-villa",
    name: "Grand Villa",
    shortName: "Grand Villa",
    category: "Private Villa",
    occupancy: "Up to 15 guests",
    maxGuests: 15,
    fromPrice: 30000,
    priceNote: "From ₱30,000 for 10 guests",
    summary:
      "The largest private villa on the estate — for reunions, celebrations, and groups who want the place to themselves.",
    description:
      "The Grand Villa is The Greenery’s most generous stay, accommodating up to fifteen guests. It is the natural choice for family reunions, debut weekends, and celebrations that spill from living rooms onto the lawns. Extra guests may be added at ₱1,150 per night. With fifty hectares around you, it often feels as if the whole resort has been reserved for your party.",
    features: [
      "Maximum of 15 persons",
      "From ₱30,000 for 10 guests",
      "Extra person ₱1,150 per night",
      "Breakfast, entrance, and pool included",
      "Best for reunions and private celebrations",
    ],
    amenities: [
      ...sharedStayAmenities,
      { icon: "home", label: "Grand private villa" },
      { icon: "users", label: "Large groups" },
    ],
    images: [
      { src: unsplash("photo-1613977257363-707ba9348227"), alt: "Grand villa living room" },
      { src: unsplash("photo-1600607687644-c7171b42498b"), alt: "Expansive villa interior" },
      { src: unsplash("photo-1600210492486-724fe5c67fb0"), alt: "Villa suite bedroom" },
      { src: unsplash("photo-1600047509807-ba8d526a5d4d"), alt: "Villa terrace" },
      { src: unsplash("photo-1600585154526-990dced4db0d"), alt: "Villa dining table for a large group" },
    ],
    rates: [
      { label: "10 persons", amount: "₱30,000 / night" },
      { label: "Extra person", amount: "₱1,150 / night" },
    ],
    availabilityNote: "",
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export function getRelatedRooms(slug: string) {
  return rooms.filter((room) => room.slug !== slug);
}
