import { useState } from "react";
import { audiences, crafts, tools } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

function Audience() {
  const [active, setActive] = useState<(typeof audiences)[number]["id"]>("agencies");
  const current = audiences.find((a) => a.id === active) ?? audiences[0];
  return (
    <div className="surface reveal flex flex-col justify-between gap-6 rounded-3xl p-4 md:col-span-4 md:p-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-muted-foreground">Who I make things for</p>
        <div
          role="group"
          aria-label="Who I make things for"
          className="flex rounded-full bg-muted p-1"
        >
          {audiences.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={a.id === active}
              onClick={() => setActive(a.id)}
              className={`cursor-pointer rounded-full px-2 py-1.5 text-xs sm:px-3.5 font-medium transition-all ${
                a.id === active ? "gloss-white" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
      <p
        key={current.id}
        className="rise-in font-serif text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.15] text-balance"
      >
        {current.line}
      </p>
    </div>
  );
}

export function Craft() {
  return (
    <section id="craft" className="chapter">
      <div className="mx-auto max-w-5xl">
        <SectionLabel kanji="技" index="01">
          What I'm good at
        </SectionLabel>
        <h2 className="reveal mt-5 max-w-2xl font-display text-[clamp(1.55rem,3vw,2.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
          Five things I'd keep doing{" "}
          <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
            even if nobody paid me.
          </em>
        </h2>

        <ol className="mt-9 border-t border-border">
          {crafts.map((c, i) => (
            <li
              key={c.name}
              className="reveal group grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-2 border-b border-border py-4 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1fr)] md:py-5"
            >
              <span className="text-[13px] text-muted-foreground tabular-nums">0{i + 1}</span>
              <h3 className="flex flex-wrap items-baseline gap-x-4 font-display text-[clamp(1.4rem,3.2vw,2.45rem)] leading-none font-bold tracking-[-0.032em] transition-[color,translate] duration-500 group-hover:translate-x-2 group-hover:text-primary">
                {c.name}
                <span
                  lang="ja"
                  aria-hidden="true"
                  className="text-[13px] font-normal tracking-normal text-muted-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                >
                  {c.kana}
                </span>
              </h3>
              <p className="col-start-2 max-w-sm text-[15px] leading-relaxed text-muted-foreground md:col-start-3 md:justify-self-end">
                {c.line}
              </p>
            </li>
          ))}
        </ol>

        {/* bento: a few loose pages */}
        <div className="craft-cards mt-10 grid gap-4 md:grid-cols-6">
          <Audience />

          <div className="grain vignette reveal relative flex min-h-64 flex-col justify-between overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground md:col-span-2">
            <span lang="ja" className="relative z-2 font-serif text-6xl leading-none">
              間
            </span>
            <p className="relative z-2 text-[15px] leading-snug">
              <span className="font-medium">Ma</span> — the space between things. I design that part
              first.
            </p>
          </div>

          <div className="surface reveal rounded-[2rem] p-3 md:col-span-3">
            <p className="px-4 pt-4 pb-3 text-[13px] text-muted-foreground">On the desk</p>
            <ul>
              {tools.map((t) => (
                <li
                  key={t.name}
                  className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[15px] transition-colors hover:bg-muted"
                >
                  <span className="font-medium">{t.name}</span>
                  <span className="text-[13px] text-muted-foreground">{t.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface reveal dot-grid flex min-h-64 flex-col justify-end rounded-[2rem] p-7 md:col-span-3 md:p-9">
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.05] font-bold tracking-[-0.035em]">
              Simple is not empty.
              <br />
              <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-primary">
                Simple is finished.
              </em>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
