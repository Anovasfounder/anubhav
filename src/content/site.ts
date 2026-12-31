import train from "@/assets/footer-train.jpg";
import sky from "@/assets/sky.jpg";
import lumen from "@/assets/work-lumen.jpg";
import kumo from "@/assets/work-kumo.jpg";
import orbit from "@/assets/work-orbit.jpg";
import hanami from "@/assets/work-hanami.jpg";

export type Tone = "sky" | "cobalt" | "sage" | "blush" | "sand" | "ink" | "paper";

/** Tones dark enough to need light text on top. */
export const darkTones: ReadonlySet<Tone> = new Set<Tone>(["cobalt", "ink"]);

export const toneVar = (tone: Tone) => `var(--tone-${tone})`;

export const owner = {
  name: "Anubhav",
  email: "workspace.anubhavv@gmail.com",
  timeZone: "Asia/Kolkata",
  place: "India",
};

export const crafts = [
  {
    name: "Code",
    kana: "コード",
    line: "Apps, software and websites — built end to end, shipped, not just mocked up.",
  },
  {
    name: "Product design",
    kana: "プロダクト",
    line: "From a messy idea to something a stranger understands in five seconds.",
  },
  {
    name: "UI / UX",
    kana: "インターフェース",
    line: "Screens that feel obvious. Spacing, type and motion doing the quiet work.",
  },
  {
    name: "Editing",
    kana: "編集",
    line: "Cuts, pacing and sound. Knowing which frame to keep and which to lose.",
  },
  {
    name: "Creative direction",
    kana: "クリエイティブ",
    line: "Taste, mostly. Deciding what something should feel like before it exists.",
  },
] as const;

export const audiences = [
  {
    id: "agencies",
    label: "Agencies",
    line: "An extra pair of hands that designs and builds — so your team ships the website without a hand-off in between.",
  },
  {
    id: "startups",
    label: "Startups",
    line: "A product designer who can also open the code. Your first version, thought through and actually built.",
  },
  {
    id: "clients",
    label: "Clients",
    line: "You bring the idea and the deadline. I bring the website, start to finish, and it will look like you meant it.",
  },
] as const;

export const tools = [
  { name: "Figma", note: "where it starts" },
  { name: "React & TypeScript", note: "where it ships" },
  { name: "Swift", note: "for the phone" },
  { name: "After Effects", note: "when it moves" },
  { name: "Premiere", note: "when it cuts" },
  { name: "AI, everywhere", note: "the multiplier" },
] as const;

export type Project = {
  slug: string;
  title: string;
  company: string;
  mark: string;
  tone: Tone;
  year: string;
  role: string;
  short: string;
  image: string;
  story: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "lumen",
    title: "A money app that feels calm",
    company: "Lumen",
    mark: "L",
    tone: "cobalt",
    year: "2026",
    role: "Product design · iOS build",
    short: "Banking for people who hate banking apps. Designed and built the first version.",
    image: lumen,
    story: [
      "Lumen started as a single question: what if checking your balance didn't raise your pulse? Every screen was cut down until only one number and one action were left.",
      "I designed the product, built the iOS app, and made the launch film. Three jobs, one pair of hands, six weeks.",
    ],
  },
  {
    slug: "kumo",
    title: "Notes with nothing in the way",
    company: "Kumo",
    mark: "雲",
    tone: "sage",
    year: "2026",
    role: "UI / UX · Web app",
    short: "A writing tool with one font, one colour and no settings page.",
    image: kumo,
    story: [
      "Kumo means cloud. The brief was a notes app you forget you're using — so the interface disappears the moment you start typing.",
      "I took it from first sketch to a working web app, including the tiny details: the cursor, the save sound, the empty state.",
    ],
  },
  {
    slug: "orbit",
    title: "A studio site that moves like liquid",
    company: "Orbit Studio",
    mark: "O",
    tone: "sky",
    year: "2025",
    role: "Design · Development",
    short: "Website for a motion studio. Glass, gloss and a 98 performance score.",
    image: orbit,
    story: [
      "Orbit makes glossy 3D films, and wanted a site that felt like one without loading like one.",
      "I designed and coded it for their agency partner — real-time glass effects, tuned until it ran smoothly on a five-year-old phone.",
    ],
  },
  {
    slug: "hanami",
    title: "Forty seconds of spring",
    company: "Hanami",
    mark: "花",
    tone: "blush",
    year: "2025",
    role: "Editing · Creative direction",
    short: "A brand film cut from phone footage. Grain added on purpose.",
    image: hanami,
    story: [
      "A small tea brand, a folder of shaky phone clips and no budget for a shoot. The edit had to do everything.",
      "I found the rhythm in the footage, graded it like an old anime background, and let the silence stay in.",
    ],
  },
];

