"use client";

import { motion } from "framer-motion";
import { TileState } from "@/lib/game-logic";

interface TileProps {
  letter: string;
  state: TileState;
  delay?: number;
  shouldAnimate?: boolean;
  shouldBounce?: boolean;
}

const stateStyles: Record<TileState, { bg: string; border: string; text: string }> = {
  empty: { bg: "#FFFFFF", border: "#D3D6DA", text: "#2C3A47" },
  tbd: { bg: "#FFFFFF", border: "#878A8C", text: "#2C3A47" },
  correct: { bg: "#6AAA64", border: "#6AAA64", text: "#FFFFFF" },
  present: { bg: "#C9B458", border: "#C9B458", text: "#FFFFFF" },
  absent: { bg: "#787C7E", border: "#787C7E", text: "#FFFFFF" },
};

export function Tile({ letter, state, delay = 0, shouldAnimate = false, shouldBounce = false }: TileProps) {
  const baseClasses = `
    w-14 h-14 sm:w-16 sm:h-16
    flex items-center justify-center
    text-3xl sm:text-4xl font-extrabold uppercase
    select-none border-2
  `;

  const colors = stateStyles[state];

  if (shouldAnimate) {
    return (
      <motion.div
        className={baseClasses}
        style={{
          backgroundColor: stateStyles.tbd.bg,
          borderColor: stateStyles.tbd.border,
          color: stateStyles.tbd.text,
        }}
        animate={{
          rotateX: [0, 90, 0],
          backgroundColor: [stateStyles.tbd.bg, stateStyles.tbd.bg, colors.bg],
          borderColor: [stateStyles.tbd.border, stateStyles.tbd.border, colors.border],
          color: [stateStyles.tbd.text, stateStyles.tbd.text, colors.text],
        }}
        transition={{
          duration: 0.5,
          delay: delay * 0.3,
          times: [0, 0.5, 1],
        }}
      >
        {letter}
      </motion.div>
    );
  }

  if (shouldBounce) {
    return (
      <motion.div
        className={baseClasses}
        style={{
          backgroundColor: colors.bg,
          borderColor: colors.border,
          color: colors.text,
        }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 0.3, delay: delay * 0.1 }}
      >
        {letter}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={baseClasses}
      style={{
        backgroundColor: colors.bg,
        borderColor: colors.border,
        color: colors.text,
      }}
      initial={letter ? { scale: 1 } : false}
      animate={letter ? { scale: [1, 1.1, 1] } : {}}
      transition={{ duration: 0.1 }}
    >
      {letter}
    </motion.div>
  );
}
