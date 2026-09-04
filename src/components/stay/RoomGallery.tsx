"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/ui/Lightbox";
import type { GalleryImage } from "@/lib/images";

export function RoomGallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const hero = images[0];
  const thumbs = images.slice(1, 5);

  function openAt(i: number) {
    setIndex(i);
    setOpen(true);
  }

  if (!hero?.src) {
    return (
      <div className="flex min-h-[240px] items-center justify-center border border-dashed border-hairline bg-ivory text-sm text-ink/50">
        Photos coming soon
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-2 md:grid-cols-2 md:grid-rows-2 md:h-[560px]">
        <button
          type="button"
          onClick={() => openAt(0)}
          className="relative min-h-[240px] overflow-hidden md:row-span-2"
        >
          <Image src={hero.src} alt={hero.alt} fill className="object-cover" sizes="50vw" />
        </button>
        <div className="grid grid-cols-2 gap-2 md:row-span-2">
          {thumbs.map((image, i) => {
            const isLast = i === thumbs.length - 1;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => openAt(i + 1)}
                className="relative min-h-[140px] overflow-hidden"
              >
                <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="25vw" />
                {isLast ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-forest/45 text-[11px] tracking-[0.22em] uppercase text-ivory">
                    See all photos
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
      {open ? (
        <Lightbox
          images={images}
          index={index}
          onClose={() => setOpen(false)}
          onPrev={() => setIndex((value) => (value === 0 ? images.length - 1 : value - 1))}
          onNext={() => setIndex((value) => (value === images.length - 1 ? 0 : value + 1))}
        />
      ) : null}
    </>
  );
}
