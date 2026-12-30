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
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Craft />
        {/* a blank page, on purpose */}
        <section aria-label="A pause" className="grid place-items-center px-6 py-32 md:py-48">
          <p className="reveal max-w-md text-center font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-snug text-muted-foreground">
            This space is empty on purpose.
            <br />
            <span className="text-foreground">Take a breath. Then the work.</span>
          </p>
        </section>
        <Work />
        <Rewind />
        <Books />
        <Talk />
      </main>
      <Footer />
    </>
  );
}
