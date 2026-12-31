import train from "@/assets/footer-train.jpg";
import sky from "@/assets/sky.jpg";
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

type Brand = { company: string; logo: string; url: string };

const brands = {
  anovas: { company: "Anovas", logo: "/work/logos/anovas.png", url: "https://anovas.co.in/" },
  quicklee: { company: "Quicklee", logo: "/work/logos/quicklee.png", url: "https://quicklee.pro/" },
  gloss: {
    company: "GlossLine",
    logo: "/work/logos/gloss.svg",
    url: "https://gloss-line.vercel.app/",
  },
  totem: { company: "Totem", logo: "/work/logos/totem.png", url: "https://totemservices.org/" },
  bihar: {
    company: "Bihar Innovation",
    logo: "/work/logos/bihar.svg",
    url: "https://www.biharinnovation.in/",
  },
  stancord: {
    company: "Stancord",
    logo: "/work/logos/stancord.png",
    url: "https://in.stancord.com/",
  },
  univastra: {
    company: "Univastra",
    logo: "/work/logos/univastra.jpg",
    url: "https://www.univastra.shop/",
  },
  innovest: { company: "Innovest", logo: "/work/logos/innovest.png", url: "https://innovest.in/" },
} satisfies Record<string, Brand>;

export const experience = [
  {
    heading: "My ventures & tools",
    roles: [
      { ...brands.anovas, role: "Founder", focus: "Creative agency" },
      { ...brands.quicklee, role: "CEO", focus: "Client management" },
      { ...brands.gloss, role: "Creator", focus: "Icon library" },
    ],
  },
  {
    heading: "Agencies I’ve worked with",
    roles: [
      { ...brands.totem, role: "Full-stack developer", focus: "Digital marketing" },
      { ...brands.bihar, role: "Full-stack developer", focus: "Business software" },
      { ...brands.stancord, role: "Full-stack developer", focus: "Web services" },
    ],
  },
];

export type Project = Brand & {
  slug: string;
  title: string;
  role: string;
  short: string;
  image: string;
  video?: string;
  story: readonly string[];
};

export const projects = [
  {
    ...brands.quicklee,
    slug: "quicklee",
    title: "From the first enquiry to a paid invoice",
    role: "CEO",
    short: "A workspace for managing leads, sharing files and collecting payments.",
    image: "/work/quicklee.jpg",
    story: [
      "A client asks for the latest file. The project is in one tab, the conversation in another, and the invoice is buried in a third. That everyday handoff is the problem we tackle at Quicklee.",
      "The team starts with a lead, follows the project and prepares GST documents using details already on file. On the other side, a client opens a private link to find files, messages and documents. The team can approve a new device without asking the client to create an account.",
      "An invoice can go out over WhatsApp. Back in the workspace, the team can see which payments are overdue. Lee drafts the follow-up and leaves the final decision to the person who knows the client.",
    ],
  },
  {
    ...brands.gloss,
    slug: "glossline",
    title: "One set of 300 icons, six finishes",
    role: "Icon library creator",
    short:
      "A searchable library for comparing the same icon in glass, line, metal, 3D, glow and pixel styles.",
    image: "/work/gloss.jpg",
    story: [
      "I wanted to compare how the same symbol would feel in different interfaces. A heart in a thin toolbar needs a different treatment from a heart on a glossy player control.",
      "I built GlossLine around a shared set of 300 icons. Each finish has its own constraints. The line version uses a consistent stroke and rounded ends, while the pixel version works within a 20 × 20 grid. Glass adds a frosted layer above a solid shape.",
      "The library puts search and visual previews together. Someone looking for a single symbol can go straight to it, while someone choosing a style can compare entire sets before opening one.",
    ],
  },
  {
    ...brands.univastra,
    slug: "univastra",
    title: "A digital wardrobe for a tailoring studio",
    role: "Website development · Anovas",
    short:
      "A menswear catalogue that leads from browsing garments to visiting the Kurukshetra store.",
    image: "/work/univastra.jpg",
    story: [
      "A first-time visitor might know they need a suit for an event, know the label they want, or simply want to see the tailor’s work. My website project for Univastra gives each visitor a way into the collection.",
      "The wardrobe groups pieces by garment, from casual shirts and denim to blazers and kurta pyjamas. A separate brand list gives shoppers a second route, and the gallery lets them see the studio’s work before a fitting.",
      "The last step happens in person. The visit section brings the map, opening hours and contact details together so a shopper can plan a trip to the studio in Sector 17.",
    ],
  },
  {
    ...brands.innovest,
    slug: "innovest",
    title: "Introducing a second home through its setting",
    role: "Website development · Anovas",
    short:
      "A real estate website that introduces the Swaragya villa community through coastal imagery and daily life.",
    image: "/work/innovest.jpg",
    story: [
      "For Innovest, the website had to introduce both a developer and a particular way of living. The opening view uses coastal footage to place visitors in the landscape before introducing Swaragya.",
      "The page moves from the setting to the developer’s approach to wellness and senior living. A dedicated link lets visitors explore the villa community immediately, while the rest of the page explains the broader portfolio.",
      "Project details, client accounts and an enquiry form give visitors a path from an initial impression to a conversation about a specific property.",
    ],
  },
  {
    ...brands.anovas,
    slug: "anovas",
    title: "The Anovas agency film",
    role: "Founder · Video editor",
    short: "A 40-second motion edit for the homepage of the creative agency I founded.",
    image: "/work/anovas.jpg",
    video: "/work/anovas.mp4",
    story: [
      "I founded Anovas to bring design, development and motion together. For the homepage film, I had about 40 seconds to explain that range to someone landing on the site for the first time.",
      "I opened on a search field and cut to the questions behind it. The type expands to fill the screen, then gives way to cards and a moving cursor. Those changes in scale separate the services without interrupting the sequence.",
      "For the delivery beat, a clock card drifts past a steady line of type. I let the surrounding cards fall out of focus, then cleared the frame for the purple Anovas mark at the end.",
    ],
  },
] as const satisfies readonly Project[];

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
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/anubhav.pro/" },
  { id: "x", label: "X", href: "https://x.com/hereanubhav" },
  { id: "github", label: "GitHub", href: "https://github.com/Anovasfounder" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/yoanubhav/" },
  { id: "discord", label: "Discord", handle: "yo.anubhav" },
] as const;

