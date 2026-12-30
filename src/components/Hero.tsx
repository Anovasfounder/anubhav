import { me } from "@/content";

export function Hero() {
  return (
    <section className="hero dots" id="top">
      <div className="hero-inner">
        <p className="hero-hi">Hi, I&rsquo;m {me.name}.</p>
        <h1>
          <span>I design things</span>
          <span>that feel calm,</span>
          <span><em>then I build them.</em></span>
        </h1>
        <p className="hero-sub">
          Product design, websites, apps and editing. For startups looking for a product
          designer, and for agencies and businesses that need the web done properly.
        </p>
        <div className="hero-cta">
          <a className="btn btn-blue" href="#work">See my work</a>
          <a className="btn btn-white" href="#hello">Say hello</a>
        </div>
      </div>
    </section>
  );
}
