"use client";
import { useEffect, useRef, useState } from "react";
import { me } from "@/content";

const links = [
  ["What I'm good at", "#craft"],
  ["Work", "#work"],
  ["On rewind", "#rewind"],
  ["Bookshelf", "#shelf"],
];

export function Menu() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", away);
    addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", away); removeEventListener("keydown", esc); };
  }, [open]);

  const theme = (next: boolean) => {
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  };

  return (
    <header className="bar" ref={root}>
      <a href="#top" className="wordmark glass">{me.wordmark}</a>
      <div className="bar-actions">
        <a href="#hello" className="btn btn-blue btn-small">Book a call</a>
        <button className="burger glass" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
      <div className="pop glass" data-open={open} inert={!open}>
        <nav>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="pop-scene" aria-hidden><i /><i /><i /></div>
        <div className="pop-row">
          <span>Theme</span>
          <div className="seg" role="group" aria-label="Theme">
            <button aria-pressed={!dark} onClick={() => theme(false)}>Light</button>
            <button aria-pressed={dark} onClick={() => theme(true)}>Dark</button>
          </div>
        </div>
      </div>
    </header>
  );
}
