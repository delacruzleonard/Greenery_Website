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
      <LeafShadow className="pointer-events-none left-[-80px] top-[-24px] hidden h-[480px] w-[420px] sm:block md:left-[-120px] md:top-[-40px] md:h-[640px] md:w-[560px]" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center px-5 py-12 text-center sm:px-6 md:min-h-[58vh] md:py-28">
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
            className="font-display text-[2.65rem] leading-[0.95] text-forest sm:text-6xl md:text-7xl lg:text-[5.4rem]"
          >
            Your Nature
            <span className="block">Escape</span>
          </motion.h1>
          <motion.p
            variants={reduce ? undefined : fadeUp}
            className="mt-5 text-[10px] tracking-[0.2em] uppercase text-moss sm:mt-6 sm:text-[11px] sm:tracking-[0.32em]"
          >
            In the heart of Bulacan
          </motion.p>
          <motion.div
            variants={reduce ? undefined : fadeUp}
            className="mt-8 h-10 w-px bg-brass/70 md:mt-10 md:h-16"
          />
        </motion.div>
      </div>
      <div className="relative h-[48vh] min-h-[280px] w-full overflow-hidden md:h-[72vh]">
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