export const discordCopy = {
  copy: "Copy username",
  copied: "Copied",
  manual: "Select the username to copy it.",
};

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
  story: "Read case study",
  visit: "Visit site",
  films: "Editing",
  cases: "Case studies",
  silent: "Silent preview",
  next: "Next case study",
  back: "All work",
  close: "Close folder",
  count: (n: number) => `${n} ${n === 1 ? "project" : "projects"}`,
};

type Skill = (typeof crafts)[number]["name"];

type Slug = (typeof projects)[number]["slug"];
export const workBySkill: Record<Skill, Partial<Record<Slug, string>>> = {
  Code: {
    glossline: "Search a shared catalogue across six icon styles.",
    univastra: "Browse menswear by category, label or gallery.",
    innovest: "Explore a villa community and enquire about a project.",
  },
  "Product design": {
    quicklee: "Follow a lead through client approval, invoicing and payment.",
    glossline: "Compare finishes before choosing a set.",
  },
  "UI / UX": {
    univastra: "From a digital wardrobe to a fitting in Kurukshetra.",
    innovest: "From the first coastal view to a property enquiry.",
    glossline: "A visual index for a 300-icon collection.",
  },
  Editing: {
    anovas: "Kinetic type, floating cards and a purple logo reveal for the agency homepage.",
  },
  "Creative direction": {
    anovas: "How the film brings web, software and creative services into a single sequence.",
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
  portrait: "/anubhav.jpg",
  role: "Full-stack developer & designer",
  status: "Open for work",
  intro:
    "I founded Anovas, lead Quicklee as CEO and built GlossLine. I also edit films for the web.",
  work: "View work",

  covers: [
    { image: hanami, label: "Show hillside" },
    { image: sky, label: "Show blue sky" },
    { image: train, label: "Show train window" },
  ],
};

export const mockups = {
  quicklee: {
    title: "Client workspace",
    sections: ["Projects", "Clients", "Invoices"],
    folders: ["Files", "Proposals", "Invoices"],
    status: "Payment received",
  },
  glossline: {
    title: "GlossLine",
    subtitle: "300 icons · 6 finishes",
    search: "Search icons",
  },
  univastra: {
    title: "The wardrobe",
    category: "Bespoke tailoring",
    location: "Kurukshetra, India",
    label: "Univastra",
    pieces: [
      { name: "Blazers", image: "/work/details/blazer.jpg" },
      { name: "Jackets", image: "/work/details/jacket.jpg" },
    ],
  },
  innovest: {
    address: "innovest.in",
    title: "Second homes",
    category: "Wellness living",
    image: "/work/details/villa.jpg",
    action: "Explore properties",
  },
};

export const playground = {
  label: "Playground",
  title: "Build a tiny app.",
  accent: "Just for fun.",
  intro: "Tap the coloured words to change the brief. Try your creation on the phone.",
  sentence: ["Make a", "with a", "finish. On tap, send up", "."],
  change: ["Change app", "Change finish", "Change effect"],
  apps: [
    { id: "dice", name: "dice roller", action: "Roll the dice" },
    { id: "coin", name: "coin flipper", action: "Flip the coin" },
    { id: "counter", name: "tap counter", action: "Add one" },
  ],
  finishes: ["glass", "pixel", "candy"],
  effects: ["stars", "hearts", "bubbles"],
  coin: ["Heads", "Tails"],
  shuffle: "Surprise me",
  reset: "Reset",
  time: "9:41",
  sticker: "TAP ME",
  roll: (n: number) => `Rolled ${n}`,
} as const;

export const meeting = {
  title: "Book a 15-minute meeting",
  note: "Pick a time in your time zone. I’ll confirm by email.",
  choose: "Propose a time",
  date: "Preferred date and time",
  submit: "Open email request",
  invalid: "Please choose a future time.",
  subject: "15-minute meeting request",
  message: (local: string, india: string) =>
    `Hi Anubhav,\n\nAre you available for a 15-minute meeting on ${local}${local === india ? "" : ` (${india} in India)`}? Please confirm or suggest another time.\n\nI’d like to discuss: `,
  contact: "Get in touch",
  intro: "Send a short message or suggest a time to meet.",
};
