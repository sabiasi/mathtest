"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, type MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuth } from "@/features/auth/AuthProvider";
import { useT } from "@/i18n/language";

/**
 * Header button: one click switches light ⇄ dark, at once (no menu, no fade). The icon spins
 * from moon to sun (and back) — only after a click, never when a page opens (globals.css,
 * `.theme-switching`).
 *
 * There is no "like my computer" choice any more (the owner's decision). Someone who still has
 * "system" saved from before gets it turned, once, into the mode they are seeing right now — so
 * nothing on their screen changes.
 */
export function ThemeSwitcher() {
  const t = useT();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { status, updateProfile } = useAuth();

  useEffect(() => {
    if (theme === "system" && (resolvedTheme === "light" || resolvedTheme === "dark")) setTheme(resolvedTheme);
  }, [theme, resolvedTheme, setTheme]);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    // Restart the icon animation (also on quick repeated clicks): take the class off, let the
    // browser notice (reading offsetWidth makes it), put it back.
    const button = event.currentTarget;
    button.classList.remove("theme-switching");
    void button.offsetWidth;
    button.classList.add("theme-switching");

    // Read what is on screen right now (the class on <html>), not React's copy, so even a very
    // quick second click goes the right way.
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    // Switch the colours this very moment; next-themes saves the choice right after.
    root.classList.toggle("dark", next === "dark");
    root.classList.toggle("light", next === "light");
    root.style.colorScheme = next;
    setTheme(next);
    if (status === "signed-in") void updateProfile({ theme: next });
  }

  // Which icon and words show is decided by CSS (the `dark` class), so the server and browser agree.
  // The icon shows where a click takes you: a moon in light mode, a sun in dark mode.
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggle}
          onAnimationEnd={(e) => e.animationName === "theme-icon-in" && e.currentTarget.classList.remove("theme-switching")}
          data-theme-toggle=""
        >
          {/* Both icons sit on top of each other; the dark class decides which one is showing. */}
          <span className="relative size-[18px]" aria-hidden="true">
            <Moon className="theme-icon-moon absolute inset-0 size-[18px]" />
            <Sun className="theme-icon-sun absolute inset-0 size-[18px]" />
          </span>
          <span className="sr-only dark:hidden">{t("theme.toDark")}</span>
          <span className="sr-only hidden dark:inline">{t("theme.toLight")}</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span className="dark:hidden">{t("theme.toDark")}</span>
        <span className="hidden dark:inline">{t("theme.toLight")}</span>
      </TooltipContent>
    </Tooltip>
  );
}
