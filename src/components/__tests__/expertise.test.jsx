import { fireEvent, render, screen, act } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Expertise from "../sections/Expertise";

const current = (container) => container.querySelector('article[aria-hidden="false"]');

const land = () => act(() => vi.advanceTimersByTime(600));

afterEach(() => vi.useRealTimers());

it("greets when a character lands, not on first load", () => {
  vi.useFakeTimers();
  const { container } = render(<Expertise />);
  const first = current(container);
  land();
  expect(first.querySelector("[data-reacting]")).toBeNull();
  fireEvent.click(screen.getByLabelText("Next expertise"));
  land();
  expect(current(container)).not.toBe(first);
  expect(current(container).querySelector("[data-reacting]")).not.toBeNull();
  fireEvent.click(screen.getByLabelText("Previous expertise"));
  land();
  expect(current(container)).toBe(first);
  expect(first.querySelector("[data-reacting]")).not.toBeNull();
});

it("keeps keyboard focus on a side card when it changes", () => {
  render(<Expertise />);
  const next = screen.getAllByLabelText(/^Show /)[1];
  const label = next.getAttribute("aria-label");
  next.focus();
  fireEvent.click(next);
  expect(next).toHaveFocus();
  expect(next).not.toHaveAttribute("aria-label", label);
});
