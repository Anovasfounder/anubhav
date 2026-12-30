import { useState, type FormEvent } from "react";
import { ArrowUp } from "lucide-react";
import sky from "@/assets/sky.jpg";
import { owner } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

const MAX = 500;

export function Talk() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = message.trim();
    if (!text) {
      setError("Type a line first — even just “hi”.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent("Hi Anubhav");
    const body = encodeURIComponent(text.slice(0, MAX));
    window.location.href = `mailto:${owner.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="talk" className="scroll-mt-24 px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grain vignette reveal relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-20 text-primary-foreground shadow-(--shadow-float) md:px-16 md:py-32">
          <img
            src={sky}
            alt=""
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="relative z-2 mx-auto max-w-2xl text-center">
            <div className="flex justify-center [&_*]:!text-primary-foreground [&_.glass]:!text-foreground">
              <SectionLabel kanji="話" index="05">
                Book a call
              </SectionLabel>
            </div>
            <h2 className="mt-10 font-display text-[clamp(2.1rem,5vw,4rem)] leading-[1.02] font-bold tracking-[-0.032em] text-balance">
              Got something in your head?{" "}
              <em className="font-serif text-[1.12em] font-normal tracking-[-0.01em]">Tell me about it.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-[16px] leading-relaxed text-primary-foreground/80">
              No pitch, no deck. Send one line and we'll find twenty minutes to talk.
            </p>

            <form onSubmit={onSubmit} noValidate className="mx-auto mt-12 max-w-md">
              <div className="gloss-white flex items-center gap-2 rounded-full py-2 pr-2 pl-6 hover:!transform-none">
                <label htmlFor="talk-message" className="sr-only">
                  Your message
                </label>
                <input
                  id="talk-message"
                  type="text"
                  value={message}
                  maxLength={MAX}
                  autoComplete="off"
                  placeholder="I have an idea…"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? "talk-error" : undefined}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError(null);
                  }}
                  className="h-11 min-w-0 flex-1 bg-transparent text-[17px] caret-primary outline-hidden placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="gloss-blue grid h-11 w-14 shrink-0 cursor-pointer place-items-center rounded-full"
                >
                  <ArrowUp className="size-5" strokeWidth={2.75} />
                </button>
              </div>
              <p id="talk-error" role="alert" className="mt-3 min-h-5 text-[13px] text-primary-foreground">
                {error}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
