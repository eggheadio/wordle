"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Keyboard } from "@/components/Keyboard";
import { Modal } from "@/components/Modal";
import { Confetti } from "@/components/Confetti";
import { useGame } from "@/context/GameContext";
import { TileState } from "@/lib/game-logic";

interface SecretLevel {
  masterWord: string;
  clues: { letters: string[]; answer: string }[];
}

const SECRET_LEVELS: SecretLevel[] = [
  {
    masterWord: "BEACH",
    clues: [
      { letters: ["B", "E", "A"], answer: "BEA" },
      { letters: ["A", "C", "H"], answer: "ACH" },
      { letters: ["E", "A", "C", "H"], answer: "EACH" },
    ],
  },
  {
    masterWord: "STORM",
    clues: [
      { letters: ["S", "T", "O"], answer: "SOT" },
      { letters: ["O", "R", "T"], answer: "ORT" },
      { letters: ["M", "O", "S", "T"], answer: "MOST" },
    ],
  },
  {
    masterWord: "PLANT",
    clues: [
      { letters: ["P", "A", "N"], answer: "PAN" },
      { letters: ["A", "N", "T"], answer: "ANT" },
      { letters: ["P", "L", "A", "N"], answer: "PLAN" },
    ],
  },
  {
    masterWord: "DREAM",
    clues: [
      { letters: ["R", "E", "A", "D"], answer: "READ" },
      { letters: ["D", "A", "M", "E"], answer: "DAME" },
      { letters: ["A", "R", "M", "E", "D"], answer: "ARMED" },
    ],
  },
  {
    masterWord: "LIGHT",
    clues: [
      { letters: ["L", "I", "T"], answer: "LIT" },
      { letters: ["H", "I", "T"], answer: "HIT" },
      { letters: ["G", "I", "L", "T"], answer: "GILT" },
    ],
  },
];

