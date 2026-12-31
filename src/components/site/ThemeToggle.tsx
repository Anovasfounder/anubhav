import { useRef } from "react";
import { themeLabels } from "@/content/site";

function applyTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch {
    // The current tab can still switch themes when storage is blocked.
  }
}

export function ThemeToggle() {
  const active = useRef<ViewTransition | null>(null);

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      applyTheme();
      return;
    }

    const root = document.documentElement;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--wipe-origin", `${x}px ${y}px`);
    root.style.setProperty("--wipe-radius", `${Math.ceil(radius)}px`);
    root.dataset["themeWipe"] = "";
    const transition = document.startViewTransition(applyTheme);
    active.current = transition;
    transition.finished.finally(() => {
      if (active.current === transition) {
        delete root.dataset["themeWipe"];
        root.style.removeProperty("--wipe-origin");
        root.style.removeProperty("--wipe-radius");
        active.current = null;
      }
    });
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle grid size-10 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <svg viewBox="0 0 40 40" className="size-full rounded-full" aria-hidden="true">
        <g className="stars" fill="currentColor">
          <path d="M12 7l.9 3.1L16 11l-3.1.9L12 15l-.9-3.1L8 11l3.1-.9Z" />
          <circle cx="19" cy="7" r=".8" />
          <circle cx="30" cy="16" r="1" />
          <circle cx="8" cy="19" r=".9" />
        </g>
        <circle className="sun" cx="20" cy="18" r="7" />
        <path className="moon" d="M25 8a7 7 0 1 0 5 10A7.5 7.5 0 0 1 25 8Z" />
        <path fill="currentColor" opacity=".48" d="M0 23Q7 19 15 22T40 20V40H0Z" />
        <path fill="currentColor" opacity=".85" d="M0 27Q10 30 21 25T40 25V40H0Z" />
        <path className="wave" d="M0 30Q8 27 20 31T40 28V40H0Z" />
      </svg>
      <span className="sr-only dark:hidden">{themeLabels.dark}</span>
      <span className="sr-only hidden dark:block">{themeLabels.light}</span>
    </button>
  );
}
