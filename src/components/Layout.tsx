import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import { FaGithub, FaCode, FaLinkedin } from "react-icons/fa";
import type { Theme } from "../types/theme";
import ToggleTheme from "./ToggleTheme";
import { STORAGE_KEYS } from "../constants";
import { flipTheme, isTheme } from "../utils/theme";
import { Link } from "react-router";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const value = localStorage.getItem(STORAGE_KEYS.THEME);
    const osTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    return isTheme(value) ? value : osTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="fixed flex w-full items-center justify-between border-b border-divider bg-background p-2">
        <Link aria-label="Home" className="text-icon" to="/">
          <FaCode className="size-10" />
        </Link>
        <div className="flex gap-4">
          <ToggleTheme
            theme={theme}
            onThemeToggle={() => setTheme(flipTheme)}
          />
          <a
            className="text-icon"
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/jake-canlas-bb15431a2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="size-10" />
          </a>
          <a
            className="text-icon"
            aria-label="GitHub"
            href="https://github.com/jakesawake"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="size-10" />
          </a>
        </div>
      </header>
      <main className="mx-auto flex max-w-5xl flex-col px-4 pt-24 md:px-8">
        {children}
      </main>
    </div>
  );
}
