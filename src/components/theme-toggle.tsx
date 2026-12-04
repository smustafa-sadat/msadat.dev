"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, themeColors, type Theme } from "@/lib/theme";

const SYSTEM_DARK = "(prefers-color-scheme: dark)";
const CHANGE_EVENT = "themechange";

const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

const systemTheme = (): Theme => (matchMedia(SYSTEM_DARK).matches ? "dark" : "light");

/** The explicit choice on <html>, if any. */
function overrideTheme(): Theme | null {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : null;
}

const resolvedTheme = (): Theme => overrideTheme() ?? systemTheme();

/** Point the browser chrome (mobile address bar) at the active theme. */
function syncThemeColor() {
  const override = overrideTheme();
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    const forDark = meta.media.includes("dark");
    meta.content = themeColors[override ?? (forDark ? "dark" : "light")];
  });
}

function setOverride(theme: Theme | null) {
  const root = document.documentElement;
  if (theme) root.dataset.theme = theme;
  else delete root.dataset.theme;
  syncThemeColor();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  const system = matchMedia(SYSTEM_DARK);
  // Keep other open tabs in step with a choice made here.
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) setOverride(storedTheme());
  };
  system.addEventListener("change", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    system.removeEventListener("change", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerTheme = () => null;

/**
 * Sun/moon toggle. The icon is picked by CSS (`dark:`), so it is right on first paint.
 * Choosing the theme the system already uses clears the override, so the site
 * goes back to following the system.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, resolvedTheme, getServerTheme);

  // The inline <head> script sets data-theme before paint. React's dev-mode remount
  // clears it, so re-apply here (no-op in production), and sync the meta color.
  useLayoutEffect(() => {
    const stored = storedTheme();
    if (stored) document.documentElement.dataset.theme = stored;
    syncThemeColor();
  }, []);

  function toggle() {
    const next: Theme = resolvedTheme() === "dark" ? "light" : "dark";
    const override = next === systemTheme() ? null : next;

    try {
      if (override) localStorage.setItem(THEME_STORAGE_KEY, override);
      else localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Private mode or storage disabled: the switch still works for this page view.
    }

    const root = document.documentElement;
    const apply = () => {
      root.classList.add("theme-switching");
      setOverride(override);
    };
    const done = () => requestAnimationFrame(() => root.classList.remove("theme-switching"));

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "startViewTransition" in document) {
      document.startViewTransition(apply).finished.finally(done);
    } else {
      apply();
      done();
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      aria-pressed={theme === null ? undefined : theme === "dark"}
      title="Switch light / dark"
      className="-mr-1.5 grid size-8 cursor-pointer place-items-center rounded-full text-faint transition-colors duration-200 hover:text-lapis"
    >
      <MoonIcon className="[grid-area:1/1] dark:hidden" />
      <SunIcon className="hidden [grid-area:1/1] dark:block" />
    </button>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20.5 14.1A8.5 8.5 0 1 1 9.9 3.5a6.6 6.6 0 0 0 10.6 10.6Z" />
    </svg>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  );
}
