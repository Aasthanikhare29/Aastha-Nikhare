import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import api from "../../services/api";
import { ToastProvider } from "../context/ToastContext";
import {
  educationService, messageService, moveId, projectService, serviceService, skillService,
} from "../services/adminContent";
import {
  profileFromApi, profileToApi, resumeOf, settingsFromApi, settingsToApi, socialLinksOf,
} from "../services/adminDataService";
import AdminProjects from "../pages/Projects";
import AdminProjectForm from "../pages/ProjectForm";
import AdminSettings from "../pages/Settings";

/* A small stand-in for the server. The real axios code runs, only the network is replaced. */
let requests;
let answer;

beforeEach(() => {
  localStorage.clear();
  requests = [];
  answer = () => null;
  api.defaults.adapter = async (config) => {
    const request = { method: config.method, url: config.url, body: config.data ? JSON.parse(config.data) : undefined };
    requests.push(request);
    const result = answer(request);
    if (result instanceof Error) {
      result.isAxiosError = true;
      throw result;
    }
    return { data: { success: true, data: result }, status: 200, headers: {}, config };
  };
});

const refuse = (status, message) =>
  Object.assign(new Error("refused"), { response: { status, data: { message } } });

const rows = [
  { id: 1, title: "Shown", slug: "shown", coverImage: "/uploads/images/a.png", features: ["Fast"], technologies: ["React"] },
  { id: 2, title: "Hidden", slug: "hidden", published: false },
];

function show(ui, route = "/") {
  return render(<MemoryRouter initialEntries={[route]}><ToastProvider>{ui}</ToastProvider></MemoryRouter>);
}

describe("content services", () => {
  it("reads API names into form names and keeps drafts out of the public copy", async () => {
    answer = () => rows;
    const [first, second] = await projectService.load();
    expect(first).toMatchObject({ published: true, keyFeatures: ["Fast"], image: "http://localhost:8080/uploads/images/a.png" });
    expect(second.published).toBe(false);
    expect(JSON.parse(localStorage.getItem("portfolio_projects")).map((p) => p.id)).toEqual([1]);
  });

  it("sends only the changes, with API names and stored upload paths", async () => {
    answer = ({ method }) => (method === "get" ? rows : { ...rows[0], title: "New" });
    await projectService.load();
    await projectService.update(1, { title: "New", image: "http://localhost:8080/uploads/images/b.png" });
    expect(requests.at(-1)).toEqual({
      method: "put", url: "/admin/projects/1", body: { title: "New", coverImage: "/uploads/images/b.png" },
    });
    expect(projectService.rows()[0].title).toBe("New");
  });

  it("leaves the list alone when the server refuses", async () => {
    answer = ({ method }) => (method === "get" ? rows : refuse(400, "title: too long"));
    await projectService.load();
    await expect(projectService.update(1, { title: "New" })).rejects.toThrow();
    await expect(projectService.delete(1)).rejects.toThrow();
    expect(projectService.rows().map((p) => p.title)).toEqual(["Shown", "Hidden"]);
  });

  it("keeps text grades, year-only dates and both service descriptions", async () => {
    answer = ({ method, body }) => (method === "get"
      ? [{ id: 1, institution: "A", degree: "B", startYear: "2020-01-01", endYear: "2024-01-01", grade: 8.5, gradeText: "8.5 CGPA" }]
      : { id: 1, ...body });
    const [item] = await educationService.load();
    expect(item).toMatchObject({ startYear: "2020", endYear: "2024", grade: "8.5 CGPA" });
    await educationService.update(1, { endYear: "" });
    expect(requests.at(-1).body).toEqual({ institution: "A", degree: "B", startYear: "2020", endYear: "" });

    await serviceService.add({ title: "S", shortDescription: "Short", fullDescription: "Long" });
    expect(requests.at(-1).body).toMatchObject({ summary: "Short", description: "Long" });
  });

  it("saves a new order for only the rows that moved", async () => {
    answer = ({ method, body, url }) => (method === "get"
      ? [1, 2, 3].map((id) => ({ id, name: `S${id}`, order: id }))
      : { id: Number(url.split("/").at(-1)), ...body });
    await skillService.load();
    await skillService.saveOrder(moveId([1, 2, 3], 3, "up"));
    expect(requests.slice(1).map((r) => [r.url, r.body.order])).toEqual([["/admin/skills/3", 2], ["/admin/skills/2", 3]]);
    expect(moveId([1, 2], 1, "up")).toBeNull();
  });

  it("never stores messages in the browser", async () => {
    answer = () => [{ id: 1, name: "Visitor", message: "Private words" }];
    await messageService.load();
    expect(JSON.stringify({ ...localStorage })).not.toContain("Private words");
  });
});

