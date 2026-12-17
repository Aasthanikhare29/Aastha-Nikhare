/* oxlint-disable react/only-export-components -- This file describes the demos; it isn't hot-reloaded as a component. */
import { useState } from "react";
import { ArrowRight, Code, FiGithub, Heart, Lightbulb, Mail, Menu, Search, X } from "../../components/icons/GeometricIcons";
import Alert from "../../components/ui/Alert";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Checkbox from "../../components/ui/Checkbox";
import Divider from "../../components/ui/Divider";
import EmptyState from "../../components/ui/EmptyState";
import IconButton from "../../components/ui/IconButton";
import Input from "../../components/ui/Input";
import { DotsLoader, LumaSpin, SkeletonCard, Spinner } from "../../components/ui/Loader";
import Modal from "../../components/ui/Modal";
import Radio from "../../components/ui/Radio";
import SectionTitle from "../../components/ui/SectionTitle";
import Select from "../../components/ui/Select";
import Textarea from "../../components/ui/Textarea";
import Toggle from "../../components/ui/Toggle";
import Tooltip from "../../components/ui/Tooltip";
import BlogCard from "../../components/cards/BlogCard";
import ExperienceCard from "../../components/cards/ExperienceCard";
import ProcessCard from "../../components/cards/ProcessCard";
import ProjectCard from "../../components/cards/ProjectCard";
import SkillCard from "../../components/cards/SkillCard";
import StatCard from "../../components/cards/StatCard";
import TestimonialCard from "../../components/cards/TestimonialCard";
import { MinimalHero, PageHero, PortfolioHero, SplitHero } from "../../components/sections/HeroVariants";
import { ColorSheet, IconSheet, MotionSheet, RadiusSheet, ShadowSheet, SpacingSheet, TypeSheet } from "./sheets";

const ui = (name) => `./components/ui/${name}.jsx`;
const card = (name) => `./components/cards/${name}.jsx`;
const icons = "./components/icons/GeometricIcons.jsx";
const heroes = "./components/sections/HeroVariants.jsx";

// Controls. `fallback` is the component's own default, so the generated code leaves it out.
const pick = (about, options, value = options[0], fallback = options[0]) => ({ kind: "pick", about, options, value, fallback });
const text = (about, value, fallback = "") => ({ kind: "text", about, value, fallback });
const flag = (about, value = false, fallback = false) => ({ kind: "flag", about, value, fallback });

const tones = ["lavender", "pink", "peach", "mint", "blue", "yellow", "coral", "dark"];
const roles = [{ value: "dev", label: "Developer" }, { value: "design", label: "Designer" }];

const sampleProject = {
  id: "sample", title: "Sample dashboard", category: "Web app", year: "2026",
  description: "Bookings, payments and messages in one place.",
  coverImage: "/project-covers/meeticulous-dashboard.png", technologies: ["React", "JavaScript", "CSS"],
};
const sampleBlog = {
  title: "Building accessible React components", category: "Accessibility", date: "March 15, 2026", readingTime: "5",
  excerpt: "How to make interface parts that work with a keyboard and a screen reader.",
  coverImage: "/project-covers/timewheel.png",
};

function ModalDemo({ title, size }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Open the dialog</Button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={title} size={size}
        actions={<Button size="small" onClick={() => setOpen(false)}>Done</Button>}>
        <p>Press Escape, use the close button, or click outside to dismiss it.</p>
      </Modal>
    </>
  );
}

function AlertDemo({ message, closable, ...props }) {
  const [closed, setClosed] = useState(false);
  if (closed && closable) return <Button variant="outline" size="small" onClick={() => setClosed(false)}>Show the alert again</Button>;
  return <Alert {...props} closable={closable} onClose={() => setClosed(true)}>{message}</Alert>;
}

const loaders = { Spinner, DotsLoader, LumaSpin, SkeletonCard };
const heroTypes = { PortfolioHero, PageHero, SplitHero, MinimalHero };

/*
 * Each entry: controls become props, `render` draws it, and `fixed` lists attributes
 * that are always in the code. `variants` names the control shown as a row of options.
 * `wide` demos get the phone, tablet and full-width switch.
 */
