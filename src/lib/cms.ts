import type { Amenity, GalleryImage } from "@/lib/images";
import type { Room } from "@/content/rooms";
import { rooms as fallbackRooms, getRoom as getFallbackRoom } from "@/content/rooms";
import type { Restaurant } from "@/content/dining";
import { restaurants as fallbackRestaurants, getRestaurant as getFallbackRestaurant } from "@/content/dining";
import type { Venue } from "@/content/venues";
import { venues as fallbackVenues } from "@/content/venues";
import {
  aboutImage,
  eventsTeaserImage,
  galleryItems as fallbackGallery,
  homeHeroImage,
  type GalleryItem,
} from "@/content/gallery";
import type { Experience } from "@/content/experiences";
import { experiences as fallbackExperiences } from "@/content/experiences";
import { brand } from "@/content/brand";
import { site } from "@/content/site";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export const DEFAULT_ABOUT_HEADLINE = brand.aboutHeadline;
export const DEFAULT_ABOUT_BODY = brand.aboutBody;

function asJson<T>(value: unknown, fallback: T): T {
  return (value as T) ?? fallback;
}

export async function getRooms(): Promise<Room[]> {
  if (!isDatabaseConfigured()) return fallbackRooms;
  try {
    const rows = await prisma.room.findMany({ orderBy: { fromPrice: "asc" } });
    if (!rows.length) return fallbackRooms;
    return rows.map(mapRoom);
  } catch {
    return fallbackRooms;
  }
}

export async function getRoomBySlug(slug: string): Promise<Room | undefined> {
  if (!isDatabaseConfigured()) return getFallbackRoom(slug);
  try {
    const row = await prisma.room.findUnique({ where: { slug } });
    return row ? mapRoom(row) : getFallbackRoom(slug);
  } catch {
    return getFallbackRoom(slug);
  }
}

export async function getRestaurants(): Promise<Restaurant[]> {
  if (!isDatabaseConfigured()) return fallbackRestaurants;
  try {
    const rows = await prisma.restaurant.findMany({ orderBy: { name: "asc" } });
    if (!rows.length) return fallbackRestaurants;
    return rows.map(mapRestaurant);
  } catch {
    return fallbackRestaurants;
  }
}

export async function getRestaurantBySlug(slug: string): Promise<Restaurant | undefined> {
  if (!isDatabaseConfigured()) return getFallbackRestaurant(slug);
  try {
    const row = await prisma.restaurant.findUnique({ where: { slug } });
    return row ? mapRestaurant(row) : getFallbackRestaurant(slug);
  } catch {
    return getFallbackRestaurant(slug);
  }
}

export async function getVenues(): Promise<Venue[]> {
  if (!isDatabaseConfigured()) return fallbackVenues;
  try {
    const rows = await prisma.venue.findMany({ orderBy: { name: "asc" } });
    if (!rows.length) return fallbackVenues;
    return rows.map(mapVenue);
  } catch {
    return fallbackVenues;
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!isDatabaseConfigured()) return fallbackGallery;
  try {
    const rows = await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
    if (!rows.length) return fallbackGallery;
    return rows.map((row) => ({
      src: row.src,
      alt: row.alt,
      category: row.category as GalleryItem["category"],
    }));
  } catch {
    return fallbackGallery;
  }
}

export async function getAnnouncement() {
  if (!isDatabaseConfigured()) return site.announcement;
  try {
    const row = await prisma.setting.findUnique({ where: { key: "announcement" } });
    return row?.value ?? site.announcement;
  } catch {
    return site.announcement;
  }
}

export async function getSettingsMap() {
  const defaults: Record<string, string> = {
    announcement: site.announcement,
    roomsEmail: site.contact.roomsEmail,
    globe: site.contact.globe,
    sun: site.contact.sun,
    landline: site.contact.landline,
    homeHeroSrc: homeHeroImage.src,
    homeHeroAlt: homeHeroImage.alt,
    stayHeroSrc: homeHeroImage.src,
    stayHeroAlt: homeHeroImage.alt,
    eventsTeaserSrc: eventsTeaserImage.src,
    eventsTeaserAlt: eventsTeaserImage.alt,
    aboutImageSrc: aboutImage.src,
    aboutImageAlt: aboutImage.alt,
    aboutHeadline: brand.aboutHeadline,
    aboutBody: brand.aboutBody,
    aboutGrounds: brand.aboutGrounds,
    aboutStays: brand.aboutStays,
    aboutDining: brand.aboutDining,
    aboutFounders: brand.aboutFounders,
    aboutStewardship: brand.aboutStewardship,
    aboutClose: brand.aboutClose,
    houseRules: brand.houseRules,
    gettingHereCar: brand.gettingHereCar,
    gettingHereTransit: brand.gettingHereTransit,
    ratesDisclaimer: site.ratesDisclaimer,
    checkIn: site.checkIn,
    checkOut: site.checkOut,
    introTitle: brand.introTitle,
    introSubtitle: brand.introSubtitle,
  };
  if (!isDatabaseConfigured()) return defaults;
  try {
    const rows = await prisma.setting.findMany();
    for (const row of rows) defaults[row.key] = row.value;
    return defaults;
  } catch {
    return defaults;
  }
}

