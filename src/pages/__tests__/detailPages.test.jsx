import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import PostContent from "../../components/challenges/PostContent";
import ChallengeDetails from "../ChallengeDetails";
import ProjectDetailPage from "../ProjectDetailPage";
import { publicPostService, publicProjectService } from "../../admin/services/adminDataService";

const projects = [
  { id: 1, slug: "first", title: "First", description: "One" },
  {
    id: 2, slug: "second", title: "Second", shortSummary: "Short", description: "Long",
    technologies: ["React"], features: ["Books a table"], liveUrl: "https://www.example.com/", githubUrl: "#",
    coverImage: "/covers/home.png", galleryImages: ["/covers/menu.png"],
  },
  { id: 3, slug: "third", title: "Third", description: "Three" },
  {
    id: 4, slug: "detailed", title: "Detailed", description: "Four", team: "Two developers", pullRequests: "9 merged",
    challenges: "It was slow", solutions: "Made it fast", solved: [{ problem: "It broke", fix: "Mended it" }],
    timeline: [{ date: "Aug 2026", text: "Began" }, { date: "Oct 2026", text: "Finished" }],
  },
];

function openProject(id) {
  vi.spyOn(publicProjectService, "getAll").mockReturnValue(projects);
  vi.spyOn(publicProjectService, "getById").mockImplementation((slug) => projects.find((p) => p.slug === slug) || null);
  render(
    <MemoryRouter initialEntries={[`/projects/${id}`]}>
      <Routes><Route path="/projects/:id" element={<ProjectDetailPage />} /></Routes>
    </MemoryRouter>
  );
}

afterEach(() => vi.restoreAllMocks());

describe("ProjectDetailPage", () => {
  it("shows the project, its real links and the projects beside it", () => {
    openProject("second");
    expect(screen.getByRole("heading", { level: 1, name: "Second" })).toBeInTheDocument();
    expect(screen.getByText("Books a table")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Visit the site/ })).toHaveAttribute("href", "https://www.example.com/");
    expect(screen.queryByRole("link", { name: /Read the code/ })).not.toBeInTheDocument();

    const nav = screen.getByRole("navigation", { name: "More projects" });
    expect(within(nav).getByRole("link", { name: /First/ })).toHaveAttribute("href", "/projects/first");
    expect(within(nav).getByRole("link", { name: /Third/ })).toHaveAttribute("href", "/projects/third");
  });

  it("shows only the facts a project has", () => {
    openProject("detailed");
    expect(screen.getByText("Aug 2026 to Oct 2026")).toBeInTheDocument();
    expect(screen.getByText("9 merged pull requests")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Team" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Role" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Tools" })).not.toBeInTheDocument();
    for (const text of ["It was slow", "Made it fast", "It broke", "Mended it"]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
  });

  it("switches screenshots from their file tabs", () => {
    openProject("second");
    expect(screen.getByRole("img", { name: /screenshot/ })).toHaveAttribute("src", "/covers/home.png");
    fireEvent.click(screen.getByRole("button", { name: "menu.png" }));
    expect(screen.getByRole("img", { name: /screenshot/ })).toHaveAttribute("src", "/covers/menu.png");
  });

  it("says when a project doesn't exist", () => {
    openProject("missing");
    expect(screen.getByRole("heading", { name: "Project not found" })).toBeInTheDocument();
  });
});

describe("PostContent", () => {
  it("turns markdown into real lists, code and links", () => {
    const { container } = render(<PostContent content={[
      "## Why `debounce`?", "", "Use **one** timer. See [the docs](https://example.com/docs).", "",
      "- First", "- Second", "", "3. Third step", "",
      "```js", "const a = 1;", "", "## not a heading", "```",
    ].join("\n")} />);

    expect(container.querySelector("h2")).toHaveAttribute("id", "why-debounce");
    expect(container.querySelectorAll("h2")).toHaveLength(1);
    expect(container.querySelectorAll("ul > li")).toHaveLength(2);
    expect(container.querySelector("ol")).toHaveAttribute("start", "3");
    expect(container.querySelectorAll("pre code")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "the docs" })).toHaveAttribute("href", "https://example.com/docs");
  });

  it("leaves unsafe links as plain text", () => {
    render(<PostContent content="[click](javascript:alert(1))" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});

const posts = [
  { id: 1, slug: "older", title: "Older", publishDate: "2025-05-02", content: "Just a few words." },
  {
    id: 2, slug: "timers", title: "Timers", excerpt: "All about timers", publishDate: "2025-06-10",
    readingTime: 4, category: "JavaScript", tags: ["Closures"],
    content: [
      "Before any heading.", "", "## The Problem", "Too many calls.", "", "## Requirements", "- One", "- Two", "",
      "## Example", "```js", "const a = 1;", "```", "", "## Test Cases",
      "1. **Once** \u2014 Runs once", "2. **Twice** \u2014 Still runs once", "3. **Never** \u2014 Doesn't run", "",
      "## Last Words", "Goodbye.",
    ].join("\n"),
  },
];

function openPost(slug) {
  vi.spyOn(publicPostService, "getAll").mockReturnValue(posts);
  return render(
    <MemoryRouter initialEntries={[`/blog/${slug}`]}>
      <Routes><Route path="/blog/:slug" element={<ChallengeDetails />} /></Routes>
    </MemoryRouter>
  );
}

describe("ChallengeDetails", () => {
  it("keeps every part of the post and links its contents to the headings", () => {
    const { container } = openPost("timers");
    expect(screen.getByRole("heading", { level: 1, name: "Timers" })).toBeInTheDocument();
    for (const text of ["Before any heading.", "Too many calls.", "One", "Still runs once", "Goodbye."]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    const contents = within(screen.getByRole("navigation", { name: "On this page" })).getAllByRole("link");
    expect(contents).toHaveLength(5);
    for (const link of contents) expect(container.querySelector(link.getAttribute("href"))).toHaveTextContent(link.textContent);
  });

  it("counts its facts from the post", () => {
    openPost("timers");
    const facts = screen.getAllByRole("listitem").map((item) => item.textContent);
    expect(facts).toEqual(expect.arrayContaining(["4 min read", "2 requirements", "3 test cases", "1 code example"]));
  });

  it("places the post among the others", () => {
    openPost("timers");
    const nav = screen.getByRole("navigation", { name: "Post timeline" });
    expect(within(nav).getByRole("link", { name: /Older/ })).toHaveAttribute("href", "/blog/older");
    expect(within(nav).queryByRole("link", { name: /Timers/ })).not.toBeInTheDocument();
  });

  it("shows a short post without headings, and says when one is missing", () => {
    openPost("older").unmount();
    openPost("nope");
    expect(screen.getByRole("heading", { name: "Post not found" })).toBeInTheDocument();
  });
});
