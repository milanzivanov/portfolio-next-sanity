"use client";

import { useEffect, useState } from "react";
import { LuChevronUp } from "react-icons/lu";

export default function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 inline-flex items-center justify-center w-12 h-12 bg-black dark:bg-white text-white dark:text-black border border-white/15 dark:border-black/15 rounded-full shadow-lg hover:opacity-85 transition-opacity duration-200 cursor-pointer focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black dark:focus-visible:outline-white"
      aria-label="Back to top"
    >
      <LuChevronUp className="w-6 h-6" aria-hidden="true" />
    </button>
  );
}
