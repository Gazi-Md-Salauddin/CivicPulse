"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-1 rounded-xl border p-1">
      <button
        onClick={() => setTheme("light")}
        className={`rounded-lg p-2 ${
          theme === "light" ? "bg-blue-100 text-blue-600" : ""
        }`}
        aria-label="Light theme"
      >
        <Sun size={18} />
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={`rounded-lg p-2 ${
          theme === "dark" ? "bg-blue-100 text-blue-600" : ""
        }`}
        aria-label="Dark theme"
      >
        <Moon size={18} />
      </button>

      <button
        onClick={() => setTheme("system")}
        className={`rounded-lg p-2 ${
          theme === "system" ? "bg-blue-100 text-blue-600" : ""
        }`}
        aria-label="System theme"
      >
        <Monitor size={18} />
      </button>
    </div>
  );
}