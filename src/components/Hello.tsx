"use client";
import { useEffect, useState } from "react";
import { me } from "@/content";

const lines = ["I need a website", "I have a startup idea", "Can you design our app?"];

export function Hello() {
  const [text, setText] = useState("");
  const [mine, setMine] = useState<string | null>(null);
  const [unset, setUnset] = useState(false);

  useEffect(() => {
    if (mine !== null) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(lines[0]); return; }
    let line = 0, n = 0, dir = 1, wait = 0;
    const t = setInterval(() => {
      if (wait > 0) return void wait--;
      n += dir;
      setText(lines[line].slice(0, n));
      if (n >= lines[line].length) { dir = -1; wait = 22; }
      if (n <= 0) { dir = 1; line = (line + 1) % lines.length; wait = 4; }
    }, 75);
    return () => clearInterval(t);
  }, [mine]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!me.email) return setUnset(true);
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(mine || text)}`;
  };

  return (
    <section className="hello dots" id="hello">
      <h2>Tell me what you&rsquo;re making.</h2>
      <p>A short call. No pitch.</p>
      <form className="say glass" onSubmit={send}>
        <input
          aria-label="Your message"
          value={mine ?? ""}
          placeholder={mine === null ? text + "|" : "Type here"}
          onFocus={() => mine === null && setMine("")}
          onChange={(e) => setMine(e.target.value)}
        />
        <button className="btn btn-blue send" aria-label="Send">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </form>
      {unset && <p role="status">My inbox isn&rsquo;t connected yet. Please check back soon.</p>}
      {me.bookingUrl && <a className="btn btn-white" href={me.bookingUrl} target="_blank" rel="noreferrer">Book a call</a>}
    </section>
  );
}
