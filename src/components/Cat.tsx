"use client";
import { useEffect, useRef } from "react";

// A small pixel cat that climbs down the edge as you read.
export function Cat() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    let frame = 0;
    const move = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        if (ref.current) ref.current.style.transform = `translateY(${p * (innerHeight - 180)}px)`;
      });
    };
    move();
    addEventListener("scroll", move, { passive: true });
    addEventListener("resize", move);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", move); removeEventListener("resize", move); };
  }, []);
  return (
    <svg ref={ref} className="cat" viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d="M2 1h1v1h1v1h3V2h1V1h1v4H8v2h1v3h2v1H2V7h1V5H2z" />
      <path fill="#f7a8c4" d="M4 4h1v1H4zM6 4h1v1H6z" />
    </svg>
  );
}
