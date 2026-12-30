import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { darkTones, songs, toneVar } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

export function Rewind() {
  const [index, setIndex] = useState(0);
  const [spinning, setSpinning] = useState(true);
  const song = songs[index] ?? songs[0];
  const onDark = darkTones.has(song.tone);

  return (
    <section id="rewind" className="scroll-mt-24 overflow-x-clip px-6 py-28 md:py-40">
      <div className="mx-auto max-w-5xl">
        <SectionLabel kanji="音" index="03">
          On rewind
        </SectionLabel>
        <h2 className="reveal mt-8 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
          The songs that were playing{" "}
          <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
            while all of this got made.
          </em>
        </h2>

        <div className="mt-16 grid items-center gap-14 md:grid-cols-2 md:gap-8">
          {/* sleeve + record */}
          <div className="reveal relative aspect-square w-[72%] max-w-[22rem] md:w-full">
            <div
              aria-hidden="true"
              className="vinyl absolute inset-y-[4%] right-[-34%] aspect-square"
            >
              <div
                className="size-full rounded-full"
                style={{
                  animation: "spin-slow 5s linear infinite",
                  animationPlayState: spinning ? "running" : "paused",
                }}
              >
                <div
                  className="absolute inset-[33%] grid place-items-center rounded-full transition-colors duration-700"
                  style={{ background: toneVar(song.tone) }}
                >
                  <span className="absolute top-[18%] h-[10%] w-px bg-foreground/40" />
                  <span className="size-[14%] rounded-full bg-background" />
                </div>
              </div>
            </div>

            <div
              className="grain relative flex size-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 shadow-(--shadow-float) transition-colors duration-700"
              style={{ background: toneVar(song.tone) }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(90%_70%_at_20%_0%,oklch(1_0_0/40%),transparent_60%),radial-gradient(120%_100%_at_50%_50%,transparent_50%,oklch(0.2_0.012_260/28%))]"
              />
              <div
                className={`relative z-2 flex items-center justify-between text-[13px] ${onDark ? "text-primary-foreground/80" : "text-foreground/60"}`}
              >
                <span>Side A</span>
                <span className="tabular-nums">
                  0{index + 1} / 0{songs.length}
                </span>
              </div>
              <div key={song.title} className={`rise-in relative z-2 ${onDark ? "text-primary-foreground" : "text-foreground"}`}>
                <p className="font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.02] text-balance">{song.title}</p>
                <p className="mt-2 text-[15px] opacity-75">{song.artist}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSpinning((s) => !s)}
              aria-label={spinning ? "Stop the record" : "Spin the record"}
              className="gloss-white absolute -bottom-5 left-7 z-3 grid size-12 cursor-pointer place-items-center rounded-full"
            >
              {spinning ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-px fill-current" />}
            </button>
          </div>

          {/* track list */}
          <ol className="reveal md:pl-16">
            {songs.map((s, i) => {
              const active = i === index;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setIndex(i)}
                    className={`grid w-full cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                      active ? "surface" : "hover:bg-foreground/[0.035]"
                    }`}
                  >
                    <span className="text-[13px] text-muted-foreground tabular-nums">
                      {active ? (
                        <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
                          {[0.5, 1, 0.7].map((h, k) => (
                            <span
                              key={k}
                              className="w-[3px] origin-bottom animate-pulse rounded-full bg-primary"
                              style={{ height: `${h * 100}%`, animationDelay: `${k * 180}ms` }}
                            />
                          ))}
                        </span>
                      ) : (
                        `0${i + 1}`
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className={`block truncate text-[15px] font-medium ${active ? "text-primary" : ""}`}>
                        {s.title}
                      </span>
                      <span className="block truncate text-[13px] text-muted-foreground">{s.artist}</span>
                    </span>
                    <span className="hidden font-serif text-[15px] text-muted-foreground italic sm:block">{s.note}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
