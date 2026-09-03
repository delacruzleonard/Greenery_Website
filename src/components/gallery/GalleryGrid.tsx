"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/gallery";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

export function GalleryGrid({ items: allItems }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const items = useMemo(
    () => (filter === "all" ? allItems : allItems.filter((item) => item.category === filter)),
    [filter, allItems],
  );

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {galleryCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setFilter(category.id)}
            className={cn(
              "px-4 py-2 text-[11px] tracking-[0.18em] uppercase border rounded-[2px]",
              filter === category.id
                ? "bg-leaf text-ivory border-leaf"
                : "border-hairline text-forest hover:border-forest",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <button
            key={`${item.src}-${i}`}
            type="button"
            className="mb-4 block w-full overflow-hidden"
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={800}
              height={1000}
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>
      {open ? (
        <Lightbox
          images={items}
          index={index}
          onClose={() => setOpen(false)}
          onPrev={() => setIndex((value) => (value === 0 ? items.length - 1 : value - 1))}
          onNext={() => setIndex((value) => (value === items.length - 1 ? 0 : value + 1))}
        />
      ) : null}
    </>
  );
}
