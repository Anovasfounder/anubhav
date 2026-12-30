import train from "@/assets/footer-train.jpg";
import { Dribbble, Github, Instagram, Linkedin } from "lucide-react";
import { owner, socials } from "@/content/site";

function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3H8l4.4 5.9zm-1.1 16.1h1.7L7 4.8H5.2z" />
    </svg>
  );
}

const icons = {
  instagram: Instagram,
  x: XMark,
  github: Github,
  linkedin: Linkedin,
  dribbble: Dribbble,
} as const;

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip px-6 pt-16 pb-12">
      <img src={train} alt="" loading="lazy" width={960} height={320} className="footer-train" />
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <ul className="flex flex-wrap justify-center gap-2.5">
          {socials.map((s) => {
            const Icon = icons[s.id];
            return (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="gloss-white grid size-12 place-items-center rounded-[1.1rem]"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-16 font-display text-[clamp(4rem,17vw,13rem)] leading-[0.85] font-bold tracking-[-0.07em] text-foreground/[0.06] select-none">
          anubhav
        </p>
        <p
          aria-hidden="true"
          className="-mt-[0.55em] -rotate-3 font-sign text-[clamp(3.5rem,9vw,7rem)] leading-none text-primary"
        >
          {owner.name}
        </p>

        <p className="mt-12 text-[13px] text-muted-foreground">
          Designed, written and built by {owner.name}. © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
