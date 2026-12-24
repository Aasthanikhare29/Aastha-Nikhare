import {
  projectApi, blogApi, skillApi, experienceApi,
  testimonialApi, settingsApi, profileApi,
} from "../../services/api";
import staticProjects from "../../data/projects";
import staticExperiences from "../../data/experiences";
import { frontendSkills, designSkills, toolsSkills, softSkills } from "../../data/skills";

/* ── What the public site reads ──
 * Each read returns the copy in localStorage at once, and refreshes it from the
 * API once per visit. New data dispatches "portfolio:data", which re-renders
 * the components that use usePublicData. Admin edits live in adminContent.js.
 */

export const STORAGE_KEYS = {
  projects: 'portfolio_projects',
  blogs: 'portfolio_blogs',
  skills: 'portfolio_skills',
  experience: 'portfolio_experience',
  education: 'portfolio_education',
  testimonials: 'portfolio_testimonials',
  services: 'portfolio_services',
  profile: 'portfolio_profile',
  settings: 'portfolio_settings',
  caseStudies: 'portfolio_caseStudies',
};

function generateId() {
  try { return crypto.randomUUID(); } catch { return Date.now().toString(36) + Math.random().toString(36).slice(2, 9); }
}

function getData(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}

function setData(key, data) {
  try {
    const serialized = JSON.stringify(data);
    if (localStorage.getItem(key) === serialized) return true;
    localStorage.setItem(key, serialized);
    window.dispatchEvent(new CustomEvent("portfolio:data", { detail: { key } }));
    return true;
  } catch { return false; }
}

export const writePublicCopy = setData;

// Earlier versions kept visitors' messages in the browser. They belong on the server only.
try { localStorage.removeItem("portfolio_messages"); } catch { /* storage is blocked */ }

function ensureArray(arr) { return Array.isArray(arr) ? arr : []; }

const fetchedResources = new Set();

function apiOnce(apiFn, storageKey) {
  if (fetchedResources.has(storageKey)) return;
  fetchedResources.add(storageKey);
  Promise.resolve()
    .then(() => apiFn())
    .then(data => { if (data != null) setData(storageKey, data); })
    .catch(() => { fetchedResources.delete(storageKey); });
}

const publicApis = {
  projects: projectApi,
  blogs: blogApi,
  skills: skillApi,
  experience: experienceApi,
  testimonials: testimonialApi,
};

function read(name) {
  apiOnce(publicApis[name].getAll, STORAGE_KEYS[name]);
  return ensureArray(getData(STORAGE_KEYS[name]));
}

/* ── Profile ── */

const defaultProfile = {
  fullName: 'Aastha Nikhare',
  professionalTitle: 'UI & Frontend Developer',
  heroHeading: 'I design interfaces in Figma and build them in React.',
  heroSubheading: 'UI and Frontend Developer',
  shortIntro: '',
  aboutDescription: 'Hi there! I\'m Aastha, a UI and Frontend Developer who loves turning ideas into clean, colorful and responsive digital experiences.',
  profileImage: '',
  aboutImage: '',
  location: 'Nagpur, India',
  email: 'nikhareaastha@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/aastha-nikhare',
  twitterUrl: 'https://x.com/AasthaNikhare',
  phone: '',
  availabilityStatus: 'Open to UI & Frontend opportunities',
  yearsOfExperience: '',
  projectsCompleted: '',
  resumeLink: '',
  primaryCtaText: 'View My Projects',
  primaryCtaLink: '#projects',
  secondaryCtaText: '',
  secondaryCtaLink: '',
  funFacts: ['Powered by curiosity and creativity', 'Coffee enthusiast', 'Love exploring new frontend techniques'],
  personalValues: ['Clean code', 'Thoughtful design', 'Continuous learning'],
  interests: ['UI Design', 'Frontend Development', 'Design Systems', 'Accessibility'],
  achievements: [],
};

/* The form names on the left, the API names on the right. Every other field has the same name in both. */
const PROFILE_FIELDS = {
  fullName: 'name',
  professionalTitle: 'title',
  heroSubheading: 'subtitle',
  heroHeading: 'greeting',
  shortIntro: 'bio',
  aboutDescription: 'about',
  profileImage: 'profilePicture',
  resumeLink: 'resumeUrl',
};

export function profileFromApi(data) {
  const profile = { ...defaultProfile };
  Object.entries(data || {}).forEach(([key, value]) => { if (value != null) profile[key] = value; });
  Object.entries(PROFILE_FIELDS).forEach(([field, apiField]) => {
    if (data?.[apiField] != null) profile[field] = data[apiField];
  });
  // The database was seeded with a random stock photo. Nobody should see it as a portrait.
  if (profile.profileImage.startsWith('https://picsum.photos/')) profile.profileImage = '';
  return profile;
}

export function profileToApi(changes) {
  return Object.fromEntries(
    Object.entries(changes).map(([field, value]) => [PROFILE_FIELDS[field] || field, value]),
  );
}

