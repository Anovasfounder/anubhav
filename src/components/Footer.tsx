import { me, socials } from "@/content";

export function Footer() {
  return (
    <footer className="foot">
      <ul>
        {socials.map((s) => (
          <li key={s.name}>
            {s.url ? (
              <a className="key" href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}>{s.short}</a>
            ) : (
              <span className="key" title={`${s.name}: link coming`}>{s.short}</span>
            )}
          </li>
        ))}
      </ul>
      <p className="signature">{me.name}</p>
      <svg className="flourish" viewBox="0 0 220 24" aria-hidden><path d="M4 16c40-10 90-12 130-6-30 2-52 6-58 11 40-7 90-10 140-9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      <p className="giant" aria-hidden>{me.wordmark}</p>
    </footer>
  );
}
