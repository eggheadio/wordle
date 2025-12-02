"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { SettingsModal } from "@/components/SettingsModal";
import { Modal } from "@/components/Modal";
import { useGame } from "@/context/GameContext";

export default function Home() {
  const router = useRouter();
  const { stats } = useGame();
  const [showSettings, setShowSettings] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const gameModes = [
    {
      id: "classic",
      name: "Classic",
      description: "Guess the word in 6 tries",
      icon: "🎯",
      color: "primary",
      path: "/classic",
    },
    {
      id: "fever",
      name: "Word Fever",
      description: "Connect letters before time runs out",
      icon: "🔥",
      color: "blue",
      path: "/fever",
    },
    {
      id: "secret",
      name: "Secret Word",
      description: "Decode the mystery word",
      icon: "🔮",
      color: "purple",
      path: "/secret",
    },
  ];

  const winPercentage = stats.gamesPlayed > 0
    ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#FDF6E3] flex flex-col">
      <Header
        title="WORDLE!"
        showSettings
        coins={stats.coins}
        onSettingsClick={() => setShowSettings(true)}
      />

      <main className="flex-1 flex flex-col items-center px-4 py-8 max-w-lg mx-auto w-full">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8"
        >
          <div className="flex gap-1">
            {["W", "O", "R", "D", "L", "E"].map((letter, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`
                  w-12 h-12 sm:w-14 sm:h-14
                  flex items-center justify-center
                  text-2xl sm:text-3xl font-extrabold text-white
                  rounded-lg
                  ${i % 3 === 0 ? "bg-[#6AAA64]" : i % 3 === 1 ? "bg-[#C9B458]" : "bg-[#787C7E]"}
                `}
              >
                {letter}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.button
          onClick={() => setShowStats(true)}
          className="w-full bg-white rounded-2xl p-4 shadow-md mb-8"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex justify-around text-center">
            <div>
              <div className="text-2xl font-extrabold text-[#2C3A47]">{stats.gamesPlayed}</div>
              <div className="text-xs text-gray-500">Played</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#2C3A47]">{winPercentage}%</div>
              <div className="text-xs text-gray-500">Win %</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#2C3A47]">{stats.currentStreak}</div>
              <div className="text-xs text-gray-500">Streak</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#2C3A47]">{stats.maxStreak}</div>
              <div className="text-xs text-gray-500">Max</div>
            </div>
          </div>
        </motion.button>

        {/* Game modes */}
        <div className="w-full space-y-4">
          {gameModes.map((mode, index) => (
            <motion.div
              key={mode.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Button
                onClick={() => router.push(mode.path)}
                variant={mode.color as "primary" | "blue" | "purple"}
                size="xl"
                fullWidth
                className="flex items-center justify-start gap-4 text-left"
              >
                <span className="text-3xl">{mode.icon}</span>
                <div>
                  <div className="font-extrabold text-lg">{mode.name}</div>
                  <div className="text-sm opacity-90 font-normal normal-case">
                    {mode.description}
                  </div>
                </div>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Daily challenge banner */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full mt-8"
        >
          <div className="bg-gradient-to-r from-[#FF9F43] to-[#FF6B6B] rounded-2xl p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🎁</span>
              <div>
                <div className="font-bold">Daily Reward</div>
                <div className="text-sm opacity-90">Spin the wheel for prizes!</div>
              </div>
              <div className="ml-auto">
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">
                  CLAIM
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />

      {/* Stats Modal */}
      <Modal isOpen={showStats} onClose={() => setShowStats(false)} title="Statistics">
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-extrabold text-[#2C3A47]">{stats.gamesPlayed}</div>
              <div className="text-xs text-gray-500">Played</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#2C3A47]">{winPercentage}%</div>
              <div className="text-xs text-gray-500">Win %</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#2C3A47]">{stats.currentStreak}</div>
              <div className="text-xs text-gray-500">Current Streak</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#2C3A47]">{stats.maxStreak}</div>
              <div className="text-xs text-gray-500">Max Streak</div>
            </div>
          </div>

          <div className="bg-[#FFF4E6] rounded-xl p-4 flex items-center gap-3">
            <span className="text-3xl">🪙</span>
            <div>
              <div className="text-sm text-gray-600">Total Coins</div>
              <div className="text-2xl font-extrabold text-[#FF9F43]">{stats.coins}</div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
