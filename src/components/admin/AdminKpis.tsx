"use client";

import { motion, useReducedMotion } from "framer-motion";
import { staffItem, staffStagger } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Card = { label: string; value: number; emphasize?: boolean };

export function AdminKpis({ cards }: { cards: Card[] }) {
  const reduce = useReducedMotion();

  return (
    <motion.ul
      className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
      initial={reduce ? false : "hidden"}
      animate="visible"
      variants={staffStagger}
    >
      {cards.map((card) => (
        <motion.li
          key={card.label}
          variants={reduce ? undefined : staffItem}
          className={cn(
            "border border-hairline bg-paper p-5 transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(28,58,46,0.06)]",
            card.emphasize && card.value > 0 ? "border-brass/50" : "",
          )}
        >
          <p className="text-[11px] tracking-[0.16em] uppercase text-moss">{card.label}</p>
          <p className="mt-3 font-display text-4xl text-forest">{card.value}</p>
        </motion.li>
      ))}
    </motion.ul>
  );
}
