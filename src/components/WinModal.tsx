"use client";

import { Modal } from "./Modal";
import { Button } from "./Button";
import { motion } from "framer-motion";

interface WinModalProps {
  isOpen: boolean;
  onClose: () => void;
  won: boolean;
  word: string;
  attempts: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function WinModal({ isOpen, onClose, won, word, attempts, onPlayAgain, onGoHome }: WinModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-6xl mb-4"
        >
          {won ? "🎉" : "😔"}
        </motion.div>

        <h2 className="text-2xl font-extrabold text-[#2C3A47] mb-2">
          {won ? "Congratulations!" : "Game Over"}
        </h2>

        <p className="text-gray-600 mb-2">
          {won
            ? `You guessed the word in ${attempts} ${attempts === 1 ? "try" : "tries"}!`
            : "Better luck next time!"}
        </p>

        <div className="bg-gray-100 rounded-lg py-3 px-4 mb-6 inline-block">
          <div className="text-sm text-gray-500 mb-1">The word was</div>
          <div className="text-2xl font-extrabold text-[#2C3A47] tracking-widest">
            {word}
          </div>
        </div>

        {won && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <span className="text-2xl">🪙</span>
            <span className="text-xl font-bold text-[#FF9F43]">+50 Coins</span>
          </motion.div>
        )}

        <div className="space-y-3">
          <Button onClick={onPlayAgain} variant="primary" fullWidth>
            Play Again
          </Button>
          <Button onClick={onGoHome} variant="secondary" fullWidth>
            Home
          </Button>
        </div>
      </div>
    </Modal>
  );
}
