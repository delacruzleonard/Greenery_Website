export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

export const kenBurns = {
  initial: { scale: 1 },
  animate: {
    scale: 1.08,
    transition: { duration: 14, ease: "linear" as const, repeat: Infinity, repeatType: "reverse" as const },
  },
};
