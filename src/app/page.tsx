import { Menu } from "@/components/Menu";
import { Hero } from "@/components/Hero";
import { Craft } from "@/components/Craft";
import { Work } from "@/components/Work";
import { Rewind } from "@/components/Rewind";
import { Shelf } from "@/components/Shelf";
import { Hello } from "@/components/Hello";
import { Footer } from "@/components/Footer";
import { Cat } from "@/components/Cat";

export default function Page() {
  return (
    <>
      <Menu />
      <main>
        <Hero />
        <Craft />
        <Work />
        <Rewind />
        <Shelf />
        <Hello />
      </main>
      <Footer />
      <Cat />
    </>
  );
}
