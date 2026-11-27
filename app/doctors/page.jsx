"use client";

import { useEffect, useState } from "react";
import { doctors as staticDoctors } from "@/data/doctors";
import { specialties as staticSpecialties } from "@/data/specialties";
import { getDoctors } from "@/lib/doctors";
import { getSpecialties as fetchSpecialties } from "@/lib/specialties";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Award,
  BedDouble,
  CalendarDays,
  Clock3,
  HeartPulse,
  MapPin,
  Phone,
  Plus,
  Search,
  SearchX,
  Stethoscope,
  Users,
  X,
  UserRound,
} from "lucide-react";

/* =========================================================
   DESIGN SYSTEM (same as About / Specialities pages)
   navy #06283a · ivory #fbf8f0 · sand #f4eedf
   gold #a98327 / #c39a3a / #edcf79
========================================================= */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const EASE = [0.22, 1, 0.36, 1];
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))] sm:px-3";
const SECTION = "py-16 sm:py-20 lg:py-24";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";
const FOCUS_LIGHT =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";
const GOLD_BTN = `inline-flex h-12 items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] px-6 text-[14px] font-bold text-[#06283a] transition-shadow duration-300 hover:shadow-[0_12px_32px_-10px_rgba(237,207,121,0.9)] ${FOCUS}`;
const OUTLINE_BTN = `inline-flex h-12 items-center gap-2.5 rounded-full border border-white/30 px-6 text-[14px] font-semibold text-white transition-colors duration-300 hover:border-[#edcf79] hover:text-[#edcf79] ${FOCUS}`;

const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";

/* =========================================================
   DATA — shared doctor source
========================================================= */

// Only show specialties that have at least one active doctor.
const getSpecialtyOptions = (doctors, specialties) => [
  ["all", "All"],
  ...specialties
    .filter(
      (item) =>
        item.isActive !== false &&
        doctors.some(
          (doctor) =>
            doctor.isActive !== false &&
            String(doctor.specialtyId) === String(item.id)
        )
    )
    .map((item) => [String(item.id), item.title]),
];

const matchesSpecialty = (doctor, value) =>
  value === "all" || String(doctor.specialtyId) === String(value);

const JOURNEY = [
  {
    icon: Stethoscope,
    title: "Heart Health Consultation",
    text: "Discuss your symptoms and concerns with a doctor to understand the appropriate next steps.",
  },
  {
    icon: Activity,
    title: "Cardiac Evaluation",
    text: "Explore recommended heart assessments and diagnostic tests based on your clinical needs.",
  },
  {
    icon: HeartPulse,
    title: "Treatment & Recovery",
    text: "Understand your treatment plan and follow-up care with guidance from your medical team.",
  },
];

const FAQS = [
  [
    "How do I book an appointment?",
    `Use the Book appointment button on this page, or call us on ${PHONE_DISPLAY}. Our team will help you choose the right doctor and time.`,
  ],
  [
    "What should I bring to my first visit?",
    "Bring your previous reports, prescriptions and insurance details so the doctor can review your history.",
  ],
  [
    "Is cashless treatment available?",
    "We work with multiple insurance partners. Cashless treatment depends on insurer terms, policy eligibility and pre-authorisation, so please confirm with the hospital before admission.",
  ],
  [
    "Is the hospital open for emergencies?",
    "Yes. The hospital is open 24 hours, 7 days a week. For urgent concerns, call us or visit directly.",
  ],
];

/* =========================================================
   SHARED PIECES
========================================================= */

function useReveal() {
  const reduce = useReducedMotion();
  return (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.65, delay: reduce ? 0 : delay, ease: EASE },
  });
}

