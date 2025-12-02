"use client";

import { motion } from "framer-motion";
import { Tile } from "./Tile";
import { TileData } from "@/lib/game-logic";

interface GameGridProps {
  board: TileData[][];
  currentRow: number;
  isRevealing: boolean;
  isShaking: boolean;
  isWinning: boolean;
}

export function GameGrid({ board, currentRow, isRevealing, isShaking, isWinning }: GameGridProps) {
  return (
    <div className="flex flex-col items-center gap-1.5 py-4">
      {board.map((row, rowIndex) => {
        const isCurrentRow = rowIndex === currentRow;
        const shouldReveal = isRevealing && isCurrentRow;
        const shouldBounce = isWinning && isCurrentRow;
        const shouldShake = isShaking && isCurrentRow;

        return (
          <motion.div
            key={rowIndex}
            className={`flex gap-1.5 ${shouldShake ? "row-shake" : ""}`}
            animate={shouldShake ? { x: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.4 }}
          >
            {row.map((tile, tileIndex) => (
              <Tile
                key={tileIndex}
                letter={tile.letter}
                state={tile.state}
                delay={tileIndex}
                shouldAnimate={shouldReveal}
                shouldBounce={shouldBounce}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}
