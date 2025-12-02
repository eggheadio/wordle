"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Confetti } from "@/components/Confetti";
import { useGame } from "@/context/GameContext";
import { generateFeverLevel, FeverLevel } from "@/lib/fever-words";

interface LetterPosition {
  letter: string;
  index: number;
  x: number;
  y: number;
}

export default function WordFever() {
  const router = useRouter();
  const { stats, addCoins } = useGame();
  const containerRef = useRef<HTMLDivElement>(null);

  const [level, setLevel] = useState(1);
  const [feverLevel, setFeverLevel] = useState<FeverLevel | null>(null);
  const [letterPositions, setLetterPositions] = useState<LetterPosition[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [currentWord, setCurrentWord] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [score, setScore] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Initialize level
  useEffect(() => {
    const newLevel = generateFeverLevel(level);
    setFeverLevel(newLevel);
    setTimeLeft(newLevel.timeLimit);
    setFoundWords(new Set());
    setSelectedIndices([]);
    setCurrentWord("");
  }, [level]);

  // Position letters in a circle
  useEffect(() => {
    if (!feverLevel || !containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radius = Math.min(rect.width, rect.height) * 0.35;

    const positions = feverLevel.letters.map((letter, index) => {
      const angle = (index / feverLevel.letters.length) * 2 * Math.PI - Math.PI / 2;
      return {
        letter,
        index,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });

    setLetterPositions(positions);
  }, [feverLevel]);

  // Timer
  useEffect(() => {
    if (!isPlaying || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  const handleLetterSelect = useCallback((index: number) => {
    if (!isPlaying || selectedIndices.includes(index)) return;

    // Check if this is adjacent to the last selected letter (for line drawing)
    if (selectedIndices.length > 0) {
      const lastIndex = selectedIndices[selectedIndices.length - 1];
      // Allow any selection for now (can add adjacency check later)
    }

    setSelectedIndices((prev) => [...prev, index]);
    setCurrentWord((prev) => prev + letterPositions[index].letter);
  }, [isPlaying, selectedIndices, letterPositions]);

  const handleWordSubmit = useCallback(() => {
    if (!feverLevel || currentWord.length < 3) {
      setSelectedIndices([]);
      setCurrentWord("");
      return;
    }

    if (feverLevel.words.includes(currentWord) && !foundWords.has(currentWord)) {
      setFoundWords((prev) => new Set([...prev, currentWord]));
      setScore((prev) => prev + currentWord.length * 10);

      // Check if all words found
      if (foundWords.size + 1 >= feverLevel.words.length) {
        setShowConfetti(true);
        setIsPlaying(false);
        setTimeout(() => {
          setShowResult(true);
        }, 1000);
      }
    }

    setSelectedIndices([]);
    setCurrentWord("");
  }, [currentWord, feverLevel, foundWords]);

  const startGame = () => {
    setIsPlaying(true);
    setFoundWords(new Set());
    setScore(0);
    if (feverLevel) {
      setTimeLeft(feverLevel.timeLimit);
    }
  };

  const nextLevel = () => {
    const coinsEarned = Math.floor(score / 10);
    addCoins(coinsEarned);
    setLevel((prev) => prev + 1);
    setShowResult(false);
    setShowConfetti(false);
  };

  const timerPercentage = feverLevel ? (timeLeft / feverLevel.timeLimit) * 100 : 100;

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col">
      <Header
        title="WORD FEVER"
        showBack
        coins={stats.coins}
      />

      <main className="flex-1 flex flex-col items-center p-4 max-w-lg mx-auto w-full">
        {/* Score and Level */}
        <div className="w-full flex justify-between items-center mb-4">
          <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
            <div className="text-xs text-gray-500">Level</div>
            <div className="text-xl font-bold text-[#2C3A47]">{level}</div>
          </div>
          <div className="bg-white rounded-xl px-4 py-2 shadow-sm">
            <div className="text-xs text-gray-500">Score</div>
            <div className="text-xl font-bold text-[#FF9F43]">{score}</div>
          </div>
        </div>

        {/* Timer bar */}
        <div className="w-full h-3 bg-gray-200 rounded-full mb-4 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${
              timerPercentage > 30 ? "bg-[#6AAA64]" : timerPercentage > 10 ? "bg-[#C9B458]" : "bg-red-500"
            }`}
            initial={{ width: "100%" }}
            animate={{ width: `${timerPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Current word display */}
        <div className="h-16 flex items-center justify-center mb-4">
          <AnimatePresence mode="popLayout">
            {currentWord.split("").map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="text-4xl font-extrabold text-[#2C3A47] mx-1"
              >
                {letter}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Letter circle */}
        <div
          ref={containerRef}
          className="relative w-full aspect-square max-w-xs"
          onMouseUp={handleWordSubmit}
          onTouchEnd={handleWordSubmit}
        >
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {selectedIndices.map((idx, i) => {
              if (i === 0) return null;
              const prev = letterPositions[selectedIndices[i - 1]];
              const curr = letterPositions[idx];
              return (
                <line
                  key={`line-${i}`}
                  x1={prev.x}
                  y1={prev.y}
                  x2={curr.x}
                  y2={curr.y}
                  stroke="#54A0FF"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          {/* Letters */}
          {letterPositions.map((pos) => {
            const isSelected = selectedIndices.includes(pos.index);
            return (
              <motion.button
                key={pos.index}
                className={`
                  absolute w-14 h-14 -ml-7 -mt-7
                  rounded-full
                  flex items-center justify-center
                  text-2xl font-extrabold
                  shadow-lg
                  transition-colors
                  ${isSelected
                    ? "bg-[#54A0FF] text-white"
                    : "bg-white text-[#2C3A47]"
                  }
                `}
                style={{ left: pos.x, top: pos.y }}
                onMouseDown={() => {
                  if (isPlaying) {
                    setIsDragging(true);
                    handleLetterSelect(pos.index);
                  }
                }}
                onMouseEnter={() => {
                  if (isDragging && isPlaying) {
                    handleLetterSelect(pos.index);
                  }
                }}
                onTouchStart={() => {
                  if (isPlaying) {
                    handleLetterSelect(pos.index);
                  }
                }}
                onTouchMove={(e) => {
                  if (!isPlaying) return;
                  const touch = e.touches[0];
                  const element = document.elementFromPoint(touch.clientX, touch.clientY);
                  // Handle touch move for letter selection
                }}
                whileTap={{ scale: 0.95 }}
              >
                {pos.letter}
              </motion.button>
            );
          })}
        </div>

        {/* Found words */}
        <div className="w-full mt-6">
          <div className="text-sm text-gray-500 mb-2">
            Found: {foundWords.size} / {feverLevel?.words.length || 0}
          </div>
          <div className="flex flex-wrap gap-2">
            {[...foundWords].map((word) => (
              <span
                key={word}
                className="bg-[#6AAA64] text-white px-3 py-1 rounded-full text-sm font-bold"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        {/* Start button */}
        {!isPlaying && !showResult && (
          <Button onClick={startGame} variant="primary" size="lg" className="mt-8">
            Start
          </Button>
        )}
      </main>

      <Confetti show={showConfetti} />

      {/* Result Modal */}
      <Modal isOpen={showResult} onClose={() => {}}>
        <div className="text-center">
          <div className="text-6xl mb-4">
            {foundWords.size >= (feverLevel?.words.length || 0) ? "🎉" : "⏰"}
          </div>
          <h2 className="text-2xl font-extrabold text-[#2C3A47] mb-2">
            {foundWords.size >= (feverLevel?.words.length || 0) ? "Amazing!" : "Time's Up!"}
          </h2>
          <p className="text-gray-600 mb-4">
            You found {foundWords.size} words and scored {score} points!
          </p>

          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl">🪙</span>
            <span className="text-xl font-bold text-[#FF9F43]">
              +{Math.floor(score / 10)} Coins
            </span>
          </div>

          <div className="space-y-3">
            <Button onClick={nextLevel} variant="primary" fullWidth>
              Next Level
            </Button>
            <Button onClick={() => router.push("/")} variant="secondary" fullWidth>
              Home
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
