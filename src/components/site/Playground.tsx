import { useState, type CSSProperties } from "react";
import { BatteryFull, Circle, Heart, RotateCcw, Shuffle, Smile, Star, Wifi } from "lucide-react";
import { playground as copy } from "@/content/site";
import { SectionLabel } from "./SectionLabel";

const particles = { stars: Star, hearts: Heart, bubbles: Circle };
const pips = [[5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]];

function PocketApp({
  app,
  finish,
  effect,
}: {
  app: (typeof copy.apps)[number];
  finish: (typeof copy.finishes)[number];
  effect: (typeof copy.effects)[number];
}) {
  const [value, setValue] = useState(app.id === "dice" ? 5 : 0);
  const [taps, setTaps] = useState(0);
  const Particle = particles[effect];
  function play() {
    setValue(
      app.id === "dice"
        ? 1 + Math.floor(Math.random() * 6)
        : app.id === "coin"
          ? Math.floor(Math.random() * 2)
          : value + 1,
    );
    setTaps(taps + 1);
  }
  const result =
    app.id === "dice" ? copy.roll(value) : app.id === "coin" ? copy.coin[value] : value;
  return (
    <div className="pocket" data-finish={finish}>
      <div
        aria-hidden="true"
        className="flex w-full items-center gap-1 px-4 pt-3 text-[11px] font-bold"
      >
        {copy.time}
        <Wifi className="ml-auto size-3.5" />
        <BatteryFull className="size-4" />
      </div>
      <div className="relative grid flex-1 place-items-center">
        <output aria-live="polite" className="sr-only">
          {result}
        </output>
        <div aria-hidden="true" key={taps} className="toy-piece" data-app={app.id}>
          {app.id === "dice"
            ? Array.from({ length: 9 }, (_, i) => (
                <i key={i} className={pips[value - 1]?.includes(i + 1) ? "" : "invisible"} />
              ))
            : result}
          {taps > 0 &&
            Array.from({ length: 12 }, (_, i) => (
              <Particle
                key={i}
                className="toy-spark"
                style={{ "--angle": `${i * 30}deg` } as CSSProperties}
              />
            ))}
        </div>
      </div>
      <button type="button" className="toy-action" onClick={play}>
        {app.action}
      </button>
      <span className="my-3 h-1 w-20 rounded-full bg-current" aria-hidden="true" />
      <Smile aria-hidden="true" className="toy-face" />
      <span aria-hidden="true" className="toy-sticker">
        {copy.sticker}
      </span>
    </div>
  );
}

export function Playground() {
  const [selection, setSelection] = useState([0, 0, 0]);
  const [reset, setReset] = useState(0);
  const app = copy.apps[selection[0]!]!;
  const finish = copy.finishes[selection[1]!]!;
  const effect = copy.effects[selection[2]!]!;
  const options = [app.name, finish, effect];
  const lengths = [copy.apps.length, copy.finishes.length, copy.effects.length];
  function change(index?: number) {
    setSelection(
      selection.map((value, i) => {
        if (index !== undefined && i !== index) return value;
        const length = lengths[i]!;
        return (
          (value + 1 + (index === undefined ? Math.floor(Math.random() * (length - 1)) : 0)) %
          length
        );
      }),
    );
  }
  return (
    <section id="playground" className="chapter">
      <SectionLabel kanji="遊" index="05">
        {copy.label}
      </SectionLabel>
      <div className="mt-6 grid items-center gap-7 md:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(1.55rem,3vw,2.4rem)] leading-tight font-bold tracking-tight">
            {copy.title}{" "}
            <em className="block font-serif text-[1.1em] font-normal text-muted-foreground">
              {copy.accent}
            </em>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {copy.intro}
          </p>
          <p className="toy-brief">
            {options.map((option, i) => (
              <span key={i}>
                {copy.sentence[i]}{" "}
                <button type="button" onClick={() => change(i)}>
                  <span className="sr-only">{copy.change[i]} · </span>
                  {option}
                </button>
                {i < 2 ? " " : null}
              </span>
            ))}
            {copy.sentence[3]}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => change()}
              className="gloss-blue flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium"
            >
              <Shuffle size={15} />
              {copy.shuffle}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelection([0, 0, 0]);
                setReset(reset + 1);
              }}
              className="flex cursor-pointer items-center gap-1.5 px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <RotateCcw size={15} />
              {copy.reset}
            </button>
          </div>
        </div>
        <div className="toy-desk">
          <PocketApp key={app.id + reset} app={app} finish={finish} effect={effect} />
        </div>
      </div>
    </section>
  );
}
