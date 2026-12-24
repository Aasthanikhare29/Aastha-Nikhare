import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import SocialLinks from "../common/SocialLinks";

it("shows only icons, and still names every link", () => {
  render(<SocialLinks links={[
    { platform: "GitHub", url: "https://github.com/someone" },
    { platform: "Email", url: "mailto:hi@example.com" },
    { platform: "Something new", url: "https://example.com" },
  ]} />);
  const links = screen.getAllByRole("link");
  expect(links.map((link) => link.getAttribute("aria-label"))).toEqual(["GitHub", "Email", "Something new"]);
  links.forEach((link) => {
    expect(link).toHaveTextContent("");
    expect(link.querySelector("svg")).not.toBeNull();
  });
  expect(links[1]).not.toHaveAttribute("target");
});
