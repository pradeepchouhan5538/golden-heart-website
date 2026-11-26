"use client";

import { useState, memo, useMemo, useCallback, useDeferredValue } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { LazyMotion, domAnimation, m as motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  HeartPulse,
  Stethoscope,
  Activity,
  Microscope,
  Leaf,
  Search,
  Phone,
} from "lucide-react";

import { useBlogs } from "@/lib/useBlogs"; // API data, or data/blogs.js if API fails

/* ================================================================== */
/*  SHARED (same as Doctor / Events pages)                             */
/*  If these already live in a shared file, delete the copies and      */
/*  import them instead.                                               */
/* ================================================================== */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Top spacing comes from <main className="pt-28 sm:pt-32">.
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]";

const EASE = [0.22, 1, 0.36, 1];

const GOLD_BTN =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] px-5 text-[13px] font-semibold text-[#06283a] shadow-[0_14px_30px_-12px_rgba(237,207,121,0.65)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";

/* ================================================================== */
/*  CONFIG                                                             */
/* ================================================================== */

const PAGE_SIZE = 6; // articles shown before "Load more"

const ICONS = {
  heart: HeartPulse,
  care: Stethoscope,
  diagnostics: Microscope,
  wellness: Leaf,
  recovery: Activity,
};

const scrollToArticles = () =>
  document.getElementById("latest-articles")?.scrollIntoView({ behavior: "smooth", block: "start" });

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/* ================================================================== */
/*  SMALL PIECES                                                       */
/* ================================================================== */

function SectionTitle({ kicker, title, sub }) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 text-[13px] font-semibold text-[#a98327]">
        <span className="h-px w-8 bg-current" />
        {kicker}
      </div>
      <h2
        className={`${serif.className} mt-2.5 text-[clamp(30px,3.2vw,43px)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#06283a]`}
      >
        {title}
      </h2>
      {sub && <p className="mt-2.5 max-w-xl text-[13px] leading-[1.75] text-[#5d6b6e]">{sub}</p>}
    </div>
  );
}

