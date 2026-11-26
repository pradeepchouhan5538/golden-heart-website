import { BLOGS } from "../data/blogs";

/* ------------------------------------------------------------------ */
/*  CONFIG — when the backend is ready, only change the URL.           */
/*  .env.local:  NEXT_PUBLIC_BLOGS_API_URL=https://...                 */
/* ------------------------------------------------------------------ */
export const BLOGS_API_URL =
  process.env.NEXT_PUBLIC_BLOGS_API_URL || "https://api.example.com/blogs"; // fake for now

const TIMEOUT_MS = 6000;
// true  -> an empty API list falls back to data/blogs.js
// false -> an empty API list shows the "no articles" state
const USE_STATIC_WHEN_EMPTY = true;

const slugify = (t = "") =>
  t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ------------------------------------------------------------------ */
/*  NORMALISER — the ONE place that maps backend fields to UI fields.  */
/* ------------------------------------------------------------------ */
export function normalizeBlog(raw = {}) {
  const iso = raw.publishedAt ?? raw.published_at ?? raw.date ?? raw.createdAt ?? null;
  const d = iso
    ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(iso)) ? `${iso}T00:00:00` : iso)
    : null;
  const hasDate = !!d && !Number.isNaN(d.getTime());

  const authorObj = raw.author && typeof raw.author === "object" ? raw.author : null;
  const readTime =
    typeof raw.readTime === "number" || typeof raw.read_time === "number"
      ? `${raw.readTime ?? raw.read_time} min read`
      : raw.readTime ?? raw.read_time ?? "";

  return {
  id: String(raw.id ?? raw._id ?? raw.slug ?? raw.title ?? Math.random()),
  slug: raw.slug ?? slugify(raw.title),
  featured: Boolean(raw.featured),
  category: raw.category ?? "General",
  title: raw.title ?? "",
  description: raw.description ?? raw.excerpt ?? "",
  image: raw.image ?? raw.imageUrl ?? raw.image_url ?? "/images/hero/blogs-hero.png",
  icon: raw.icon ?? "heart",
  readTime,
  author: authorObj?.name ?? (typeof raw.author === "string" ? raw.author : "Golden Heart Hospital"),
  authorRole: authorObj?.role ?? raw.authorRole ?? "",
  content: Array.isArray(raw.content) ? raw.content : [],
  publishedAt: iso,
  sortTime: hasDate ? d.getTime() : null,
  dateLabel: hasDate
    ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "",
};
}

// Newest first, undated last
export function sortBlogs(list) {
  return [...list].sort((a, b) => (b.sortTime ?? -Infinity) - (a.sortTime ?? -Infinity));
}

export function getStaticBlogs() {
  return sortBlogs(BLOGS.map(normalizeBlog));
}

/* ------------------------------------------------------------------ */
/*  FETCH — never throws. Always resolves with { blogs, source }.      */
/*  Accepts [..] or { data: [..] } / { blogs: [..] } / { results }     */
/* ------------------------------------------------------------------ */
export async function fetchBlogs() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(BLOGS_API_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const list = Array.isArray(json) ? json : json?.data ?? json?.blogs ?? json?.results;
    if (!Array.isArray(list)) throw new Error("Unexpected response shape");

    const blogs = list.filter((b) => b && b.title).map(normalizeBlog);
    if (!blogs.length && USE_STATIC_WHEN_EMPTY) throw new Error("Empty list");

    return { blogs: sortBlogs(blogs), source: "api" };
  } catch (err) {
    console.warn("[blogs] API unavailable, using data/blogs.js →", err?.message);
    return { blogs: getStaticBlogs(), source: "static" };
  } finally {
    clearTimeout(timer);
  }
}