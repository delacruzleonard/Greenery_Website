import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { rooms } from "@/content/rooms";
import { restaurants } from "@/content/dining";

export default function sitemap(): MetadataRoute.Sitemap {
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