function Byline({ post, light = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#06283a] text-[11px] font-bold text-[#edcf79] ring-2 ring-[#edcf79]/40">
        {initials(post.author)}
      </span>
      <div className="min-w-0 leading-tight">
        <p className={`truncate text-[13px] font-semibold ${light ? "text-white" : "text-[#06283a]"}`}>
          {post.author}
        </p>
        <p className={`truncate text-[12px] ${light ? "text-white/60" : "text-[#7b806f]"}`}>
          {[post.dateLabel, post.readTime].filter(Boolean).join(" · ")}
        </p>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  HERO — "reading room": fanned magazine covers + search-first       */
/* ================================================================== */

const FAN = [
  { rot: "-rotate-[8deg]", y: "translate-y-5", z: "z-0" },
  { rot: "rotate-0", y: "-translate-y-3", z: "z-10" },
  { rot: "rotate-[8deg]", y: "translate-y-7", z: "z-0" },
];

const Hero = memo(function Hero({ reduce, covers, query, onQuery, popular, onPickCategory }) {
  return (
    <section className={WRAP}>
      <div className="relative overflow-hidden rounded-[30px] border border-[#e8dfce] bg-gradient-to-br from-[#fffdf8] via-[#f8f2e4] to-[#efe5cf] shadow-[0_20px_55px_-38px_rgba(6,40,58,0.35)]">

        {/* ruled-paper texture + glows (single static layer) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent 0 31px, rgba(169,131,39,0.07) 31px 32px), radial-gradient(circle at 0% 0%, rgba(237,207,121,0.28), transparent 38%), radial-gradient(circle at 100% 100%, rgba(85,170,160,0.16), transparent 38%)",
          }}
        />

        <div className="relative grid items-center gap-8 px-4 py-7 sm:px-7 sm:py-9 lg:min-h-[560px] lg:grid-cols-[1fr_1fr] lg:gap-6 lg:px-10 lg:py-6">

          {/* LEFT CONTENT */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative z-10"
          >
            {/* breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-5 text-[12px] font-medium text-[#7b806f] sm:text-[13px]"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="transition hover:text-[#a98327]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#c39a3a]">
                  /
                </li>
                <li aria-current="page" className="font-semibold text-[#a98327]">
                  Blogs
                </li>
              </ol>
            </nav>

            {/* eyebrow */}
            <div className="mb-4 flex items-center gap-3 text-[13px] font-semibold text-[#a98327]">
              <span className="h-px w-8 bg-current" />
              Health &amp; wellness
            </div>

            {/* heading */}
            <h1
              className={`${serif.className} max-w-[600px] text-[clamp(39px,4.3vw,60px)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#092f40]`}
            >
              Knowledge for
              <br />
              <em className="font-medium text-[#a98327]">better health.</em>
            </h1>

            {/* description */}
            <p className="mt-4 max-w-md text-[13px] leading-[1.8] text-[#5d6b6e] sm:text-[14px]">
              Medical explainers and everyday guidance to help you approach
              health decisions with greater confidence.
            </p>

            {/* search */}
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                scrollToArticles();
              }}
              className="mt-6 flex max-w-[520px] items-center gap-2 rounded-full border border-[#d9c9a5] bg-white p-1.5 pl-4 shadow-[0_14px_30px_-20px_rgba(6,40,58,0.45)] transition-colors focus-within:border-[#a98327]"
            >
              <Search size={18} className="shrink-0 text-[#a98327]" />

              <input
                type="search"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                placeholder="Search heart health, tests, recovery…"
                aria-label="Search health articles"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-[#183747] outline-none placeholder:text-[#92918a]"
              />

              <button
                type="submit"
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-[#092f40] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#124c59] sm:px-5 ${FOCUS}`}
              >
                Search
                <ArrowRight size={14} />
              </button>
            </form>

            {/* popular topics */}
            {popular.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[12px] text-[#7b806f]">Popular:</span>

                {popular.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      onPickCategory(c);
                      scrollToArticles();
                    }}
                    className={`rounded-full border border-[#d9c9a5] bg-white/70 px-3 py-1.5 text-[12px] font-semibold text-[#294b53] transition-colors hover:border-[#a98327] hover:bg-white ${FOCUS}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* RIGHT SIDE - FANNED BLOG COVERS */}
          {covers.length > 0 && (
            <div className="relative mx-auto flex w-full max-w-[580px] items-center justify-center py-5 lg:min-h-[480px]">

              {/* subtle decorative glow (gradient, no blur filter) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: "radial-gradient(closest-side, rgba(217,189,120,0.28), transparent)" }}
              />

              {covers.map((post, i) => {
                const fan = FAN[i] ?? FAN[0];

                return (
                  <motion.div
                    key={post.id}
                    initial={reduce ? false : { opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: EASE }}
                    className={`relative -mx-[3%] w-[39%] shrink-0 ${fan.z}`}
                  >
                    <div
                      className={`${fan.rot} ${fan.y} transform-gpu will-change-transform transition-transform duration-300 lg:hover:z-20 lg:hover:scale-[1.04]`}
                    >
                      <Link
                        href={`/blogs/${post.slug}`}
                        aria-label={`Read ${post.title}`}
                        className={`relative block aspect-[3/4] overflow-hidden rounded-[14px] border-2 border-[#d6b56d] bg-[#dce8e4] shadow-[0_14px_24px_-14px_rgba(6,40,58,0.55)] sm:rounded-[22px] sm:border-[4px] ${FOCUS}`}
                      >
                        {/* cover image */}
                        <img
                          src={post.image}
                          alt=""
                          fetchPriority={i === 1 ? "high" : "auto"}
                          decoding="async"
                          className="h-full w-full object-cover"
                        />

                        {/* bottom overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#06283a]/95 via-[#06283a]/20 to-transparent" />

                        {/* category */}
                        <span className="absolute left-2 top-2 max-w-[85%] truncate rounded-full border border-white/60 bg-white/90 px-2 py-1 text-[9px] font-bold text-[#1c5662] sm:left-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-[12px]">
                          {post.category}
                        </span>

                        {/* title */}
                        <p
                          className={`${serif.className} absolute inset-x-2 bottom-2.5 line-clamp-3 text-[12px] font-semibold leading-[1.15] text-white sm:inset-x-3 sm:bottom-4 sm:text-[17px] lg:text-[20px]`}
                        >
                          {post.title}
                        </p>
                      </Link>

                      {/* gold bookmark */}
                      {i === 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 right-3 z-20 grid h-9 w-6 place-items-start justify-center bg-gradient-to-b from-[#f5e19b] to-[#c39a3a] pt-1.5 text-[#06283a] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_78%,0_100%)] sm:right-5 sm:h-11 sm:w-8 sm:pt-2"
                        >
                          <BookOpen size={14} />
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

/* ================================================================== */
/*  FEATURED ARTICLE                                                   */
/* ================================================================== */

const FeaturedArticle = memo(function FeaturedArticle({ post, reduce }) {
  const Icon = ICONS[post.icon] ?? BookOpen;
  return (
    <section className={`${WRAP} mt-10 sm:mt-12`}>
      <motion.article
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="group grid overflow-hidden rounded-[26px] border border-[#c39a3a]/45 bg-[#fffdf8] shadow-[0_24px_55px_-34px_rgba(6,40,58,0.45)] lg:grid-cols-[1.05fr_1fr]"
      >
        <Link
          href={`/blogs/${post.slug}`}
          aria-label={`Read ${post.title}`}
          className="relative block min-h-[220px] overflow-hidden sm:min-h-[290px] lg:min-h-[340px]"
        >
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full transform-gpu object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06283a]/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-[#edcf79]/60 bg-[#06283a]/75 px-3.5 py-1.5 text-[12px] font-semibold text-[#edcf79]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#edcf79]" />
            Featured article
          </span>
        </Link>

        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e9dfca] bg-[#faf6eb] px-3 py-1.5 text-[12px] font-semibold text-[#9a7935]">
            <Icon size={14} />
            {post.category}
          </p>

          <h3
            className={`${serif.className} mt-4 text-[clamp(26px,2.8vw,36px)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#092f40]`}
          >
            {post.title}
          </h3>
          <p className="mt-3 max-w-lg text-[13px] leading-[1.8] text-[#5d6b6e]">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#eadfc4] pt-5">
            <Byline post={post} />
            <Link href={`/blogs/${post.slug}`} className={`${GOLD_BTN} ${FOCUS}`}>
              Read article
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </motion.article>
    </section>
  );
});

/* ================================================================== */
/*  START-HERE TOPICS (built from data)                                */
/* ================================================================== */

const Topics = memo(function Topics({ topics, onPick, reduce }) {
  if (topics.length === 0) return null;
  return (
    <section className={`${WRAP} mt-14 [contain-intrinsic-size:auto_300px] [content-visibility:auto] lg:mt-16`}>
      <SectionTitle kicker="A clearer view of health" title="Make sense of your health." />

      <div className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
        {topics.map((t, i) => {
          const Icon = ICONS[t.post.icon] ?? BookOpen;
          return (
            <motion.button
              key={t.category}
              type="button"
              onClick={() => {
                onPick(t.category);
                scrollToArticles();
              }}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className={`group relative flex min-h-[150px] overflow-hidden rounded-[22px] border border-[#e7dcc4] bg-white text-left shadow-[0_10px_24px_-20px_rgba(6,40,58,0.5)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#c39a3a]/70 ${FOCUS}`}
            >
              <div className="relative z-10 flex w-[66%] flex-col justify-center p-4 sm:p-5">
                <span className="mb-2.5 grid h-9 w-9 place-items-center rounded-xl bg-[#f4eedf] text-[#a98327] transition-colors group-hover:bg-[#06283a] group-hover:text-[#edcf79]">
                  <Icon size={17} />
                </span>
                <h3 className={`${serif.className} text-[22px] font-semibold leading-tight text-[#092f40]`}>
                  {t.category}
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-[1.6] text-[#687477]">
                  {t.count} {t.count === 1 ? "article" : "articles"} · {t.post.title}
                </p>
              </div>
              <div className="absolute inset-y-0 right-0 w-[40%]">
                <img
                  src={t.post.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
});

/* ================================================================== */
/*  ARTICLE CARD                                                       */
/* ================================================================== */

const ArticleCard = memo(function ArticleCard({ post, index, reduce }) {
  const Icon = ICONS[post.icon] ?? BookOpen;
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: (index % PAGE_SIZE) * 0.04, ease: EASE }}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#e8dfcd] bg-[#fffdf8] shadow-[0_10px_24px_-20px_rgba(6,40,58,0.45)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#c39a3a]/60"
    >
      <Link
        href={`/blogs/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="relative block aspect-[16/10] overflow-hidden bg-[#e2eeed]"
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full transform-gpu object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06283a]/45 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-[#fffdf6]/95 px-3 py-1.5 text-[11px] font-bold text-[#1c5662]">
          <Icon size={13} />
          {post.category}
        </span>
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] text-[#06283a] shadow-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight size={16} />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#7b806f]">
          {post.dateLabel && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} className="text-[#a98327]" />
              {post.dateLabel}
            </span>
          )}
          {post.readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={13} className="text-[#a98327]" />
              {post.readTime}
            </span>
          )}
        </div>

        <h3 className={`${serif.className} text-[22px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#092f40]`}>
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-[1.7] text-[#687477]">
          {post.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#eee7d9] pt-3.5">
          <span className="truncate pr-3 text-[12px] font-medium text-[#7b806f]">{post.author}</span>
          <Link
            href={`/blogs/${post.slug}`}
            className={`inline-flex shrink-0 items-center gap-1.5 text-[12px] font-bold text-[#1c5662] transition-colors hover:text-[#a98327] ${FOCUS}`}
          >
            Read article
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
});

/* ================================================================== */
/*  CTA                                                                */
/* ================================================================== */

const CallBand = memo(function CallBand({ reduce }) {
  return (
    <section className={`${WRAP} mt-14 [contain-intrinsic-size:auto_240px] [content-visibility:auto] lg:mt-16`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative overflow-hidden rounded-[26px] border border-[#c39a3a]/65 bg-[linear-gradient(115deg,#06283a,#0a3a48)] px-5 py-7 shadow-[0_24px_55px_-34px_rgba(6,40,58,0.8)] sm:px-8 sm:py-8"
      >
        <div aria-hidden="true" className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-[#edcf79]/20" />
        <div aria-hidden="true" className="absolute -right-2 -top-16 h-48 w-48 rounded-full border border-[#edcf79]/15" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-[#edcf79]">
              <HeartPulse size={15} />
              A helpful next step
            </p>
            <h2 className={`${serif.className} mt-1.5 text-[clamp(26px,3vw,34px)] font-semibold leading-tight text-white`}>
              Bring your questions to the right team.
            </h2>
            <p className="mt-2 text-[13px] leading-[1.7] text-white/70">
              Use these articles as a starting point, not a diagnosis. Your doctor can help
              interpret information in the context of your health and history.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/appointment" className={`${GOLD_BTN} ${FOCUS}`}>
              Book appointment
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/call"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-[13px] font-semibold text-white transition-colors hover:border-[#edcf79] hover:text-[#edcf79]"
            >
              <Phone size={15} />
              Get in touch
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
});

/* ================================================================== */
/*  PAGE  (Header + Footer come from layout)                           */
/* ================================================================== */

export default function BlogsPage() {
  const reduce = useReducedMotion();
  const { blogs } = useBlogs();

  const [category, setCategory] = useState("All Articles");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // input stays instant, grid filtering runs at lower priority
  const deferredQuery = useDeferredValue(query);

  const pickCategory = useCallback((c) => {
    setCategory(c);
    setVisible(PAGE_SIZE);
  }, []);

  const changeQuery = useCallback((v) => {
    setQuery(v);
    setVisible(PAGE_SIZE);
  }, []);

  // computed once per data change, not on every keystroke
  const { categories, countMap, topics, popular, covers, featured, index } = useMemo(() => {
    const countMap = {};
    const firstByCat = {};
    blogs.forEach((b) => {
      countMap[b.category] = (countMap[b.category] || 0) + 1;
      firstByCat[b.category] ??= b;
    });
    const cats = Object.keys(countMap);
    const ranked = cats
      .map((c) => ({ category: c, count: countMap[c], post: firstByCat[c] }))
      .sort((a, b) => b.count - a.count);

    return {
      categories: ["All Articles", ...cats],
      countMap,
      topics: ranked.slice(0, 3),
      popular: ranked.slice(0, 4).map((c) => c.category),
      covers: blogs.slice(0, 3),
      featured: blogs.find((b) => b.featured) ?? blogs[0] ?? null,
      index: blogs.map((b) => [
        b,
        `${b.title ?? ""} ${b.description ?? ""} ${b.category ?? ""}`.toLowerCase(),
      ]),
    };
  }, [blogs]);

  const activeCategory = categories.includes(category) ? category : "All Articles";
  const q = deferredQuery.trim().toLowerCase();
  const isDefaultView = activeCategory === "All Articles" && !q;

  const filtered = useMemo(() => {
    const skip = isDefaultView ? featured : null;
    return index
      .filter(
        ([b, text]) =>
          b !== skip &&
          (activeCategory === "All Articles" || b.category === activeCategory) &&
          (!q || text.includes(q))
      )
      .map(([b]) => b);
  }, [index, featured, isDefaultView, activeCategory, q]);

  const shown = useMemo(() => filtered.slice(0, visible), [filtered, visible]);

  return (
    <LazyMotion features={domAnimation}>
      <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0] pb-14 pt-32 text-[#06283a] sm:pt-32">
        <Hero
          reduce={reduce}
          covers={covers}
          query={query}
          onQuery={changeQuery}
          popular={popular}
          onPickCategory={pickCategory}
        />

        {isDefaultView && featured && <FeaturedArticle post={featured} reduce={reduce} />}

        <Topics topics={topics} onPick={pickCategory} reduce={reduce} />

        {/* ============ ARTICLES (sidebar + grid) ============ */}
        <section id="latest-articles" className={`${WRAP} mt-14 scroll-mt-28 lg:mt-16`}>
          <SectionTitle
            kicker="Your health reading room"
            title="Guidance for everyday decisions."
            sub="Concise explainers designed to make medical topics easier to understand and conversations with your care team more useful."
          />

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-8">
            {/* sidebar */}
            <aside className="relative rounded-[22px] border border-[#e2d4bb] bg-gradient-to-b from-[#f2ebde] to-[#fbf8f1] p-4 shadow-[0_10px_24px_-20px_rgba(6,40,58,0.45)] sm:p-5 lg:sticky lg:top-28">
              <div className="mb-4 flex items-center justify-between">
                <h3 className={`${serif.className} text-[21px] font-semibold text-[#092f40]`}>Browse articles</h3>
                <BookOpen size={17} className="text-[#a98327]" />
              </div>

              <div
                role="tablist"
                aria-label="Filter articles"
                className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
              >
                {categories.map((c) => {
                  const active = activeCategory === c;
                  const count = c === "All Articles" ? blogs.length : countMap[c];
                  return (
                    <button
                      key={c}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => pickCategory(c)}
                      className={`flex shrink-0 snap-start items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-semibold transition-colors lg:w-full ${FOCUS} ${
                        active
                          ? "border-[#06283a] bg-[#06283a] text-[#edcf79]"
                          : "border-transparent bg-white text-[#536e72] hover:border-[#d9c9a5]"
                      }`}
                    >
                      <span className="whitespace-nowrap">{c}</span>
                      <span
                        className={`min-w-6 rounded-full px-1.5 py-0.5 text-center text-[11px] ${
                          active ? "bg-white/15 text-white" : "bg-[#eee3cf] text-[#756b5b]"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* content */}
            <div className="min-w-0">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex w-full min-w-0 items-center gap-2 rounded-full border border-[#e1d7c8] bg-white px-4 py-2.5 focus-within:border-[#a98327] sm:max-w-md">
                  <Search size={16} className="shrink-0 text-[#a98327]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => changeQuery(e.target.value)}
                    placeholder="Search health articles…"
                    aria-label="Search health articles"
                    className="min-w-0 flex-1 bg-transparent text-[13px] text-[#183747] outline-none placeholder:text-[#92918a]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => changeQuery("")}
                      className="text-[12px] font-semibold text-[#176d6b]"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <p className="text-[12px] text-[#7b806f]" aria-live="polite">
                  Showing {shown.length} of {filtered.length} {filtered.length === 1 ? "article" : "articles"}
                </p>
              </div>

              {filtered.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {shown.map((post, i) => (
                      <ArticleCard key={post.id} post={post} index={i} reduce={reduce} />
                    ))}
                  </div>

                  {filtered.length > shown.length && (
                    <div className="mt-8 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisible((v) => v + PAGE_SIZE)}
                        className={`inline-flex h-11 items-center gap-2 rounded-full border border-[#d9c9a5] bg-white px-6 text-[13px] font-semibold text-[#183c49] transition-colors hover:border-[#a98327] hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS}`}
                      >
                        Load more articles
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-[22px] border border-dashed border-[#d8c9a9] bg-white/70 px-5 py-12 text-center">
                  <BookOpen size={28} className="mx-auto mb-3 text-[#a98327]" />
                  <h3 className={`${serif.className} text-[24px] font-semibold text-[#092f40]`}>
                    No articles found
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#6b756f]">
                    Try another search term or choose a different category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      changeQuery("");
                      pickCategory("All Articles");
                    }}
                    className={`${GOLD_BTN} mt-5 ${FOCUS}`}
                  >
                    View all articles
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <CallBand reduce={reduce} />
      </main>
    </LazyMotion>
  );
}