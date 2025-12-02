"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  showSettings?: boolean;
  coins?: number;
  onSettingsClick?: () => void;
}

export function Header({
  title = "WORDLE!",
  showBack = false,
  showSettings = true,
  coins,
  onSettingsClick,
}: HeaderProps) {
  const router = useRouter();

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <div className="w-10">
          {showBack && (
            <motion.button
              onClick={() => router.back()}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100"
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-6 h-6 text-[#2C3A47]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.button>
          )}
        </div>

        <h1 className="text-xl font-extrabold text-[#2C3A47] tracking-wider">
          {title}
        </h1>

        <div className="flex items-center gap-2">
          {coins !== undefined && (
            <div className="flex items-center gap-1 bg-[#FFF4E6] px-3 py-1 rounded-full">
              <span className="text-lg">🪙</span>
              <span className="font-bold text-[#FF9F43]">{coins}</span>
            </div>
          )}
          {showSettings && (
            <motion.button
              onClick={onSettingsClick}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100"
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-6 h-6 text-[#2C3A47]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