export async function loadProfile() {
  const data = await profileApi.get();
  setData(STORAGE_KEYS.profile, data);
  return profileFromApi(data);
}

export async function saveProfile(changes) {
  const data = await profileApi.update(profileToApi(changes));
  setData(STORAGE_KEYS.profile, data);
  return profileFromApi(data);
}

export const publicProfileService = {
  get: () => {
    apiOnce(profileApi.get, STORAGE_KEYS.profile);
    return profileFromApi(getData(STORAGE_KEYS.profile));
  },
};

/* ── Social links ── */

const GITHUB_URL = 'https://github.com/Aasthanikhare29';

/* The saved list, or one made from the profile until a list is saved. */
export function socialLinksOf(profile) {
  if (Array.isArray(profile.socialLinks)) {
    return [...profile.socialLinks].sort((a, b) => (a.order || 0) - (b.order || 0));
  }
  return [
    ['GitHub', profile.githubUrl || GITHUB_URL],
    ['LinkedIn', profile.linkedinUrl],
    ['X', profile.twitterUrl],
    ['Website', profile.websiteUrl],
    ['Email', profile.email && `mailto:${profile.email}`],
  ]
    .filter(([, url]) => url)
    .map(([platform, url], i) => ({ id: `profile-${platform.toLowerCase()}`, platform, url, order: i + 1, visible: true }));
}

export const publicSocialService = {
  getAll: () => socialLinksOf(publicProfileService.get()).filter(l => l.url && l.visible !== false),
  getByPlatform: (platform) => publicSocialService.getAll().find(l => l.platform?.toLowerCase() === platform?.toLowerCase()),
};

/* ── Resume ── */

/* "/resume.pdf" is an old default that never had a file behind it. */
export function resumeOf(profile) {
  const url = profile.resumeLink === '/resume.pdf' ? '' : profile.resumeLink;
  return { fileName: 'Resume.pdf', fileSize: '', uploadDate: '', visible: true, ...profile.resumeFile, fileUrl: url || '' };
}

export const publicResumeService = {
  get: () => {
    const resume = resumeOf(publicProfileService.get());
    return resume.fileUrl && resume.visible ? resume : null;
  },
};

/* ── Settings ── */

// In the order they appear on the page.
export const HOMEPAGE_SECTIONS = [
  ['about', 'About'],
  ['projects', 'Projects'],
  ['expertise', 'What I do best'],
  ['techStack', 'Tech stack'],
  ['github', 'GitHub activity'],
  ['thingsILove', 'Things I love'],
  ['testimonials', 'Testimonials'],
];

const defaultSettings = {
  websiteTitle: 'Aastha Nikhare | UI & Frontend Developer',
  metaDescription: 'Portfolio of Aastha Nikhare, a UI and Frontend Developer creating colorful, responsive and user-friendly web experiences.',
  keywords: [],
  copyrightText: '',
  favicon: '',
};

export function settingsFromApi(data) {
  const saved = data || {};
  // "Portfolio" is what a new database starts with, not a title someone chose.
  const title = saved.siteTitle === 'Portfolio' ? '' : saved.siteTitle;
  return {
    websiteTitle: title || defaultSettings.websiteTitle,
    metaDescription: saved.siteDescription || defaultSettings.metaDescription,
    keywords: saved.metaKeywords ? saved.metaKeywords.split(',').map(k => k.trim()).filter(Boolean) : [],
    copyrightText: saved.copyrightText || '',
    favicon: saved.favicon || '',
    homepageSections: Object.fromEntries(
      HOMEPAGE_SECTIONS.map(([id]) => [id, saved.homepageSections?.[id] !== false]),
    ),
  };
}

export function settingsToApi(settings) {
  return {
    siteTitle: settings.websiteTitle,
    siteDescription: settings.metaDescription,
    metaKeywords: settings.keywords.join(', '),
    copyrightText: settings.copyrightText,
    favicon: settings.favicon,
    homepageSections: settings.homepageSections,
  };
}

export async function loadSettings() {
  const data = await settingsApi.get();
  setData(STORAGE_KEYS.settings, data);
  return settingsFromApi(data);
}

export async function saveSettings(settings) {
  const data = await settingsApi.update(settingsToApi(settings));
  setData(STORAGE_KEYS.settings, data);
  return settingsFromApi(data);
}

export const publicSettingsService = {
  get: () => {
    apiOnce(settingsApi.get, STORAGE_KEYS.settings);
    return settingsFromApi(getData(STORAGE_KEYS.settings));
  },
};

/* ── Activity Log ──
 * A short list of recent edits made in this browser, shown on the dashboard.
 */
export function getActivityLog() {
  const all = getData('portfolio_activity') || [];
  return all.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 20);
}

export function addActivity(action, details) {
  const all = getData('portfolio_activity') || [];
  all.unshift({ id: generateId(), action, details, timestamp: new Date().toISOString() });
  if (all.length > 100) all.length = 100;
  setData('portfolio_activity', all);
}

