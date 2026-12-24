import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ContactPage from "../ContactPage";
import { contactApi } from "../../services/api";

const fill = (values) => Object.entries(values).forEach(([label, value]) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } }));
const message = { Name: "Sam", Email: " sam@example.com ", Subject: "Hi & hello", Message: "A new site" };
const send = () => fireEvent.click(screen.getByRole("button", { name: /Send message/ }));

afterEach(() => vi.restoreAllMocks());

it("explains what is missing and moves to the first problem", () => {
  const submit = vi.spyOn(contactApi, "submit");
  render(<ContactPage />);
  fill({ Name: "Sam", Email: "sam@" });
  send();
  expect(submit).not.toHaveBeenCalled();
  expect(screen.getByLabelText("Email")).toHaveFocus();
  expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("This email doesn't look right");
});

it("sends the message, then clears the form", async () => {
  const submit = vi.spyOn(contactApi, "submit").mockResolvedValue({});
  render(<ContactPage />);
  fill(message);
  send();
  expect(await screen.findByText(/on its way/)).toBeInTheDocument();
  expect(submit).toHaveBeenCalledWith({ name: "Sam", email: "sam@example.com", subject: "Hi & hello", message: "A new site" });
  expect(screen.getByLabelText("Message")).toHaveValue("");
});

it("keeps the message and offers email when sending fails", async () => {
  vi.spyOn(contactApi, "submit").mockRejectedValue(new Error("Network Error"));
  vi.spyOn(console, "error").mockImplementation(() => {});
  render(<ContactPage />);
  fill(message);
  send();
  const link = await screen.findByRole("link", { name: "Send it by email instead" });
  expect(link.getAttribute("href")).toContain("subject=Hi%20%26%20hello&body=A%20new%20site");
  await waitFor(() => expect(screen.getByLabelText("Message")).toHaveValue("A new site"));
});
