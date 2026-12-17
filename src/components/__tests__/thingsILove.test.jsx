import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithRouter } from "../../test/utils";
import ThingsILove from "../sections/ThingsILove";
import { KONAMI, browserSize, clamp, formatTime, playlist } from "../sections/things/desk";

function renderDesk() {
  renderWithRouter(<ThingsILove />);
  return document.getElementById("things");
}

function dataTransfer(type, value) {
  const store = { [type]: value };
  return { get types() { return Object.keys(store); }, getData: (t) => store[t] ?? "", setData: (t, v) => { store[t] = v; }, dropEffect: "", effectAllowed: "" };
}

describe("desk helpers", () => {
  it("names the browser size from its width", () => {
    expect(browserSize(null)).toBe("full width");
    expect(browserSize(200)).toBe("phone");
    expect(browserSize(350)).toBe("tablet");
    expect(browserSize(600)).toBe("desktop");
  });

  it("formats times and clamps values", () => {
    expect(formatTime(194)).toBe("3:14");
    expect(formatTime(-3)).toBe("0:00");
    expect(clamp(5, 10, 20)).toBe(10);
    expect(clamp(25, 10, 20)).toBe(20);
  });
});

describe("ThingsILove living desk", () => {
  it("shows five interactive toys and the extra interests", () => {
    renderDesk();
    expect(screen.getByRole("heading", { level: 2, name: /A Few Things That Make Me Happy/ })).toBeInTheDocument();
    for (const title of ["Designing colorful interfaces", "Solving UI bugs", "Coffee and creative playlists", "Building responsive layouts", "Organizing ideas in Figma"]) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
    expect(within(screen.getByRole("list", { name: "Also on the desk" })).getAllByRole("listitem")).toHaveLength(4);
  });

  it("re-themes the section when a paint is picked", async () => {
    const section = renderDesk();
    expect(section.style.getPropertyValue("--desk-accent")).toBe("#F0A9C9");
    await userEvent.click(screen.getByRole("radio", { name: "Mint" }));
    expect(screen.getByRole("radio", { name: "Mint" })).toBeChecked();
    expect(section.style.getPropertyValue("--desk-accent")).toBe("#8DD8AD");
    expect(screen.getByText("#8dd8ad")).toBeInTheDocument();
  });

  it("re-themes the section when a paint is dropped onto it", () => {
    const section = renderDesk();
    const transfer = dataTransfer("text/plain", "");
    fireEvent.dragStart(screen.getByRole("radio", { name: "Sky" }).closest("label"), { dataTransfer: transfer });
    fireEvent.dragOver(section, { dataTransfer: transfer });
    expect(section).toHaveAttribute("data-paint-over", "true");
    fireEvent.drop(section, { dataTransfer: transfer });
    expect(section).toHaveAttribute("data-paint-over", "false");
    expect(section.style.getPropertyValue("--desk-accent")).toBe("#A6C4F0");
  });

  it("ignores drops that are not paint", () => {
    const section = renderDesk();
    const transfer = dataTransfer("text/plain", "hello");
    fireEvent.dragOver(section, { dataTransfer: transfer });
    fireEvent.drop(section, { dataTransfer: transfer });
    expect(section.style.getPropertyValue("--desk-accent")).toBe("#F0A9C9");
  });

  it("fixes and re-breaks the bug card", async () => {
    renderDesk();
    expect(screen.getByText("3 issues:")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Fix the layout" }));
    expect(screen.getByText(/0 issues\. Pixel perfect\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Break it again" }));
    expect(screen.getByText("3 issues:")).toBeInTheDocument();
  });

  it("resizes the mini browser with the keyboard", () => {
    renderDesk();
    const handle = screen.getByRole("slider", { name: "Browser width" });
    expect(handle).toHaveAttribute("aria-valuenow", "100");
    fireEvent.keyDown(handle, { key: "ArrowLeft" });
    expect(handle).toHaveAttribute("aria-valuenow", "96");
    fireEvent.keyDown(handle, { key: "ArrowLeft", shiftKey: true });
    expect(handle).toHaveAttribute("aria-valuenow", "86");
    fireEvent.keyDown(handle, { key: "Home" });
    expect(handle).toHaveAttribute("aria-valuenow", "36");
    fireEvent.keyDown(handle, { key: "ArrowDown" });
    expect(handle).toHaveAttribute("aria-valuenow", "36");
    fireEvent.keyDown(handle, { key: "End" });
    expect(handle).toHaveAttribute("aria-valuenow", "100");
    fireEvent.keyDown(handle, { key: "x" });
    expect(handle).toHaveAttribute("aria-valuenow", "100");
  });

  it("resizes the mini browser by dragging its edge", () => {
    renderDesk();
    const handle = screen.getByRole("slider", { name: "Browser width" });
    const track = handle.parentElement.parentElement;
    track.getBoundingClientRect = () => ({ left: 0, width: 400, top: 0, height: 100, right: 400, bottom: 100 });
    handle.hasPointerCapture = () => true;
    fireEvent.pointerDown(handle, { clientX: 200, pointerId: 1 });
    expect(handle).toHaveAttribute("aria-valuenow", "50");
    fireEvent.pointerMove(handle, { clientX: 20, pointerId: 1 });
    expect(handle).toHaveAttribute("aria-valuenow", "36");
  });

  it("turns placed sticky notes into a real component", async () => {
    renderDesk();
    await userEvent.click(screen.getByRole("button", { name: "Place Avatar in the frame" }));
    expect(screen.getByText("1 of 3 notes placed")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Avatar, placed" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Place Name + role in the frame" }));
    await userEvent.click(screen.getByRole("button", { name: "Place Say hi button in the frame" }));
    expect(screen.getByText(/Shipped/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Say hi" })).toHaveAttribute("href", "/contact");
    await userEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(screen.getByText("0 of 3 notes placed")).toBeInTheDocument();
  });

  it("places a sticky note dropped onto the frame", () => {
    renderDesk();
    const note = screen.getByRole("button", { name: "Place Name + role in the frame" });
    const transfer = dataTransfer("text/plain", "");
    fireEvent.dragStart(note, { dataTransfer: transfer });
    const frame = screen.getByText("Frame 1").parentElement;
    fireEvent.dragOver(frame, { dataTransfer: transfer });
    expect(frame).toHaveAttribute("data-over", "true");
    fireEvent.drop(frame, { dataTransfer: transfer });
    expect(screen.getByText("1 of 3 notes placed")).toBeInTheDocument();
    fireEvent.dragLeave(frame);
    expect(frame).toHaveAttribute("data-over", "false");
  });

  it("plays, pauses and skips through the playlist", async () => {
    renderDesk();
    expect(screen.getByText(playlist[0].title)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Next track" }));
    expect(screen.getByText(playlist[1].title)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Previous track" }));
    await userEvent.click(screen.getByRole("button", { name: "Previous track" }));
    expect(screen.getByText(playlist[playlist.length - 1].title)).toBeInTheDocument();
  });

  it("fills the mug as the section scrolls into view", () => {
    const section = renderDesk();
    section.getBoundingClientRect = () => ({ top: 0, height: 0, left: 0, width: 0, right: 0, bottom: 0 });
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    return new Promise((resolve) => setTimeout(resolve, 20)).then(() => {
      expect(screen.getByText("100% full. Keep scrolling.")).toBeInTheDocument();
    });
  });

  it("unlocks and leaves 8-bit mode with the Konami code", async () => {
    const section = renderDesk();
    expect(section).toHaveAttribute("data-pixel", "false");
    fireEvent.keyDown(window, { key: "ArrowUp" });
    fireEvent.keyDown(window, { key: "x" });
    KONAMI.forEach((key) => fireEvent.keyDown(window, { key: key.length === 1 ? key.toUpperCase() : key }));
    expect(section).toHaveAttribute("data-pixel", "true");
    expect(screen.getByText("8-bit mode unlocked")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Leave 8-bit mode" }));
    expect(section).toHaveAttribute("data-pixel", "false");
  });

  it("does not count keys typed into text fields toward the code", () => {
    const section = renderDesk();
    const input = document.createElement("input");
    document.body.appendChild(input);
    KONAMI.forEach((key) => fireEvent.keyDown(input, { key }));
    expect(section).toHaveAttribute("data-pixel", "false");
    input.remove();
  });
});
