"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

export type PortfolioTheme = "dark" | "light";

const STORAGE_KEY = "sd-theme";

interface ThemeContextValue {
  theme: PortfolioTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function triggerThemeToggle() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("sd:toggle-theme"));
  }
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function applyDomTheme(nextTheme: PortfolioTheme) {
  const root = document.documentElement;
  root.dataset.theme = nextTheme;
  root.classList.toggle("dark", nextTheme === "dark");
  root.style.colorScheme = nextTheme;
  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore private-browsing storage restrictions
  }
  window.dispatchEvent(
    new CustomEvent<PortfolioTheme>("sd:theme-change", { detail: nextTheme }),
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<PortfolioTheme>("dark");
  const themeRef = useRef<PortfolioTheme>("dark");
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const initial: PortfolioTheme =
      document.documentElement.dataset.theme === "light" ? "light" : "dark";
    themeRef.current = initial;

    const timer = setTimeout(() => {
      setTheme(initial);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = useCallback(() => {
    if (typeof window === "undefined" || isTransitioningRef.current) return;

    const nextTheme: PortfolioTheme =
      themeRef.current === "dark" ? "light" : "dark";

    const doc = document as DocumentWithViewTransition;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!doc.startViewTransition || prefersReducedMotion) {
      themeRef.current = nextTheme;
      applyDomTheme(nextTheme);
      setTheme(nextTheme);
      return;
    }

    isTransitioningRef.current = true;
    const root = document.documentElement;
    root.dataset.themeTransitioning = "true";

    // Constant-slope 3-vertex diagonal curtain wipe:
    // Light: sweeps Bottom-Right -> Top-Left (line x + y moves from 200% to -5%)
    // Dark:  sweeps Top-Left -> Bottom-Right (line x + y moves from 0% to 205%)
    const clipPathKeyframes =
      nextTheme === "light"
        ? [
            "polygon(100% 100%, 100% 100%, 100% 100%)",
            "polygon(100% 100%, 100% -105%, -105% 100%)",
          ]
        : [
            "polygon(0% 0%, 0% 0%, 0% 0%)",
            "polygon(0% 0%, 205% 0%, 0% 205%)",
          ];

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          themeRef.current = nextTheme;
          applyDomTheme(nextTheme);
          setTheme(nextTheme);
        });
      });

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: clipPathKeyframes,
            },
            {
              duration: 650,
              easing: "cubic-bezier(0.76, 0, 0.24, 1)",
              fill: "both",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Silently absorb skipped/aborted view transitions
        });

      transition.finished
        .catch(() => {})
        .finally(() => {
          delete root.dataset.themeTransitioning;
          isTransitioningRef.current = false;
        });
    } catch {
      themeRef.current = nextTheme;
      applyDomTheme(nextTheme);
      setTheme(nextTheme);
      delete root.dataset.themeTransitioning;
      isTransitioningRef.current = false;
    }
  }, []);

  useEffect(() => {
    const handleExternalToggle = () => toggleTheme();
    window.addEventListener("sd:toggle-theme", handleExternalToggle);
    return () =>
      window.removeEventListener("sd:toggle-theme", handleExternalToggle);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeToggleButton({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={
        isDark
          ? "Switch to Light Mode (Diagonal Curtain)"
          : "Switch to Dark Mode (Diagonal Curtain)"
      }
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-surface text-muted hover:text-foreground hover:border-muted transition-colors ${className}`.trim()}
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
