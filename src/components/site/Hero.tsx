import { useEffect, useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { owner, profile, projects } from "@/content/site";
import { SocialLinks } from "./Footer";
import { ProjectMark } from "./Work";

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

function Cover() {
  const [index, setIndex] = useState(0);
  return (
    <div className="relative isolate h-[clamp(15rem,26vw,20rem)] overflow-hidden rounded-3xl bg-muted">
      {profile.covers.map(({ image }, i) => (
        <img
          key={image}
          src={image}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          className={`absolute inset-0 size-full object-cover object-[66%_center] transition-opacity duration-700 ${index === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/20" />
      <div className="absolute right-4 bottom-4 flex rounded-full bg-black/45 px-1.5 backdrop-blur-md">
        {profile.covers.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="group grid h-8 min-w-6 cursor-pointer place-items-center px-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/60 transition-all group-hover:bg-white group-aria-pressed:w-5 group-aria-pressed:bg-white" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <div id="top" className="mx-auto max-w-[64rem] px-3 pt-3 sm:px-6 sm:pt-5">
      <section aria-labelledby="profile-name">
        <Cover />
        <div className="relative mx-2 sm:mx-5">
          <div className="flex items-center justify-between gap-2">
            <div className="-mt-14 size-28 shrink-0 rounded-full bg-background p-1.5 sm:-mt-16 sm:size-36">
              {profile.portrait ? (
                <img
                  className="size-full rounded-full object-cover"
                  src={profile.portrait}
                  alt=""
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="gloss-blue grid size-full place-items-center rounded-full pr-2 font-serif text-7xl italic sm:text-8xl"
                >
                  {owner.name[0]}
                </span>
              )}
            </div>
            <a
              href="#talk"
              className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground sm:text-sm"
            >
              <span className="size-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/15" />
              {profile.status}
            </a>
          </div>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 id="profile-name" className="font-serif text-5xl tracking-tight sm:text-6xl">
                {owner.name}
              </h1>
              <p className="mt-2 text-base text-muted-foreground sm:text-lg">{profile.role}</p>
            </div>
            <div className="-ml-1.5 flex flex-wrap items-center gap-2 sm:gap-4">
              <SocialLinks compact />
              <a
                href="#work"
                className="gloss-blue flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
              >
                {profile.work} <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y py-5">
            <p className="max-w-xl text-base leading-relaxed sm:text-lg">{profile.intro}</p>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={15} />
              {owner.place} · <LocalTime />
            </span>
          </div>
        </div>
      </section>
      <section id="companies" className="mx-2 mt-9 scroll-mt-24 sm:mx-5">
        <h2 className="font-display text-2xl font-semibold tracking-tight">{profile.companies}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug} className="surface flex items-center gap-3 rounded-2xl p-4">
              <ProjectMark project={project} className="size-11 text-xl" />
              <span>
                <strong className="font-semibold">{project.company}</strong>
                <span className="block text-[13px] text-muted-foreground">{project.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
