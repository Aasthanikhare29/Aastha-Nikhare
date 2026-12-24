import { existsSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import ProjectCard from "../../components/cards/ProjectCard";
import TechStackBuilder from "../../components/sections/TechStackBuilder";
import { HOMEPAGE_SECTIONS } from "../../admin/services/adminDataService";
import projects from "../../data/projects";

it("lists projects right after about in the admin settings", () => {
  expect(HOMEPAGE_SECTIONS.slice(0, 2).map(([id]) => id)).toEqual(["about", "projects"]);
});

it("says what my part was in every project", () => {
  for (const project of projects) expect(project.responsibilities?.length, project.title).toBeGreaterThan(0);
});

it("keeps project cards short", () => {
  const project = projects.find(({ technologies }) => technologies.length > 3);
  render(<MemoryRouter><ProjectCard project={project} /></MemoryRouter>);
  expect(screen.queryByText("What I did")).not.toBeInTheDocument();
  expect(screen.getByText(`+${project.technologies.length - 3}`)).toBeInTheDocument();
  expect(screen.queryByText(project.technologies[3])).not.toBeInTheDocument();
});

it("puts core skills first, AI tools last, and leaves soft skills out", () => {
  render(<MemoryRouter><TechStackBuilder /></MemoryRouter>);
  const keys = screen.getAllByRole("listitem").map((item) => item.textContent);
  expect(keys[0]).toBe("React");
  expect(keys.at(-1)).toBe("OpenCode");
  expect(keys).not.toContain("Creativity");
});

it("gives every project an address, a cover, a year and real links", () => {
  expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
  expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
  for (const { title, year, coverImage, galleryImages, liveUrl, githubUrl } of projects) {
    expect([year, coverImage].every(Boolean), title).toBe(true);
    for (const picture of [coverImage, ...(galleryImages ?? [])]) expect(existsSync(`public${picture}`), picture).toBe(true);
    for (const url of [liveUrl, githubUrl]) if (url) expect(url, title).toMatch(/^https:\/\//);
  }
});