export type PublicContact = {
  roomsEmail: string;
  globe: string;
  sun: string;
  landline: string;
  globeHref: string;
  sunHref: string;
  landlineHref: string;
};

export function toTelHref(display: string, fallback: string) {
  const digits = display.replace(/\D/g, "");
  if (!digits) return fallback;
  if (digits.startsWith("63")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+63${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export async function getPublicContact(): Promise<PublicContact> {
  const settings = await getSettingsMap();
  return {
    roomsEmail: settings.roomsEmail,
    globe: settings.globe,
    sun: settings.sun,
    landline: settings.landline,
    globeHref: toTelHref(settings.globe, site.contact.globeHref),
    sunHref: toTelHref(settings.sun, site.contact.sunHref),
    landlineHref: toTelHref(settings.landline, site.contact.landlineHref),
  };
}

export async function getExperiences(): Promise<Experience[]> {
  if (!isDatabaseConfigured()) return fallbackExperiences;
  try {
    const rows = await prisma.experience.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
    if (!rows.length) return fallbackExperiences;
    return rows.map(mapExperience);
  } catch {
    return fallbackExperiences;
  }
}

export type SiteMedia = {
  homeHero: GalleryImage;
  stayHero: GalleryImage;
  eventsTeaser: GalleryImage;
  aboutImage: GalleryImage;
};

export async function getSiteMedia(): Promise<SiteMedia> {
  const settings = await getSettingsMap();
  return {
    homeHero: { src: settings.homeHeroSrc, alt: settings.homeHeroAlt },
    stayHero: { src: settings.stayHeroSrc, alt: settings.stayHeroAlt },
    eventsTeaser: { src: settings.eventsTeaserSrc, alt: settings.eventsTeaserAlt },
    aboutImage: { src: settings.aboutImageSrc, alt: settings.aboutImageAlt },
  };
}

export async function getAbout() {
  const settings = await getSettingsMap();
  return {
    headline: settings.aboutHeadline,
    body: settings.aboutBody,
    grounds: settings.aboutGrounds,
    stays: settings.aboutStays,
    dining: settings.aboutDining,
    founders: settings.aboutFounders,
    stewardship: settings.aboutStewardship,
    close: settings.aboutClose,
  };
}

export function publicSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");
}

function mapExperience(row: {
  slug: string;
  name: string;
  summary: string;
  description: string;
  cta: string;
  href: string;
  image: unknown;
  featured: boolean;
}): Experience {
  return {
    slug: row.slug,
    name: row.name,
    summary: row.summary,
    description: row.description,
    cta: row.cta,
    href: row.href,
    image: asJson<GalleryImage>(row.image, { src: "", alt: "" }),
    featured: row.featured,
  };
}

function mapRoom(row: {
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
  features: unknown;
  amenities: unknown;
  images: unknown;
  rates: unknown;
  availabilityNote?: string | null;
}): Room {
  return {
    slug: row.slug,
    name: row.name,
    shortName: row.shortName,
    category: row.category,
    occupancy: row.occupancy,
    maxGuests: row.maxGuests,
    fromPrice: row.fromPrice,
    priceNote: row.priceNote,
    summary: row.summary,
    description: row.description,
    features: asJson<string[]>(row.features, []),
    amenities: asJson<Amenity[]>(row.amenities, []),
    images: asJson<GalleryImage[]>(row.images, []),
    rates: asJson<{ label: string; amount: string }[]>(row.rates, []),
    availabilityNote: row.availabilityNote ?? "",
  };
}

function mapRestaurant(row: {
  slug: string;
  name: string;
  cuisine: string;
  eyebrow: string;
  summary: string;
  description: string;
  highlights: unknown;
  phone: string;
  phoneHref: string;
  hours: string;
  images: unknown;
}): Restaurant {
  return {
    slug: row.slug,
    name: row.name,
    cuisine: row.cuisine,
    eyebrow: row.eyebrow,
    summary: row.summary,
    description: row.description,
    highlights: asJson<string[]>(row.highlights, []),
    phone: row.phone,
    phoneHref: row.phoneHref,
    hours: row.hours,
    images: asJson<GalleryImage[]>(row.images, []),
  };
}

function mapVenue(row: {
  slug: string;
  name: string;
  capacity: string;
  setting: string;
  summary: string;
  description: string;
  image: unknown;
}): Venue {
  return {
    slug: row.slug,
    name: row.name,
    capacity: row.capacity,
    setting: row.setting,
    summary: row.summary,
    description: row.description,
    image: asJson<GalleryImage>(row.image, { src: "", alt: "" }),
  };
}
