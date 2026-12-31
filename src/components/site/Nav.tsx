import { useEffect, useState } from "react";
import { FolderClosed, House, LayoutGrid, MessageCircle } from "lucide-react";
import { navigation, owner } from "@/content/site";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";

const dockIcons = { top: House, work: FolderClosed, talk: MessageCircle };

function MobileDock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const mobile = window.matchMedia("(max-width: 47.999rem)");
    let observer: IntersectionObserver | undefined;
    function observe() {
      observer?.disconnect();
      if (!mobile.matches) return;
      const line = Math.round(window.innerHeight * 0.35);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        { rootMargin: `-${line}px 0px -${window.innerHeight - line - 1}px 0px` },
      );
      document
        .querySelectorAll("main > section[id]")
        .forEach((section) => observer?.observe(section));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <nav
      aria-label={navigation.label}
      className="liquid-nav pointer-events-auto flex items-center gap-1.5 rounded-full p-1.5 md:hidden"
    >
      {navigation.dock.map(({ id, label }) => {
        const Icon = dockIcons[id];
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
            className="dock-item"
          >
            <Icon aria-hidden="true" size={19} />
            {active === id && <span>{label}</span>}
          </a>
        );
      })}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label={navigation.menu}
          className="dock-item"
          data-selected={!(active in dockIcons)}
        >
          <LayoutGrid size={18} />
          {!(active in dockIcons) && <span>{navigation.more}</span>}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="top"
          align="end"
          sideOffset={14}
          className="w-44 rounded-2xl p-1.5"
        >
          {navigation.links.map((link) => (
            <DropdownMenuItem key={link.href} asChild className="rounded-xl px-3 py-3">
              <a
                href={link.href}
                aria-current={link.href === "#" + active ? "location" : undefined}
                className="aria-[current=location]:text-primary"
              >
                {link.label}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}

export function Nav() {
  return (
    <header className="pointer-events-none">
      <nav
        aria-label={navigation.label}
        className="liquid-nav pointer-events-auto fixed top-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full py-1 pr-1 pl-4 md:flex"
      >
        <a
          href="#top"
          className="mr-2 flex items-center gap-2 font-display text-sm font-bold tracking-tight lowercase"
        >
          <img src="/favicon.svg" alt="" className="size-5 rounded-md" />
          {owner.name}
        </a>
        {navigation.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors hover:bg-foreground/10"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#talk"
          className="gloss-blue ml-1 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium"
        >
          {navigation.contact}
        </a>
      </nav>
      <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+12px)] z-40 flex items-center justify-center gap-2 md:inset-x-auto md:right-6 md:bottom-6">
        <MobileDock />
        <div className="liquid-nav pointer-events-auto rounded-full p-1">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
