import { publicPostService } from "../admin/services/adminDataService";
import staticChallenges from "../data/challenges";
import workPosts from "../data/workPosts";
import { headingId } from "../utils/headingId";

const DEFAULT_AUTHOR = "Aastha Nikhare";
const WORDS_PER_MINUTE = 200;

function parseReadMinutes(readTime) {
  if (typeof readTime === "number") return readTime;
  if (typeof readTime === "string") {
    const match = readTime.match(/\d+/);
    return match ? parseInt(match[0], 10) : null;
  }
  return null;
}

function buildTableOfContents(content) {
  if (!content) return [];
  return content
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.startsWith("## "))
    .map(line => {
      const heading = line.slice(3).trim();
      return { id: headingId(heading), title: heading.replace(/[`*]/g, ""), level: 2 };
    });
}

function normalizeBlog(b) {
  const content = b.content || "";
  const tags = Array.isArray(b.tags)
    ? b.tags.map(t => (typeof t === "string" ? t : t?.name)).filter(Boolean)
    : [];
  const date = b.publishDate || b.publishedAt || b.createdAt || b.date || null;
  const minutes = parseReadMinutes(b.readTime ?? b.readingTime)
    ?? Math.max(1, Math.round(content.split(/\s+/).length / WORDS_PER_MINUTE));

  return {
    id: b.id,
    slug: b.slug,
    title: b.title,
    subtitle: b.subtitle || b.excerpt || "",
    excerpt: b.excerpt || b.subtitle || "",
    content,
    coverImage: b.coverImage || b.image || "",
    date,
    category: b.category || tags[0] || "Article",
    tags,
    art: b.art || "",
    period: b.period || "",
    project: b.project || "",
    // Only coding challenges have a difficulty. Other posts are for reading.
    difficulty: b.difficulty || "",
    timeLimit: b.timeLimit || `${minutes} min read`,
    featured: b.featured || false,
    published: b.published !== false,
    author: b.author || DEFAULT_AUTHOR,
    authorImage: b.authorImage || "",
    tableOfContents:
      Array.isArray(b.tableOfContents) && b.tableOfContents.length
        ? b.tableOfContents
        : buildTableOfContents(content),
  };
}

export const publicBlogService = {
  getAll: () => {
    const stored = publicPostService.getAll();
    const source = stored.length > 0 ? stored : [...workPosts, ...staticChallenges];
    return source
      .map(normalizeBlog)
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  },
  getBySlug: (slug) => publicBlogService.getAll().find(b => b.slug === slug) || null,
  /** Posts about one project, newest first. */
  getByProject: (slug) => publicBlogService.getAll().filter(b => b.project && b.project === slug),
  getFeatured: () => {
    const all = publicBlogService.getAll();
    return all.find(b => b.featured) || all[0] || null;
  },
  getCategories: () => {
    const cats = [...new Set(publicBlogService.getAll().map(b => b.category).filter(Boolean))];
    return ["All", ...cats.sort()];
  },
  /** Up to `size` posts around this one, oldest first. */
  getTimeline: (slug, size = 5) => {
    const all = publicBlogService.getAll().reverse();
    const index = all.findIndex(b => b.slug === slug);
    if (index === -1) return [];
    const start = Math.max(0, Math.min(index - Math.floor(size / 2), all.length - size));
    return all.slice(start, start + size);
  },
};
