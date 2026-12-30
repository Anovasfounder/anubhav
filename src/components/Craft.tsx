"use client";
import { useState } from "react";
import { me, skills } from "@/content";
import { Sky } from "./Sky";

export function Craft() {
  const [id, setId] = useState(skills[0].id);
  const skill = skills.find((s) => s.id === id)!;
  return (
    <section className="chapter" id="craft">
      <header className="head">
        <h2>What I&rsquo;m good at</h2>
        <p>Not a list of services. Just the things I can do well, opened one at a time.</p>
      </header>
      <div className="meadow">
        <Sky />
        <div className="window">
          <aside>
            <p className="window-me"><b>{me.name[0]}</b>{me.name}</p>
            <ul>
              {skills.map((s) => (
                <li key={s.id}>
                  <button aria-pressed={s.id === id} onClick={() => setId(s.id)}>
                    <i style={{ background: s.tone }} />{s.name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
          <div className="window-body" key={skill.id} aria-live="polite">
            <h3>{skill.name}</h3>
            <p>{skill.story}</p>
            <ul className="bento">
              {skill.bits.map((b, i) => (
                <li key={b} style={i === 0 ? { background: skill.tone, color: "#fff" } : undefined}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
