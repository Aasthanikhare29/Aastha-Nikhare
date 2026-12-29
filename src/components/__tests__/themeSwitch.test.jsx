import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../common/Navbar";

const root = document.documentElement;

beforeEach(() => {
  root.dataset.theme = "dark";
  root.dataset.themeSaved = "true";
});

afterEach(() => {
  delete document.startViewTransition;
  delete root.animate;
  delete root.dataset.theme;
  delete root.dataset.themeSaved;
  localStorage.clear();
});

it("changes the theme over a time people can see, and remembers it", async () => {
  document.startViewTransition = (update) => {
    update();
    return { ready: Promise.resolve(), finished: Promise.resolve() };
  };
  root.animate = vi.fn(() => ({ playState: "finished", finished: Promise.resolve(), cancel() {} }));

  render(<MemoryRouter><Navbar /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));

  await waitFor(() => expect(root.animate).toHaveBeenCalledTimes(2));
  for (const [, timing] of root.animate.mock.calls) expect(timing.duration).toBeGreaterThanOrEqual(300);
  expect(root.dataset.theme).toBe("light");
  expect(localStorage.getItem("portfolio-theme")).toBe("light");
});

it("ignores a second click until the first one shows", () => {
  let show;
  document.startViewTransition = vi.fn((update) => {
    show = update;
    return { ready: new Promise(() => {}), finished: new Promise(() => {}) };
  });

  render(<MemoryRouter><Navbar /></MemoryRouter>);
  const button = screen.getByRole("button", { name: "Switch to light mode" });
  fireEvent.click(button);
  fireEvent.click(button);
  act(() => show());

  expect(document.startViewTransition).toHaveBeenCalledTimes(1);
  expect(root.dataset.theme).toBe("light");
  expect(localStorage.getItem("portfolio-theme")).toBe("light");
});
