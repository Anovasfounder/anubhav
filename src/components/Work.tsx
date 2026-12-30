"use client";
import Link from "next/link";
import { projects } from "@/content";

export function Work() {
  return (
    <section className="chapter" id="work">
      <header className="head">
        <h2>Things I&rsquo;ve made</h2>
        <p>Browse it like a feed. Open one to hear how it happened.</p>
      </header>
      <ul className="feed">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              onMouseEnter={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
              onMouseLeave={(e) => e.currentTarget.querySelector("video")?.pause()}
            >
              <div className={`thumb art-${p.art}`}>
                {p.demo ? (
                  <video src={p.demo} poster={p.thumb} muted loop playsInline preload="none" />
                ) : p.thumb ? (
                  <img src={p.thumb} alt="" />
                ) : (
                  <div className="mock" aria-hidden><i /><i /><i /></div>
                )}
                <span className="length">{p.length}</span>
              </div>
              <div className="meta">
                {p.logo ? <img className="logo" src={p.logo} alt="" /> : <b className="logo">{p.company.split(" ").pop()![0].toUpperCase()}</b>}
                <div>
                  <h3>{p.title}</h3>
                  <p className="company">{p.company}</p>
                  <p>{p.line}</p>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
