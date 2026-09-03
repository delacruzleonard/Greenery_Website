"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LeafShadow } from "@/components/ui/LeafShadow";
import { kenBurns, stagger, fadeUp } from "@/lib/motion";
import type { GalleryImage } from "@/lib/images";

export function HomeHero({ image }: { image: GalleryImage }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ivory">
      <LeafShadow className="left-[-120px] top-[-40px] h-[640px] w-[560px]" />
      <div className="relative mx-auto flex min-h-[52vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center md:min-h-[58vh] md:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={reduce ? undefined : stagger}
          className="flex flex-col items-center"
        >
          <motion.p variants={reduce ? undefined : fadeUp} className="eyebrow mb-6">
            Just 90 minutes from Manila
          </motion.p>
          <motion.h1
            variants={reduce ? undefined : fadeUp}
            className="font-display text-5xl leading-[0.95] text-forest sm:text-6xl md:text-7xl lg:text-[5.4rem]"
          >
            Your Nature
            <span className="block">Escape</span>
          </motion.h1>
          <motion.p
            variants={reduce ? undefined : fadeUp}
            className="mt-6 text-[11px] tracking-[0.32em] uppercase text-moss"
          >
            In the heart of Bulacan
          </motion.p>
          <motion.div
            variants={reduce ? undefined : fadeUp}
            className="mt-10 h-16 w-px bg-brass/70"
          />
        </motion.div>
      </div>
      <div className="relative h-[52vh] min-h-[320px] w-full overflow-hidden md:h-[72vh]">
        <motion.div
          className="absolute inset-0"
          initial="initial"
          animate={reduce ? undefined : "animate"}
          variants={reduce ? undefined : kenBurns}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
