"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { uploadMedia } from "@/lib/supabase/storage";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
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
  onPersist,
  removeBody = "Remove this photo from the stay? The public page updates after it saves.",
}: {
  images: GalleryImage[];
  folder: string;
  onChange: (next: GalleryImage[]) => void;
  onPersist?: (next: GalleryImage[]) => void | Promise<void>;
  removeBody?: string;
}) {
  const reduce = useReducedMotion();
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const persistTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replaceIndex = useRef<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [from, setFrom] = useState<number | null>(null);
  const [pendingRemove, setPendingRemove] = useState<number | null>(null);

  useEffect(
    () => () => {
      if (persistTimer.current) clearTimeout(persistTimer.current);
    },
    [],
  );

  function commit(next: GalleryImage[], immediate: boolean) {
    onChange(next);
    if (!onPersist) return;
    if (persistTimer.current) {
      clearTimeout(persistTimer.current);
      persistTimer.current = null;
    }
    if (immediate) {
      void onPersist(next);
      return;
    }
    persistTimer.current = setTimeout(() => {
      persistTimer.current = null;
      void onPersist(next);
    }, 400);
  }

  async function addFiles(files: FileList | File[]) {
    setBusy(true);
    setError("");
    const next = [...images];
    try {
      for (const file of Array.from(files)) {
        const src = await uploadMedia(file, folder);
        next.push({ src, alt: file.name.replace(/\.[^.]+$/, "") });
      }
      commit(next, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    }
    setBusy(false);
  }

  async function replaceFile(file?: File) {
    const index = replaceIndex.current;
    replaceIndex.current = null;
    if (file == null || index == null || index < 0 || index >= images.length) return;
    setBusy(true);
    setError("");
    try {
      const src = await uploadMedia(file, folder);
      const next = [...images];
      next[index] = { src, alt: next[index].alt || file.name.replace(/\.[^.]+$/, "") };
      commit(next, true);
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
    commit(next, false);
  }

  function confirmRemove() {
    if (pendingRemove == null) return;
    const next = images.filter((_, i) => i !== pendingRemove);
    setPendingRemove(null);
    commit(next, true);
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-widest text-moss">Photos · first is the cover</p>
      <p className="mt-1 text-sm text-ink/60">JPEG, PNG, or WebP under 5MB. Add, replace, or remove — the guest site updates as soon as it saves.</p>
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
            className="w-32"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-ivory">
              {image.src ? (
                <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="128px" />
              ) : null}
              {index === 0 ? (
                <span className="absolute left-1 top-1 bg-brass px-1.5 py-0.5 text-[9px] uppercase tracking-widest text-ivory">
                  Cover
                </span>
              ) : null}
              {busy ? (
                <div className="absolute inset-0 bg-ivory/50" />
              ) : null}
            </div>
            <div className="mt-1 grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] uppercase tracking-widest text-moss">
              <button type="button" className="text-left hover:text-leaf" onClick={() => move(index, index - 1)} disabled={index === 0}>
                Left
              </button>
              <button
                type="button"
                className="text-right hover:text-leaf"
                onClick={() => move(index, index + 1)}
                disabled={index === images.length - 1}
              >
                Right
              </button>
              <button
                type="button"
                className="text-left hover:text-leaf"
                disabled={busy}
                onClick={() => {
                  replaceIndex.current = index;
                  replaceRef.current?.click();
                }}
              >
                Replace
              </button>
              <button type="button" className="text-right hover:text-leaf" onClick={() => setPendingRemove(index)}>
                Remove
              </button>
            </div>
          </motion.div>
        ))}
        <button
          type="button"
          className="flex min-h-[7.5rem] w-36 flex-col items-center justify-center border border-dashed border-hairline px-3 text-center text-[11px] uppercase tracking-widest text-moss hover:border-leaf hover:text-leaf"
          onClick={() => addRef.current?.click()}
          disabled={busy}
        >
          {busy ? "Uploading…" : "Add photos"}
        </button>
      </div>
      <input
        ref={addRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(event) => {
          if (event.target.files?.length) addFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <input
        ref={replaceRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          replaceFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {error ? <p className="mt-2 text-sm text-red-800">{error}</p> : null}
      {pendingRemove != null ? (
        <ConfirmDialog
          title="Remove this photo?"
          body={removeBody}
          confirmLabel="Remove"
          onConfirm={confirmRemove}
          onCancel={() => setPendingRemove(null)}
        />
      ) : null}
    </div>
  );
}
