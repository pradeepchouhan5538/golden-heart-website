import { EVENTS } from "../data/events";

/* ------------------------------------------------------------------ */
/*  CONFIG — when the backend is ready, only change the URL.           */
/*  Put it in .env.local:  NEXT_PUBLIC_EVENTS_API_URL=https://...      */
/* ------------------------------------------------------------------ */
export const EVENTS_API_URL =
  process.env.NEXT_PUBLIC_EVENTS_API_URL || "https://api.example.com/events"; // fake for now

const TIMEOUT_MS = 6000;
// true  -> an empty API list falls back to data/events.js
// false -> an empty API list shows the "no events" state
const USE_STATIC_WHEN_EMPTY = true;

/* ------------------------------------------------------------------ */
/*  NORMALISER — the ONE place that maps backend fields to UI fields.  */
/*  If the backend names a field differently, adjust it here only.     */
/* ------------------------------------------------------------------ */
export function normalizeEvent(raw = {}) {
  const iso = raw.date ?? raw.eventDate ?? raw.event_date ?? null;
  const d = iso ? new Date(`${String(iso).slice(0, 10)}T00:00:00`) : null;
  const hasDate = !!d && !Number.isNaN(d.getTime());
  const isPast = hasDate ? new Date(d.getTime() + 24 * 3600 * 1000 - 1) < new Date() : false;

  return {
    id: String(raw.id ?? raw._id ?? raw.slug ?? raw.title ?? Math.random()),
    featured: Boolean(raw.featured),
    category: raw.category ?? "Event",
    title: raw.title ?? "",
    description: raw.description ?? "",
    location: raw.location ?? "Golden Heart Hospital, Jabalpur",
    icon: raw.icon ?? "health",
    image: raw.image ?? raw.imageUrl ?? raw.image_url ?? "/images/hero/events-hero.png",

    // display fields
    hasDate,
    isPast,
    sortTime: hasDate ? d.getTime() : null,
    status: raw.status || (!hasDate ? "Coming Soon" : isPast ? "Completed" : "Upcoming"),
    dateLabel: hasDate
      ? d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
      : "Date to be announced",
    timeLabel: raw.time || "Timing to be announced",
    day: hasDate ? String(d.getDate()) : "TBA",
    month: hasDate ? d.toLocaleDateString("en-IN", { month: "long" }) : "To be announced",
    year: hasDate ? String(d.getFullYear()) : "",
  };
}

// Upcoming (soonest first) -> date not announced -> completed (latest first)
export function sortEvents(list) {
  const rank = (e) => (e.isPast ? 2 : e.hasDate ? 0 : 1);
  return [...list].sort((a, b) => {
    if (rank(a) !== rank(b)) return rank(a) - rank(b);
    if (rank(a) === 0) return a.sortTime - b.sortTime;
    if (rank(a) === 2) return b.sortTime - a.sortTime;
    return 0;
  });
}

export function getStaticEvents() {
  return sortEvents(EVENTS.map(normalizeEvent));
}

/* ------------------------------------------------------------------ */
/*  FETCH — never throws. Always resolves with { events, source }.     */
/*  Accepts [..] or { data: [..] } or { events: [..] } / { results }   */
/* ------------------------------------------------------------------ */
export async function fetchEvents() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(EVENTS_API_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const list = Array.isArray(json) ? json : json?.data ?? json?.events ?? json?.results;
    if (!Array.isArray(list)) throw new Error("Unexpected response shape");

    const events = list.filter((e) => e && e.title).map(normalizeEvent);
    if (!events.length && USE_STATIC_WHEN_EMPTY) throw new Error("Empty list");

    return { events: sortEvents(events), source: "api" };
  } catch (err) {
    console.warn("[events] API unavailable, using data/events.js →", err?.message);
    return { events: getStaticEvents(), source: "static" };
  } finally {
    clearTimeout(timer);
  }
}