export const groups = [
  {
    title: "Controls",
    items: [
      {
        id: "buttons", tag: "Button", about: "The site’s button. Hover or press it to see the selection highlight.",
        imports: { [ui("Button")]: "Button" }, variants: "variant",
        controls: {
          children: text("The label", "View projects"),
          variant: pick("How much attention it asks for", ["primary", "secondary", "outline", "ghost", "softPink", "softMint", "softLavender", "dark", "danger", "textLink"]),
          size: pick("Height and text size", ["small", "medium", "large"], "medium", "medium"),
          loading: flag("Shows a spinner and blocks clicks"),
          disabled: flag("Turns the button off"),
        },
        also: "iconLeft, iconRight, onClick and type",
        render: (props) => <Button {...props} />,
      },
      {
        id: "icon-buttons", tag: "IconButton", about: "For actions an icon explains on its own. The label is read by screen readers.",
        imports: { [ui("IconButton")]: "IconButton", [icons]: "{ FiGithub }" }, variants: "variant",
        controls: {
          label: text("Spoken name", "GitHub"),
          variant: pick("Style", ["default", "soft", "outline", "ghost", "dark", "pink", "mint"]),
          size: pick("36, 44 or 52 pixels", ["small", "medium", "large"], "medium", "medium"),
        },
        fixed: ["icon={<FiGithub size={18} />}"], also: "href, target and onClick",
        render: (props) => <IconButton icon={<FiGithub size={18} />} {...props} />,
        tile: () => [FiGithub, Mail, Search, Menu, X].map((Icon, index) => (
          <IconButton key={index} icon={<Icon size={18} />} label="" variant={["default", "soft", "outline", "dark", "mint"][index]} />
        )),
      },
      {
        id: "badges", tag: "Badge", about: "A small label for a status, category or tag.",
        imports: { [ui("Badge")]: "Badge" }, variants: "color",
        controls: {
          children: text("The label", "Available"),
          variant: pick("Filled, tinted or outlined", ["soft", "solid", "outline"]),
          color: pick("Tone", tones),
          size: pick("Text size", ["small", "medium", "large"], "medium", "medium"),
          dot: flag("Adds a status dot", true),
        },
        also: "icon",
        render: (props) => <Badge {...props} />,
        tile: () => <><Badge color="blue">React</Badge><Badge color="mint" dot>Available</Badge><Badge variant="outline" color="yellow">In progress</Badge></>,
      },
      {
        id: "input", tag: "Input", about: "A text field with its label, hint and error in one part.", wide: true,
        imports: { [ui("Input")]: "Input" },
        controls: {
          label: text("Visible label", "Email"),
          placeholder: text("Example value", "hello@example.com"),
          helperText: text("Hint under the field", "I’ll never share your email."),
          error: text("Replaces the hint when set", ""),
          required: flag("Marks the field"),
          disabled: flag("Turns the field off"),
        },
        also: "type, value, onChange and icon",
        render: ({ error, ...props }) => <Input id="demo-input" error={error || undefined} {...props} />,
      },
      {
        id: "textarea", tag: "Textarea", about: "For longer answers, with an optional character count.", wide: true,
        imports: { react: "{ useState }", [ui("Textarea")]: "Textarea" }, state: ['const [message, setMessage] = useState("");'],
        controls: {
          label: text("Visible label", "Message"),
          placeholder: text("Example value", "Tell me about your project"),
          helperText: text("Hint under the field", "A few lines is plenty."),
          disabled: flag("Turns the field off"),
        },
        fixed: ["maxLength={200}", "value={message}", "onChange={(event) => setMessage(event.target.value)}"], also: "rows, error and required",
        start: { value: "" },
        render: (props, set) => <Textarea id="demo-textarea" maxLength={200} {...props} onChange={(event) => set("value", event.target.value)} />,
      },
      {
        id: "select", tag: "Select", about: "The browser’s own select, styled to match the other fields.", wide: true,
        imports: { [ui("Select")]: "Select" },
        controls: {
          label: text("Visible label", "Role"),
          placeholder: text("First option", "Select your role"),
          helperText: text("Hint under the field", ""),
          error: text("Replaces the hint when set", ""),
          disabled: flag("Turns the field off"),
        },
        fixed: ['defaultValue=""', `options={${JSON.stringify(roles)}}`], also: "value, onChange and required",
        render: ({ error, ...props }) => <Select id="demo-select" defaultValue="" options={roles} error={error || undefined} {...props} />,
      },
      {
        id: "checkbox", tag: "Checkbox", about: "For choices that can be on together.",
        imports: { react: "{ useState }", [ui("Checkbox")]: "Checkbox" }, state: ["const [checked, setChecked] = useState(true);"],
        controls: { label: text("Visible label", "Send me a copy"), disabled: flag("Turns it off") },
        fixed: ["checked={checked}", "onChange={() => setChecked(!checked)}"], start: { checked: true },
        render: (props, set) => <Checkbox id="demo-checkbox" {...props} onChange={() => set("checked", !props.checked)} />,
      },
      {
        id: "radio", tag: "Radio", about: "For picking one option from a short list.",
        imports: { react: "{ useState }", [ui("Radio")]: "Radio" }, state: ['const [plan, setPlan] = useState("free");'],
        controls: { disabled: flag("Turns both options off") }, start: { plan: "free" },
        code: ({ disabled }) => ["Free", "Pro"].map((label) =>
          `<Radio name="plan" label="${label}" value="${label.toLowerCase()}"${disabled ? " disabled" : ""}\n  checked={plan === "${label.toLowerCase()}"} onChange={() => setPlan("${label.toLowerCase()}")} />`).join("\n"),
        render: ({ plan, disabled }, set) => ["Free", "Pro"].map((label) => (
          <Radio key={label} name="demo-plan" label={label} value={label.toLowerCase()} disabled={disabled}
            checked={plan === label.toLowerCase()} onChange={() => set("plan", label.toLowerCase())} />
        )),
      },
      {
        id: "toggle", tag: "Toggle", about: "A switch for settings that apply straight away.",
        imports: { react: "{ useState }", [ui("Toggle")]: "Toggle" }, state: ["const [checked, setChecked] = useState(true);"],
        controls: { label: text("Visible label", "Notifications"), disabled: flag("Turns it off") },
        fixed: ["checked={checked}", "onChange={() => setChecked(!checked)}"], start: { checked: true },
        render: (props, set) => <Toggle id="demo-toggle" {...props} onChange={() => set("checked", !props.checked)} />,
      },
      {
        id: "avatars", tag: "Avatar", about: "A person’s photo, or their initials when there isn’t one.",
        imports: { [ui("Avatar")]: "Avatar" }, variants: "size",
        controls: {
          name: text("Used for the initials", "Aastha Nikhare"),
          size: pick("Width", ["small", "medium", "large", "xl"], "large", "medium"),
          status: pick("Availability", ["none", "online", "away", "busy", "offline"], "online"),
          border: flag("Adds an outline"),
        },
        also: "src and alt. AvatarGroup stacks several",
        render: ({ status, ...props }) => <Avatar {...props} status={status === "none" ? undefined : status} />,
      },
      {
        id: "tooltips", tag: "Tooltip", about: "A short hint on hover or keyboard focus.",
        imports: { [ui("Tooltip")]: "Tooltip", [ui("Button")]: "Button" },
        controls: {
          content: text("The hint", "Opens in a new tab"),
          position: pick("Side it appears on", ["top", "right", "bottom", "left"]),
        },
        inner: '<Button variant="outline">Hover me</Button>',
        render: (props) => <Tooltip {...props}><Button variant="outline">Hover me</Button></Tooltip>,
      },
    ],
  },
  {
    title: "Feedback",
    items: [
      {
        id: "alerts", tag: "Alert", about: "Tells people what happened and what to do next.", wide: true,
        imports: { [ui("Alert")]: "Alert" }, variants: "type",
        controls: {
          type: pick("Tone and icon", ["success", "error", "warning", "info"], "success", "info"),
          title: text("First line", "Message sent"),
          children: text("Details", "I’ll reply within two days."),
          closable: flag("Adds a close button"),
        },
        also: "onClose",
        render: ({ children, ...props }) => <AlertDemo key={String(props.closable)} message={children} {...props} />,
      },
      {
        id: "modals", tag: "Modal", about: "A dialog over the page. Escape closes it.",
        imports: { react: "{ useState }", [ui("Modal")]: "Modal", [ui("Button")]: "Button" }, state: ["const [open, setOpen] = useState(false);"],
        controls: {
          title: text("Heading", "Message sent"),
          size: pick("Width", ["small", "medium", "large"], "medium", "medium"),
        },
        also: "description and actions",
        code: ({ title, size }) => `<Button variant="outline" onClick={() => setOpen(true)}>Open the dialog</Button>\n<Modal isOpen={open} onClose={() => setOpen(false)} title=${JSON.stringify(title)}${size === "medium" ? "" : ` size="${size}"`}>\n  <p>Press Escape to dismiss it.</p>\n</Modal>`,
        render: (props) => <ModalDemo {...props} />,
      },
      {
        id: "loaders", tag: "Loader", about: "Four ways to show that something is on its way.",
        imports: { [ui("Loader")]: "{ Spinner, DotsLoader, LumaSpin, SkeletonCard }" }, variants: "type",
        controls: { type: pick("Which loader", Object.keys(loaders)) },
        code: ({ type }) => `<${type}${type === "Spinner" ? " size={32}" : type === "LumaSpin" ? " size={56}" : ""} />`,
        render: ({ type }) => {
          const Loader = loaders[type];
          return type === "SkeletonCard" ? <div style={{ width: 240 }}><Loader /></div> : <Loader size={type === "LumaSpin" ? 56 : 32} />;
        },
        tile: () => <><Spinner size={30} /><LumaSpin size={48} /><DotsLoader /></>,
      },
      {
        id: "empty-states", tag: "EmptyState", about: "What to show when there’s nothing to show, and how to move on.", wide: true, zoom: 0.54,
        imports: { [ui("EmptyState")]: "EmptyState", [icons]: "{ Search }" },
        controls: {
          title: text("Heading", "No projects match"),
          description: text("What to try", "Use a shorter word, or clear the search."),
          action: flag("Shows a button", true),
          actionLabel: text("Button label", "Clear search"),
        },
        fixed: ["icon={<Search size={28} />}"], also: "onAction",
        render: (props) => <EmptyState icon={<Search size={28} />} {...props} />,
      },
    ],
  },
  {
    title: "Content",
    items: [
      {
        id: "project-card", tag: "ProjectCard", about: "Links to a case study. The whole card is clickable.", wide: true, zoom: 0.55, tileWidth: 320, maxWidth: 400,
        imports: { "react-router-dom": "{ BrowserRouter }", [card("ProjectCard")]: "ProjectCard" },
        controls: { compact: flag("Hides the description") },
        code: ({ compact }) => `<BrowserRouter>\n  <ProjectCard project={${JSON.stringify(sampleProject, null, 2).replaceAll("\n", "\n  ")}}${compact ? " compact" : ""} />\n</BrowserRouter>`,
        render: (props) => <ProjectCard project={sampleProject} {...props} />,
      },
      {
        id: "blog-card", tag: "BlogCard", about: "A preview of a blog post.", wide: true, zoom: 0.5, tileWidth: 320, maxWidth: 400,
        imports: { [card("BlogCard")]: "BlogCard" },
        controls: { compact: flag("Hides the excerpt") },
        code: ({ compact }) => `<BlogCard blog={${JSON.stringify(sampleBlog, null, 2)}}${compact ? " compact" : ""} />`,
        render: (props) => <BlogCard blog={sampleBlog} {...props} />,
      },
      {
        id: "skill-card", tag: "SkillCard", about: "A group of skills and the tools behind them.", wide: true, zoom: 0.6, tileWidth: 280, maxWidth: 360,
        imports: { [card("SkillCard")]: "SkillCard", [icons]: "{ Code }" },
        controls: { title: text("Heading", "Frontend development"), compact: flag("Tighter spacing") },
        fixed: ["icon={Code}", 'skills={["React", "JavaScript", "CSS"]}', 'tools={["VS Code", "Figma"]}'],
        render: (props) => <SkillCard icon={Code} skills={["React", "JavaScript", "CSS"]} tools={["VS Code", "Figma"]} {...props} />,
      },
      {
        id: "experience-card", tag: "ExperienceCard", about: "One role in a work history.", wide: true, zoom: 0.65, tileWidth: 340, maxWidth: 560,
        imports: { [card("ExperienceCard")]: "ExperienceCard" },
        controls: {
          role: text("Job title", "Frontend Developer"), company: text("Employer", "Example Studio"), date: text("Dates", "2024 to now"),
          description: text("What you did", "Built responsive interfaces with React."), compact: flag("Tighter spacing"),
        },
        fixed: ['technologies={["React", "CSS"]}'],
        render: (props) => <ExperienceCard technologies={["React", "CSS"]} {...props} />,
      },
      {
        id: "testimonial-card", tag: "TestimonialCard", about: "A quote and who said it.", wide: true, zoom: 0.65, tileWidth: 320, maxWidth: 480,
        imports: { [card("TestimonialCard")]: "TestimonialCard" },
        controls: {
          quote: text("Their words", "Clear, quick and easy to work with."), name: text("Person", "Sample Person"),
          role: text("Job title", "Product Manager"), company: text("Employer", "Example Studio"), compact: flag("Tighter spacing"),
        },
        also: "avatar",
        render: (props) => <TestimonialCard {...props} />,
      },
      {
        id: "process-card", tag: "ProcessCard", about: "One step in a process.", wide: true, zoom: 0.7, tileWidth: 280, maxWidth: 360,
        imports: { [card("ProcessCard")]: "ProcessCard", [icons]: "{ Lightbulb }" },
        controls: {
          title: text("Heading", "Discover"), description: text("What happens", "Understand the problem and who has it."), compact: flag("Tighter spacing"),
        },
        fixed: ["step={1}", "icon={Lightbulb}"],
        render: (props) => <ProcessCard step={1} icon={Lightbulb} {...props} />,
      },
      {
        id: "stat-card", tag: "StatCard", about: "One number and what it counts.", zoom: 0.85,
        imports: { [card("StatCard")]: "StatCard" },
        controls: { number: text("The figure", "44px"), label: text("What it is", "Touch target"), description: text("Context", "Smallest button height") },
        render: (props) => <StatCard {...props} />,
      },
      {
        id: "cards", tag: "Card", about: "A plain container to put anything in.", wide: true, zoom: 0.9, tileWidth: 240, maxWidth: 480,
        imports: { [ui("Card")]: "Card" }, variants: "background",
        controls: {
          children: text("Content", "Anything can go in here."),
          background: pick("Tint", ["default", "cream", "lavender", "pink", "mint"], "lavender", "default"),
          padding: pick("Inner space", ["default", "none", "small", "large"], "small", "default"),
          hover: flag("Lifts on hover", true, true),
          border: flag("Shows the outline", true, true),
        },
        render: (props) => <Card {...props} />,
      },
      {
        id: "section-titles", tag: "SectionTitle", about: "A heading with an optional line above and below.", wide: true, zoom: 0.5, tileWidth: 460,
        imports: { [ui("SectionTitle")]: "SectionTitle" },
        controls: {
          title: text("Heading", "Projects I’m proud of"), eyebrow: text("Line above", ""),
          description: text("Line below", "Interfaces I designed and built."), align: pick("Alignment", ["left", "center", "right"]),
        },
        also: "action",
        render: (props) => <SectionTitle {...props} />,
      },
      {
        id: "hero-sections", tag: "Hero", about: "Four ways to open a page.", wide: true, zoom: 0.26, tileWidth: 1000, flush: true,
        imports: { [heroes]: "{ PortfolioHero, PageHero, SplitHero, MinimalHero }", [icons]: "{ Heart }" }, variants: "type",
        controls: {
          type: pick("Layout", Object.keys(heroTypes), "MinimalHero"),
          title: text("Heading", "Thoughtful design, purposeful code."),
          description: text("Line below", "Interfaces that are clear and quick to use."),
        },
        code: ({ type, title, description }) => `<${type}\n  title=${JSON.stringify(title)}\n  description=${JSON.stringify(description)}${type === "PageHero" ? "\n  icon={Heart}" : ""}\n/>`,
        render: ({ type, ...props }) => {
          const Hero = heroTypes[type];
          return <Hero key={type} icon={Heart} image="/project-covers/timewheel.png" {...props} />;
        },
      },
      {
        id: "divider", tag: "Divider", about: "A line between two parts of a page.", wide: true, tileWidth: 220,
        imports: { [ui("Divider")]: "Divider" },
        controls: { text: text("Label on the line", "or") },
        also: "emoji",
        render: (props) => <Divider {...props} />,
      },
    ],
  },
  {
    title: "Foundations",
    items: [
      { id: "colors", name: "Colors", about: "Every color role, in the theme you’re using now. Click one to copy its value.", Sheet: ColorSheet,
        tile: () => ["--accent-fill", "--lavender-deep", "--violet", "--color-success", "--color-info", "--color-error"].map((token) => (
          <span key={token} style={{ width: 30, height: 64, background: `var(${token})` }} />
        )) },
      { id: "typography", name: "Type", about: "Geist Mono for headings and code, Geist for reading. Type your own words to try them.", Sheet: TypeSheet,
        tile: () => <><span style={{ font: "600 3.5rem/1 var(--font-heading)" }}>Ag</span><span style={{ font: "400 3.5rem/1 var(--font-body)" }}>Ag</span></> },
      { id: "spacing", name: "Spacing", about: "One scale for every gap and margin.", Sheet: SpacingSheet,
        tile: () => [8, 16, 24, 32, 48].map((size) => <span key={size} style={{ width: size, height: size, background: "var(--lavender-deep)" }} />) },
      { id: "border-radius", name: "Corners", about: "Nearly square, so parts look precise.", Sheet: RadiusSheet,
        tile: () => ["--radius-sm", "--radius-xl"].map((token) => (
          <span key={token} style={{ width: 64, height: 64, border: "2px solid var(--lavender-deep)", borderRadius: `var(${token})` }} />
        )) },
      { id: "shadows", name: "Shadows", about: "Four heights. They show best in the light theme.", Sheet: ShadowSheet,
        tile: () => <span style={{ width: 110, height: 70, background: "var(--surface)", border: "1px solid var(--line)", boxShadow: "var(--shadow-hover)" }} /> },
      { id: "icons", name: "Icons", about: "Search by name, then click an icon to copy its code.", Sheet: IconSheet,
        tile: () => [Heart, Code, Lightbulb, Mail, ArrowRight].map((Icon, index) => <Icon key={index} size={30} />) },
      { id: "animations", name: "Motion", about: "Click one to play it.", Sheet: MotionSheet,
        tile: () => [0.2, 0.45, 1].map((opacity, index) => (
          <span key={opacity} style={{ width: 34, height: 34, background: "var(--lavender-deep)", opacity, marginTop: 24 - index * 12 }} />
        )) },
    ],
  },
];

