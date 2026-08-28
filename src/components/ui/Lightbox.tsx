"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: { src: string; alt: string }[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const current = images[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-forest/92 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 text-ivory/80 hover:text-ivory"
        aria-label="Close gallery"
      >
        <X strokeWidth={1.25} />
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 text-ivory/80 hover:text-ivory md:left-8"
        aria-label="Previous photo"
      >
        <ChevronLeft size={36} strokeWidth={1.25} />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={current.src}
        alt={current.alt}
        className="max-h-[82vh] max-w-[92vw] object-contain"
        onClick={(event) => event.stopPropagation()}
      />
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        className="absolute right-3 text-ivory/80 hover:text-ivory md:right-8"
        aria-label="Next photo"
      >
        <ChevronRight size={36} strokeWidth={1.25} />
      </button>
      <p className="absolute bottom-6 text-[11px] tracking-[0.2em] uppercase text-ivory/70">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}
