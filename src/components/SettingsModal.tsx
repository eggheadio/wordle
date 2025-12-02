"use client";

import { Modal } from "./Modal";
import { useGame } from "@/context/GameContext";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { soundEnabled, toggleSound, darkMode, toggleDarkMode, highContrast, toggleHighContrast } = useGame();

  const ToggleSwitch = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <button
      onClick={onToggle}
      className={`w-12 h-7 rounded-full transition-colors ${
        enabled ? "bg-[#6AAA64]" : "bg-gray-300"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform mx-1 ${
          enabled ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings">
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div>
            <div className="font-semibold text-[#2C3A47]">Sound Effects</div>
            <div className="text-sm text-gray-500">Enable game sounds</div>
          </div>
          <ToggleSwitch enabled={soundEnabled} onToggle={toggleSound} />
        </div>

        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <div>
            <div className="font-semibold text-[#2C3A47]">Dark Mode</div>
            <div className="text-sm text-gray-500">Use dark theme</div>
          </div>
          <ToggleSwitch enabled={darkMode} onToggle={toggleDarkMode} />
        </div>

        <div className="flex items-center justify-between py-2">
          <div>
            <div className="font-semibold text-[#2C3A47]">High Contrast</div>
            <div className="text-sm text-gray-500">Improved color accessibility</div>
          </div>
          <ToggleSwitch enabled={highContrast} onToggle={toggleHighContrast} />
        </div>
      </div>
    </Modal>
  );
}
