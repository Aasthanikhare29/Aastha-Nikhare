import {
  projectApi, blogApi, skillApi, experienceApi, educationApi,
  testimonialApi, serviceApi, caseStudyApi, contactApi,
} from "../../services/api";
import { STORAGE_KEYS, writePublicCopy } from "./adminDataService";

/* ── Admin content ──
 * The server is the only source of truth. Every change is sent there first,
 * and the lists update from its answer. A failed request rejects, so the
 * screen can say so. Nothing here is kept in localStorage, except the copy of
 * the public items that the site itself reads.
 */

const same = (a, b) => String(a) === String(b);
const text = (value) => value ?? "";
const list = (value) => (Array.isArray(value) ? value : []);

function isPublic(item) {
  return item.published !== false && item.visible !== false && item.approved !== false;
}

function createService({ api, storageKey, required, fromApi = (x) => x, toApi = (x) => x }) {
  let rows = [];

  const setRows = (next) => {
    rows = next;
    if (storageKey) writePublicCopy(storageKey, rows.filter(isPublic));
    return rows;
  };

  const service = {
    rows: () => rows,

    async load() {
      const items = await api.getAllForAdmin();
      if (!Array.isArray(items)) throw new Error("Unexpected answer from the server");
      return setRows(items.map(fromApi));
    },

    async get(id) {
      await service.load();
      return rows.find((row) => same(row.id, id)) || null;
    },

    async add(item) {
      const saved = fromApi(await api.create(toApi(item)));
      setRows([...rows, saved]);
      return saved;
    },

    /* Sends only what changed, plus the fields the server always requires. */
    async update(id, changes) {
      const current = rows.find((row) => same(row.id, id));
      if (!current) throw new Error("This item is no longer in the list. Reload the page.");
      const before = toApi(current);
      const after = toApi({ ...current, ...changes });
      const body = Object.fromEntries(Object.entries(after).filter(
        ([key, value]) => required.includes(key) || JSON.stringify(value) !== JSON.stringify(before[key]),
      ));
      const saved = fromApi(await api.update(id, body));
      setRows(rows.map((row) => (same(row.id, id) ? saved : row)));
      return saved;
    },

    async delete(id) {
      await api.delete(id);
      setRows(rows.filter((row) => !same(row.id, id)));
    },

    toggle: (item, field) => service.update(item.id, { [field]: !item[field] }),

    /* Numbers the given ids 1, 2, 3 and so on, and saves the ones that moved. */
    async saveOrder(ids) {
      for (const [index, id] of ids.entries()) {
        const row = rows.find((item) => same(item.id, id));
        if (row && row.order !== index + 1) await service.update(id, { order: index + 1 });
      }
    },
  };

  return service;
}

export const projectService = createService({
  api: projectApi,
  storageKey: STORAGE_KEYS.projects,
  required: ["title"],
  fromApi: (p) => ({
    ...p,
    published: p.published !== false,
    featured: Boolean(p.featured),
    image: text(p.coverImage),
    gallery: list(p.galleryImages),
    keyFeatures: list(p.features),
    technologies: list(p.technologies),
  }),
  toApi: ({ image, gallery, keyFeatures, ...p }) => ({
    ...p,
    coverImage: image,
    galleryImages: gallery,
    features: keyFeatures,
    techStack: list(p.technologies).join(", "),
  }),
});

export async function duplicateProject(project) {
  const { id: _id, createdAt: _createdAt, ...rest } = project;
  const taken = new Set(projectService.rows().map((row) => row.slug));
  let slug = `${rest.slug || "project"}-copy`;
  for (let n = 2; taken.has(slug); n += 1) slug = `${rest.slug || "project"}-copy-${n}`;
  return projectService.add({ ...rest, title: `${rest.title} (Copy)`, slug, published: false });
}

export const blogService = createService({
  api: blogApi,
  storageKey: STORAGE_KEYS.blogs,
  required: ["title"],
  fromApi: (b) => ({
    ...b,
    published: b.published === true,
    featured: Boolean(b.featured),
    publishDate: (b.publishDate || text(b.publishedAt)).slice(0, 10),
    tags: list(b.tags),
  }),
});

export const caseStudyService = createService({
  api: caseStudyApi,
  storageKey: STORAGE_KEYS.caseStudies,
  required: ["title"],
  fromApi: (c) => ({ ...c, published: c.published !== false, featured: Boolean(c.featured) }),
});

