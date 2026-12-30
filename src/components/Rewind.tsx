"use client";
import { useState } from "react";
import { songs } from "@/content";

export function Rewind() {
  const [i, setI] = useState(0);
  const [spin, setSpin] = useState(false);
  const song = songs[i];
  const go = (n: number) => { setI((n + songs.length) % songs.length); setSpin(true); };
  return (
    <section className="night" id="rewind">
      <header className="head">
        <h2>On rewind</h2>
        <p>The songs I never skip. Put one in the deck.</p>
      </header>
      <div className="deck-wrap">
        <div>
          <div className="tape" data-spin={spin}>
            <div className="label" style={{ "--tape": song.color } as React.CSSProperties}>
              <p className="label-title">{song.title}</p>
              <p>{song.artist}</p>
            </div>
            <div className="reels" aria-hidden><span /><em /><span /></div>
            <div className="teeth" aria-hidden />
          </div>
          <div className="keys">
            <button onClick={() => go(i - 1)}>Rewind</button>
            <button aria-pressed={spin} onClick={() => setSpin(!spin)}>{spin ? "Pause" : "Play"} reels</button>
            <button onClick={() => go(i + 1)}>Next</button>
          </div>
        </div>
        <div>
          <ol className="tracks">
            {songs.map((s, n) => (
              <li key={s.title}>
                <button aria-pressed={n === i} onClick={() => go(n)}>
                  <i style={{ background: s.color }} />
                  <span><b>{s.title}</b><small>{s.artist}</small></span>
                </button>
              </li>
            ))}
          </ol>
          <p className="note" aria-live="polite">{song.note}</p>
          {song.url && <a className="btn btn-white btn-small" href={song.url} target="_blank" rel="noreferrer">Listen</a>}
        </div>
      </div>
    </section>
  );
}
