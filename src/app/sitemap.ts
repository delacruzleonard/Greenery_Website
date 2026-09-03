import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getRestaurants, getRooms } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [rooms, restaurants] = await Promise.all([getRooms(), getRestaurants()]);
  const staticPaths = [
    "",
    "/stay",
    "/dining",
    "/experiences",
    "/events",
    "/getting-here",
    "/contact",
    "/book",
    "/about",
    "/gallery",
    "/house-rules",
    "/privacy",
  ];

  const dynamic = [
    ...rooms.map((room) => `/stay/${room.slug}`),
    ...restaurants.map((item) => `/dining/${item.slug}`),
  ];

  return [...staticPaths, ...dynamic].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));
}
