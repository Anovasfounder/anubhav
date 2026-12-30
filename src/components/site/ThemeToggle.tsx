import { Moon, Sun } from "lucide-react";
import { themeLabels } from "@/content/site";

export function ThemeToggle() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {
      // The current tab can still switch themes when storage is blocked.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-foreground/5 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Sun aria-hidden="true" />
      <Moon aria-hidden="true" />
      <span className="sr-only dark:hidden">{themeLabels.dark}</span>
      <span className="sr-only hidden dark:block">{themeLabels.light}</span>
    </button>
  );
}
