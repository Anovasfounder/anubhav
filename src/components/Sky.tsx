// Painted, grainy sky: soft shapes pushed through noise so the edges look sprayed.
export function Sky() {
  return (
    <svg className="sky" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <filter id="spray" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="34" />
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <g fill="#fbfaf6" filter="url(#spray)">
        <g className="drift">
          <ellipse cx="180" cy="170" rx="150" ry="50" /><circle cx="150" cy="140" r="56" /><circle cx="225" cy="135" r="70" />
        </g>
        <g className="drift slow" opacity=".92">
          <ellipse cx="1010" cy="110" rx="170" ry="46" /><circle cx="970" cy="88" r="52" /><circle cx="1050" cy="76" r="66" />
        </g>
        <ellipse cx="80" cy="640" rx="260" ry="70" opacity=".8" />
        <ellipse cx="1120" cy="610" rx="240" ry="90" opacity=".7" />
      </g>
    </svg>
  );
}
