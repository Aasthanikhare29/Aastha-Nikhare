import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import GitHubActivity from "../sections/GitHubActivity";
import { maxLength, planSnake, startLength } from "../sections/snakePath";

const counts = [0, 2, 1, 3, 0, 9, 0];
const contributions = counts.map((count, i) => ({
  date: `2026-03-0${i + 1}`, count, level: Math.min(count, 4),
}));

function respondWith(response) {
  vi.stubGlobal("fetch", vi.fn(async () => response));
}

afterEach(() => vi.unstubAllGlobals());

const columns = 53;
const squares = Array.from({ length: columns * 7 }, (_, i) => [Math.floor(i / 7), i % 7]);

describe("planSnake", () => {
  it.each([
    ["one", squares.slice(200, 201)],
    ["scattered", squares.filter((_, i) => (i * i + 3 * i) % 7 < 2 || i % 11 === 0)],
    ["checkered", squares.filter(([column, row]) => (column + row) % 2)],
    ["every", squares],
  ])("eats %s square(s), grows, and leaves without crossing itself", (_, food) => {
    const { path, lengths } = planSnake(food, columns);
    const visited = new Set(path.map(String));
    expect(food.filter((square) => !visited.has(String(square)))).toEqual([]);

    // Comes in from the left and is completely off the right edge at the end.
    expect(path[0][0]).toBeLessThan(-1);
    expect(path.slice(-lengths.at(-1)).every(([column]) => column > columns)).toBe(true);
    expect(lengths[0]).toBe(startLength);
    expect(lengths.at(-1)).toBe(Math.min(maxLength, startLength + food.length));

    const crossings = path.filter((_, t) => {
      const body = path.slice(Math.max(0, t - lengths[t] + 1), t + 1).map(String);
      return new Set(body).size !== body.length;
    });
    const jumps = path.filter(([column, row], t) => t > 0
      && Math.abs(path[t - 1][0] - column) + Math.abs(path[t - 1][1] - row) !== 1);
    expect({ crossings, jumps }).toEqual({ crossings: [], jumps: [] });
  });
});

describe("GitHubActivity", () => {
  it("shows the total and the day chosen with the keyboard", async () => {
    respondWith({ ok: true, json: async () => ({ contributions }) });
    render(<GitHubActivity />);
    expect(await screen.findByText("9 contributions on Friday, March 6, 2026")).toBeInTheDocument();
    expect(screen.getByText(/15 contributions in the past year/)).toBeInTheDocument();

    const graph = screen.getByRole("slider", { name: "Daily GitHub contributions" });
    fireEvent.keyDown(graph, { key: "ArrowUp" });
    expect(graph).toHaveAttribute("aria-valuetext", "0 contributions on Thursday, March 5, 2026");
  });

  it("lets a visitor pause the snake", async () => {
    respondWith({ ok: true, json: async () => ({ contributions }) });
    render(<GitHubActivity />);
    fireEvent.click(await screen.findByRole("button", { name: "Pause snake" }));
    expect(screen.getByRole("button", { name: "Play snake" })).toBeInTheDocument();
  });

  it("points to GitHub when the activity can't load", async () => {
    respondWith({ ok: false });
    render(<GitHubActivity />);
    expect(await screen.findByText(/temporarily unavailable/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /@Aasthanikhare29/ })).toHaveAttribute("href", "https://github.com/Aasthanikhare29");
  });
});
