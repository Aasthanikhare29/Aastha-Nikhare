import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import SocialLinks from "../common/SocialLinks";

it("names every link and shows who it leads to", () => {
  render(<SocialLinks links={[
    { platform: "GitHub", url: "https://github.com/someone" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/some-one/" },
    { platform: "YouTube", url: "https://youtube.com/@someone" },
    { platform: "Email", url: "mailto:hi@example.com?subject=Hi" },
    { platform: "Website", url: "https://www.example.com/" },
    { platform: "Other", url: "not a link" },
  ]} />);
  expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual([
    "GitHub@someone", "LinkedIn@some-one", "YouTube@someone", "Emailhi@example.com", "Websiteexample.com", "Othernot a link",
  ]);
  expect(screen.getByRole("link", { name: /Email/ })).not.toHaveAttribute("target");
});
