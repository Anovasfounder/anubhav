import { useEffect, useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { owner, profile, experience } from "@/content/site";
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
    <div className="relative isolate h-[clamp(10.5rem,26vw,16rem)] overflow-hidden rounded-2xl bg-muted">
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
      <div className="absolute right-3 bottom-3 flex rounded-full bg-black/60 px-1">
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
    <>
      <section id="top" className="p-2 pb-0 md:p-3 md:pb-0" aria-labelledby="profile-name">
        <Cover />
        <div className="relative mx-2 sm:mx-5">
          <div className="flex items-center justify-between gap-2">
            <div className="-mt-11 size-[5.5rem] shrink-0 rounded-full bg-background p-1.5 sm:-mt-14 sm:size-28">
              {profile.portrait ? (
                <img
                  className="size-full rounded-full object-cover"
                  src={profile.portrait}
                  alt=""
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="gloss-blue grid size-full place-items-center rounded-full pr-2 font-serif text-5xl italic sm:text-7xl"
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
              <h1
                id="profile-name"
                className="font-serif text-[2.5rem] leading-none tracking-tight sm:text-5xl"
              >
                {owner.name}
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">{profile.role}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <SocialLinks compact />
              <a
                href="#work"
                className="gloss-blue flex items-center gap-2 rounded-full px-3 py-2 text-[13px] font-medium"
              >
                {profile.work} <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t py-4">
            <p className="max-w-xl text-[15px] leading-relaxed sm:text-base">{profile.intro}</p>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={15} />
              {owner.place} · <LocalTime />
            </span>
          </div>
        </div>
      </section>
      <section id="companies" className="chapter space-y-7">
        {experience.map(({ heading, roles }) => (
          <div key={heading}>
            <h2 className="font-display text-xl font-semibold tracking-tight">{heading}</h2>
            <ul className="mt-3 grid divide-y overflow-hidden rounded-xl border bg-card/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {roles.map((item) => (
                <li
                  key={item.company}
                  className="flex items-center gap-3 p-3 sm:flex-col sm:items-start lg:flex-row lg:items-center"
                >
                  <ProjectMark project={item} className="size-9" />
                  <div>
                    <strong className="block text-sm font-semibold">{item.company}</strong>
                    <span className="block text-xs text-muted-foreground">{item.role}</span>
                  </div>
                  <span className="ml-auto hidden text-right text-xs text-muted-foreground min-[380px]:block sm:hidden">
                    {item.focus}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
