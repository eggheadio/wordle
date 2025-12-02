"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "blue" | "purple" | "green";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

const variants = {
  primary: "bg-[#FF9F43] text-white shadow-[0_4px_0_#E68A2E]",
  secondary: "bg-white text-[#2C3A47] shadow-[0_4px_0_#D3D6DA] border border-[#D3D6DA]",
  blue: "bg-[#54A0FF] text-white shadow-[0_4px_0_#2E86DE]",
  purple: "bg-[#5F27CD] text-white shadow-[0_4px_0_#3D1D8C]",
  green: "bg-[#6AAA64] text-white shadow-[0_4px_0_#4E8A4E]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
  xl: "px-10 py-5 text-xl",
};

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  fullWidth = false,
}: ButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        rounded-full
        font-bold uppercase tracking-wide
        transition-all duration-100
        disabled:opacity-50 disabled:cursor-not-allowed
        active:translate-y-1 active:shadow-none
        ${className}
      `}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
