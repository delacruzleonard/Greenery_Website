"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { uploadMedia } from "@/lib/supabase/storage";
import { staffEase } from "@/lib/motion";
import type { GalleryImage } from "@/lib/images";

const inputClass =
  "mt-2 h-11 w-full border border-hairline bg-ivory px-3 text-sm text-ink transition-colors duration-200 focus:border-leaf";

export function ImagePicker({
  value,
  folder,
  onChange,
  aspect = "aspect-[16/10]",
}: {
  value: GalleryImage;
  folder: string;
  onChange: (next: GalleryImage) => void;
  aspect?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);

  async function handleFile(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const src = await uploadMedia(file, folder);
      onChange({ src, alt: value.alt || file.name.replace(/\.[^.]+$/, "") });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    }
    setBusy(false);
  }

  return (
    <div>
      <div
        className={`relative overflow-hidden border border-dashed ${aspect} ${
          drag ? "border-leaf bg-sage/40" : "border-hairline bg-ivory"
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDrag(false);
          handleFile(event.dataTransfer.files[0]);
        }}
      >
        {value.src ? (
          <Image src={value.src} alt={value.alt || ""} fill className="object-cover" sizes="640px" />
        ) : (
          <p className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-ink/50">
            Drop a photo or choose a file
          </p>
        )}
        {value.src ? (
          <div className="absolute inset-0 flex items-end justify-end gap-2 bg-forest/0 p-3 opacity-0 transition-opacity hover:bg-forest/25 hover:opacity-100">
            <button
              type="button"
              className="bg-paper px-3 py-1 text-[11px] uppercase tracking-widest text-forest"
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </button>
            <button
              type="button"
              className="bg-paper px-3 py-1 text-[11px] uppercase tracking-widest text-forest"
              onClick={() => onChange({ src: "", alt: value.alt })}
            >
              Remove
            </button>
          </div>
        ) : null}
        {busy ? (
          <div className="absolute inset-0 flex items-center justify-center bg-ivory/70 text-sm text-forest">
            Uploading…
          </div>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="h-10 border border-hairline px-4 text-[11px] uppercase tracking-widest text-forest hover:border-leaf"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
        >
          Choose photo
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(event) => {
            handleFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
      <label className="mt-3 block text-[11px] uppercase tracking-widest text-moss">
        Alt text
        <input
          className={inputClass}
          value={value.alt}
          onChange={(event) => onChange({ ...value, alt: event.target.value })}
        />
      </label>
      {error ? <p className="mt-2 text-sm text-red-800">{error}</p> : null}
    </div>
  );
}

export function PhotoStrip({
  images,
  folder,
  onChange,
}: {
  images: GalleryImage[];
  folder: string;
  onChange: (next: GalleryImage[]) => void;
}) {
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [from, setFrom] = useState<number | null>(null);

  async function addFiles(files: FileList | File[]) {
    setBusy(true);
    setError("");
    const next = [...images];
    try {
      for (const file of Array.from(files)) {
        const src = await uploadMedia(file, folder);
        next.push({ src, alt: file.name.replace(/\.[^.]+$/, "") });
      }
      onChange(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    }
    setBusy(false);
  }

  function move(index: number, target: number) {
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange(next);
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-widest text-moss">Photos · first is the cover</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {images.map((image, index) => (
          <motion.div
            key={`${image.src}-${index}`}
            layout={!reduce}
            transition={{ duration: 0.2, ease: staffEase }}
            draggable
            onDragStart={() => setFrom(index)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={() => {
              if (from === null || from === index) return;
              move(from, index);
              setFrom(null);
            }}
            className="w-28"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-ivory">
              {image.src ? (
                <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="112px" />
              ) : null}
              {index === 0 ? (
                <span className="absolute left-1 top-1 bg-brass px-1.5 py-0.5 text-[9px] uppercase tracking-widest text-ivory">
                  Cover
                </span>
              ) : null}
            </div>
            <div className="mt-1 flex justify-between text-[10px] uppercase tracking-widest text-moss">
              <button type="button" onClick={() => move(index, index - 1)} disabled={index === 0}>
                Left
              </button>
              <button type="button" onClick={() => onChange(images.filter((_, i) => i !== index))}>
                Remove
              </button>
              <button
                type="button"
                onClick={() => move(index, index + 1)}
                disabled={index === images.length - 1}
              >
                Right
              </button>
            </div>
          </motion.div>
        ))}
        <button
          type="button"
          className="flex aspect-[4/3] w-28 items-center justify-center border border-dashed border-hairline text-[11px] uppercase tracking-widest text-moss hover:border-leaf hover:text-leaf"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
        >
          {busy ? "…" : "Add"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(event) => {
          if (event.target.files?.length) addFiles(event.target.files);
          event.target.value = "";
        }}
      />
      {error ? <p className="mt-2 text-sm text-red-800">{error}</p> : null}
    </div>
  );
}
