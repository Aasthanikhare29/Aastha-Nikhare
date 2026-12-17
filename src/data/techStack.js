import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFigma,
  SiGit,
  SiVite,
  SiVercel,
} from "../components/icons/SiteIcons";
import { VscVscode } from "../components/icons/SiteIcons";
import { Claude, Google, OpenAI, Slack } from "../components/icons/SiteIcons";
import { createBrandTile } from "../components/icons/IllustratedIcon";
import { FiGithub, Code, Layers, Layout, Lightbulb, MessageCircle, Monitor, MousePointerClick, Palette, Puzzle, RotateCcw, Sparkles, Star, Terminal, Wrench } from "../components/icons/GeometricIcons";

export const DOCK_TOOLS = ["Claude", "Slack", "Codex", "Google AI Studio", "Gemini", "OpenCode"];

function brand(Logo, color) {
  return { Icon: createBrandTile(Logo, color), color };
}

export const TECH_LIBRARY = {
  html5: brand(SiHtml5, "var(--palette-tech-html5)"),
  css3: brand(SiCss, "var(--palette-tech-css3)"),
  javascript: brand(SiJavascript, "var(--palette-tech-javascript)"),
  react: brand(SiReact, "var(--palette-tech-react)"),
  "next.js": brand(SiNextdotjs, "var(--palette-white)"),
  "tailwind css": brand(SiTailwindcss, "var(--palette-tech-tailwind-css)"),
  figma: brand(SiFigma, "var(--palette-tech-figma)"),
  git: brand(SiGit, "var(--palette-tech-git)"),
  github: { Icon: FiGithub, color: "var(--text)" },
  "vs code": brand(VscVscode, "var(--palette-tech-vs-code)"),
  vite: brand(SiVite, "var(--palette-tech-vite)"),
  vercel: brand(SiVercel, "var(--palette-white)"),
  claude: brand(Claude, "var(--palette-tech-claude)"),
  slack: brand(Slack, "var(--palette-tech-slack)"),
  codex: brand(OpenAI, "var(--palette-tech-codex)"),
  "google ai studio": brand(Google, "var(--palette-tech-google-ai-studio)"),
  gemini: { Icon: Star, color: "var(--palette-tech-gemini)" },
  opencode: { Icon: Terminal, color: "var(--text)" },
  wireframing: { Icon: Layout, color: "var(--palette-tech-wireframing)" },
  prototyping: { Icon: MousePointerClick, color: "var(--palette-tech-prototyping)" },
  "responsive ui": { Icon: Monitor, color: "var(--palette-blue)" },
  "design systems": { Icon: Layers, color: "var(--palette-tech-design-systems)" },
  communication: { Icon: MessageCircle, color: "var(--palette-green)" },
  creativity: { Icon: Lightbulb, color: "var(--palette-yellow)" },
  "problem solving": { Icon: Puzzle, color: "var(--palette-rose)" },
  adaptability: { Icon: RotateCcw, color: "var(--palette-blue)" },
};

const TECH_ALIASES = {
  html: "html5",
  css: "css3",
  js: "javascript",
  nextjs: "next.js",
  tailwindcss: "tailwind css",
  vscode: "vs code",
  "claude code": "claude",
  "open code": "opencode",
};

export function getTechKey(name) {
  const normalized = name.trim().toLowerCase();
  return Object.hasOwn(TECH_ALIASES, normalized) ? TECH_ALIASES[normalized] : normalized;
}

export const CATEGORY_META = {
  Frontend: { accent: "var(--blue)", edge: "var(--palette-blue)", icon: Code },
  "UI/UX": { accent: "var(--pink)", edge: "var(--palette-rose)", icon: Palette },
  Design: { accent: "var(--pink)", edge: "var(--palette-rose)", icon: Palette },
  Tools: { accent: "var(--mint)", edge: "var(--palette-green)", icon: Wrench },
  "AI & Tools": { accent: "var(--lavender)", edge: "var(--palette-lilac)", icon: Terminal },
  "Soft Skills": { accent: "var(--lavender)", edge: "var(--palette-lilac)", icon: Lightbulb },
  Other: { accent: "var(--peach)", edge: "var(--palette-peach)", icon: Sparkles },
};

export function getCategoryMeta(category) {
  return CATEGORY_META[category] || CATEGORY_META.Other;
}

export function resolveTechMeta(name, category) {
  const key = getTechKey(name);
  return Object.hasOwn(TECH_LIBRARY, key) ? TECH_LIBRARY[key] : { color: getCategoryMeta(category).edge };
}
