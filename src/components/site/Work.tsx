import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { darkTones, projects, toneVar, type Project } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

export function ProjectMark({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ background: toneVar(project.tone) }}
      className={`grain grid shrink-0 place-items-center overflow-hidden rounded-[30%] font-display font-bold shadow-[inset_0_1px_0_oklch(1_0_0/45%),inset_0_-6px_10px_-4px_oklch(0.2_0.012_260/25%),0_0_0_1px_var(--hairline)] ${
        darkTones.has(project.tone) ? "text-primary-foreground" : "text-foreground"
      } ${className}`}
    >
      <span className="relative z-2">{project.mark}</span>
    </span>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-5xl">
          <SectionLabel kanji="作" index="02">
            What I did till now
          </SectionLabel>
          <h2 className="reveal mt-8 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
            Things I made,{" "}
            <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
              and would happily make again.
            </em>
          </h2>
        </div>

        <ul className="project-spread mt-16 grid gap-x-10 gap-y-14 md:grid-cols-12">
          {projects.map((p, i) => (
            <li key={p.slug} className="reveal md:col-span-5">
              <Link to="/work/$slug" params={{ slug: p.slug }} className="group block rounded-[2rem] outline-offset-8">
                <div className="grain vignette relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-muted shadow-(--shadow-float)">
                  <img
                    src={p.image}
                    alt=""
                    loading={i < 2 ? "eager" : "lazy"}
                    width={1600}
                    height={900}
                    className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <span className="project-open glass absolute right-4 bottom-4 z-2 flex translate-y-2 items-center gap-1 rounded-full py-1.5 pr-2.5 pl-3.5 text-[13px] font-medium opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    Open <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 px-2">
                  <ProjectMark project={p} className="mt-0.5 size-11 text-lg" />
                  <div className="min-w-0">
                    <h3 className="font-display text-[19px] leading-snug font-semibold tracking-[-0.02em] transition-colors group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      <span className="font-medium text-foreground">{p.company}</span> · {p.role} · {p.year}
                    </p>
                    <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-muted-foreground">{p.short}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