export function slugify(text) {
  return text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  try { return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }); }
  catch { return dateStr; }
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  try { return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  catch { return dateStr; }
}

/* ── Public content ── */

/* The bundled projects are a copy of the real ones, for when the API can't be reached.
   The admin form has no fields for these details, so saved projects take them from the copy. */
const DETAILS = ["role", "responsibilities", "solved", "timeline", "team", "pullRequests", "year", "galleryImages"];
const isEmpty = (value) => value == null || value === "" || (Array.isArray(value) && value.length === 0);

function withDetails(project) {
  const copy = staticProjects.find(p => p.slug === project.slug);
  if (!copy) return project;
  const missing = DETAILS.filter(field => isEmpty(project[field]) && copy[field]);
  return { ...project, ...Object.fromEntries(missing.map(field => [field, copy[field]])) };
}

function getProjects() {
  const stored = read("projects");
  return (stored.length > 0 ? stored.map(withDetails) : staticProjects).filter(p => p.published !== false);
}

export const publicProjectService = {
  getAll: getProjects,
  getById: (id) => getProjects().find(p => String(p.id) === String(id) || p.slug === id) || null,
  getFeatured: () => getProjects().filter(p => p.featured),
  getHomepage: (limit = 3) => getProjects().slice(0, limit),
};

export const publicPostService = {
  getAll: () => read("blogs").filter(b => b.published !== false),
};

function normalizeTestimonial(t) {
  if (t.content && !t.quote) t.quote = t.content;
  else if (t.quote && !t.content) t.content = t.quote;
  return t;
}

export const publicTestimonialService = {
  getAll: () => read("testimonials").map(normalizeTestimonial).filter(t => t.visible !== false && t.approved !== false),
  getFeatured: () => publicTestimonialService.getAll().filter(t => t.featured),
};

function normalizeExperience(e) {
  const technologies = Array.isArray(e.technologies) && e.technologies.length
    ? e.technologies
    : ensureArray(e.skills).map(s => (typeof s === 'string' ? s : s?.name)).filter(Boolean);

  let date = e.date;
  if (!date) {
    const start = e.startDate ? String(e.startDate).slice(0, 4) : '';
    const end = e.current ? 'Present' : (e.endDate ? String(e.endDate).slice(0, 4) : '');
    date = [start, end].filter(Boolean).join(' — ');
  }

  return {
    ...e,
    date,
    technologies,
    highlight: e.highlight || e.achievement || '',
  };
}

function experienceStartYear(experience) {
  const year = String(experience.startDate || experience.date || "").match(/\b\d{4}\b/);
  return year ? Number(year[0]) : Infinity;
}

function compareExperienceDates(first, second) {
  return (experienceStartYear(first) - experienceStartYear(second))
    || (first.sortOrder ?? first.order ?? 0) - (second.sortOrder ?? second.order ?? 0);
}

export const publicExperienceService = {
  getAll: () => {
    const stored = read("experience");
    if (stored.length > 0) {
      return stored
        .filter(e => e.visible !== false)
        .map(normalizeExperience)
        .sort(compareExperienceDates);
    }
    return ensureArray(staticExperiences)
      .map((e, i) => ({ ...e, visible: true, order: i, current: false, responsibilities: [], employmentType: "Full-time", createdAt: new Date().toISOString() }))
      .map(normalizeExperience)
      .sort(compareExperienceDates);
  },
};

export const publicSkillService = {
  getGrouped: () => {
    const stored = read("skills").filter(s => s.visible !== false);
    if (stored.length > 0) {
      const groups = {}; stored.forEach(s => { const cat = s.category || "Other"; if (!groups[cat]) groups[cat] = []; groups[cat].push(s.name); });
      const order = ["Frontend", "UI/UX", "Tools", "Soft Skills", "Other"];
      const result = {}; order.forEach(cat => { if (groups[cat]) result[cat] = groups[cat]; });
      Object.keys(groups).forEach(cat => { if (!result[cat]) result[cat] = groups[cat]; });
      return result;
    }
    return { Frontend: frontendSkills, Design: designSkills, Tools: toolsSkills, "Soft Skills": softSkills };
  },
  getExpertise: () => {
    const stored = read("skills").filter(s => s.visible !== false);
    if (stored.length > 0) {
      const categories = [...new Set(stored.map(s => s.category))];
      return categories.map(cat => {
        const items = stored.filter(s => s.category === cat);
        return { id: cat?.toLowerCase().replace(/\s+/g, "-"), title: cat, description: `Proficient in ${items.map(s => s.name).join(", ")}`, skills: items.map(s => s.name), tools: [], accent: cat === "Frontend" ? "blue" : cat === "UI/UX" ? "pink" : cat === "Tools" ? "mint" : "lavender", icon: "Code" };
      });
    }
    return null;
  },
};