export default function SecretWord() {
  const router = useRouter();
  const { stats, addCoins } = useGame();

  const [levelIndex, setLevelIndex] = useState(0);
  const [currentLevel, setCurrentLevel] = useState<SecretLevel>(SECRET_LEVELS[0]);
  const [currentClueIndex, setCurrentClueIndex] = useState(0);
  const [guess, setGuess] = useState("");
  const [strikes, setStrikes] = useState(0);
  const [solvedClues, setSolvedClues] = useState<boolean[]>([]);
  const [usedKeys, setUsedKeys] = useState<Record<string, TileState>>({});
  const [showResult, setShowResult] = useState(false);
  const [won, setWon] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMasterWord, setShowMasterWord] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    const level = SECRET_LEVELS[levelIndex % SECRET_LEVELS.length];
    setCurrentLevel(level);
    setCurrentClueIndex(0);
    setSolvedClues(new Array(level.clues.length).fill(false));
    setStrikes(0);
    setGuess("");
    setUsedKeys({});
    setShowMasterWord(false);
  }, [levelIndex]);

  const currentClue = currentLevel.clues[currentClueIndex];
  const maxLength = currentClue?.answer.length || 0;

  const handleKeyPress = useCallback(
    (key: string) => {
      if (showResult || !currentClue) return;

      if (key === "⌫") {
        setGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === "ENTER") {
        if (guess.length !== maxLength) {
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), 500);
          return;
        }

        if (guess === currentClue.answer) {
          // Correct!
          const newSolved = [...solvedClues];
          newSolved[currentClueIndex] = true;
          setSolvedClues(newSolved);

          // Move to next unsolved clue or win
          const nextUnsolved = newSolved.findIndex((solved, i) => !solved && i > currentClueIndex);
          if (nextUnsolved !== -1) {
            setCurrentClueIndex(nextUnsolved);
          } else {
            const anyUnsolved = newSolved.findIndex((solved) => !solved);
            if (anyUnsolved !== -1) {
              setCurrentClueIndex(anyUnsolved);
            } else {
              // All solved - show master word reveal
              setShowMasterWord(true);
              setShowConfetti(true);
              setTimeout(() => {
                setWon(true);
                setShowResult(true);
              }, 2000);
            }
          }
          setGuess("");
        } else {
          // Wrong!
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), 500);
          setStrikes((prev) => {
            const newStrikes = prev + 1;
            if (newStrikes >= 3) {
              setWon(false);
              setShowResult(true);
            }
            return newStrikes;
          });
          setGuess("");
        }
        return;
      }

      if (guess.length < maxLength && /^[A-Z]$/i.test(key)) {
        // Only allow letters that are in the current clue
        if (currentClue.letters.includes(key.toUpperCase())) {
          setGuess((prev) => prev + key.toUpperCase());
        }
      }
    },
    [guess, maxLength, currentClue, solvedClues, currentClueIndex, showResult]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (e.key === "Backspace") {
        handleKeyPress("⌫");
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyPress]);

  const nextLevel = () => {
    if (won) {
      addCoins(100);
    }
    setLevelIndex((prev) => prev + 1);
    setShowResult(false);
    setShowConfetti(false);
    setWon(false);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col">
      <Header
        title="SECRET WORD"
        showBack
        coins={stats.coins}
      />

      <main className="flex-1 flex flex-col items-center p-4 max-w-lg mx-auto w-full">
        {/* Master word display */}
        <div className="w-full bg-white rounded-2xl p-4 shadow-md mb-6">
          <div className="text-sm text-gray-500 text-center mb-3">Master Word</div>
          <div className="flex justify-center gap-2">
            {currentLevel.masterWord.split("").map((letter, i) => (
              <motion.div
                key={i}
                className={`
                  w-10 h-10 sm:w-12 sm:h-12
                  flex items-center justify-center
                  text-xl sm:text-2xl font-extrabold
                  rounded-lg border-2
                  ${showMasterWord
                    ? "bg-[#5F27CD] border-[#5F27CD] text-white"
                    : "bg-gray-100 border-gray-200 text-gray-300"
                  }
                `}
                initial={showMasterWord ? { rotateY: 0 } : false}
                animate={showMasterWord ? { rotateY: 360 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                {showMasterWord ? letter : "?"}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Strikes */}
        <div className="flex gap-2 mb-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`text-2xl ${i < strikes ? "opacity-100" : "opacity-30"}`}
              animate={i < strikes ? { scale: [1, 1.2, 1] } : {}}
            >
              ❌
            </motion.div>
          ))}
        </div>

        {/* Clue progress */}
        <div className="flex gap-2 mb-6">
          {currentLevel.clues.map((_, i) => (
            <motion.div
              key={i}
              className={`
                w-8 h-8 rounded-full flex items-center justify-center
                text-sm font-bold
                ${solvedClues[i]
                  ? "bg-[#6AAA64] text-white"
                  : i === currentClueIndex
                    ? "bg-[#54A0FF] text-white"
                    : "bg-gray-200 text-gray-500"
                }
              `}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (!solvedClues[i]) setCurrentClueIndex(i);
              }}
            >
              {solvedClues[i] ? "✓" : i + 1}
            </motion.div>
          ))}
        </div>

        {/* Current clue */}
        {currentClue && (
          <div className="w-full bg-white rounded-2xl p-6 shadow-md mb-6">
            <div className="text-sm text-gray-500 text-center mb-4">
              Use these letters:
            </div>
            <div className="flex justify-center gap-2 mb-6">
              {currentClue.letters.map((letter, i) => (
                <motion.div
                  key={i}
                  className="w-12 h-12 bg-[#54A0FF] text-white rounded-lg flex items-center justify-center text-xl font-extrabold shadow-md"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {letter}
                </motion.div>
              ))}
            </div>

            {/* Guess tiles */}
            <motion.div
              className="flex justify-center gap-2"
              animate={isShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
            >
              {Array.from({ length: maxLength }).map((_, i) => (
                <div
                  key={i}
                  className={`
                    w-12 h-12 sm:w-14 sm:h-14
                    flex items-center justify-center
                    text-2xl font-extrabold
                    rounded-lg border-2
                    ${guess[i]
                      ? "bg-white border-[#2C3A47] text-[#2C3A47]"
                      : "bg-gray-50 border-gray-200"
                    }
                  `}
                >
                  {guess[i] || ""}
                </div>
              ))}
            </motion.div>
          </div>
        )}

        {/* Keyboard */}
        <div className="mt-auto w-full">
          <Keyboard
            onKeyPress={handleKeyPress}
            usedKeys={usedKeys}
            disabled={showResult}
          />
        </div>
      </main>

      <Confetti show={showConfetti} />

      {/* Result Modal */}
      <Modal isOpen={showResult} onClose={() => {}}>
        <div className="text-center">
          <div className="text-6xl mb-4">{won ? "🎉" : "😔"}</div>
          <h2 className="text-2xl font-extrabold text-[#2C3A47] mb-2">
            {won ? "Brilliant!" : "Game Over"}
          </h2>
          <p className="text-gray-600 mb-4">
            {won
              ? "You decoded the secret word!"
              : `The word was ${currentLevel.masterWord}`}
          </p>

          {won && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-2xl">🪙</span>
              <span className="text-xl font-bold text-[#FF9F43]">+100 Coins</span>
            </div>
          )}

          <div className="space-y-3">
            <Button onClick={nextLevel} variant="primary" fullWidth>
              {won ? "Next Level" : "Try Again"}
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
