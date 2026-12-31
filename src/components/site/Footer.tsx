import train from "@/assets/footer-train.jpg";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Copy, Github, Instagram, Linkedin } from "lucide-react";
import { owner, socials, discordCopy } from "@/content/site";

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
} as const;

export function SocialLinks({ compact = false }) {
  const [feedback, setFeedback] = useState("");
  const style = `social-glass grid place-items-center rounded-full ${compact ? "size-8" : "size-10"}`;
  return (
    <ul className="flex flex-wrap justify-center gap-1 sm:gap-2">
      {socials.map((s) => {
        if (s.id === "discord")
          return (
            <li key={s.id}>
              <Popover onOpenChange={() => setFeedback("")}>
                <PopoverTrigger
                  className={style + " cursor-pointer"}
                  data-social={s.id}
                  aria-label={s.label}
                >
                  <svg
                    className="size-[18px]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 5Q7 4 9 3.8L9.8 5Q12 4.6 14.2 5L15 3.8Q17 4 19 5Q23 10 23 17Q20 19.4 17 20L15.6 18.1L17.7 17L17 16.5Q12 18.6 7 16.5L6.3 17L8.4 18.1L7 20Q4 19.4 1 17Q1 10 5 5M7 12a1.9 2.3 0 1 0 3.8 0 1.9 2.3 0 1 0-3.8 0M13.2 12a1.9 2.3 0 1 0 3.8 0 1.9 2.3 0 1 0-3.8 0"
                    />
                  </svg>
                </PopoverTrigger>
                <PopoverContent
                  aria-label={s.label}
                  className="w-56 rounded-2xl text-center"
                  sideOffset={10}
                >
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                  <p className="my-2 font-semibold select-all">{s.handle}</p>
                  <button
                    type="button"
                    className="gloss-blue inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 text-sm"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(s.handle);
                        setFeedback(discordCopy.copied);
                      } catch {
                        setFeedback(discordCopy.manual);
                      }
                    }}
                  >
                    <Copy size={14} />
                    {discordCopy.copy}
                  </button>
                  <p role="status" className="mt-1 text-xs empty:hidden">
                    {feedback}
                  </p>
                </PopoverContent>
              </Popover>
            </li>
          );
        const Icon = icons[s.id];
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              data-social={s.id}
              className={style}
            >
              <Icon className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-clip px-4 pt-10 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12">
      <img src={train} alt="" loading="lazy" width={960} height={320} className="footer-train" />
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <SocialLinks />

        <p className="mt-10 font-display text-[clamp(3.5rem,14vw,10rem)] leading-[0.85] font-bold tracking-[-0.07em] text-foreground/[0.06] select-none">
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
