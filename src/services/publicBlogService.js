import { blogService } from "../admin/services/adminDataService";
import staticChallenges from "../data/challenges";

const DEFAULT_AUTHOR = "Narendra Nikhare";
const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";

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
      const title = line.slice(3).trim();
      return { id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title, level: 2 };
    });
}

function normalizeBlog(b) {
  const content = b.content || "";
  const tags = Array.isArray(b.tags)
    ? b.tags.map(t => (typeof t === "string" ? t : t?.name)).filter(Boolean)
    : [];
  const date = b.publishedAt || b.publishDate || b.createdAt || b.date || null;
  const minutes = parseReadMinutes(b.readTime ?? b.readingTime);

  return {
    id: b.id,
    slug: b.slug,
    title: b.title,
    subtitle: b.subtitle || b.excerpt || "",
    excerpt: b.excerpt || b.subtitle || "",
    content,
    coverImage: b.coverImage || b.image || DEFAULT_AVATAR,
    date,
    category: b.category || tags[0] || "Article",
    tags,
    difficulty: b.difficulty || "Medium",
    points: typeof b.points === "number" ? b.points : minutes ? minutes * 2 : 40,
    timeLimit: b.timeLimit || (minutes ? `${minutes} min read` : "5 min read"),
    completions: typeof b.completions === "number" ? b.completions : 0,
    featured: b.featured || false,
    published: b.published !== false,
    author: b.author || DEFAULT_AUTHOR,
    authorImage: b.authorImage || DEFAULT_AVATAR,
    tableOfContents:
      Array.isArray(b.tableOfContents) && b.tableOfContents.length
        ? b.tableOfContents
        : buildTableOfContents(content),
  };
}

export const publicBlogService = {
  getAll: (onlyPublished = true) => {
    const stored = blogService.getAll();
    const source = stored.length > 0 ? stored : staticChallenges;
    return source
      .map(normalizeBlog)
      .filter(b => (onlyPublished ? b.published !== false : true))
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  },
  getBySlug: (slug) => publicBlogService.getAll(false).find(b => b.slug === slug) || null,
  getFeatured: () => {
    const all = publicBlogService.getAll();
    return all.find(b => b.featured) || all[0] || null;
  },
  getCategories: () => {
    const cats = [...new Set(publicBlogService.getAll().map(b => b.category).filter(Boolean))];
    return ["All", ...cats.sort()];
  },
  getRelated: (current, limit = 3) => {
    if (!current) return [];
    const all = publicBlogService.getAll().filter(b => b.slug !== current.slug);
    const sameCategory = all.filter(b => b.category === current.category);
    return (sameCategory.length ? sameCategory : all).slice(0, limit);
  },
  getAdjacent: (slug) => {
    const all = publicBlogService.getAll(false);
    const index = all.findIndex(b => b.slug === slug);
    if (index === -1) return { prev: null, next: null };
    return {
      prev: index < all.length - 1 ? all[index + 1] : null,
      next: index > 0 ? all[index - 1] : null,
    };
  },
  getStats: () => {
    const all = publicBlogService.getAll(false);
    return {
      total: all.length,
      totalPoints: all.reduce((sum, b) => sum + (b.points || 0), 0),
      totalCompletions: all.reduce((sum, b) => sum + (b.completions || 0), 0),
    };
  },
};