export const entries = groups.flatMap(({ title, items }) => items.map((item) => ({ ...item, group: title })));
export const labelOf = (entry) => entry.name ?? entry.tag;

export function startingProps(entry) {
  const props = Object.fromEntries(Object.entries(entry.controls ?? {}).map(([name, control]) => [name, control.value]));
  return { ...entry.start, ...props };
}

function attribute(name, value) {
  if (value === true) return name;
  if (typeof value === "string" && !/["\\\n]/.test(value)) return `${name}="${value}"`;
  return `${name}={${JSON.stringify(value)}}`;
}

// The shortest code that gives what's on screen.
export function usageCode(entry, props) {
  if (entry.code) return entry.code(props);
  const attributes = Object.entries(entry.controls)
    .filter(([name, control]) => name !== "children" && props[name] !== control.fallback)
    .map(([name]) => attribute(name, props[name]))
    .concat(entry.fixed ?? []);
  const inner = entry.inner ?? (props.children && (/[{}<>]/.test(props.children) ? `{${JSON.stringify(props.children)}}` : props.children));
  const line = attributes.map((item) => ` ${item}`).join("");
  const open = line.length > 62 ? `<${entry.tag}\n${attributes.map((item) => `  ${item}`).join("\n")}\n` : `<${entry.tag}${line}`;
  if (!inner) return `${open}${open.endsWith("\n") ? "" : " "}/>`;
  return entry.inner ? `${open}>\n  ${inner}\n</${entry.tag}>` : `${open}>${inner}</${entry.tag}>`;
}
