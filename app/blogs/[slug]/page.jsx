
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Cormorant_Garamond } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  ChevronRight,
  ChevronDown,
  HeartPulse,
  Share2,
  Copy,
  Check,
  Phone,
  Stethoscope,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import { useBlogs } from "@/lib/useBlogs";

/* =========================================================
   DESIGN SYSTEM
========================================================= */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const WRAP =
  "mx-auto w-[min(1240px,calc(100%-28px))] sm:w-[min(1240px,calc(100%-48px))]";

const GOLD =
  "bg-gradient-to-b from-[#f5e19b] to-[#d6b255]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a98327]";

const slugId = (index) => `article-section-${index}`;

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

function formatDate(date) {
  if (!date) return "";

  const d = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(String(date))
      ? `${date}T00:00:00`
      : date
  );

  if (Number.isNaN(d.getTime())) return "";

  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/* =========================================================
   READING PROGRESS
========================================================= */



/* =========================================================
   ARTICLE HERO
========================================================= */

function ArticleHero({ post }) {
  return (
    <header className="relative overflow-hidden rounded-[25px] border border-[#e8dfcd] bg-gradient-to-br from-[#fffdf8] via-[#faf5e9] to-[#f0e6d3] px-5 py-7 shadow-[0_15px_45px_-35px_rgba(6,40,58,0.35)] sm:rounded-[30px] sm:px-9 sm:py-9 lg:px-12 lg:py-10">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(237,207,121,0.23), transparent 38%), radial-gradient(circle at 0% 100%, rgba(85,170,160,0.10), transparent 38%)",
        }}
      />

      <div className="relative max-w-[900px]">

        {/* CATEGORY */}

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dfc991] bg-white/80 px-3.5 py-2 text-[11px] font-bold text-[#92712e]">
            <HeartPulse size={14} />
            {post.category}
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#89918a]">
            Health & Wellness Journal
          </span>
        </div>

        {/* TITLE */}

        <h1
          className={`${serif.className} max-w-[850px] text-[clamp(34px,4.5vw,57px)] font-semibold leading-[1.07] tracking-[-0.035em] text-[#092f40]`}
        >
          {post.title}
        </h1>

        {/* DESCRIPTION */}

        <p className="mt-5 max-w-[760px] text-[13px] leading-[1.9] text-[#647276] sm:text-[15px]">
          {post.description}
        </p>

        {/* AUTHOR AND META */}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-[#e4d8c0] pt-5">

          <div className="flex min-w-0 items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#d5b66c] bg-[#092f40] text-[12px] font-bold text-[#edcf79]">
              {getInitials(post.author)}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold text-[#173e4a]">
                {post.author}
              </p>

              <p className="mt-0.5 truncate text-[11px] text-[#858477]">
                {post.authorRole || "Patient Education Team"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#737d77]">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-[#a98327]" />
              {formatDate(post.publishedAt || post.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={14} className="text-[#a98327]" />
              {post.readTime}
            </span>
          </div>

        </div>
      </div>
    </header>
  );
}

/* =========================================================
   ADAPTIVE IMAGE

   IMPORTANT:
   - No forced aspect ratio
   - No object-cover
   - Original image ratio preserved
   - Portrait, square and landscape supported
========================================================= */

function AdaptiveImage({
  src,
  alt = "",
  caption,
  featured = false,
}) {
  if (!src) return null;

  return (
    <figure
      className={`my-7 overflow-hidden rounded-[20px] border border-[#e7dcc7] bg-[#f2eee5] sm:rounded-[24px] ${
        featured
          ? "my-0 border-[3px] border-[#d6b56d] sm:border-[4px]"
          : ""
      }`}
    >
      <div
        className={`flex w-full items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#f5f0e5,#e9eeeb)] p-2 sm:p-3 ${
          featured
            ? "min-h-[220px] sm:min-h-[300px]"
            : "min-h-[140px]"
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading={featured ? "eager" : "lazy"}
          fetchPriority={featured ? "high" : "auto"}
          decoding="async"
          className={`block h-auto max-h-[560px] max-w-full object-contain ${
            featured
              ? "max-h-[420px] sm:max-h-[560px]"
              : "max-h-[460px]"
          }`}
        />
      </div>

      {caption && (
        <figcaption className="border-t border-[#e7dcc7] bg-[#fffdf8] px-4 py-3 text-center text-[11px] leading-relaxed text-[#78817c]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* =========================================================
   ARTICLE CONTENT RENDERER
========================================================= */

function ArticleContent({ content }) {
  if (!Array.isArray(content) || !content.length) {
    return (
      <div className="rounded-2xl border border-[#e8dfcd] bg-white p-6 text-[14px] text-[#687477]">
        Article content is currently unavailable.
      </div>
    );
  }

  return (
    <div className="min-w-0">

      {content.map((block, index) => {
        const id = slugId(index);

        switch (block.type) {
          case "p":
            return (
              <p
                key={index}
                className="mb-5 text-[15px] leading-[1.95] text-[#52666b] sm:text-[16px] sm:leading-[2]"
              >
                {block.text}
              </p>
            );

          case "h2":
            return (
              <h2
                id={id}
                key={index}
                className={`${serif.className} scroll-mt-32 mb-5 mt-11 border-b border-[#e9dfc9] pb-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#092f40] sm:mt-14 sm:text-[35px]`}
              >
                {block.text}
              </h2>
            );

          case "h3":
            return (
              <h3
                key={index}
                className={`${serif.className} mb-3 mt-8 text-[23px] font-semibold leading-tight text-[#174b59] sm:text-[27px]`}
              >
                {block.text}
              </h3>
            );

          case "list":
            return (
              <ul
                key={index}
                className="mb-7 mt-2 space-y-3 rounded-[16px] border border-[#e9dfcc] bg-[#fffdf8] p-4 sm:p-5"
              >
                {block.items?.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-[14px] leading-[1.85] text-[#52666b] sm:text-[15px]"
                  >
                    <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#b99142]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );

          case "tip":
            return (
              <div
                key={index}
                className="relative my-8 overflow-hidden rounded-[18px] border border-[#ddc994] bg-gradient-to-br from-[#faf3e2] to-[#fffdf8] p-5 sm:p-6"
              >
                <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-[#f0d88d] to-[#ad8537]" />

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#092f40] text-[#edcf79]">
                    <HeartPulse size={18} />
                  </span>

                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a17b2c]">
                      Health insight
                    </p>

                    <p className="text-[14px] leading-[1.9] text-[#405a60]">
                      {block.text}
                    </p>
                  </div>
                </div>
              </div>
            );

          case "image":
            return (
              <AdaptiveImage
                key={index}
                src={block.src || block.image}
                alt={block.alt || ""}
                caption={block.caption}
              />
            );

          default:
            return null;
        }
      })}

    </div>
  );
}

/* =========================================================
   TABLE OF CONTENTS
========================================================= */

function TableOfContents({ items }) {
  const [active, setActive] = useState(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return;

    const handleScroll = () => {
      let current = items[0]?.id;

      items.forEach((item) => {
        const element = document.getElementById(item.id);

        if (element && element.getBoundingClientRect().top < 165) {
          current = item.id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  if (!items.length) return null;

  return (
    <div className="rounded-[21px] border border-[#e8dfcd] bg-[#fffdf8] p-5 shadow-[0_12px_35px_-28px_rgba(6,40,58,0.45)]">

      <div className="mb-4 flex items-center gap-3 border-b border-[#eee5d4] pb-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f4eedf] text-[#a98327]">
          <BookOpen size={18} />
        </span>

        <div>
          <h3 className={`${serif.className} text-[22px] font-semibold text-[#092f40]`}>
            In this article
          </h3>
          <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#9a8a6b]">
            Quick navigation
          </p>
        </div>
      </div>

      <nav aria-label="Table of contents" className="space-y-1">
        {items.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className={`group flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-[12px] leading-[1.5] transition-colors ${FOCUS} ${
              active === item.id
                ? "bg-[#092f40] font-semibold text-[#edcf79]"
                : "text-[#657477] hover:bg-[#f5efe3] hover:text-[#174b59]"
            }`}
          >
            <span className={`mt-0.5 text-[10px] ${
              active === item.id ? "text-[#edcf79]" : "text-[#b99a57]"
            }`}>
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{item.text}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

/* =========================================================
   SHARE ARTICLE
========================================================= */

function ShareArticle({ title }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy article link:", window.location.href);
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url: window.location.href,
        });
      } catch {
        // Sharing cancelled.
      }
    } else {
      copyLink();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={share}
        aria-label="Share article"
        className={`grid h-10 w-10 place-items-center rounded-full border border-[#e5dac5] bg-white text-[#174b59] transition hover:border-[#bd9849] hover:bg-[#f8f1df] ${FOCUS}`}
      >
        <Share2 size={16} />
      </button>

      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy article link"
        className={`grid h-10 w-10 place-items-center rounded-full border border-[#e5dac5] bg-white text-[#174b59] transition hover:border-[#bd9849] hover:bg-[#f8f1df] ${FOCUS}`}
      >
        {copied ? (
          <Check size={16} className="text-green-700" />
        ) : (
          <Copy size={15} />
        )}
      </button>
    </div>
  );
}

/* =========================================================
   RELATED ARTICLES
========================================================= */

function RelatedCard({ post }) {
  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e8dfcd] bg-[#fffdf8] transition duration-300 hover:-translate-y-1 hover:border-[#bd9849]/70 hover:shadow-[0_16px_35px_-24px_rgba(6,40,58,0.45)] ${FOCUS}`}
    >
      {/* Adaptive card image: no cropping */}

      <div className="flex h-[180px] items-center justify-center overflow-hidden bg-[#f1eee6] p-2">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.025]"
        />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="mb-2 w-fit rounded-full bg-[#f4eedf] px-3 py-1 text-[10px] font-bold text-[#94732e]">
          {post.category}
        </span>

        <h3 className={`${serif.className} line-clamp-3 text-[22px] font-semibold leading-tight text-[#092f40]`}>
          {post.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-[12px] leading-[1.7] text-[#718080]">
          {post.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#eee5d4] pt-3 mt-4 text-[12px] font-bold text-[#1c5662]">
          Read article
          <ArrowUpRight
            size={16}
            className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>
    </Link>
  );
}

/* =========================================================
   EXPERT CTA
========================================================= */

function ArticleCTA() {
  return (
    <section className="relative mt-14 overflow-hidden rounded-[25px] border border-[#c39a3a]/55 bg-gradient-to-br from-[#06283a] via-[#0a3c4b] to-[#10505a] px-5 py-7 shadow-[0_20px_50px_-32px_rgba(6,40,58,0.7)] sm:px-9 sm:py-9">

      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-[#edcf79]/20" />
      <div className="pointer-events-none absolute -right-5 -top-16 h-48 w-48 rounded-full border border-[#edcf79]/20" />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#edcf79]">
            <Stethoscope size={15} />
            Expert medical guidance
          </p>

          <h2 className={`${serif.className} mt-2 text-[30px] font-semibold leading-tight text-white sm:text-[37px]`}>
            Your health deserves the right care.
          </h2>

          <p className="mt-2 max-w-lg text-[13px] leading-[1.8] text-white/70">
            Have questions about your health? Connect with our
            healthcare team for personalised medical guidance.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href="/appointment"
            className={`inline-flex h-11 items-center gap-2 rounded-full ${GOLD} px-5 text-[12px] font-bold text-[#06283a] shadow-lg transition hover:-translate-y-0.5`}
          >
            Book appointment
            <ArrowRight size={15} />
          </Link>

          <Link
            href="/call"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-[12px] font-semibold text-white transition hover:border-[#edcf79] hover:text-[#edcf79]"
          >
            <Phone size={15} />
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   NOT FOUND
========================================================= */

function ArticleNotFound() {
  return (
    <main className="min-h-screen bg-[#fbf8f0] px-4 pb-20 pt-36 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#f1e8d5] text-[#a98327]">
        <BookOpen size={30} />
      </div>

      <h1 className={`${serif.className} mt-5 text-[36px] font-semibold text-[#092f40]`}>
        Article not found
      </h1>

      <p className="mt-2 text-[14px] text-[#687477]">
        The article may have been moved or is no longer available.
      </p>

      <Link
        href="/blogs"
        className={`mt-6 inline-flex h-11 items-center gap-2 rounded-full ${GOLD} px-5 text-[13px] font-bold text-[#06283a]`}
      >
        <ArrowLeft size={15} />
        Back to Blogs
      </Link>
    </main>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function BlogSlugPage() {
  const params = useParams();
  const slug = params?.slug;

  const { blogs = [] } = useBlogs();


  const [mobileTOC, setMobileTOC] = useState(false);

  const post = useMemo(
    () => blogs.find((blog) => blog.slug === slug),
    [blogs, slug]
  );

  const toc = useMemo(() => {
    if (!post?.content) return [];

    return post.content
      .map((block, index) => {
        if (block.type !== "h2") return null;

        return {
          id: slugId(index),
          text: block.text,
        };
      })
      .filter(Boolean);
  }, [post]);

  const related = useMemo(() => {
    if (!post) return [];

    const sameCategory = blogs.filter(
      (blog) =>
        blog.slug !== post.slug &&
        blog.category === post.category
    );

    const otherCategory = blogs.filter(
      (blog) =>
        blog.slug !== post.slug &&
        blog.category !== post.category
    );

    return [...sameCategory, ...otherCategory].slice(0, 3);
  }, [blogs, post]);



  if (!post) {
    return <ArticleNotFound />;
  }

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#fbf9f3] pb-16 pt-32 sm:pt-32 lg:pt-32 text-[#06283a]">


      <div className={WRAP}>

        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[12px] text-[#8b8a7c]"
        >
          <Link href="/" className={`transition hover:text-[#a98327] ${FOCUS}`}>
            Home
          </Link>

          <ChevronRight size={13} />

          <Link href="/blogs" className={`transition hover:text-[#a98327] ${FOCUS}`}>
            Blogs
          </Link>

          <ChevronRight size={13} />

          <span className="max-w-[220px] truncate font-semibold text-[#a98327]">
            {post.category}
          </span>
        </nav>

        {/* HERO */}

        <ArticleHero post={post} />

        {/* FEATURED IMAGE - NATURAL DIMENSIONS */}

        <div className="mt-7">
          <AdaptiveImage
            src={post.image}
            alt={post.title}
            featured
          />
        </div>

        {/* MAIN ARTICLE AREA */}

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,780px)_280px] lg:justify-between lg:gap-10">

          {/* ARTICLE */}

          <article className="min-w-0">

            {/* ARTICLE INTRO */}

            <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#e8dfcd] pb-5">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a98327]">
                  <span className="h-px w-6 bg-current" />
                  Patient education
                </p>

                <h2 className={`${serif.className} mt-1 text-[27px] font-semibold text-[#092f40] sm:text-[30px]`}>
                  Understanding the topic
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full border border-[#e9dfcd] bg-white px-3 py-2 text-[11px] text-[#75817c]">
                  <Clock3 size={13} className="text-[#a98327]" />
                  {post.readTime}
                </span>

                <ShareArticle title={post.title} />
              </div>
            </div>

            {/* CONTENT */}

            <ArticleContent content={post.content} />

            {/* DISCLAIMER */}

            <div className="mt-10 rounded-[18px] border border-[#d9e4df] bg-[#eff5f0] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#dceae0] text-[#17645c]">
                  <AlertCircle size={19} />
                </span>

                <div>
                  <h3 className="text-[13px] font-bold text-[#174b59]">
                    Medical Disclaimer
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[1.9] text-[#55716d]">
                    This article is intended for general educational
                    purposes only. It should not be considered a
                    substitute for professional medical advice,
                    diagnosis or treatment. Always consult your
                    healthcare provider for individual medical guidance.
                  </p>
                </div>
              </div>
            </div>

            {/* ARTICLE FOOTER */}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-[#e8dfcd] py-5">
              <Link
                href="/blogs"
                className={`inline-flex items-center gap-2 text-[12px] font-bold text-[#1c5662] transition hover:text-[#a98327] ${FOCUS}`}
              >
                <ArrowLeft size={16} />
                Back to all articles
              </Link>

              <ShareArticle title={post.title} />
            </div>

          </article>

          {/* SIDEBAR */}

          <aside className="space-y-5 lg:sticky lg:top-28">

            {/* DESKTOP TOC */}

            <div className="hidden lg:block">
              <TableOfContents items={toc} />
            </div>

            {/* MOBILE / TABLET TOC */}

            <div className="overflow-hidden rounded-[19px] border border-[#e8dfcd] bg-[#fffdf8] lg:hidden">
              <button
                type="button"
                onClick={() => setMobileTOC((value) => !value)}
                aria-expanded={mobileTOC}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <span className="flex items-center gap-2 text-[13px] font-bold text-[#092f40]">
                  <BookOpen size={17} className="text-[#a98327]" />
                  In this article
                </span>

                <ChevronDown
                  size={17}
                  className={`text-[#a98327] transition-transform ${
                    mobileTOC ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileTOC && (
                <div className="border-t border-[#eee5d4] p-3">
                  <TableOfContents items={toc} />
                </div>
              )}
            </div>

            {/* EXPERT CARD */}

            <div className="relative overflow-hidden rounded-[22px] border border-[#c39a3a]/45 bg-gradient-to-br from-[#06283a] to-[#10505a] p-5">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-[#edcf79]/20" />

              <div className="relative">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#edcf79]">
                  <HeartPulse size={19} />
                </span>

                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#edcf79]">
                  Expert care
                </p>

                <h3 className={`${serif.className} mt-1 text-[25px] font-semibold leading-tight text-white`}>
                  Your health, our priority.
                </h3>

                <p className="mt-2 text-[12px] leading-[1.8] text-white/70">
                  Connect with our healthcare team for personalised guidance.
                </p>

                <Link
                  href="/appointment"
                  className={`mt-5 inline-flex h-10 items-center gap-2 rounded-full ${GOLD} px-4 text-[12px] font-bold text-[#06283a]`}
                >
                  Book appointment
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* ARTICLE DETAILS */}

            <div className="rounded-[20px] border border-[#e8dfcd] bg-[#fffdf8] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#a98327]">
                Article details
              </p>

              <div className="mt-4 space-y-4">

                <div className="flex items-center gap-3">
                  <CalendarDays size={16} className="text-[#a98327]" />
                  <div>
                    <p className="text-[10px] text-[#99917d]">Published</p>
                    <p className="text-[12px] font-semibold text-[#254954]">
                      {formatDate(post.publishedAt || post.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 size={16} className="text-[#a98327]" />
                  <div>
                    <p className="text-[10px] text-[#99917d]">Reading time</p>
                    <p className="text-[12px] font-semibold text-[#254954]">
                      {post.readTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BookOpen size={16} className="text-[#a98327]" />
                  <div>
                    <p className="text-[10px] text-[#99917d]">Category</p>
                    <p className="text-[12px] font-semibold text-[#254954]">
                      {post.category}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </aside>
        </div>

        {/* RELATED ARTICLES */}

        {related.length > 0 && (
          <section className="mt-16 border-t border-[#e7dcc7] pt-10 sm:mt-20">

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#a98327]">
                  <span className="h-px w-7 bg-current" />
                  Continue reading
                </p>

                <h2 className={`${serif.className} mt-2 text-[33px] font-semibold leading-tight text-[#092f40] sm:text-[40px]`}>
                  More health insights.
                </h2>

                <p className="mt-1 text-[12px] text-[#7c8580]">
                  Explore more articles from our health library.
                </p>
              </div>

              <Link
                href="/blogs"
                className={`hidden items-center gap-2 text-[12px] font-bold text-[#1c5662] transition hover:text-[#a98327] sm:flex ${FOCUS}`}
              >
                View all articles
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((article) => (
                <RelatedCard key={article.id} post={article} />
              ))}
            </div>

            <Link
              href="/blogs"
              className="mt-6 flex items-center justify-center gap-2 text-[12px] font-bold text-[#1c5662] sm:hidden"
            >
              View all articles
              <ArrowRight size={15} />
            </Link>
          </section>
        )}

        {/* FINAL CTA */}

        <ArticleCTA />

        {/* BACK TO TOP */}

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-full border border-[#e4d8c0] bg-white px-5 py-2.5 text-[11px] font-semibold text-[#52666b] transition hover:border-[#bd9849] hover:text-[#a98327]"
          >
            Back to top
            <ArrowUpRight size={14} />
          </button>
        </div>

      </div>
    </main>
  );
}