describe("profile and settings", () => {
  it("translates names both ways and hides the seeded placeholders", () => {
    const profile = profileFromApi({ name: "A", title: "T", profilePicture: "https://picsum.photos/x", resumeUrl: "/resume.pdf" });
    expect(profile).toMatchObject({ fullName: "A", professionalTitle: "T", profileImage: "" });
    expect(resumeOf(profile).fileUrl).toBe("");
    expect(profileToApi({ fullName: "B", funFacts: ["x"] })).toEqual({ name: "B", funFacts: ["x"] });
  });

  it("uses the saved social links, and the profile until there are any", () => {
    expect(socialLinksOf({ email: "a@example.test" }).map((l) => l.platform)).toEqual(["GitHub", "Email"]);
    expect(socialLinksOf({ email: "a@example.test", socialLinks: [] })).toEqual([]);
  });

  it("shows every homepage section unless it was switched off", () => {
    const settings = settingsFromApi({ siteTitle: "Portfolio", metaKeywords: "ui, react", homepageSections: { github: false } });
    expect(settings.websiteTitle).toContain("Aastha Nikhare");
    expect(settings.keywords).toEqual(["ui", "react"]);
    expect(settings.homepageSections).toMatchObject({ github: false, projects: true });
    expect(settingsToApi(settings).metaKeywords).toBe("ui, react");
  });
});

describe("admin screens", () => {
  it("says why a change was not saved, and does not show it as saved", async () => {
    answer = ({ method }) => (method === "get" ? rows : refuse(500, "Database is down"));
    show(<AdminProjects />);
    fireEvent.click((await screen.findAllByTitle("Unpublish"))[0]);
    expect(await screen.findByText("Not saved. Database is down")).toBeInTheDocument();
    expect(screen.queryByText("Project unpublished")).not.toBeInTheDocument();
    expect(screen.getAllByTitle("Unpublish")).toHaveLength(1);
  });

  it("offers to try again when a list can't load", async () => {
    answer = () => new Error("offline");
    show(<AdminProjects />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Couldn't reach the server");
    answer = () => rows;
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));
    expect(await screen.findByText("Shown")).toBeInTheDocument();
  });

  it("opens an edit page directly, and keeps the text when saving fails", async () => {
    answer = ({ method }) => (method === "get" ? rows : refuse(409, "constraint"));
    show(
      <Routes>
        <Route path="/admin/projects/edit/:id" element={<AdminProjectForm />} />
        <Route path="/admin/projects" element={<p>List</p>} />
      </Routes>,
      "/admin/projects/edit/1",
    );
    const title = await screen.findByDisplayValue("Shown");
    fireEvent.change(title, { target: { value: "Renamed" } });
    expect(screen.getByDisplayValue("shown")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(await screen.findByText(/already use that slug/)).toBeInTheDocument();
    expect(screen.getByDisplayValue("Renamed")).toBeInTheDocument();

    answer = ({ body }) => ({ ...rows[0], ...body });
    fireEvent.click(screen.getByRole("button", { name: "Publish" }));
    expect(await screen.findByText("List")).toBeInTheDocument();
  });

  it("opens and saves settings from the API's flat fields", async () => {
    answer = ({ method, body }) => (method === "get" ? { id: 1, siteTitle: "Portfolio" } : { id: 1, ...body });
    show(<AdminSettings />);
    fireEvent.click(await screen.findByRole("button", { name: "Homepage sections" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "GitHub activity" }));
    fireEvent.click(screen.getByRole("button", { name: "Save settings" }));
    await waitFor(() => expect(requests.at(-1).method).toBe("put"));
    expect(requests.at(-1).body.homepageSections).toMatchObject({ github: false, projects: true });
    expect(await screen.findByText("Settings saved")).toBeInTheDocument();
  });
});
