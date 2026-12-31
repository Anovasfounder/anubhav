import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Pencil, Send } from "lucide-react";
import sky from "@/assets/sky.jpg";
import { owner, portfolioControls } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

const MAX = 500;

export function Talk() {
  const input = useRef<HTMLInputElement>(null);
  const [draftReady, setDraftReady] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = message.trim();
    if (!text) {
      setError("Type a line first — even just “hi”.");
      return;
    }
    setError(null);
    setDraftReady(true);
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
              <em className="font-serif text-[1.12em] font-normal tracking-[-0.01em]">
                Tell me about it.
              </em>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-[16px] leading-relaxed text-primary-foreground/80">
              No pitch, no deck. Send one line and we'll find twenty minutes to talk.
            </p>

            <form onSubmit={onSubmit} noValidate className="mx-auto mt-12 max-w-md">
              <div
                data-ready={draftReady}
                className="message-bar gloss-white flex items-center gap-2 rounded-full py-2 pr-2 pl-5 focus-within:ring-2 focus-within:ring-white/80 hover:!transform-none"
              >
                <label htmlFor="talk-message" className="sr-only">
                  Your message
                </label>
                <input
                  ref={input}
                  hidden={draftReady}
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
                <div role="status" className="min-w-0 text-left">
                  {draftReady && (
                    <div className="draft-copy">
                      <strong className="block text-sm">{portfolioControls.draftReady}</strong>
                      <span className="block text-xs text-muted-foreground">
                        {portfolioControls.finish}
                      </span>
                    </div>
                  )}
                </div>
                {draftReady ? (
                  <span className="draft-button ml-auto" aria-hidden="true">
                    <Check className="size-5" strokeWidth={3} />
                  </span>
                ) : (
                  <button
                    key="send"
                    type="submit"
                    aria-label={portfolioControls.send}
                    className="draft-button gloss-blue"
                  >
                    <Send className="size-5" />
                  </button>
                )}
              </div>
              {draftReady && (
                <button
                  key="edit"
                  type="button"
                  aria-label={portfolioControls.edit}
                  title={portfolioControls.edit}
                  className="draft-copy mx-auto flex cursor-pointer items-center gap-1.5 py-2 text-sm hover:underline"
                  onClick={() => {
                    setDraftReady(false);
                    requestAnimationFrame(() => input.current?.focus());
                  }}
                >
                  <Pencil className="size-4" /> {portfolioControls.edit}
                </button>
              )}
              <p
                id="talk-error"
                role="alert"
                className="min-h-10 pt-2 text-[13px] text-primary-foreground empty:data-[ready=true]:hidden"
                data-ready={draftReady}
              >
                {error}
              </p>
            </form>
            <button
              type="button"
              className="gloss-blue inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium sm:text-sm"
              aria-live="polite"
              aria-label={
                copied ? portfolioControls.copied : portfolioControls.copy + " " + owner.email
              }
              title={portfolioControls.copy}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(owner.email);
                  setCopied(true);
                } catch {
                  window.prompt(portfolioControls.copy, owner.email);
                }
              }}
            >
              {copied ? <Check size={16} /> : <Copy className="shrink-0" size={16} />}
              <span className="break-all">{copied ? portfolioControls.copied : owner.email}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