function Heading({ eyebrow, title, highlight, description, light = false, centered = false }) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <div
        className={`mb-4 flex items-center gap-3 text-[14px] font-semibold ${
          light ? "text-[#edcf79]" : "text-[#a98327]"
        } ${centered ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-current" />}
      </div>
      <h2
        className={`${serif.className} text-[clamp(34px,4.4vw,54px)] font-semibold leading-[1.04] tracking-[-0.01em] ${
          light ? "text-white" : "text-[#063b5c]"
        }`}
      >
        {title}{" "}
        {highlight && (
          <em className={`italic ${light ? "text-[#edcf79]" : "text-[#a98327]"}`}>{highlight}</em>
        )}
      </h2>
      {description && (
        <p className={`mt-4 text-[16px] leading-[1.75] ${light ? "text-white/70" : "text-[#6b6657]"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function Glow({ position, strength = 0.16 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(55% 45% at ${position}, rgba(196,154,66,${strength}), transparent 70%)`,
      }}
    />
  );
}

/* =========================================================
   01 — HERO (ivory editorial + departments card + stats bar)
========================================================= */

const HERO_DARK = "#06283a";

const HERO_CSS = `
@keyframes hero-shimmer { to { background-position: -200% 0; } }
@keyframes ecg-draw { from { stroke-dashoffset: 400; } to { stroke-dashoffset: -400; } }
@keyframes hero-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.hero-shimmer { animation: hero-shimmer 6s linear infinite; }
.ecg-line { stroke-dasharray: 400; animation: ecg-draw 3.2s linear infinite; }
.hero-float { animation: hero-float 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .hero-shimmer, .hero-float { animation: none; }
  .ecg-line { animation: none; stroke-dashoffset: 0; }
}
`;

function Hero({ onPickSpecialty, doctors, specialtyData }) {
  const specialties = getSpecialtyOptions(doctors, specialtyData);
  const specialtyCount = Math.max(specialties.length - 1, 0);
  const stats = [
    [Users, `${doctors.length}+`, "Experienced Doctors"],
    [Stethoscope, specialtyCount, "Specialities"],
    [BedDouble, "24×7", "Emergency Care"],
    [Award, "NABH", "Accredited Hospital"],
  ];

  // same filter values as the Directory chips (skip "all" and empty ones)
  const depts = specialties.filter(([value]) => value !== "all")
    .map(([value, label]) => [value, label, doctors.filter((d) => matchesSpecialty(d, value)).length])
    .filter(([, , count]) => count > 0);

  return (
    <section className="relative isolate mt-[120px]">
      <style>{HERO_CSS}</style>

      {/* ivory backdrop */}
      <div className="absolute inset-x-0 -top-[120px] bottom-0 -z-10 overflow-hidden bg-[linear-gradient(180deg,#fdfbf5,#f6f0e0)]">
        <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#edcf79]/25 blur-[120px]" />
        <div className="absolute -right-24 bottom-10 h-[380px] w-[380px] rounded-full bg-[#c39a3a]/15 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 pt-5 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-14 lg:pt-7">
        {/* ---------- COPY ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <nav aria-label="Breadcrumb" className="mb-4 text-[14px] text-[#12384c]">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#a98327]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#a98327]">
                Doctors
              </li>
            </ol>
          </nav>

          <div className="mb-3 flex items-center gap-3 text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#6b6657]">
            <span className="h-[3px] w-10 rounded-full bg-[linear-gradient(90deg,#c39a3a,#edcf79)]" />
            Our medical experts
          </div>

          <h1
            className={`${serif.className} text-[clamp(40px,5.2vw,72px)] font-bold leading-[1] tracking-[-0.02em]`}
            style={{ color: HERO_DARK }}
          >
            Meet Our
            <br />
            <span className="hero-shimmer bg-[linear-gradient(90deg,#a98327,#c39a3a,#e8c565,#c39a3a,#a98327)] bg-[length:200%_100%] bg-clip-text italic text-transparent">
              Specialist Doctors
            </span>
          </h1>

          <p className="mt-4 max-w-[480px] text-[16px] leading-[1.7] text-[#5c6469]">
            A dedicated team of experienced specialists, bringing advanced treatment and
            personalised care for you and your family.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/appointment"
              className={`inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] px-5 text-[14px] font-bold text-[#06283a] shadow-[0_12px_28px_-12px_rgba(169,131,39,0.8)] transition-shadow hover:shadow-[0_16px_34px_-10px_rgba(169,131,39,0.9)] ${FOCUS_LIGHT}`}
            >
              <CalendarDays size={16} />
              Book an Appointment
            </Link>
            <a
              href="#doctors"
              className={`inline-flex h-12 items-center gap-2 rounded-full border border-[rgba(169,131,39,0.4)] bg-white/60 px-5 text-[14px] font-semibold text-[#12384c] transition-colors hover:border-[#a98327] ${FOCUS_LIGHT}`}
            >
              Browse doctors <ArrowRight size={15} />
            </a>
            <a
              href={PHONE_HREF}
              className={`inline-flex h-12 items-center gap-2 px-2 text-[14px] font-semibold text-[#12384c] hover:text-[#a98327] ${FOCUS_LIGHT}`}
            >
              <Phone size={15} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>

        {/* ---------- DEPARTMENTS CARD ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative mx-auto w-full max-w-[500px] lg:ml-auto"
        >
          {/* offset gold outline */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] border-2 border-[#d9b052]/70"
          />

          <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#0a3a55,#06283a_60%,#041c2b)] p-6 shadow-[0_40px_70px_-34px_rgba(6,40,58,0.9)] sm:p-7">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#edcf79]/20 blur-[70px]" />

            <div className="relative flex items-center justify-between gap-3">
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#edcf79]">
                <span className="h-px w-6 bg-current" />
                Our departments
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#edcf79] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#edcf79]" />
                </span>
                Open 24×7
              </span>
            </div>

            <h2
              className={`${serif.className} relative mt-3 text-[clamp(26px,2.8vw,35px)] font-semibold leading-[1.05] text-white`}
            >
              Expert care, <em className="italic text-[#edcf79]">every speciality.</em>
            </h2>

            {/* speciality pills (set the Directory filter) */}
            <div className="relative mt-5 flex flex-wrap gap-2.5">
              {depts.map(([value, label, count]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => onPickSpecialty(value)}
                  className={`group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] py-2 pl-4 pr-1.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:border-[#edcf79] hover:bg-[#edcf79] hover:text-[#06283a] ${FOCUS}`}
                >
                  {label}
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#edcf79] px-1.5 text-[11px] font-bold text-[#06283a] group-hover:bg-[#06283a] group-hover:text-[#edcf79]">
                    {count}
                  </span>
                </button>
              ))}
            </div>

            {/* ECG */}
            <svg viewBox="0 0 300 60" className="relative mt-5 h-10 w-full" fill="none" aria-hidden="true">
              <path
                d="M0 30 H70 L82 30 L90 8 L100 52 L110 20 L118 30 H190 L200 30 L208 14 L216 40 L224 30 H300"
                stroke="#edcf79"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="400"
                className="ecg-line"
              />
            </svg>

            {/* avatar stack */}
            <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-white/15 pt-4">
              <div className="flex items-center">
                {doctors.slice(0, 5).map((d, i) => (
                  d.image ? (
  <img
    key={d.slug}
    src={d.image}
    alt={d.name}
    className="h-10 w-10 rounded-full object-cover"
    loading="lazy"
  />
) : (
  <div
    key={d.slug}
    className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500"
  >
    <span className="text-sm font-semibold">
      {d.name?.replace(/^Dr\.?\s*/i, "").charAt(0).toUpperCase()}
    </span>
  </div>
)
                ))}
                <span className="-ml-3 grid h-10 w-10 place-items-center rounded-full border-2 border-[#06283a] bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[11px] font-bold text-[#06283a]">
                  +{Math.max(doctors.length - 5, 0)}
                </span>
              </div>
              <p className="text-right text-[12px] leading-snug text-white/70">
                <strong className="block text-[14px] text-white">{doctors.length} specialists</strong>
                ready to help you
              </p>
            </div>
          </div>

          {/* floating badge */}
          <div className="hero-float absolute -left-3 -top-4 z-10 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] px-3.5 py-2 text-[11px] font-bold text-[#06283a] shadow-[0_16px_30px_-14px_rgba(6,40,58,0.7)] sm:-left-5">
            <HeartPulse size={14} />
            NABH Accredited
          </div>
        </motion.div>
      </div>

      {/* ---------- STATS BAR ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        className="relative z-20 mx-auto mt-10 w-[min(1080px,calc(100%-40px))] pb-9"
      >
        <dl
          className="grid grid-cols-2 gap-y-5 rounded-[26px] border border-[#c39a3a]/70 px-4 py-5 shadow-[0_30px_60px_-30px_rgba(6,40,58,0.8)] lg:grid-cols-4 lg:py-4"
          style={{ background: HERO_DARK }}
        >
          {stats.map(([Icon, value, label], i) => (
            <div
              key={label}
              className={`flex items-center gap-3 px-3 sm:px-5 lg:justify-center ${
                i > 0 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              <Icon size={31} strokeWidth={1.5} className="shrink-0 text-[#edcf79]" />
              <div>
                <dd className={`${serif.className} text-[26px] font-bold leading-none text-white`}>
                  {value}
                </dd>
                <dt className="mt-1 text-[12px] text-white/75">{label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}

/* =========================================================
   02 — DOCTOR CARD
========================================================= */

function DoctorCard({ doctor, index }) {
  return (
    <motion.article
      key={doctor.slug}
      initial={{
        opacity: 0,
        y: 55,
        scale: 0.94,
        filter: "blur(5px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{
        once: false,
        amount: 0.2,
        margin: "0px 0px -35px 0px",
      }}
      transition={{
        duration: 0.7,
        delay: (index % 4) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -5,
        transition: { duration: 0.3 },
      }}
      className="group relative flex min-w-0 flex-col pt-1"
    >
      {/* CARD BACKGROUND */}
      <div className="absolute inset-x-0 bottom-0 top-76px rounded-[20px] border border-[#f0cfd2] bg-linear-to-b from-[#fffafa] via-[#fff5f5] to-[#f9eaea] shadow-[0_8px_22px_rgba(140,76,83,0.07)] transition-all duration-500 group-hover:border-[#e7aeb5] group-hover:shadow-[0_14px_28px_rgba(166,95,103,0.15)] sm:top-22" />

      {/* CIRCULAR DOCTOR IMAGE */}
      <div className="relative z-20 mx-auto h-37.5 w-37.5 shrink-0 rounded-full bg-linear-to-br from-[#d6ad55] via-white to-[#d99ba2] p-0.75 shadow-[0_8px_22px_rgba(166,95,103,0.18)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_15px_30px_rgba(166,95,103,0.28)] sm:h-41.25 sm:w-41.25 lg:h-43.75 lg:w-43.75">
        <div className="h-full w-full overflow-hidden rounded-full border-4 border-white bg-[#f8eded] ring-1 ring-[#e9b8bd]">
         {doctor.image ? (
  <img
    src={doctor.image}
    alt={doctor.name}
    loading="lazy"
    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
  />
) : (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff9f7] via-[#f8e9e8] to-[#efd5d3]">
    {/* Soft decorative glow */}
    <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#d9ad61]/15 blur-2xl" />

    <div className="absolute -bottom-7 -left-5 h-24 w-24 rounded-full bg-[#d99ba2]/20 blur-2xl" />

    {/* Avatar circle */}
    <div className="relative flex h-[72%] w-[72%] items-center justify-center rounded-full border border-[#e8c5b7] bg-gradient-to-br from-white/90 via-[#fff5f2] to-[#f2dedd] shadow-[0_8px_22px_rgba(166,95,103,0.12)] transition-transform duration-700 group-hover:scale-105">
      <UserRound
        className="h-[58%] w-[58%] text-[#b77d78]"
        strokeWidth={1.15}
      />

      {/* Small golden accent */}
      <div className="absolute bottom-[12%] h-1 w-8 rounded-full bg-gradient-to-r from-[#d9ad61] to-[#d99ba2]" />
    </div>
  </div>
)}
        </div>
      </div>

      {/* SPECIALITY BADGE */}
      <div className="relative z-30 -mt-4 flex min-h-8.5 items-center justify-center px-2 sm:-mt-5">
        <span className="inline-flex max-w-full items-center justify-center rounded-full border border-[#efc8ca] bg-white px-3 py-2 text-center text-[8px] font-bold uppercase leading-tight tracking-wide text-[#a65f67] shadow-[0_5px_16px_rgba(166,95,103,0.14)] transition-all duration-300 group-hover:border-[#d9ad61] sm:text-[9px]">
          {doctor.specialty}
        </span>
      </div>

      {/* DOCTOR DETAILS */}
      <div className="relative z-10 flex flex-1 flex-col px-4 pb-3 pt-3 sm:px-4 sm:pt-4">
        <h3 className="wrap-break-word text-center font-serif text-[15px] font-semibold leading-snug text-[#12384c] sm:text-[17px]">
          {doctor.name}
        </h3>

        <p className="mt-1 text-center text-[10px] leading-4 text-[#78848a] sm:text-[11px]">
          {doctor.qualification}
        </p>

        {/* VIEW PROFILE */}
        <Link
          href={`/doctors/${doctor.slug}`}
          aria-label={`View ${doctor.name} profile`}
          className="mt-2.5 flex w-full items-center justify-between gap-2 border-t border-[#edcfd1] pt-2.5 text-left"
        >
          <span className="text-[10px] font-semibold text-[#a65f67] transition-colors duration-300 group-hover:text-[#12384c] sm:text-[11px]">
            View Profile
          </span>

          <ArrowRight
            size={17}
            className="text-[#bd777c] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#12384c]"
          />
        </Link>
      </div>

      {/* HOVER ACCENT */}
      <div className="pointer-events-none absolute bottom-0 left-5 right-5 z-20 h-0.75 origin-center scale-x-0 rounded-full bg-linear-to-r from-[#d9ad61] via-[#d99ba2] to-[#d9ad61] transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  );
}

/* =========================================================
   03 — DIRECTORY (search + speciality chips + cards)
========================================================= */

function Directory({
  query: doctorNameFilter,
  setQuery: setDoctorNameFilter,
  specialty: specialtyFilter,
  setSpecialty: setSpecialtyFilter,
  doctors,
  specialtyData,
}) {
  const reveal = useReveal();

  const name = doctorNameFilter.trim().toLowerCase();
  const filteredDoctors = doctors.filter(
    (d) => d.isActive !== false && d.name.toLowerCase().includes(name) && matchesSpecialty(d, specialtyFilter)
  );
  const specialties = getSpecialtyOptions(doctors, specialtyData);

  const reset = () => {
    setDoctorNameFilter("");
    setSpecialtyFilter("all");
  };

  return (
    <section
      id="doctors"
      className={`relative scroll-mt-28 overflow-hidden bg-[#f8f6f0] ${SECTION}`}
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#edcf79]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 rounded-full bg-[#063b5c]/10 blur-3xl" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()}>
          <Heading
            eyebrow="Our medical experts"
            title="Find the right"
            highlight="specialist for you."
            description="Explore our specialists and find care tailored to your needs."
          />
        </motion.div>

        <motion.div {...reveal(0.05)} className="mt-10 grid gap-4">
          <label className="relative block w-full max-w-lg">
            <span className="sr-only">Search doctor by name</span>
            <Search
              size={18}
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#a98327]"
            />
            <input
              type="search"
              value={doctorNameFilter}
              onChange={(e) => setDoctorNameFilter(e.target.value)}
              placeholder="Search doctor by name"
              className={`h-14 w-full rounded-full border border-[rgba(169,131,39,0.4)] bg-white/80 pl-12 pr-12 text-[15px] text-[#2c2a25] shadow-[0_18px_40px_-26px_rgba(40,30,8,0.45)] backdrop-blur-md transition-colors placeholder:text-[#9a937f] focus:border-[#c39a3a] ${FOCUS_LIGHT}`}
            />
            {doctorNameFilter && (
              <button
                type="button"
                onClick={() => setDoctorNameFilter("")}
                aria-label="Clear search"
                className={`absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#6b6657] hover:bg-[#f4eedf] ${FOCUS_LIGHT}`}
              >
                <X size={16} />
              </button>
            )}
          </label>

          <div
            role="group"
            aria-label="Filter by speciality"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {specialties.map(([value, label]) => {
              const on = value === specialtyFilter;
              const count = doctors.filter((d) => d.isActive !== false && matchesSpecialty(d, value)).length;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSpecialtyFilter(value)}
                  className={`relative flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[14px] font-semibold transition-colors duration-300 ${FOCUS_LIGHT} ${
                    on
                      ? "border-transparent text-[#edcf79]"
                      : "border-[rgba(169,131,39,0.35)] bg-white/70 text-[#063b5c] hover:text-[#a98327]"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="doc-spec-active"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#06283a] shadow-[0_10px_24px_-10px_rgba(6,40,58,0.8)]"
                    />
                  )}
                  <span className="relative">{label}</span>
                  <span
                    className={`relative grid h-5 min-w-[20px] place-items-center rounded-full px-1.5 text-[11px] ${
                      on ? "bg-[#edcf79] text-[#06283a]" : "bg-[#f4eedf] text-[#a98327]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <p aria-live="polite" className="mt-6 text-[14px] text-[#6b6657]">
          Showing{" "}
          <strong className="font-semibold text-[#063b5c]">{filteredDoctors.length}</strong> of{" "}
          {doctors.filter((doctor) => doctor.isActive !== false).length} doctors
        </p>

        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-9 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
            {filteredDoctors.map((doctor, index) => (
              <DoctorCard key={doctor.slug} doctor={doctor} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[28px] border border-dashed border-[rgba(169,131,39,0.5)] bg-white/70 px-6 py-14 text-center backdrop-blur-sm">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#063b5c,#0b5a86)] text-[#edcf79]">
              <SearchX size={26} strokeWidth={1.6} />
            </span>
            <h3 className={`${serif.className} mt-5 text-[30px] font-semibold text-[#063b5c]`}>
              No specialists found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] leading-[1.7] text-[#6b6657]">
              Try another doctor name or select a different speciality.
            </p>
            <button
              type="button"
              onClick={reset}
              className={`mt-6 inline-flex h-12 items-center rounded-full bg-[#06283a] px-6 text-[14px] font-semibold text-[#edcf79] ${FOCUS_LIGHT}`}
            >
              Clear search &amp; filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   04 — CARE JOURNEY
========================================================= */

function Journey() {
  const reveal = useReveal();

  return (
    <section className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}>
      <Glow position="90% 0%" strength={0.2} />
      <Glow position="5% 100%" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-14 sm:mb-16">
          <Heading
            light
            eyebrow="Heart care, with compassion"
            title="Your heart deserves"
            highlight="special care."
            description="Discover personalised cardiac care and expert guidance for every step of your heart health journey."
          />
        </motion.div>

        <div className="relative grid gap-9 md:grid-cols-3 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-[16.6%] right-[16.6%] top-[34px] hidden border-t border-dashed border-[#edcf79]/40 md:block"
          />

          {JOURNEY.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              {...reveal(i * 0.1)}
              className="relative rounded-[26px] border border-[rgba(237,207,121,0.28)] bg-[linear-gradient(160deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))] p-7 pt-10 sm:p-8 sm:pt-11"
            >
              <span
                className={`${serif.className} absolute left-7 top-0 grid h-[68px] w-[68px] -translate-y-1/2 place-items-center rounded-full border border-[#edcf79]/60 bg-[#06283a] text-[26px] font-semibold text-[#edcf79] shadow-[0_0_0_6px_#06283a] sm:left-8`}
              >
                {i + 1}
              </span>
              <span className="mt-2 grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[#06283a]">
                <Icon size={24} strokeWidth={1.7} />
              </span>
              <h3 className={`${serif.className} mt-5 text-[28px] font-semibold leading-tight text-white`}>
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.7] text-white/70">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   05 — FAQ
========================================================= */

function Faq() {
  const reveal = useReveal();
  const [open, setOpen] = useState(0);

  return (
    <section className={`bg-[#f4eedf] ${SECTION}`}>
      <div className={`${WRAP} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <motion.div {...reveal()} className="lg:sticky lg:top-32 lg:self-start">
          <Heading
            eyebrow="Before you visit"
            title="Questions,"
            highlight="answered."
            description="Everything you need to know before booking your first consultation."
          />
          <a
            href={PHONE_HREF}
            className={`mt-7 inline-flex h-12 items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.5)] px-6 text-[14px] font-semibold text-[#063b5c] transition-colors hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
          >
            <Phone size={16} />
            {PHONE_DISPLAY}
          </a>
        </motion.div>

        <motion.ul {...reveal(0.1)} className="grid gap-3">
          {FAQS.map(([question, answer], i) => {
            const on = open === i;
            return (
              <li
                key={question}
                className={`overflow-hidden rounded-[22px] border bg-[#fffdf8] transition-[border-color,box-shadow] duration-300 ${
                  on
                    ? "border-[#c39a3a] shadow-[0_24px_44px_-28px_rgba(169,131,39,0.6)]"
                    : "border-[rgba(169,131,39,0.3)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? -1 : i)}
                  className={`flex w-full items-center justify-between gap-4 px-6 py-5 text-left ${FOCUS_LIGHT}`}
                >
                  <span
                    className={`${serif.className} text-[clamp(20px,2vw,25px)] font-semibold leading-snug text-[#063b5c]`}
                  >
                    {question}
                  </span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      on
                        ? "rotate-45 bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[#06283a]"
                        : "bg-[#06283a] text-[#edcf79]"
                    }`}
                  >
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className="max-w-[62ch] px-6 pb-6 text-[15px] leading-[1.75] text-[#6b6657]">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

/* =========================================================
   06 — CLOSING CTA
========================================================= */

function Cta() {
  const reveal = useReveal();
  const reduce = useReducedMotion();

  return (
    <section className={`relative overflow-hidden bg-[#fbf8f0] ${SECTION}`}>
      <motion.div {...reveal()} className={WRAP}>
        <div className="relative overflow-hidden rounded-[28px] p-[1.5px] shadow-[0_40px_80px_-40px_rgba(6,40,58,0.8)] sm:rounded-[34px]">
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <motion.div
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="aspect-square w-[250%] shrink-0 bg-[conic-gradient(from_0deg,transparent_0_68%,#edcf79_84%,#fff3c4_90%,transparent_100%)]"
            />
          </div>

          <div className="relative overflow-hidden rounded-[26.5px] bg-[linear-gradient(160deg,#0a3a55,#041c2b)] px-6 py-14 text-center sm:rounded-[32.5px] sm:px-12 sm:py-16">
            <Glow position="50% 0%" strength={0.25} />
            <div className="relative">
              <Heading
                light
                centered
                eyebrow="Golden Heart Hospital"
                title="Ready to consult a"
                highlight="specialist?"
                description="Speak to our team, or reserve a visit with one of our specialists."
              />

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/appointment" className={GOLD_BTN}>
                  <CalendarDays size={17} />
                  Book appointment
                </Link>
                <a href={PHONE_HREF} className={OUTLINE_BTN}>
                  <Phone size={16} />
                  {PHONE_DISPLAY}
                </a>
              </div>

              <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[14px] text-white/65">
                <li className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-[#edcf79]" />
                  Wright Town, Jabalpur, Madhya Pradesh 482002
                </li>
                <li className="inline-flex items-center gap-2">
                  <Clock3 size={15} className="text-[#edcf79]" />
                  Open 24 hours, 7 days a week
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function DoctorsPage() {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("all");

  // Show local data immediately; replace it with API data when the API is available.
  const [doctors, setDoctors] = useState(() =>
    staticDoctors.filter((doctor) => doctor.isActive !== false)
  );
  const [specialtyData, setSpecialtyData] = useState(() =>
    staticSpecialties.filter((item) => item.isActive !== false)
  );

  useEffect(() => {
    let mounted = true;

    Promise.all([getDoctors(), fetchSpecialties()])
      .then(([doctorData, specialtyDataResult]) => {
        if (!mounted) return;

        if (Array.isArray(doctorData)) {
          setDoctors(doctorData.filter((doctor) => doctor.isActive !== false));
        }

        if (Array.isArray(specialtyDataResult)) {
          setSpecialtyData(
            specialtyDataResult.filter((item) => item.isActive !== false)
          );
        }
      })
      .catch((error) => {
        console.error("Unable to load doctors/specialties. Using static data:", error);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // Hero specialty click: set filter, clear name search, scroll to directory.
  const pickSpecialty = (value) => {
    setQuery("");
    setSpecialty(value);
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative flow-root min-h-screen overflow-x-clip bg-[#f7f4ec] text-[#12384c]">
      <Hero onPickSpecialty={pickSpecialty} doctors={doctors} specialtyData={specialtyData} />
      <Directory
        query={query}
        setQuery={setQuery}
        specialty={specialty}
        setSpecialty={setSpecialty}
        doctors={doctors}
        specialtyData={specialtyData}
      />
      <Journey />
      <Faq />
      <Cta />
    </main>
  );
}
