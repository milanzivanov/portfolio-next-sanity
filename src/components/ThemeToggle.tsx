"use client";
import { useEffect, useState } from "react";
import { LuSun, LuMoon } from "react-icons/lu";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const isDark =
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    // localStorage / matchMedia aren't available during SSR, so the initial
    // theme state can only be synced on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;
    setDark(newDark);
    document.documentElement.classList.toggle("dark", newDark);
    localStorage.theme = newDark ? "dark" : "light";
  };

  return (
    <button
      onClick={toggleTheme}
      role="switch"
      aria-checked={dark}
      aria-label="Toggle dark mode"
      type="button"
      className="relative inline-flex shrink-0 items-center w-14 h-10 rounded-full cursor-pointer transition-colors duration-300 bg-black dark:bg-white border border-white/25 dark:border-black/15 focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black dark:focus-visible:outline-white"
    >
      <span
        className={`absolute left-1 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-black shadow transition-transform duration-300 motion-reduce:transition-none ${
          dark ? "translate-x-4" : "translate-x-0"
        }`}
      >
        {dark ? (
          <LuMoon className="w-4 h-4 text-white" aria-hidden="true" />
        ) : (
          <LuSun className="w-4 h-4 text-black" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
