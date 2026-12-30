import { ThemeToggle } from "@/components/site/ThemeToggle";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectMark } from "@/components/site/Work";
import { projects } from "@/content/site";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[index];
    if (!project) throw notFound();
    const next = projects[(index + 1) % projects.length] ?? project;
    return { project, next };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Work — Anubhav" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.project.company} — ${loaderData.project.title} · Anubhav`;
    const description = loaderData.project.short;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: MissingProject,
  errorComponent: MissingProject,
  component: ProjectPage,
});

function MissingProject() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="font-serif text-4xl">This page isn't in the diary.</p>
        <Button asChild variant="gloss" size="pill" className="mt-8">
          <Link to="/">
            <ArrowLeft /> Back home
          </Link>
        </Button>
      </div>
    </main>
  );
}

function ProjectPage() {
  const { project, next } = Route.useLoaderData();
  return (
    <main className="px-4 pt-6 pb-24 md:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <Button asChild variant="glossWhite" size="pill-sm">
            <Link to="/" hash="work">
              <ArrowLeft /> All work
            </Link>
          </Button>
          <ThemeToggle />
        </div>

        <div className="grain vignette rise-in relative mt-6 aspect-[16/9] overflow-hidden rounded-[2.5rem] bg-muted shadow-(--shadow-float)">
          <img
            src={project.image}
            alt=""
            fetchPriority="high"
            width={1600}
            height={900}
            className="size-full object-cover"
          />
        </div>

        <article className="mx-auto mt-14 max-w-2xl px-2">
          <div className="flex items-center gap-4">
            <ProjectMark project={project} className="size-12 text-xl" />
            <div className="min-w-0 text-[13px] text-muted-foreground">
              <p className="text-[15px] font-medium text-foreground">{project.company}</p>
              <p>
                {project.role} · {project.year}
              </p>
            </div>
          </div>
          <h1 className="mt-10 font-display text-[clamp(2.1rem,5vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.032em] text-balance">
            {project.title}
          </h1>
          <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-muted-foreground">
            {project.story.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="surface group mt-20 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-[1.75rem] p-5"
          >
            <ProjectMark project={next} className="size-11 text-lg" />
            <span className="min-w-0">
              <span className="block text-[13px] text-muted-foreground">Next page</span>
              <span className="block truncate font-display text-[17px] font-semibold tracking-[-0.02em]">
                {next.title}
              </span>
            </span>
            <span className="gloss-blue grid size-10 place-items-center rounded-full transition-transform group-hover:translate-x-1">
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </article>
      </div>
    </main>
  );
}
