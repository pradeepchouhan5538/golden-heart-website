"use client";

import { useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  HeartPulse,
  Heart,
  UsersRound,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Clock3,
  Activity,
  HandHeart,
  Phone,
} from "lucide-react";

import { useEvents } from "@/lib/useEvents";

/* ================================================================== */
/*  SHARED WITH ABOUT PAGE                                             */
/*  If these already exist in your project (WRAP, EASE, serif, Glow,   */
/*  GOLD_BTN, OUTLINE_BTN) delete the local copies below and import    */
/*  the originals so both pages always stay identical.                 */
/* ================================================================== */

// Same width as the Doctor profile page container.
// Top spacing comes from <main className="pt-28 sm:pt-32"> (header offset).
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]";

const EASE = [0.22, 1, 0.36, 1];

// Same serif as the Doctor profile page. If you already export it from a shared
// file, delete this and import it instead.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const GOLD_BTN =
  "inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] h-11 px-5 text-[13px] font-semibold text-[#06283a] shadow-[0_14px_30px_-12px_rgba(237,207,121,0.65)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";

const OUTLINE_BTN =
  "inline-flex items-center gap-2 rounded-full border border-[#edcf79]/50 h-11 px-5 text-[13px] font-semibold text-white transition duration-300 hover:border-[#edcf79] hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";

function Glow({ position = "50% 0%", strength = 0.16 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(circle at ${position}, rgba(237,207,121,${strength}), transparent 55%)`,
      }}
    />
  );
}

/* ================================================================== */
/*  DATA                                                               */
/* ================================================================== */

// Data comes from data/events.js (fallback) or the API — see lib/eventsApi.js
const ICONS = { health: HeartPulse, awareness: Activity, community: HandHeart };

const PILLARS = [
  { icon: HeartPulse, title: "Health camps", description: "Preventive check-ups for the community." },
  { icon: Heart, title: "Heart awareness", description: "Cardiac health and prevention." },
  { icon: UsersRound, title: "Community care", description: "Health education and wellness." },
];


/* ================================================================== */
/*  SECTIONS                                                           */
/* ================================================================== */

function SectionTitle({ kicker, title, sub }) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 text-[13px] font-semibold text-[#a98327]">
        <span className="h-px w-8 bg-current" />
        {kicker}
      </div>
      <h2
        className={`${serif.className} mt-2.5 text-[clamp(30px,3.2vw,43px)] font-semibold leading-[1.05] tracking-[-0.01em] text-[#063b5c]`}
      >
        {title}
      </h2>
      {sub && <p className="mt-2.5 max-w-xl text-[13px] leading-[1.75] text-[#5d6b6e]">{sub}</p>}
    </div>
  );
}

const CAPSULES = [
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=85",
    alt: "Free health check-up camp",
    chip: "Health camps",
    wrap: "w-[30%] h-[210px] sm:h-[300px] lg:h-[340px] lg:translate-y-5",
    delay: 0.1,
  },
  {
    src: "/images/hero/events-hero.png",
    alt: "Community health event at Golden Heart Hospital",
    chip: "Golden Heart Hospital",
    wrap: "w-[38%] h-[250px] sm:h-[360px] lg:h-[405px]",
    delay: 0.22,
  },
  {
    src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=85",
    alt: "Community wellness program",
    chip: "Community care",
    wrap: "w-[30%] h-[195px] sm:h-[280px] lg:h-[315px] lg:-translate-y-3",
    delay: 0.34,
  },
];

