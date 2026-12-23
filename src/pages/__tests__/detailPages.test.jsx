import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import PostContent from "../../components/challenges/PostContent";
import ProjectDetailPage from "../ProjectDetailPage";
import { publicProjectService } from "../../admin/services/adminDataService";

const projects = [
  { id: 1, slug: "first", title: "First", description: "One" },
  {
    id: 2, slug: "second", title: "Second", shortSummary: "Short", description: "Long",
    technologies: ["React"], features: ["Books a table"], liveUrl: "https://www.example.com/", githubUrl: "#",
    coverImage: "/covers/home.png", galleryImages: ["/covers/menu.png"],
  },
  { id: 3, slug: "third", title: "Third", description: "Three" },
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
