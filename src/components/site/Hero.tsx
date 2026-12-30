import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, PenTool, Scissors, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { owner, portfolioControls, projects } from "@/content/site";

function Chip({ children, blue = false }: { children: React.ReactNode; blue?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`${blue ? "gloss-blue" : "gloss-white"} mr-[0.14em] inline-grid size-[0.82em] translate-y-[0.08em] place-items-center rounded-[0.24em] align-baseline [&_svg]:size-[0.46em]`}
    >
      {children}
    </span>
  );
}

function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: owner.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ?? "––:––"}</span>;
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden px-6 pt-28 pb-10 md:pt-36"
    >
      {/* dot grid, fading out from the centre */}
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 [mask-image:radial-gradient(75%_60%_at_50%_45%,black,transparent)]"
      />
      {/* soft blue breath at the top, vignette at the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_0%,color-mix(in_oklab,var(--primary-glow)_38%,transparent),transparent),radial-gradient(120%_100%_at_50%_50%,transparent_55%,color-mix(in_oklab,var(--foreground)_9%,transparent))]"
      />

      <div className="hero-content relative mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">
        <div className="rise-in glass mb-9 inline-flex w-fit items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[13px] text-muted-foreground">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/50" />
            <span className="relative size-2 rounded-full bg-primary" />
          </span>
          Open for new work
          <span aria-hidden="true" className="font-serif text-foreground">
            序
          </span>
        </div>

        <h1 className="rise-in font-display text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-balance [animation-delay:120ms]">
          {owner.name}{" "}
          <span className="whitespace-nowrap">
            <Chip>
              <PenTool />
            </Chip>
            designs,
          </span>{" "}
          <span className="whitespace-nowrap">
            <Chip blue>
              <Terminal />
            </Chip>
            codes
          </span>{" "}
          and{" "}
          <span className="whitespace-nowrap">
            <Chip>
              <Scissors />
            </Chip>
            edits
          </span>{" "}
          things you can{" "}
          <em className="pr-[0.06em] font-serif text-[1.12em] font-normal tracking-[-0.02em] text-primary">
            feel.
          </em>
        </h1>

        <div className="mt-8 flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="rise-in text-[17px] leading-relaxed text-muted-foreground [animation-delay:240ms]">
              Product designer and developer. This isn't really a portfolio — it's a diary. The
              work, the songs on repeat, the books on my shelf. All of it.
            </p>

            <div className="rise-in mt-8 flex flex-wrap items-center gap-3 [animation-delay:360ms]">
              <Button asChild variant="gloss" size="pill">
                <a href="#work">
                  See the work <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="glossWhite" size="pill">
                <a href="#talk">
                  Book a call <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
          <a
            href="#work"
            className="work-folder rise-in self-center rounded-3xl outline-offset-8 [animation-delay:420ms]"
          >
            <span className="folder-back" aria-hidden="true" />
            {projects.slice(-3).map((project) => (
              <img key={project.slug} className="folder-cover" src={project.image} alt="" />
            ))}
            <span className="folder-front">
              <strong>{portfolioControls.folder}</strong>
              <span className="text-[13px]">{portfolioControls.count}</span>
              <ArrowDown aria-hidden="true" className="absolute right-5 bottom-5 size-5" />
            </span>
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-16 flex w-full max-w-5xl items-end justify-between text-[13px] text-muted-foreground">
        <p>
          {owner.place} · <LocalTime /> right now
        </p>
        <p className="hidden sm:block">Scroll slowly. It's a short book.</p>
      </div>
    </section>
  );
}
