import { useState } from "react";
import { books, darkTones, toneVar } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

export function Books() {
  const [index, setIndex] = useState(0);
  const book = books[index] ?? books[0];

  return (
    <section id="books" className="chapter">
      <div className="mx-auto max-w-5xl">
        <SectionLabel kanji="本" index="04">
          The shelf
        </SectionLabel>
        <h2 className="reveal mt-5 max-w-2xl font-display text-[clamp(1.55rem,3vw,2.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
          Books I've read so far.{" "}
          <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
            Pull one out.
          </em>
        </h2>

        <div className="reveal mt-9">
          <div className="-mx-4 overflow-x-auto px-4 pt-8 [scrollbar-width:none]">
            <ul className="flex h-64 min-w-max items-end justify-center gap-1.5">
              {books.map((b, i) => {
                const active = i === index;
                return (
                  <li key={b.title} className="flex h-full items-end">
                    <button
                      type="button"
                      aria-pressed={active}
                      aria-label={`${b.title} by ${b.author}`}
                      onClick={() => setIndex(i)}
                      style={{ background: toneVar(b.tone), height: `${b.h}%` }}
                      className={`grain relative flex w-14 cursor-pointer items-center justify-center overflow-hidden rounded-t-md rounded-b-[3px] shadow-[inset_3px_0_4px_-2px_oklch(1_0_0/45%),inset_-6px_0_8px_-4px_oklch(0.2_0.012_260/30%),0_0_0_1px_var(--hairline)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-3 sm:w-16 ${
                        active ? "-translate-y-6 hover:-translate-y-6" : ""
                      } ${darkTones.has(b.tone) ? "text-primary-foreground" : "text-ink"}`}
                    >
                      <span
                        aria-hidden="true"
                        className="relative z-2 max-h-[86%] truncate font-serif text-[17px] leading-none [writing-mode:vertical-rl]"
                      >
                        {b.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2 bottom-3 z-2 h-px bg-current opacity-40"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* the shelf itself */}
          <div
            aria-hidden="true"
            className="h-3 rounded-full bg-card shadow-[inset_0_1px_0_oklch(1_0_0),0_0_0_1px_var(--hairline),0_18px_28px_-14px_oklch(0.2_0.012_260/45%)]"
          />

          <div
            key={book.title}
            aria-live="polite"
            className="rise-in mx-auto mt-8 max-w-xl text-center"
          >
            <p className="font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.1] text-balance">
              “{book.note}”
            </p>
            <p className="mt-4 text-[13px] text-muted-foreground">
              <span className="font-medium text-foreground">{book.title}</span> — {book.author}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
