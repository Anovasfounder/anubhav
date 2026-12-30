// Everything on the site is edited from this one file.
// Lines marked PLACEHOLDER are waiting for your real details.

export const me = {
  name: "Anubhav",
  wordmark: "anubhav", // PLACEHOLDER: your wordmark
  email: "", // PLACEHOLDER: public email for the "send" button
  bookingUrl: "", // PLACEHOLDER: Cal.com / Calendly link
  resumeUrl: "",
};

export const socials = [
  { name: "GitHub", short: "gh", url: "" },
  { name: "LinkedIn", short: "in", url: "" },
  { name: "X", short: "x", url: "" },
  { name: "Instagram", short: "ig", url: "" },
  { name: "YouTube", short: "yt", url: "" },
];

export type Skill = { id: string; name: string; tone: string; story: string; bits: string[] };

export const skills: Skill[] = [
  { id: "product", name: "Product design", tone: "#ff5a36",
    story: "I start with the person holding the phone, then work backwards until the idea is small enough to ship.",
    bits: ["User flows", "Wireframes", "Prototypes", "Scoping a first version"] },
  { id: "uiux", name: "UI and UX", tone: "#0a84ff",
    story: "Quiet screens, honest spacing, and one obvious thing to do next.",
    bits: ["Interface design", "Design systems", "Motion", "Mobile first"] },
  { id: "web", name: "Websites", tone: "#34c759",
    story: "From a blank file to a live link, fast on a cheap phone and sharp on a big screen.",
    bits: ["Landing pages", "Web apps", "Next.js", "Deployment"] },
  { id: "apps", name: "Apps and software", tone: "#af52de",
    story: "With AI in the loop, the gap between an idea and a working build is very small.",
    bits: ["Mobile apps", "Internal tools", "AI features", "Automation"] },
  { id: "edit", name: "Editing", tone: "#ff9f0a",
    story: "Cutting until only the part that makes you feel something is left.",
    bits: ["Short form", "Product demos", "Sound", "Pacing"] },
  { id: "creative", name: "Creative direction", tone: "#ff2d55",
    story: "Taste is mostly deciding what to leave out.",
    bits: ["Visual identity", "Art direction", "Copy", "Story"] },
];

export type Project = {
  slug: string; company: string; title: string; line: string;
  length: string; art: "sage" | "sky" | "dusk" | "paper";
  thumb?: string; // e.g. "/work/name.webp"
  demo?: string;  // e.g. "/work/name.mp4", plays on hover
  logo?: string;  // e.g. "/work/name-logo.svg"
};

export const projects: Project[] = [ // PLACEHOLDER: your real work
  { slug: "one", company: "Company one", title: "A booking app, designed and built", line: "One line about what changed for them.", length: "0:24", art: "sage" },
  { slug: "two", company: "Company two", title: "A new website for a studio", line: "One line about what changed for them.", length: "0:18", art: "sky" },
  { slug: "three", company: "Company three", title: "Product design for an early startup", line: "One line about what changed for them.", length: "0:41", art: "dusk" },
  { slug: "four", company: "Company four", title: "A launch film and landing page", line: "One line about what changed for them.", length: "0:32", art: "paper" },
];

export const songs = [ // PLACEHOLDER: the songs you keep on rewind
  { title: "Your first song", artist: "Artist", note: "Why you keep rewinding it.", color: "#ff6b4a", url: "" },
  { title: "Your second song", artist: "Artist", note: "The one for late night builds.", color: "#0a84ff", url: "" },
  { title: "Your third song", artist: "Artist", note: "The one that sounds like home.", color: "#f2b705", url: "" },
  { title: "Your fourth song", artist: "Artist", note: "The one nobody else gets.", color: "#3f8f5b", url: "" },
];

export const books = [ // PLACEHOLDER: books you have read
  { title: "Book one", author: "Author", note: "What stayed with you.", color: "#b5452f", h: 248, w: 46 },
  { title: "Book two", author: "Author", note: "A line you still repeat.", color: "#1f4e79", h: 222, w: 38 },
  { title: "Book three", author: "Author", note: "Why you would lend it.", color: "#d9b44a", h: 262, w: 54 },
  { title: "Book four", author: "Author", note: "What it changed.", color: "#2f5d46", h: 232, w: 42 },
  { title: "Book five", author: "Author", note: "When you read it.", color: "#e8dfcc", h: 254, w: 50 },
  { title: "Book six", author: "Author", note: "Who told you about it.", color: "#4a3b63", h: 214, w: 36 },
];
