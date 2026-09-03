"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { staffEase } from "@/lib/motion";

export function AdminToast({ message }: { message: string }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          key={message}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22, ease: staffEase }}
          className="fixed bottom-6 right-6 z-50 border border-hairline bg-paper px-4 py-3 text-sm text-forest shadow-[0_12px_32px_rgba(28,58,46,0.12)]"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
