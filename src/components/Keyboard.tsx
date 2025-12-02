"use client";

import { motion } from "framer-motion";
import { TileState } from "@/lib/game-logic";

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  usedKeys: Record<string, TileState>;
  disabled?: boolean;
}

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"],
];

const keyStateColors: Record<TileState | "default", string> = {
  default: "bg-[#D3D6DA] text-[#2C3A47]",
  empty: "bg-[#D3D6DA] text-[#2C3A47]",
  tbd: "bg-[#D3D6DA] text-[#2C3A47]",
  correct: "bg-[#6AAA64] text-white",
  present: "bg-[#C9B458] text-white",
  absent: "bg-[#787C7E] text-white",
};

export function Keyboard({ onKeyPress, usedKeys, disabled = false }: KeyboardProps) {
  const getKeyState = (key: string): TileState | "default" => {
    return usedKeys[key] || "default";
  };

  return (
    <div className="w-full max-w-lg mx-auto px-1 pb-2">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex justify-center gap-1 sm:gap-1.5 mb-1.5"
        >
          {row.map((key) => {
            const isSpecialKey = key === "ENTER" || key === "⌫";
            const keyState = getKeyState(key);
            const colorClass = keyStateColors[keyState];

            return (
              <motion.button
                key={key}
                onClick={() => !disabled && onKeyPress(key)}
                disabled={disabled}
                className={`
                  ${colorClass}
                  ${isSpecialKey ? "px-2 sm:px-4 min-w-[52px] sm:min-w-[65px]" : "w-8 sm:w-11"}
                  h-14 sm:h-14
                  rounded-md
                  font-bold text-xs sm:text-sm uppercase
                  flex items-center justify-center
                  btn-3d
                  disabled:opacity-50
                  active:scale-95
                  transition-transform
                `}
                whileTap={{ scale: 0.95 }}
              >
                {key}
              </motion.button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