export const skillService = createService({
  api: skillApi,
  storageKey: STORAGE_KEYS.skills,
  required: ["name"],
  fromApi: (s) => ({ ...s, visible: s.visible !== false, featured: Boolean(s.featured) }),
});

export const experienceService = createService({
  api: experienceApi,
  storageKey: STORAGE_KEYS.experience,
  required: ["company", "role"],
  fromApi: (e) => ({ ...e, visible: e.visible !== false, current: Boolean(e.current) }),
});

export const educationService = createService({
  api: educationApi,
  storageKey: STORAGE_KEYS.education,
  // Both years are always sent, so that emptying the end year is saved.
  required: ["institution", "degree", "startYear", "endYear"],
  // The grade column holds a number only, so the typed text ("8.5 CGPA") is stored next to it.
  fromApi: (e) => ({
    ...e,
    visible: e.visible !== false,
    startYear: text(e.startYear).slice(0, 4),
    endYear: text(e.endYear).slice(0, 4),
    grade: String(e.gradeText ?? e.grade ?? ""),
  }),
  toApi: (e) => ({ ...e, gradeText: e.grade }),
});

export const testimonialService = createService({
  api: testimonialApi,
  storageKey: STORAGE_KEYS.testimonials,
  required: ["name", "role"],
  fromApi: (t) => ({
    ...t,
    visible: t.visible !== false,
    approved: t.approved !== false,
    featured: Boolean(t.featured),
  }),
});

export const serviceService = createService({
  api: serviceApi,
  storageKey: STORAGE_KEYS.services,
  required: ["title"],
  fromApi: (s) => ({
    ...s,
    visible: s.visible !== false,
    featured: Boolean(s.featured),
    features: list(s.features).map((f) => (typeof f === "string" ? f : f?.feature)).filter(Boolean),
  }),
  toApi: ({ shortDescription, fullDescription, ...s }) => ({
    ...s,
    summary: shortDescription,
    description: fullDescription || shortDescription,
  }),
});

const asMessage = (m) => ({
  ...m, read: Boolean(m.read), starred: Boolean(m.starred), archived: Boolean(m.archived),
});

/* Messages hold other people's details, so they are never written to the browser. */
export const messageService = createService({
  api: { ...contactApi, getAllForAdmin: contactApi.getAll, update: contactApi.updateFlags },
  required: [],
  fromApi: asMessage,
  toApi: ({ read, starred, archived }) => ({ read, starred, archived }),
});

/* ── Dashboard ── */
export function getDashboardStats() {
  const projects = projectService.rows();
  const blogs = blogService.rows();
  const messages = messageService.rows();
  const count = (rows, field) => rows.filter((row) => row[field]).length;
  const publishedProjects = count(projects, "published");
  return {
    totalProjects: projects.length,
    publishedProjects,
    draftProjects: projects.length - publishedProjects,
    totalBlogs: blogs.length,
    publishedBlogs: count(blogs, "published"),
    totalCaseStudies: caseStudyService.rows().length,
    unreadMessages: messages.filter((m) => !m.read && !m.archived).length,
    totalMessages: messages.length,
    totalTestimonials: testimonialService.rows().length,
    totalSkills: skillService.rows().length,
    featuredProjects: count(projects, "featured"),
    featuredBlogs: count(blogs, "featured"),
  };
}

export async function loadDashboard() {
  await Promise.all([
    projectService, blogService, caseStudyService, messageService, testimonialService, skillService,
  ].map((service) => service.load()));
  return getDashboardStats();
}

/* ── Helpers for the forms ── */

/* Form defaults, overridden by the values the item has. The API sends null for empty ones. */
export function fillForm(defaults, item) {
  const present = Object.entries(item).filter(([, value]) => value != null);
  return { ...defaults, ...Object.fromEntries(present) };
}

/* Moves one id up or down, or returns null at the ends. */
export function moveId(ids, id, direction) {
  const from = ids.findIndex((item) => same(item, id));
  const to = direction === "up" ? from - 1 : from + 1;
  if (from === -1 || to < 0 || to >= ids.length) return null;
  const next = [...ids];
  [next[from], next[to]] = [next[to], next[from]];
  return next;
}
