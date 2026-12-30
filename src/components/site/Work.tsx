import { useRef } from "react";
import { Aperture, ChevronDown, CodeXml, Layers3, PanelsTopLeft, Scissors, X } from "lucide-react";
import { Drawer } from "vaul";
import {
  crafts,
  darkTones,
  projects,
  toneVar,
  workBySkill,
  workCopy,
  type Project,
} from "@/content/site";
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

const folderStyles = {
  Code: { icon: CodeXml, color: "blue" },
  "Product design": { icon: Layers3, color: "violet" },
  "UI / UX": { icon: PanelsTopLeft, color: "mint" },
  Editing: { icon: Scissors, color: "amber" },
  "Creative direction": { icon: Aperture, color: "rose" },
};

function SkillFolder({ skill }: { skill: (typeof crafts)[number] }) {
  const { icon: Icon, color } = folderStyles[skill.name];
  const examples = Object.entries(workBySkill[skill.name]).flatMap(([slug, note]) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [{ project, note }] : [];
  });
  const trigger = useRef<HTMLButtonElement>(null);
  const count = workCopy.count(examples.length);

  return (
    <li className="reveal min-w-0">
      <Drawer.Root autoFocus>
        <Drawer.Trigger ref={trigger} className="skill-trigger" data-color={color}>
          <span className="work-folder" aria-hidden="true">
            <span className="folder-back" />
            {examples.slice(0, 3).map(({ project }) => (
              <img
                key={project.slug}
                className="folder-cover"
                src={project.image}
                alt=""
                loading="lazy"
              />
            ))}
            <span className="folder-front">
              <Icon strokeWidth={1.6} />
            </span>
          </span>
          <span className="mt-5 block font-display text-[15px] font-semibold tracking-tight sm:text-lg">
            {skill.name}
          </span>
          <span className="text-[13px] text-muted-foreground">{count}</span>
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-[70] bg-slate-950/30 backdrop-blur-md" />
          <Drawer.Content
            className="skill-sheet"
            data-color={color}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus({ preventScroll: true });
            }}
          >
            <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-foreground/20" />
            <div className="flex items-center gap-3 px-5 py-4 sm:px-8">
              <span className="skill-symbol">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <Drawer.Title className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {skill.name}
                </Drawer.Title>
                <p className="text-sm text-muted-foreground">{count}</p>
              </div>
              <Drawer.Close
                aria-label={workCopy.close}
                className="gloss-white ml-auto grid size-10 shrink-0 cursor-pointer place-items-center rounded-full"
              >
                <X size={19} />
              </Drawer.Close>
            </div>
            <div
              className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-16 sm:px-8"
              tabIndex={0}
            >
              <Drawer.Description className="mb-6 max-w-xl text-muted-foreground">
                {skill.line}
              </Drawer.Description>
              <div className="space-y-8">
                {examples.map(({ project, note }) => (
                  <article className="surface overflow-hidden rounded-3xl" key={project.slug}>
                    <img
                      src={project.image}
                      width={1600}
                      height={900}
                      alt=""
                      className="aspect-video w-full object-cover"
                    />
                    <div className="p-5 sm:p-7">
                      <div className="flex items-center gap-3">
                        <ProjectMark project={project} className="size-11 text-lg" />
                        <div>
                          <h3 className="font-display text-lg font-semibold tracking-tight">
                            {project.company}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {project.role} · {project.year}
                          </p>
                        </div>
                      </div>
                      <h4 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {project.title}
                      </h4>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{note}</p>
                      <details className="group mt-5 border-t border-border pt-4">
                        <summary className="flex cursor-pointer items-center justify-between text-sm font-medium text-primary">
                          {workCopy.story}
                          <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                        </summary>
                        {project.story.map((paragraph) => (
                          <p className="mt-4 leading-relaxed" key={paragraph}>
                            {paragraph}
                          </p>
                        ))}
                      </details>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </li>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-5xl">
          <SectionLabel kanji="作" index="02">
            {workCopy.label}
          </SectionLabel>
          <h2 className="reveal mt-8 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
            {workCopy.heading}{" "}
            <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
              {workCopy.accent}
            </em>
          </h2>
        </div>
        <ul className="mt-20 flex flex-wrap justify-center gap-x-6 gap-y-14 [&>li]:w-[calc(50%-0.75rem)] sm:[&>li]:w-[calc(33.33%-1rem)] lg:[&>li]:w-[calc(20%-1.2rem)]">
          {crafts.map((skill) => (
            <SkillFolder key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
    </section>
  );
}