export const songs = [
  { title: "Nights", artist: "Frank Ocean", note: "for the 2 a.m. builds", tone: "sand" },
  {
    title: "Merry-Go-Round of Life",
    artist: "Joe Hisaishi",
    note: "when I need to feel small",
    tone: "sky",
  },
  { title: "Husn", artist: "Anuv Jain", note: "on loop, no reason", tone: "blush" },
  { title: "Space Song", artist: "Beach House", note: "for long exports", tone: "cobalt" },
  { title: "Kun Faya Kun", artist: "A. R. Rahman", note: "when nothing is working", tone: "sage" },
  {
    title: "Sunflower",
    artist: "Rex Orange County",
    note: "first coffee, first commit",
    tone: "paper",
  },
] as const satisfies readonly { title: string; artist: string; note: string; tone: Tone }[];

export const books = [
  {
    title: "Steal Like an Artist",
    author: "Austin Kleon",
    note: "Permission to copy, remix and call it mine.",
    tone: "ink",
    h: 86,
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    note: "Now I can't unsee bad doors.",
    tone: "sand",
    h: 100,
  },
  {
    title: "Creative Selection",
    author: "Ken Kocienda",
    note: "How Apple actually decides. Demos, not decks.",
    tone: "paper",
    h: 92,
  },
  {
    title: "Ikigai",
    author: "García & Miralles",
    note: "A reason to get up. Mine is making things.",
    tone: "sky",
    h: 78,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    note: "One percent better, most days.",
    tone: "blush",
    h: 94,
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    note: "Build the thing nobody is building.",
    tone: "cobalt",
    h: 88,
  },
  {
    title: "Show Your Work!",
    author: "Austin Kleon",
    note: "The reason this page exists.",
    tone: "sage",
    h: 82,
  },
  {
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    note: "Read twice. Underlined most of it.",
    tone: "ink",
    h: 96,
  },
] as const satisfies readonly {
  title: string;
  author: string;
  note: string;
  tone: Tone;
  h: number;
}[];

export const socials = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { id: "x", label: "X", href: "https://x.com/" },
  { id: "github", label: "GitHub", href: "https://github.com/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { id: "dribbble", label: "Dribbble", href: "https://dribbble.com/" },
] as const;

export const portfolioControls = {
  folder: "Selected work",
  count: `${projects.length} projects`,
  previous: "Previous song",
  next: "Next song",
  spin: "Spin the record",
  stop: "Stop the record",
  copy: "Copy email",
  copied: "Email copied",
  send: "Open email draft",
  draftReady: "Draft ready",
  finish: "Send it in your email app.",
  edit: "Edit message",
};

export const workCopy = {
  label: "Selected work",
  heading: "Open a folder.",
  accent: "See how I work.",
  story: "Project story",
  close: "Close folder",
  count: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`,
};

type Skill = (typeof crafts)[number]["name"];

export const workBySkill: Record<Skill, Record<string, string>> = {
  Code: {
    orbit: "Real-time glass effects tuned to run smoothly on a five-year-old phone.",
    kumo: "A web editor with a custom cursor, a save sound and a quiet empty state.",
    lumen: "The first iOS build, from the balance screen to the launch version.",
  },
  "Product design": {
    lumen: "One number and one action per screen to make checking a balance feel calmer.",
    kumo: "A writing tool with one font, one colour and no settings to configure.",
  },
  "UI / UX": {
    kumo: "The interface disappears as soon as you start typing.",
    orbit: "An interface that brings the studio’s glass and motion work into the browser.",
  },
  Editing: {
    hanami: "A forty-second cut shaped by the rhythm of handheld footage and moments of silence.",
    lumen: "The launch film, made alongside the product and its first iOS build.",
  },
  "Creative direction": {
    hanami:
      "A spring palette, soft grain and a colour grade inspired by painted anime backgrounds.",
  },
};

export const themeLabels = {
  light: "Switch to light mode",
  dark: "Switch to dark mode",
};

export const navigation = {
  label: "Sections",
  menu: "More sections",
  more: "More",
  dock: [
    { id: "top", label: "Home" },
    { id: "work", label: "Work" },
    { id: "talk", label: "Say hi" },
  ] as const,
  contact: "Say hi",
  links: [
    { href: "#companies", label: "Companies" },
    { href: "#craft", label: "Craft" },
    { href: "#work", label: "Work" },
    { href: "#rewind", label: "Rewind" },
    { href: "#books", label: "Books" },
  ],
};

export const profile = {
  portrait: null as string | null,
  role: "Product designer & developer",
  status: "Open for work",
  intro: "I design and build apps and websites, and edit the films that introduce them.",
  work: "View work",
  companies: "Companies I’ve worked with",
  covers: [
    { image: train, label: "Show train window" },
    { image: hanami, label: "Show hillside" },
    { image: sky, label: "Show blue sky" },
  ],
};
