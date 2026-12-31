import { Playground } from "@/components/site/Playground";
import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Books } from "@/components/site/Books";
import { Craft } from "@/components/site/Craft";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { Rewind } from "@/components/site/Rewind";
import { Talk } from "@/components/site/Talk";
import { Work } from "@/components/site/Work";

const title = "Anubhav — Designer & Developer";
const description =
  "Anubhav designs, codes and edits things you can feel. Product design, UI/UX, apps and websites — plus the songs and books behind them.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!main.current || !("IntersectionObserver" in window)) return;

    // Leave restored positions and deep links visible on the first observation.
    const observer = new IntersectionObserver((entries) => {
      let delay = 0;
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          if (entry.boundingClientRect.top >= window.innerHeight) {
            element.dataset["reveal"] = "waiting";
          }
          continue;
        }
        observer.unobserve(element);
        if (element.dataset["reveal"] === "waiting") {
          element.style.setProperty("--entrance-delay", `${delay}ms`);
          element.dataset["reveal"] = "visible";
          delay = Math.min(delay + 85, 255);
        }
      }
    });

    const items = main.current.querySelectorAll<HTMLElement>(".reveal");
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      items.forEach((item) => {
        delete item.dataset["reveal"];
        item.style.removeProperty("--entrance-delay");
      });
    };
  }, []);

  return (
    <>
      <Nav />
      <div className="portfolio-frame">
        <main ref={main}>
          <Hero />
          <Craft />
          {/* a blank page, on purpose */}
          <section aria-label="A pause" className="grid place-items-center px-5 py-12 md:py-20">
            <p className="reveal max-w-md text-center font-serif text-[clamp(1.25rem,2vw,1.7rem)] leading-snug text-muted-foreground">
              This space is empty on purpose.
              <br />
              <span className="text-foreground">Take a breath. Then the work.</span>
            </p>
          </section>
          <Work />
          <Rewind />
          <Books />
          <Playground />
          <Talk />
        </main>
        <Footer />
      </div>
    </>
  );
}
