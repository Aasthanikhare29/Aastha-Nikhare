import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Character from "../icons/Character";
import characters from "../icons/characters";

afterEach(() => vi.useRealTimers());

it("draws every character without a missing part", () => {
  expect(Object.keys(characters)).toHaveLength(44);
  for (const [name, { html }] of Object.entries(characters)) expect(html.__html, name).not.toMatch(/undefined|NaN|=>/);
});

it("reacts to its button, keeps its eyes, then rests", () => {
  vi.useFakeTimers();
  const { container } = render(<button><Character name="heart" size={48} /></button>);
  const svg = container.querySelector("svg");
  const eyes = svg.querySelector(".look");
  fireEvent.click(container.querySelector("button"));
  expect(svg).toHaveAttribute("data-reacting");
  expect(svg.querySelector(".look")).toBe(eyes);
  act(() => vi.advanceTimersByTime(1400));
  expect(svg).not.toHaveAttribute("data-reacting");
});

it("stays still when small", () => {
  const { container } = render(<button><Character name="heart" size={16} /></button>);
  fireEvent.click(container.querySelector("button"));
  expect(container.querySelector("svg")).not.toHaveAttribute("data-reacting");
});
