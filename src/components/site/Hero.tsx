import { useEffect, useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import { owner, profile, experience } from "@/content/site";
import { SocialLinks } from "./Footer";
import { ProjectMark } from "./Work";

function LocalTime() {
  const [time, setTime] = useState({ clock: "––:––", date: "" });
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: owner.timeZone,
    });
    const calendar = new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: owner.timeZone,
    });
    const tick = () => {
      const now = new Date();
      setTime({ clock: fmt.format(now), date: calendar.format(now) });
    };
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="profile-clock">
      <span className="inline-flex items-center gap-1">
        <MapPin size={13} />
        {owner.place}
      </span>
      <span className="tabular-nums">{time.clock}</span>
      <span className="hidden sm:block">{time.date}</span>
    </div>
  );
}

function ProfileCard() {
  const [index, setIndex] = useState(0);
  return (
    <div className="profile-scene">
      {profile.covers.map(({ image }, i) => (
        <img
          key={image}
          src={image}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          className={`absolute inset-0 -z-20 size-full object-cover object-[65%_52%] transition-opacity duration-500 ${index === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="flex items-center justify-between gap-2">
        <a
          href="#talk"
          className="clear-lens flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium"
        >
          <span className="size-2 rounded-full bg-emerald-300 ring-4 ring-emerald-300/15" />
          {profile.status}
        </a>
        <div className="clear-lens flex rounded-full px-1">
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
      <div className="my-8 grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 sm:my-10 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6">
        <div className="clear-lens profile-photo row-span-2 grid sm:row-span-1 shrink-0 place-items-center">
          {profile.portrait ? (
            <img
              src={profile.portrait}
              alt=""
              className="absolute inset-0 size-full rounded-[inherit] object-cover"
            />
          ) : (
            <>
              {profile.covers.map(({ image }, i) => (
                <img
                  key={image}
                  src={image}
                  alt=""
                  className={`absolute inset-0 -z-10 size-full rounded-[inherit] object-cover object-[78%_50%] transition-opacity duration-500 ${index === i ? "opacity-85" : "opacity-0"}`}
                />
              ))}
              <span
                aria-hidden="true"
                className="pr-[.08em] font-serif text-[.76em] leading-none italic"
              >
                {owner.name[0]}
              </span>
            </>
          )}
        </div>
        <div>
          <h1
            id="profile-name"
            className="font-serif text-[clamp(2.1rem,6vw,3.75rem)] leading-none tracking-tight"
          >
            {owner.name}
          </h1>
          <p className="mt-1.5 text-[13px] leading-snug font-medium sm:text-base">{profile.role}</p>
        </div>
        <LocalTime />
      </div>
      <div className="clear-lens profile-actions">
        <SocialLinks compact />
        <a
          href="#work"
          className="gloss-blue flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium sm:px-4"
        >
          <span className="max-[380px]:sr-only">{profile.work}</span>
          <ArrowDown size={16} />
        </a>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section id="top" className="p-2 pb-0 md:p-3 md:pb-0" aria-labelledby="profile-name">
        <ProfileCard />
        <p className="mx-2 max-w-2xl py-5 text-[15px] leading-relaxed sm:mx-5 sm:text-base">
          {profile.intro}
        </p>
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
