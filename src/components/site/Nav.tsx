import { Menu } from "lucide-react";
import { navigation, owner } from "@/content/site";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-5 sm:top-9">
      <nav
        aria-label={navigation.label}
        onPointerMove={(event) => {
          const nav = event.currentTarget;
          nav.style.setProperty("--shine", `${event.clientX - nav.getBoundingClientRect().left}px`);
        }}
        className="glass liquid-nav pointer-events-auto flex items-center gap-1 rounded-full py-1.5 pr-1.5 pl-4 sm:gap-2 sm:pl-5"
      >
        <a
          href="#top"
          className="mr-1 flex items-center gap-2 font-display text-[15px] font-bold tracking-tight lowercase"
        >
          <img src="/favicon.svg" alt="" className="size-6 rounded-lg shadow-sm" />
          <span className="max-[310px]:sr-only">{owner.name}</span>
        </a>
        <div className="hidden items-center md:flex">
          {navigation.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-lens rounded-full px-3 py-2.5 text-[13px] font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label={navigation.menu}
            className="grid size-10 place-items-center rounded-full hover:bg-foreground/10 md:hidden"
          >
            <Menu size={19} />
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={12} className="glass w-48 rounded-2xl p-2">
            {navigation.links.map((link) => (
              <DropdownMenuItem key={link.href} asChild className="rounded-xl p-3">
                <a href={link.href}>{link.label}</a>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <ThemeToggle />
        <a
          href="#talk"
          className="gloss-blue whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium"
        >
          {navigation.contact}
        </a>
      </nav>
    </header>
  );
}
