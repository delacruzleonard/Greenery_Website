"use client";

import { motion, useReducedMotion } from "framer-motion";
import { staffPage } from "@/lib/motion";

export function StaffPageFade({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={staffPage.initial}
      animate={staffPage.animate}
      transition={staffPage.transition}
    >
      {children}
    </motion.div>
  );
}
