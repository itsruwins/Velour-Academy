"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { PixelMoon, PixelSun } from "./pixel-icon";

type Theme = "light" | "dark";

/** Also read by the inline script in app/layout.tsx, which applies a saved theme before first paint. */
export const THEME_STORAGE_KEY = "velour-theme";
const THEME_EVENT = "velour-theme-change";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function subscribe(onChange: () => void) {
  const query = darkQuery();
  query.addEventListener("change", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    query.removeEventListener("change", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

/** The theme on screen: a saved choice on <html data-theme>, otherwise the system's. */
function currentTheme(): Theme {
  const forced = document.documentElement.dataset.theme;
  if (forced === "light" || forced === "dark") return forced;
  return darkQuery().matches ? "dark" : "light";
}

/**
 * Switches between light and dark and remembers the choice on this device.
 * Until someone picks, the site follows the system setting.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // On the server the theme is unknown, so the button renders neutral and settles on hydration.
  const theme = useSyncExternalStore(subscribe, currentTheme, () => null);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function apply() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private mode); the switch still applies to this visit.
    }
    // Render the new icon inside the same frame, so the reveal shows it already swapped.
    flushSync(() => window.dispatchEvent(new Event(THEME_EVENT)));
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduce) {
      apply();
      return;
    }
    // The new theme grows as a circle from the button (globals.css, "Theme reveal").
    // A keyboard press has no pointer position, so use the button's centre.
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || box.left + box.width / 2;
    const y = event.clientY || box.top + box.height / 2;
    const root = document.documentElement;
    root.style.setProperty("--theme-reveal-x", `${x}px`);
    root.style.setProperty("--theme-reveal-y", `${y}px`);
    document.startViewTransition(apply);
  }

  return (
    <Button
      variant="quiet"
      size="icon-sm"
      onClick={toggle}
      aria-label={theme ? `Switch to ${next} theme` : "Switch theme"}
      title={theme ? `Switch to ${next} theme` : "Switch theme"}
      className={cn("text-ink", className)}
    >
      {/* Keyed, so each switch remounts the icon and replays its turn-in. */}
      <span
        key={theme ?? "unknown"}
        className={cn("grid place-items-center", theme && "theme-icon-in")}
      >
        {theme === "dark" ? <PixelSun /> : <PixelMoon />}
      </span>
    </Button>
  );
}
