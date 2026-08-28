import { unsplash, type GalleryImage } from "@/lib/images";

export type Experience = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  cta: string;
  href: string;
  image: GalleryImage;
  featured?: boolean;
};

export const experiences: Experience[] = [
  {
    slug: "infinity-pools",
    name: "Infinity Pools",
    summary: "Two pools, including a river-like infinity edge with a view toward the Angat.",
    description:
      "Stay guests enjoy two swimming pools. One infinity edge is designed like a river, looking out toward the Angat — camera-ready without leaving the estate.",
    cta: "Book a stay",
    href: "/book",
    image: {
      src: unsplash("photo-1576013551627-0cc20b96c2a7"),
      alt: "Infinity pool overlooking greenery",
    },
    featured: true,
  },
  {
    slug: "floating-gazebo",
    name: "Floating Gazebo",
    summary: "A pavilion over the water — proposals, portraits, and quiet evening light.",
    description:
      "The floating gazebo sits on the water with bridge lights after dark. It is one of the resort’s most requested backdrops for proposals and couple portraits.",
    cta: "Plan an event",
    href: "/events",
    image: {
      src: unsplash("photo-1584132967334-10e028bd69f7"),
      alt: "Gazebo over still water",
    },
    featured: true,
  },
  {
    slug: "lighthouse",
    name: "Lighthouse",
    summary: "A landmark for open-air ceremonies and estate photographs.",
    description:
      "Two lighthouse structures punctuate the landscape. Walk up for the view, or use the open-air setting as a ceremony stage.",
    cta: "See venues",
    href: "/events",
    image: {
      src: unsplash("photo-1519046900100-bd162d49bde6"),
      alt: "Lighthouse by the water",
    },
    featured: true,
  },
  {
    slug: "watch-tower",
    name: "Watch Tower",
    summary: "A high lookout across lawns, water, and the American-inspired village.",
    description:
      "The watch tower is a pause in any walk of the grounds — a place to take in how large the estate actually is.",
    cta: "Explore the grounds",
    href: "/gallery",
    image: {
      src: unsplash("photo-1472214103451-9374bd1c798e"),
      alt: "Lookout over green landscape",
    },
    featured: true,
  },
  {
    slug: "country-red-barn",
    name: "Country Red Barn",
    summary: "Rustic events, parties, and the most American postcard on the property.",
    description:
      "The Country Red Barn hosts rustic weddings and themed gatherings, and it is equally popular as a photo stop even when no event is booked.",
    cta: "Plan an event",
    href: "/events",
    image: {
      src: unsplash("photo-1500076656116-558758c9638a"),
      alt: "Country barn in a field",
    },
    featured: true,
  },
  {
    slug: "open-garden",
    name: "Open Garden",
    summary: "Wide lawns for team building, garden ceremonies, and unhurried walks.",
    description:
      "Because the estate is so large, the gardens rarely feel shared. Companies run obstacle courses here; families simply walk.",
    cta: "Inquire",
    href: "/book?intent=event",
    image: {
      src: unsplash("photo-1585320806297-9794b3e4eeae"),
      alt: "Open garden lawn",
    },
    featured: true,
  },
  {
    slug: "lake",
    name: "Lake Activities",
    summary: "Boating, speedboat, and jet ski on the resort lake.",
    description:
      "Outdoor guests can take to the lake — from a quiet boat ride to faster water sports. Availability is arranged with the resort when you inquire.",
    cta: "Inquire",
    href: "/contact",
    image: {
      src: unsplash("photo-1439066615861-d1af74d74000"),
      alt: "Lake surrounded by trees",
    },
  },
  {
    slug: "mini-railroad",
    name: "Mini Railroad",
    summary: "A small train that carries guests — and children — through the village of villas.",
    description:
      "A mini railroad threads the American-themed village. It is a small delight that makes the walk between villas feel like a town of its own.",
    cta: "See stays",
    href: "/stay",
    image: {
      src: unsplash("photo-1474487548417-781cb71495f3"),
      alt: "Small train through greenery",
    },
  },
  {
    slug: "minimart",
    name: "Minimart",
    summary: "A convenience store on the grounds for essentials during your stay.",
    description:
      "Cooking and bringing food from outside are not allowed. The on-site minimart covers snacks and basics so you do not need to leave the estate.",
    cta: "House rules",
    href: "/house-rules",
    image: {
      src: unsplash("photo-1604719312566-8912e9227c6a"),
      alt: "Small market shelves",
    },
  },
  {
    slug: "casino",
    name: "Gaming Lounge",
    summary: "An on-site gaming lounge for guests who want an evening indoors.",
    description:
      "The Greenery also houses an on-site gaming lounge. It is a facility on the estate — not the reason most families, weddings, or teams come — and details are best confirmed with the resort when you visit.",
    cta: "Contact us",
    href: "/contact",
    image: {
      src: unsplash("photo-1511512578047-dfb367046420"),
      alt: "Evening lounge interior",
    },
  },
];

export const signaturePlaces = experiences.filter((item) => item.featured);
