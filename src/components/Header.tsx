"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

import Image from "next/image";
import { SiGithub } from "react-icons/si";
import ThemeToggle from "./ThemeToggle";

export default function Header({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const isLightTop = pathname === "/projects";
  const useContrastChrome = scrolled || isLightTop;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 h-18 md:h-14 xl:h-20 max-w-5xl md:max-w-3xl xl:max-w-5xl mx-auto top-0 inset-x-0 px-4 sm:px-5 rounded-bl-2xl rounded-br-2xl backdrop-blur-xl border-b flex items-center transition-colors duration-300 ease-out ${
        scrolled
          ? "bg-white/90 dark:bg-black/80 border-black/8 dark:border-white/15"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="w-full py-2">
        <div className="flex items-center justify-between gap-3 sm:gap-5">
          <Link
            className={`flex items-center gap-1.5 rounded-sm shrink-0 focus-dashed ${
              useContrastChrome ? "text-black dark:text-white" : "text-white"
            }`}
            href="/"
            aria-label="Milan Zivanov — Home"
          >
            <Image
              src="/logo-dark-mode-2026.svg"
              alt=""
              width={42}
              height={42}
              className={`mx-auto w-8 h-8 md:w-[42px] md:h-[42px] ${useContrastChrome ? "dark:hidden" : "hidden"}`}
            />
            <Image
              src="/logo-white-mode-2026.svg"
              alt=""
              width={42}
              height={42}
              className={`mx-auto w-8 h-8 md:w-[42px] md:h-[42px] ${useContrastChrome ? "hidden dark:block" : "block"}`}
            />
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <nav aria-label="Primary">
              <ul
                role="list"
                className={`flex items-center gap-2.5 sm:gap-4 md:gap-5 leading-5 text-sm tracking-body transition-colors duration-300 ease-out ${
                  useContrastChrome ? "text-black dark:text-white" : "text-white"
                }`}
              >
                <li>
                  <Link
                    href="/projects"
                    aria-current={
                      pathname.startsWith("/projects") ? "page" : undefined
                    }
                    className={`focus-dashed rounded-sm hover:opacity-60 transition-opacity duration-200 ${pathname.startsWith("/projects") ? "underline underline-offset-4" : ""}`}
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    aria-current={pathname === "/about" ? "page" : undefined}
                    className={`focus-dashed rounded-sm hover:opacity-60 transition-opacity duration-200 ${pathname === "/about" ? "underline underline-offset-4" : ""}`}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/Milan_Zivanov_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download CV (opens in a new tab)"
                    className="focus-dashed rounded-sm hover:opacity-60 transition-opacity duration-200 whitespace-nowrap"
                  >
                    <span className="sm:hidden">CV</span>
                    <span className="hidden sm:inline">Download CV</span>
                  </Link>
                </li>

                {isAdmin && (
                  <li>
                    <Link
                      href="/studio"
                      aria-current={
                        pathname.startsWith("/studio") ? "page" : undefined
                      }
                      className={`focus-dashed rounded-sm hover:opacity-60 transition-opacity duration-200 ${pathname.startsWith("/studio") ? "underline underline-offset-4" : ""}`}
                    >
                      Studio
                    </Link>
                  </li>
                )}

                <li className="hidden md:flex">
                  <Link
                    className={`rounded-full flex gap-2 items-center bg-black dark:bg-white hover:opacity-80 h-9 px-4 lg:h-10 lg:px-5 justify-center text-white dark:text-black transition-opacity duration-200 focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-offset-3 ${
                      useContrastChrome
                        ? "focus-visible:outline-black dark:focus-visible:outline-white"
                        : "focus-visible:outline-white"
                    }`}
                    href="https://github.com/milanzivanov"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="whitespace-nowrap label-mono text-xs">
                      GitHub
                    </span>
                    <SiGithub className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
