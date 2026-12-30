import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#craft", label: "Craft" },
  { href: "#work", label: "Work" },
  { href: "#rewind", label: "Rewind" },
  { href: "#books", label: "Books" },
];

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Sections"
        className="glass pointer-events-auto flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-5"
      >
        <a
          href="#top"
          className="mr-3 flex items-center gap-2 font-display text-[15px] font-bold tracking-tight"
        >
          <span aria-hidden="true" className="gloss-blue size-2.5 rounded-full" />
          anubhav
        </a>
        <ul className="hidden items-center sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <Button asChild variant="gloss" size="pill-sm" className="ml-1">
          <a href="#talk">Say hi</a>
        </Button>
      </nav>
    </header>
  );
}