function Hero({ reduce, nextEvent }) {
  return (
    <section
      className={`${WRAP} relative isolate`}
    >
      {/* soft light + outlined watermark */}
      <div className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0 -z-10 overflow-hidden">
        <Glow position="80% 30%" strength={0.28} />
        <span
          aria-hidden="true"
          className={`${serif.className} absolute -bottom-6 -left-2 select-none text-[clamp(120px,24vw,320px)] font-semibold leading-none text-transparent`}
          style={{ WebkitTextStroke: "1px rgba(169,131,39,0.22)" }}
        >
          Events
        </span>
      </div>

      <div className="grid items-center gap-8 py-2 sm:py-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* copy */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-[#063b5c]/60">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#a98327]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#a98327]">
                Events
              </li>
            </ol>
          </nav>

          <div className="mb-3 flex items-center gap-3 text-[13px] font-semibold text-[#a98327]">
            <span className="h-px w-10 bg-current" />
            Hospital events &amp; initiatives
          </div>

          <h1
            className={`${serif.className} text-[clamp(38px,4.6vw,60px)] font-semibold leading-[0.98] tracking-[-0.02em] text-[#063b5c]`}
          >
            Events &amp; updates.
            <br />
            <em className="bg-gradient-to-r from-[#a98327] via-[#d6b255] to-[#a98327] bg-clip-text italic text-transparent">
              Care beyond
              <br className="hidden sm:block" /> the hospital.
            </em>
          </h1>

          <p className="mt-5 max-w-md text-[13px] leading-[1.8] sm:text-[14px] text-[#4f5f63]">
            Explore health camps, awareness programs and community initiatives
            by Golden Heart Hospital, Jabalpur.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#upcoming-events" className={GOLD_BTN}>
              <CalendarDays size={17} />
              Explore events
            </a>
            <Link
              href="/call"
              className="inline-flex items-center gap-2 rounded-full border border-[#063b5c]/25 h-11 px-5 text-[13px] font-semibold text-[#063b5c] transition duration-300 hover:border-[#a98327] hover:bg-[#a98327]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]"
            >
              <Phone size={16} />
              Talk to us
            </Link>
          </div>
        </motion.div>

        {/* capsule triptych */}
        <div className="mx-auto flex w-full max-w-[560px] items-center justify-center gap-2.5 sm:gap-4">
          {CAPSULES.map((c) => (
            <motion.div
              key={c.chip}
              initial={reduce ? false : { opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: c.delay, ease: EASE }}
              className={`relative shrink-0 ${c.wrap}`}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-full border border-[#a98327]/45 bg-[#0d4a63] p-1 shadow-[0_30px_60px_-24px_rgba(6,40,58,0.55)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <img
                    src={c.src}
                    alt={c.alt}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06283a]/55 via-transparent to-transparent" />
                </div>
              </div>

              <span className="absolute bottom-5 left-1/2 max-w-[92%] -translate-x-1/2 truncate rounded-full border border-white/30 bg-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md sm:bottom-7 sm:px-4 sm:text-[13px]">
                {c.chip}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* next-up bar */}
      {nextEvent && (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        className="relative mt-8 flex flex-col gap-4 rounded-[24px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] p-3 pl-5 shadow-[0_24px_50px_-26px_rgba(6,40,58,0.7)] sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:pl-7"
      >
        <div className="flex items-center gap-4">
          <span className="relative grid h-3 w-3 shrink-0 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#6fe0b0]/60" />
            <span className="relative h-2 w-2 rounded-full bg-[#6fe0b0]" />
          </span>
          <div className="leading-tight">
            <span className="block text-[12px] text-white/55">Next up</span>
            <span className="block text-[14px] font-semibold text-white">
              {nextEvent.title}
              <span className="ml-2 font-normal text-[#edcf79]">· {nextEvent.dateLabel}</span>
            </span>
          </div>
        </div>

        <Link
          href="/call"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] h-11 px-5 text-[13px] font-semibold text-[#06283a] transition duration-300 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]"
        >
          Contact for details
          <ArrowUpRight size={16} />
        </Link>
      </motion.div>
      )}
    </section>
  );
}

function Pillars({ reduce }) {
  return (
    <section className={`${WRAP} mt-10 sm:mt-12`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="grid divide-y divide-[#a98327]/20 overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.35)] bg-[#fffdf8] shadow-[0_20px_44px_-26px_rgba(6,40,58,0.35)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="group flex items-center gap-4 p-4 sm:p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79] ring-4 ring-[#edcf79]/30 transition-transform duration-300 group-hover:scale-105">
                <Icon size={20} strokeWidth={1.7} />
              </span>
              <div>
                <h3 className={`${serif.className} text-[18px] font-semibold text-[#063b5c]`}>
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-5 text-[#6b6657]">{item.description}</p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

function Featured({ reduce, event }) {
  if (!event) return null;
  const FEATURED = event;
  const isPast = event.isPast;

  return (
    <section className={`${WRAP} mt-14 lg:mt-16`}>
      <SectionTitle
        kicker="Featured event"
        title="A healthier community starts with awareness."
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative mt-8 grid overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] sm:rounded-[28px] lg:grid-cols-[1.5fr_1fr]"
      >
        {/* main */}
        <div className="group relative isolate min-h-[300px] overflow-hidden sm:min-h-[360px] lg:min-h-[400px]">
          <img
            src={FEATURED.image}
            alt="Healthcare professionals supporting community health"
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06283a] via-[#06283a]/55 to-[#06283a]/15" />
          <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-[#edcf79]/20 sm:rounded-[22px]" />

          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#edcf79]/50 bg-[#06283a]/70 px-4 py-2 text-[13px] font-semibold text-[#edcf79] backdrop-blur-md sm:left-7 sm:top-7">
            <span
              className={`h-2 w-2 rounded-full ${isPast ? "bg-white/60" : "animate-pulse bg-[#6fe0b0]"}`}
            />
            {isPast ? "Completed event" : "Featured event"}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="text-[13px] font-semibold text-[#edcf79]">Community wellness</p>
            <h3
              className={`${serif.className} mt-1.5 text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.02] text-white`}
            >
              {FEATURED.title}
            </h3>
            <p className="mt-2.5 max-w-lg text-[13px] leading-[1.7] text-white/75">
              {FEATURED.description}
            </p>
          </div>
        </div>

        {/* ticket stub */}
        <div className="relative flex flex-col justify-between gap-6 border-t border-dashed border-[#edcf79]/40 bg-[linear-gradient(160deg,#0d4a63,#06283a_75%)] p-5 sm:p-7 lg:border-l lg:border-t-0">
          <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#fbf8f0]" />
          <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#fbf8f0] lg:-left-3 lg:-bottom-3 lg:right-auto lg:top-auto" />
          <Glow position="100% 0%" strength={0.18} />

          <div className="relative">
            <p className="text-[13px] text-white/60">Event date</p>
            <div className="mt-1 flex items-end gap-3">
              <span
                className={`${serif.className} text-[62px] font-semibold leading-[0.9] text-[#edcf79]`}
              >
                {FEATURED.day}
              </span>
              <span className="pb-1.5 leading-tight">
                <span className="block text-[18px] font-semibold text-white">{FEATURED.month}</span>
                <span className="block text-[14px] text-white/60">{FEATURED.year}</span>
              </span>
            </div>
          </div>

          <div className="relative flex items-center gap-3 rounded-2xl border border-[#edcf79]/25 bg-white/5 p-4 backdrop-blur">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edcf79]/15 text-[#edcf79]">
              <MapPin size={19} />
            </span>
            <div>
              <p className="text-[12px] text-white/55">Location</p>
              <p className="text-[14px] font-semibold text-white">{FEATURED.location}</p>
            </div>
          </div>

          <Link href="/call" className={`${GOLD_BTN} relative justify-center`}>
            Contact for details
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

function EventPoster({ event, index, reduce }) {
  const Icon = ICONS[event.icon] ?? HeartPulse;
  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      className="group relative isolate flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[24px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.65)]"
    >
      <img
        src={event.image}
        alt={event.title}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#06283a]/35 via-[#06283a]/30 to-[#06283a]/95" />
      <div className="pointer-events-none absolute inset-2 rounded-[18px] border border-[#edcf79]/20" />

      {/* top */}
      <div className="flex items-start justify-between p-5">
        <span className="rounded-full border border-[#edcf79]/50 bg-[#06283a]/70 px-3.5 py-1.5 text-[13px] font-semibold text-[#edcf79] backdrop-blur-md">
          {event.status}
        </span>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] text-[#06283a] shadow-lg">
          <Icon size={21} strokeWidth={1.7} />
        </span>
      </div>

      {/* bottom */}
      <div className="p-5 pt-0">
        <p className="text-[13px] font-semibold text-[#edcf79]">{event.category}</p>
        <h3
          className={`${serif.className} mt-1 text-[25px] font-semibold leading-[1.08] text-white`}
        >
          {event.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.65] text-white/75">
          {event.description}
        </p>

        <ul className="mt-4 space-y-2.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
          <li className="flex items-center gap-3 text-[13px] text-white">
            <CalendarDays size={16} className="shrink-0 text-[#edcf79]" />
            {event.dateLabel}
          </li>
          <li className="flex items-center gap-3 text-[13px] text-white">
            <Clock3 size={16} className="shrink-0 text-[#edcf79]" />
            {event.timeLabel}
          </li>
          <li className="flex items-start gap-3 text-[13px] text-white">
            <MapPin size={16} className="mt-0.5 shrink-0 text-[#edcf79]" />
            {event.location}
          </li>
        </ul>

        <Link
          href="/call"
          className="mt-4 flex items-center justify-between rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] py-1 pl-5 pr-1 text-[13px] font-semibold text-[#06283a] transition duration-300 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]"
        >
          Contact for details
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </Link>
      </div>
    </motion.article>
  );
}

function Browse({ reduce, events }) {
  const [selected, setSelected] = useState("All Events");

  const filters = ["All Events", ...new Set(events.map((e) => e.category))];
  const activeFilter = filters.includes(selected) ? selected : "All Events";

  const filteredEvents =
    activeFilter === "All Events"
      ? events
      : events.filter((event) => event.category === activeFilter);

  return (
    <section id="upcoming-events" className={`${WRAP} mt-14 scroll-mt-32 lg:mt-16`}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionTitle
          kicker="Browse events"
          title="Discover our healthcare initiatives"
          sub="Camps, awareness programs and community drives from Golden Heart Hospital."
        />

        <div
          role="tablist"
          aria-label="Filter events"
          className="flex flex-wrap gap-1.5 self-start rounded-[22px] border border-[rgba(169,131,39,0.35)] bg-[#fffdf8] p-1.5 shadow-[0_14px_30px_-20px_rgba(6,40,58,0.4)] sm:rounded-full lg:self-auto"
        >
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(filter)}
                className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327] ${
                  active ? "text-[#edcf79]" : "text-[#6b6657] hover:text-[#063b5c]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="events-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#06283a] shadow-md"
                  />
                )}
                <span className="relative">{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredEvents.map((event, index) => (
            <EventPoster key={event.id} event={event} index={index} reduce={reduce} />
          ))}
        </AnimatePresence>
      </div>

      {filteredEvents.length === 0 && (
        <div className="rounded-[22px] border border-dashed border-[rgba(169,131,39,0.45)] bg-[#fffdf8] px-6 py-12 text-center">
          <CalendarDays size={28} className="mx-auto text-[#a98327]" />
          <h3 className={`${serif.className} mt-3 text-[20px] font-semibold text-[#063b5c]`}>
            No events in this category
          </h3>
          <p className="mt-1 text-[13px] text-[#6b6657]">
            Select another category to explore our initiatives.
          </p>
        </div>
      )}
    </section>
  );
}

function CallBand({ reduce }) {
  return (
    <section className={`${WRAP} mt-14 lg:mt-16`}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] sm:rounded-[28px]"
      >
        <Glow position="90% 20%" strength={0.22} />
        <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/20 sm:inset-2.5 sm:rounded-[22px]" />

        <div className="relative flex flex-col items-start justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2
              className={`${serif.className} text-[clamp(26px,3vw,36px)] font-semibold leading-[1.1] text-white`}
            >
              Want to join our next camp?
            </h2>
            <p className="mt-2 text-[13px] leading-[1.7] text-white/70">
              Call Golden Heart Hospital for dates, timings and registration details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/call" className={GOLD_BTN}>
              <Phone size={16} />
              Contact us
            </Link>
            <Link href="/appointment" className={OUTLINE_BTN}>
              Book appointment
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ================================================================== */
/*  PAGE  (Header + Footer come from layout)                           */
/* ================================================================== */

export default function EventsPage() {
  const reduce = useReducedMotion();
  const { events } = useEvents(); // API data, or data/events.js if API fails

  const featured = events.find((e) => e.featured) ?? null;
  const list = events.filter((e) => e !== featured);
  const nextEvent = list.find((e) => !e.isPast) ?? null;

  return (
    <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0] pb-14 pt-28 text-[#063b5c] sm:pt-32">
      <Hero reduce={reduce} nextEvent={nextEvent} />
      <Pillars reduce={reduce} />
      <Featured reduce={reduce} event={featured} />
      <Browse reduce={reduce} events={list} />
      <CallBand reduce={reduce} />
    </main>
  );
}