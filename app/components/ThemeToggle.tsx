"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  // Render a placeholder with same dimensions during SSR to prevent layout shift
  if (!mounted) {
    return (
      <div className="p-2 rounded-full bg-rose-100 dark:bg-gray-800 w-9 h-9" />
    );
  }

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-2 rounded-full bg-rose-100 dark:bg-gray-800 text-rose-600 dark:text-yellow-400 hover:bg-rose-200 dark:hover:bg-gray-700 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={
        theme === "light" ? "فعال‌سازی حالت تاریک" : "فعال‌سازی حالت روشن"
      }
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </motion.div>
    </motion.button>
  );
}
