import { createElement } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PostArt from "../../components/challenges/PostArt";
import challenges from "../challenges";
import projects from "../projects";
import posts from "../workPosts";
import { toBlocks, toLayout, toSections, toStats } from "../../utils/postBlocks";

const slugs = new Set([...posts, ...challenges].map(({ slug }) => slug));
const projectSlugs = new Set(projects.map(({ slug }) => slug));

it("gives every post its own address", () => {
  expect(slugs.size).toBe(posts.length + challenges.length);
});

it("draws a different picture for every post", () => {
  const drawn = [...posts, ...challenges].map((post) => {
    const { container } = render(createElement(PostArt, { post }));
    expect(container.querySelector("svg").dataset.art, post.slug).toBe(post.art);
    return post.art;
  });
  expect(new Set(drawn).size).toBe(drawn.length);
});

describe.each(posts)("$slug", (post) => {
  it("has plenty of words and a real project", () => {
    expect(post.content?.length).toBeGreaterThan(3000);
    if (post.project) expect(projectSlugs).toContain(post.project);
  });

  it("links only to pages that exist", () => {
    for (const [, kind, slug] of post.content.matchAll(/\]\(\/(blog|projects)\/([^)]+)\)/g)) {
      expect(kind === "blog" ? slugs : projectSlugs).toContain(slug);
    }
  });

  it("reads well as a case study", () => {
    const blocks = toBlocks(post.content);
    const layouts = toLayout(toSections(blocks)).map(({ type }) => type);
    expect(layouts).toContain("text");
    expect(layouts.length).toBeGreaterThan(3);
    expect(toStats({ timeLimit: "2 min read" }, blocks).length).toBeGreaterThan(1);
  });
});
