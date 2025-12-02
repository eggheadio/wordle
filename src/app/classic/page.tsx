"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { GameGrid } from "@/components/GameGrid";
import { Keyboard } from "@/components/Keyboard";
import { Confetti } from "@/components/Confetti";
import { Toast } from "@/components/Toast";
import { WinModal } from "@/components/WinModal";
import { SettingsModal } from "@/components/SettingsModal";
import { useGame } from "@/context/GameContext";
import { getRandomWord, isValidWord } from "@/lib/words";
import {
  TileData,
  TileState,
  createEmptyBoard,
  evaluateGuess,
  updateKeyboardState,
} from "@/lib/game-logic";

export default function ClassicGame() {
  const router = useRouter();
  const { stats, updateStats } = useGame();

  const [board, setBoard] = useState<TileData[][]>(createEmptyBoard());
  const [currentRow, setCurrentRow] = useState(0);
  const [currentTile, setCurrentTile] = useState(0);
  const [targetWord, setTargetWord] = useState("");
  const [gameStatus, setGameStatus] = useState<"playing" | "won" | "lost">("playing");
  const [usedKeys, setUsedKeys] = useState<Record<string, TileState>>({});

  const [isRevealing, setIsRevealing] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setTargetWord(getRandomWord());
  }, []);

  const showToastMessage = useCallback((message: string, duration = 1500) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), duration);
  }, []);

  const handleKeyPress = useCallback(
    (key: string) => {
      if (gameStatus !== "playing" || isRevealing) return;

      if (key === "⌫") {
        if (currentTile > 0) {
          setBoard((prev) => {
            const newBoard = prev.map((row) => row.map((tile) => ({ ...tile })));
            newBoard[currentRow][currentTile - 1] = { letter: "", state: "empty" };
            return newBoard;
          });
          setCurrentTile((prev) => prev - 1);
        }
        return;
      }

      if (key === "ENTER") {
        if (currentTile !== 5) {
          showToastMessage("Not enough letters");
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), 500);
          return;
        }

        const guess = board[currentRow].map((tile) => tile.letter).join("");

        if (!isValidWord(guess)) {
          showToastMessage("Not in word list");
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), 500);
          return;
        }

        const evaluation = evaluateGuess(guess, targetWord);

        setBoard((prev) => {
          const newBoard = prev.map((row) => row.map((tile) => ({ ...tile })));
          for (let i = 0; i < 5; i++) {
            newBoard[currentRow][i].state = evaluation[i];
          }
          return newBoard;
        });

        setUsedKeys((prev) => updateKeyboardState(prev, guess, evaluation));
        setIsRevealing(true);

        setTimeout(() => {
          setIsRevealing(false);

          if (guess === targetWord) {
            setGameStatus("won");
            setShowConfetti(true);
            updateStats(true);
            setTimeout(() => setShowWinModal(true), 1000);
          } else if (currentRow === 5) {
            setGameStatus("lost");
            updateStats(false);
            setTimeout(() => setShowWinModal(true), 500);
          } else {
            setCurrentRow((prev) => prev + 1);
            setCurrentTile(0);
          }
        }, 1800);

        return;
      }

      if (currentTile < 5 && /^[A-Z]$/i.test(key)) {
        setBoard((prev) => {
          const newBoard = prev.map((row) => row.map((tile) => ({ ...tile })));
          newBoard[currentRow][currentTile] = { letter: key.toUpperCase(), state: "tbd" };
          return newBoard;
        });
        setCurrentTile((prev) => prev + 1);
      }
    },
    [board, currentRow, currentTile, gameStatus, isRevealing, targetWord, showToastMessage, updateStats]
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

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setCurrentRow(0);
    setCurrentTile(0);
    setTargetWord(getRandomWord());
    setGameStatus("playing");
    setUsedKeys({});
    setShowConfetti(false);
    setShowWinModal(false);
  };

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col">
      <Header
        title="CLASSIC"
        showBack
        coins={stats.coins}
        onSettingsClick={() => setShowSettings(true)}
      />

      <main className="flex-1 flex flex-col items-center justify-between py-2 max-w-lg mx-auto w-full">
        <GameGrid
          board={board}
          currentRow={currentRow}
          isRevealing={isRevealing}
          isShaking={isShaking}
          isWinning={gameStatus === "won"}
        />

        <Keyboard
          onKeyPress={handleKeyPress}
          usedKeys={usedKeys}
          disabled={gameStatus !== "playing" || isRevealing}
        />
      </main>

      <Confetti show={showConfetti} />
      <Toast message={toastMessage} show={showToast} />

      <WinModal
        isOpen={showWinModal}
        onClose={() => setShowWinModal(false)}
        won={gameStatus === "won"}
        word={targetWord}
        attempts={currentRow + 1}
        onPlayAgain={resetGame}
        onGoHome={() => router.push("/")}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </div>
  );
}
