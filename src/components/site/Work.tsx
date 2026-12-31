import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { Aperture, ArrowUpRight, CodeXml, Layers3, PanelsTopLeft, Scissors, X } from "lucide-react";
import { Drawer } from "vaul";
import { crafts, projects, workBySkill, workCopy, type Project } from "@/content/site";
import { ProjectMockup } from "./ProjectMockup";
import { SectionLabel } from "./SectionLabel";

export function ProjectMark({
  project,
  className = "",
}: {
  project: Pick<Project, "logo">;
  className?: string;
}) {
  return (
    <img
      src={project.logo}
      alt=""
      width={44}
      height={44}
      className={`shrink-0 rounded-[25%] bg-white object-contain ring-1 ring-border ${className}`}
    />
  );
}

export function ProjectMedia({ project }: { project: Project }) {
  if (project.video)
    return (
      <video
        key={project.video}
        controls
        playsInline
        preload="none"
        aria-label={project.title}
        poster={project.image}
        src={project.video}
        className="aspect-video w-full bg-black"
      />
    );
  return (
    <img
      src={project.image}
      alt=""
      width={1440}
      height={900}
      loading="lazy"
      className="aspect-[8/5] w-full object-cover object-top"
    />
  );
}

function CaseLink({ project }: { project: Project }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: project.slug }}
      className="gloss-blue inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium"
    >
      {workCopy.story}
      <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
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
                className="folder-cover !object-contain bg-white p-[12%]"
                src={project.logo}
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
                    {"video" in project ? (
                      <ProjectMedia project={project} />
                    ) : (
                      <ProjectMockup slug={project.slug} />
                    )}
                    <div className="p-5 sm:p-7">
                      <div className="flex items-center gap-3">
                        <ProjectMark project={project} className="size-11 text-lg" />
                        <div>
                          <h3 className="font-display text-lg font-semibold tracking-tight">
                            {project.company}
                          </h3>
                          <p className="text-xs text-muted-foreground">{project.role}</p>
                        </div>
                      </div>
                      <h4 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {project.title}
                      </h4>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{note}</p>
                      <div className="mt-5">
                        <CaseLink project={project} />
                      </div>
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
    <section id="work" className="chapter">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-5xl">
          <SectionLabel kanji="作" index="02">
            {workCopy.label}
          </SectionLabel>
          <h2 className="reveal mt-8 font-display text-[clamp(1.55rem,3vw,2.4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance">
            {workCopy.heading}{" "}
            <em className="font-serif text-[1.1em] font-normal tracking-[-0.01em] text-muted-foreground">
              {workCopy.accent}
            </em>
          </h2>
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-14 [&>li]:w-[calc(50%-0.75rem)] sm:[&>li]:w-[calc(33.33%-1rem)] lg:[&>li]:w-[calc(20%-1.2rem)]">
          {crafts.map((skill) => (
            <SkillFolder key={skill.name} skill={skill} />
          ))}
        </ul>
        <h3 className="mt-12 border-t pt-8 font-display text-xl font-semibold tracking-tight">
          {workCopy.cases}
        </h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {projects
            .filter(
              (project): project is Exclude<(typeof projects)[number], { video: string }> =>
                !("video" in project),
            )
            .map((project) => (
              <li key={project.slug}>
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  className="surface group block h-full overflow-hidden rounded-2xl"
                >
                  <ProjectMockup slug={project.slug} />
                  <div className="flex items-center gap-3 p-4">
                    <ProjectMark project={project} className="size-9" />
                    <div>
                      <h4 className="font-semibold">{project.company}</h4>
                      <p className="mt-0.5 text-[13px] text-muted-foreground">{project.title}</p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto size-4 shrink-0 group-hover:text-primary"
                    />
                  </div>
                </Link>
              </li>
            ))}
        </ul>
        <h3 className="mt-10 border-t pt-8 font-display text-xl font-semibold tracking-tight">
          {workCopy.films}
        </h3>
        {projects
          .filter((project) => "video" in project)
          .map((project) => (
            <article
              key={project.slug}
              className="surface mt-4 grid items-center overflow-hidden rounded-2xl md:grid-cols-[1.7fr_1fr]"
            >
              <ProjectMedia project={project} />
              <div className="p-5">
                <p className="text-xs text-muted-foreground">{workCopy.silent}</p>
                <h4 className="mt-2 font-display text-xl font-semibold">{project.title}</h4>
                <p className="my-4 text-sm leading-relaxed text-muted-foreground">
                  {project.short}
                </p>
                <CaseLink project={project} />
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
