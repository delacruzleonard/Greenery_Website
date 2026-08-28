export const leftNav = [
  { href: "/stay", label: "Stay" },
  { href: "/dining", label: "Dining" },
  { href: "/experiences", label: "Experiences" },
] as const;

export const rightNav = [
  { href: "/events", label: "Events" },
  { href: "/getting-here", label: "Getting Here" },
  { href: "/contact", label: "Contact" },
] as const;

export const mobileNav = [
  ...leftNav,
  ...rightNav,
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book Your Stay" },
] as const;

export const footerColumns = [
  {
    title: "Stay",
    links: [
      { href: "/stay", label: "Accommodations" },
      { href: "/stay/hotel-room", label: "Hotel Rooms" },
      { href: "/stay/single-villa", label: "Single Villa" },
      { href: "/stay/grand-villa", label: "Grand Villa" },
      { href: "/book", label: "Request to Book" },
    ],
  },
  {
    title: "Dining",
    links: [
      { href: "/dining", label: "All Restaurants" },
      { href: "/dining/verdure", label: "Verdure Italian" },
      { href: "/dining/matsuri", label: "Matsuri Japanese" },
      { href: "/dining/fortune", label: "Fortune Hongkong" },
    ],
  },
  {
    title: "Experiences",
    links: [
      { href: "/experiences", label: "Pools & Grounds" },
      { href: "/events", label: "Weddings & Events" },
      { href: "/gallery", label: "Gallery" },
      { href: "/getting-here", label: "Getting Here" },
    ],
  },
  {
    title: "Information",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/house-rules", label: "House Rules" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
] as const;
