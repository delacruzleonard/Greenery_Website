export function unsplash(photoId: string, width = 1800) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

export type Amenity = {
  label: string;
  icon: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};
