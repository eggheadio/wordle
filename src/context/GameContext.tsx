"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface GameStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  coins: number;
}

interface GameContextType {
  stats: GameStats;
  updateStats: (won: boolean) => void;
  addCoins: (amount: number) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
}

const defaultStats: GameStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  coins: 0,
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [stats, setStats] = useState<GameStats>(defaultStats);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage
    const savedStats = localStorage.getItem("wordle-stats");
    const savedSound = localStorage.getItem("wordle-sound");
    const savedDarkMode = localStorage.getItem("wordle-darkmode");
    const savedHighContrast = localStorage.getItem("wordle-highcontrast");

    if (savedStats) setStats(JSON.parse(savedStats));
    if (savedSound) setSoundEnabled(savedSound === "true");
    if (savedDarkMode) setDarkMode(savedDarkMode === "true");
    if (savedHighContrast) setHighContrast(savedHighContrast === "true");
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("wordle-stats", JSON.stringify(stats));
    }
  }, [stats, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("wordle-sound", String(soundEnabled));
    }
  }, [soundEnabled, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("wordle-darkmode", String(darkMode));
    }
  }, [darkMode, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("wordle-highcontrast", String(highContrast));
    }
  }, [highContrast, mounted]);

  const updateStats = (won: boolean) => {
    setStats((prev) => ({
      gamesPlayed: prev.gamesPlayed + 1,
      gamesWon: won ? prev.gamesWon + 1 : prev.gamesWon,
      currentStreak: won ? prev.currentStreak + 1 : 0,
      maxStreak: won ? Math.max(prev.maxStreak, prev.currentStreak + 1) : prev.maxStreak,
      coins: won ? prev.coins + 50 : prev.coins,
    }));
  };

  const addCoins = (amount: number) => {
    setStats((prev) => ({ ...prev, coins: prev.coins + amount }));
  };

  const toggleSound = () => setSoundEnabled((prev) => !prev);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const toggleHighContrast = () => setHighContrast((prev) => !prev);

  return (
    <GameContext.Provider
      value={{
        stats,
        updateStats,
        addCoins,
        soundEnabled,
        toggleSound,
        darkMode,
        toggleDarkMode,
        highContrast,
        toggleHighContrast,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
