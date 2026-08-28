import { unsplash } from "@/lib/images";
import { rooms } from "@/content/rooms";
import { restaurants } from "@/content/dining";
import { experiences } from "@/content/experiences";
import { venues } from "@/content/venues";

export type GalleryCategory = "grounds" | "stay" | "dining" | "events" | "pools";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

export const galleryCategories: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "grounds", label: "Grounds" },
  { id: "stay", label: "Stay" },
  { id: "dining", label: "Dining" },
  { id: "events", label: "Events" },
  { id: "pools", label: "Pools" },
];

export const galleryItems: GalleryItem[] = [
  { src: unsplash("photo-1571896349842-33c89424de2d"), alt: "Aerial view of the resort grounds", category: "grounds" },
  { src: unsplash("photo-1558904541-efad38442a85"), alt: "Garden path", category: "grounds" },
  { src: unsplash("photo-1500076656116-558758c9638a"), alt: "Country barn", category: "grounds" },
  { src: unsplash("photo-1519046900100-bd162d49bde6"), alt: "Lighthouse", category: "grounds" },
  { src: unsplash("photo-1439066615861-d1af74d74000"), alt: "Lake on the estate", category: "grounds" },
  { src: unsplash("photo-1472214103451-9374bd1c798e"), alt: "Watch tower view", category: "grounds" },
  { src: rooms[1].images[0].src, alt: rooms[1].images[0].alt, category: "stay" },
  { src: rooms[0].images[0].src, alt: rooms[0].images[0].alt, category: "stay" },
  { src: rooms[3].images[0].src, alt: rooms[3].images[0].alt, category: "stay" },
  { src: rooms[1].images[1].src, alt: rooms[1].images[1].alt, category: "stay" },
  { src: restaurants[0].images[0].src, alt: restaurants[0].images[0].alt, category: "dining" },
  { src: restaurants[1].images[0].src, alt: restaurants[1].images[0].alt, category: "dining" },
  { src: restaurants[2].images[0].src, alt: restaurants[2].images[0].alt, category: "dining" },
  { src: venues[0].image.src, alt: venues[0].image.alt, category: "events" },
  { src: unsplash("photo-1519741497674-611481863552"), alt: "Wedding ceremony", category: "events" },
  { src: unsplash("photo-1465495976277-4387d4b0b4c6"), alt: "Outdoor reception", category: "events" },
  { src: venues[2].image.src, alt: venues[2].image.alt, category: "events" },
  { src: experiences[0].image.src, alt: experiences[0].image.alt, category: "pools" },
  { src: unsplash("photo-1540541338287-4170026dec29"), alt: "Resort swimming pool", category: "pools" },
  { src: unsplash("photo-1572331165267-854da2b10ccc"), alt: "Pool deck loungers", category: "pools" },
  { src: unsplash("photo-1584132967334-10e028bd69f7"), alt: "Floating gazebo", category: "pools" },
];

export const homeHeroImage = {
  src: unsplash("photo-1571896349842-33c89424de2d", 2200),
  alt: "Lush resort grounds with water and trees",
};

export const eventsTeaserImage = {
  src: unsplash("photo-1519741497674-611481863552", 2000),
  alt: "Wedding among the trees",
};

export const aboutImage = {
  src: unsplash("photo-1600585154340-be6161a56a0c", 1800),
  alt: "American-inspired villa on the estate",
};
