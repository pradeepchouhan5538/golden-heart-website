"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Accessibility,
  Activity,
  Apple,
  ArrowRight,
  CalendarDays,
  HeartPulse,
  Microscope,
  Phone,
  Scan,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  Wind,
  X,
} from "lucide-react";

/* =========================================================
   DESIGN SYSTEM (shared with Header, Hero, Footer, Home)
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

const GOLD_BTN = `inline-flex h-12 items-center gap-2.5 rounded-full bg-[#edcf79] px-6 text-[14px] font-semibold text-[#06283a] transition-colors duration-300 hover:bg-white ${FOCUS}`;
const OUTLINE_BTN = `inline-flex h-12 items-center gap-2.5 rounded-full border border-white/30 px-6 text-[14px] font-semibold text-white transition-colors duration-300 hover:border-[#edcf79] hover:text-[#edcf79] ${FOCUS}`;

const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";

/* =========================================================
   DATA — one source for the cards and the spotlight.
   `group` powers the filter chips.
========================================================= */

const GROUPS = ["All", "Clinical care", "Diagnostics", "Hospital support"];

const SPECIALITIES = [
  {
    no: "01",
    icon: ShieldCheck,
    group: "Hospital support",
    title: "C.S.S.D.",
    subtitle: "Sterile Care",
    image: "/images/specialities/cssd.jpg",
    description:
      "Professional sterilization and infection control support for safe hospital care.",
    services: [
      "Sterilization Services",
      "Infection Control",
      "Instrument Processing",
      "Disinfection Services",
      "OT Sterile Support",
      "Biomedical Safety",
    ],
  },
  {
    no: "02",
    icon: HeartPulse,
    group: "Clinical care",
    title: "Cardiology",
    subtitle: "Heart Care",
    image: "/images/specialities/cardiology.jpg",
    description:
      "Cardiology is a branch of internal medicine focused on the diagnosis, treatment, and prevention of disorders of the heart and blood vessels. Physicians who specialize in this field are known as cardiologists.",
    services: [
      "Open Heart Surgery",
      "Septal Myectomy",
      "Coronary Angioplasty",
      "Coronary Angiography",
      "Heart Valve Replacement",
      "Pacemaker Implantation",
      "Bypass Surgery",
      "Video Assisted Thoracoscopic Surgery",
      "Thoracoscopy",
      "Lung Transplant Surgery",
      "Therapeutic Bronchoscopy",
      "Aortic Valve Replacement",
      "Thrombectomy",
      "Pulmonary Valve Implantation",
      "Aortic Arch Replacement",
      "TAVR Procedure",
      "Cardiac Resynchronisation Therapy",
      "Implantable Cardioverter Defibrillator",
    ],
  },
  {
    no: "03",
    icon: Activity,
    group: "Clinical care",
    title: "Cathlab",
    subtitle: "Cardiac Procedures",
    image: "/images/specialities/cathlab.jpg",
    description:
      "Modern cardiac catheterization services for diagnosis and minimally invasive procedures.",
    services: [
      "Coronary Angiography",
      "Coronary Angioplasty",
      "Peripheral Angioplasty",
      "Stenting Procedures",
      "Cardiac Catheterization",
      "Interventional Cardiology",
      "Emergency Cardiac Procedures",
    ],
  },
  {
    no: "04",
    icon: Apple,
    group: "Clinical care",
    title: "Dietitian",
    subtitle: "Nutrition Care",
    image: "/images/specialities/dietitian.jpg",
    description:
      "Personalized nutrition guidance supporting recovery, wellness and long-term health.",
    services: [
      "Clinical Diet Planning",
      "Cardiac Diet",
      "Diabetic Diet",
      "Weight Management",
      "Post-Surgery Nutrition",
      "Therapeutic Nutrition",
    ],
  },
  {
    no: "05",
    icon: Stethoscope,
    group: "Clinical care",
    title: "Doctors",
    subtitle: "Expert Consultation",
    image: "/images/specialities/doctors.jpg",
    description:
      "Experienced doctors providing consultation and patient-focused medical care.",
    services: [
      "Specialist Consultation",
      "Medical Evaluation",
      "Second Opinion",
      "Follow-up Consultation",
      "Preventive Care",
      "Personalized Treatment Planning",
    ],
  },
  {
    no: "06",
    icon: Users,
    group: "Clinical care",
    title: "Nursing",
    subtitle: "Patient Care",
    image: "/images/specialities/nursing.jpg",
    description:
      "Dedicated nursing teams focused on safety, comfort and compassionate patient care.",
    services: [
      "24/7 Nursing Care",
      "Critical Care Nursing",
      "Post-Operative Care",
      "Medication Support",
      "Patient Monitoring",
      "Recovery Support",
    ],
  },
  {
    no: "07",
    icon: Syringe,
    group: "Clinical care",
    title: "Operation Theater",
    subtitle: "Surgical Care",
    image: "/images/specialities/operation-theater.jpg",
    description:
      "Well-equipped surgical facilities supported by coordinated medical teams.",
    services: [
      "Cardiac Surgery",
      "Major Surgical Procedures",
      "Minor Procedures",
      "Pre-Operative Care",
      "Post-Operative Care",
      "Surgical Team Support",
    ],
  },
  {
    no: "08",
    icon: Microscope,
    group: "Diagnostics",
    title: "Pathology",
    subtitle: "Laboratory Diagnostics",
    image: "/images/specialities/pathology.jpg",
    description:
      "Reliable laboratory diagnostics supporting accurate evaluation and treatment planning.",
    services: [
      "Blood Investigations",
      "Biochemistry",
      "Hematology",
      "Clinical Pathology",
      "Histopathology",
      "Diagnostic Testing",
    ],
  },
  {
    no: "09",
    icon: Accessibility,
    group: "Clinical care",
    title: "Physiotherapy",
    subtitle: "Rehabilitation Care",
    image: "/images/specialities/physiotherapy.jpg",
    description:
      "Personalized rehabilitation programs designed to support recovery and mobility.",
    services: [
      "Cardiac Rehabilitation",
      "Post-Surgical Rehabilitation",
      "Mobility Training",
      "Pain Management",
      "Strength & Conditioning",
      "Recovery Programs",
    ],
  },
  {
    no: "10",
    icon: Wind,
    group: "Clinical care",
    title: "Pulmonology",
    subtitle: "Respiratory Care",
    image: "/images/specialities/pulmonology.jpg",
    description:
      "Specialized respiratory care for lung conditions and breathing-related concerns.",
    services: [
      "Respiratory Evaluation",
      "Lung Disease Management",
      "Breathing Disorders",
      "Bronchoscopy Support",
      "Respiratory Monitoring",
      "Pulmonary Care",
    ],
  },
  {
    no: "11",
    icon: Scan,
    group: "Diagnostics",
    title: "Radiology",
    subtitle: "Medical Imaging",
    image: "/images/specialities/radiology.jpg",
    description:
      "Modern diagnostic imaging supporting accurate diagnosis and treatment planning.",
    services: [
      "X-Ray",
      "Ultrasound",
      "CT Scan",
      "MRI",
      "Digital Imaging",
      "Diagnostic Radiology",
    ],
  },
];

const TOTAL_SERVICES = SPECIALITIES.reduce((n, s) => n + s.services.length, 0);

// same slug rule as before: "C.S.S.D." -> "c-s-s-d"
const slugOf = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const TECH_POINTS = [
  { icon: Activity, label: "Modern equipment" },
  { icon: Users, label: "Skilled teams" },
  { icon: ShieldCheck, label: "Patient safety" },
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

function Heading({
  eyebrow,
  title,
  highlight,
  description,
  light = false,
  centered = false,
}) {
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
          <em
            className={`italic ${light ? "text-[#edcf79]" : "text-[#a98327]"}`}
          >
            {highlight}
          </em>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[16px] leading-[1.75] ${
            light ? "text-white/70" : "text-[#6b6657]"
          }`}
        >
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
   01 — HERO
========================================================= */

function Hero() {
  return (
    <section
      // top margin = header height (topbar + capsule); reduce if SHOW_TOPBAR = false
      className={`${WRAP} relative mt-[120px] min-h-[400px] overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] sm:mt-[124px] sm:rounded-[28px] lg:min-h-[440px]`}
    >
      <Image
        src="/images/hero/specilaity-hero.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1320px) 1280px, 100vw"
        className="object-cover object-right"
      />
      {/* navy fade keeps the text readable, the photo shows on the right */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#06283a_0%,rgba(6,40,58,0.94)_38%,rgba(6,40,58,0.5)_72%,rgba(6,40,58,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[#06283a]/55 sm:hidden" />
      <Glow position="10% 100%" />
      <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/20 sm:inset-2.5 sm:rounded-[22px]" />

      <div className="relative flex h-full min-h-[400px] items-center px-6 py-14 sm:px-12 lg:min-h-[440px]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl"
        >
          <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/60">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#edcf79]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#edcf79]">
                Departments
              </li>
            </ol>
          </nav>

          <div className="mb-4 flex items-center gap-3 text-[14px] font-semibold text-[#edcf79]">
            <span className="h-px w-8 bg-current" />
            Departments & services
          </div>

          <h1
            className={`${serif.className} text-[clamp(40px,6vw,72px)] font-semibold leading-[1] tracking-[-0.015em] text-white`}
          >
            Advanced care across{" "}
            <em className="italic text-[#edcf79]">every speciality.</em>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-[1.75] text-white/75">
            Comprehensive medical departments with expert teams, modern
            technology and patient-focused care.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {[
              { icon: Users, label: "Expert teams" },
              { icon: Activity, label: "Modern facilities" },
              { icon: HeartPulse, label: "Patient focused" },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#edcf79]/35 bg-white/[0.07] py-1.5 pl-1.5 pr-4 text-[14px] font-semibold text-white"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#edcf79] text-[#06283a]">
                  <Icon size={15} />
                </span>
                {label}
              </span>
            ))}
          </div>

          <p className="mt-6 text-[14px] text-white/55">
            {SPECIALITIES.length} departments · {TOTAL_SERVICES} services
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   02 — DEPARTMENT DIRECTORY (search + filter + cards)
========================================================= */

function DeptCard({ item, matches, delay }) {
  const Icon = item.icon;

  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      <Link
        href={`/specialities/${slugOf(item.title)}`}
        className={`group relative flex h-full flex-col rounded-[22px] border border-[rgba(169,131,39,0.3)] bg-[#fffdf8] shadow-[0_18px_40px_-28px_rgba(40,30,8,0.4)] transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-[#c39a3a] hover:shadow-[0_30px_55px_-26px_rgba(40,30,8,0.5)] sm:rounded-[26px] ${FOCUS_LIGHT}`}
      >
        {/* photo — clipped in its own wrapper so the medallion can overlap it */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-t-[21px] bg-[#0d3a50] sm:rounded-t-[25px]">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07] motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.7),transparent_60%)]" />
          <span
            className={`${serif.className} absolute left-4 top-4 rounded-full border border-white/35 bg-[#06283a]/60 px-3.5 py-1 text-[16px] font-semibold leading-tight text-[#edcf79]`}
          >
            {item.no}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col px-6 pb-5">
          <span className="-mt-8 mb-3 grid h-14 w-14 place-items-center rounded-full border border-[#c39a3a]/70 bg-[#06283a] text-[#edcf79] shadow-[0_0_0_5px_#fffdf8] transition-colors duration-500 group-hover:bg-[#edcf79] group-hover:text-[#06283a]">
            <Icon size={22} strokeWidth={1.7} />
          </span>

          <span className="text-[13px] font-semibold text-[#a98327]">
            {item.subtitle}
          </span>
          <h3
            className={`${serif.className} mt-0.5 text-[30px] font-semibold leading-tight text-[#063b5c]`}
          >
            {item.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[15px] leading-[1.65] text-[#6b6657]">
            {item.description}
          </p>

          {matches.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-[12px] text-[#6b6657]">Matches:</span>
              {matches.map((m) => (
                <span
                  key={m}
                  className="rounded-full bg-[#f4eedf] px-2.5 py-1 text-[12px] font-semibold text-[#063b5c]"
                >
                  {m}
                </span>
              ))}
            </div>
          )}

          <div className="flex-1" />
          <div className="mt-5 flex items-center justify-between border-t border-[rgba(169,131,39,0.2)] pt-4">
            <span className="text-[14px] text-[#6b6657]">
              {item.services.length} services
            </span>
            <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#063b5c]">
              View department
              <span className="grid h-8 w-8 place-items-center rounded-full border border-[rgba(169,131,39,0.45)] text-[#a98327] transition-colors duration-300 group-hover:bg-[#06283a] group-hover:text-[#edcf79]">
                <ArrowRight size={14} />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </motion.li>
  );
}

function HelpCard() {
  return (
    <li>
      <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[22px] bg-[#06283a] p-8 sm:rounded-[26px]">
        <Glow position="100% 0%" strength={0.22} />
        <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/25 sm:inset-2.5 sm:rounded-[20px]" />
        <div className="relative">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-[#edcf79]/50 text-[#edcf79]">
            <Stethoscope size={22} />
          </span>
          <h3
            className={`${serif.className} mt-6 text-[32px] font-semibold leading-tight text-white`}
          >
            Not sure which department?
          </h3>
          <p className="mt-3 text-[15px] leading-[1.7] text-white/70">
            Speak to our team and we will guide you to the right specialist.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/appointment" className={GOLD_BTN}>
              <CalendarDays size={16} />
              Book appointment
            </Link>
            <a href={PHONE_HREF} className={OUTLINE_BTN}>
              <Phone size={15} />
              Call us
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}

function Directory() {
  const reveal = useReveal();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  const q = query.trim().toLowerCase();

  const results = useMemo(
    () =>
      SPECIALITIES.filter(
        (s) =>
          (group === "All" || s.group === group) &&
          (!q ||
            [s.title, s.subtitle, s.description, ...s.services].some((t) =>
              t.toLowerCase().includes(q)
            ))
      ).map((s) => ({
        ...s,
        matches: q
          ? s.services.filter((x) => x.toLowerCase().includes(q)).slice(0, 3)
          : [],
      })),
    [q, group]
  );

  const reset = () => {
    setQuery("");
    setGroup("All");
  };

  return (
    <section id="departments" className={`scroll-mt-28 ${SECTION}`}>
      <div className={WRAP}>
        <motion.div {...reveal()}>
          <Heading
            eyebrow="Clinical departments"
            title="Explore our"
            highlight="care."
            description="Choose a department to see its services, or search for a procedure such as angiography, MRI or diet planning."
          />
        </motion.div>

        {/* controls */}
        <motion.div
          {...reveal(0.05)}
          className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <label className="relative block w-full lg:max-w-md">
            <span className="sr-only">Search departments and services</span>
            <Search
              size={18}
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#a98327]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a department or service"
              className={`h-12 w-full rounded-full border border-[rgba(169,131,39,0.4)] bg-[#fffdf8] pl-12 pr-11 text-[15px] text-[#2c2a25] placeholder:text-[#9a937f] ${FOCUS_LIGHT}`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className={`absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#6b6657] hover:bg-[#f4eedf] ${FOCUS_LIGHT}`}
              >
                <X size={16} />
              </button>
            )}
          </label>

          <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
            {GROUPS.map((g) => {
              const on = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGroup(g)}
                  className={`h-11 rounded-full border px-5 text-[14px] font-semibold transition-colors duration-300 ${FOCUS_LIGHT} ${
                    on
                      ? "border-[#06283a] bg-[#06283a] text-[#edcf79]"
                      : "border-[rgba(169,131,39,0.4)] text-[#063b5c] hover:bg-[#f4eedf]"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </motion.div>

        <p
          aria-live="polite"
          className="mt-5 text-[14px] text-[#6b6657]"
        >
          Showing {results.length} of {SPECIALITIES.length} departments
        </p>

        {results.length > 0 ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item, i) => (
              <DeptCard
                key={item.title}
                item={item}
                matches={item.matches}
                delay={Math.min(i, 5) * 0.05}
              />
            ))}
            <HelpCard />
          </ul>
        ) : (
          <div className="mt-6 rounded-[24px] border border-dashed border-[rgba(169,131,39,0.45)] bg-[#fffdf8] px-6 py-14 text-center">
            <h3
              className={`${serif.className} text-[30px] font-semibold text-[#063b5c]`}
            >
              No department matches “{query}”.
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[15px] leading-[1.7] text-[#6b6657]">
              Try a different word, or call our team and we will point you to
              the right specialist.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={reset}
                className={`inline-flex h-12 items-center rounded-full border border-[rgba(169,131,39,0.5)] px-6 text-[14px] font-semibold text-[#063b5c] transition-colors hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
              >
                Show all departments
              </button>
              <a
                href={PHONE_HREF}
                className={`inline-flex h-12 items-center gap-2 rounded-full bg-[#06283a] px-6 text-[14px] font-semibold text-[#edcf79] ${FOCUS_LIGHT}`}
              >
                <Phone size={15} />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   03 — CARDIAC SPOTLIGHT (dark)
========================================================= */

function Spotlight() {
  const reveal = useReveal();
  const tabs = ["Cardiology", "Cathlab"].map((t) =>
    SPECIALITIES.find((s) => s.title === t)
  );
  const [index, setIndex] = useState(0);
  const current = tabs[index];

  return (
    <section
      id="cardiac-care"
      className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}
    >
      <Glow position="90% 0%" />
      <Glow position="5% 100%" />

      <div
        className={`${WRAP} relative grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}
      >
        <motion.div {...reveal()} className="lg:sticky lg:top-32">
          <Heading
            light
            eyebrow="Trusted cardiac care"
            title="The heart of"
            highlight="what we do."
            description="Our cardiac departments bring surgery, interventional procedures and monitoring together under one roof."
          />

          <div
            role="tablist"
            aria-label="Cardiac departments"
            className="mt-8 inline-flex rounded-full border border-[#edcf79]/35 bg-white/[0.06] p-1"
          >
            {tabs.map((t, i) => {
              const on = i === index;
              return (
                <button
                  key={t.title}
                  id={`spot-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="spot-panel"
                  onClick={() => setIndex(i)}
                  className={`h-11 rounded-full px-6 text-[14px] font-semibold transition-colors duration-300 ${FOCUS} ${
                    on
                      ? "bg-[#edcf79] text-[#06283a]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {t.title}
                </button>
              );
            })}
          </div>

          <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-white/70">
            {current.description}
          </p>

          <Link
            href={`/specialities/${slugOf(current.title)}`}
            className={`group mt-6 inline-flex items-center gap-2 rounded text-[14px] font-semibold text-[#edcf79] transition-colors hover:text-white ${FOCUS}`}
          >
            View {current.title}
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          id="spot-panel"
          role="tabpanel"
          aria-labelledby={`spot-tab-${index}`}
          className="relative overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.3)] bg-white/[0.05] p-6 sm:rounded-[28px] sm:p-10"
        >
          <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/15 sm:inset-2.5 sm:rounded-[22px]" />

          <div className="relative">
            <div className="flex items-baseline justify-between gap-4">
              <h3
                className={`${serif.className} text-[28px] font-semibold text-white sm:text-[32px]`}
              >
                Procedures & services
              </h3>
              <span className="text-[14px] font-semibold text-[#edcf79]">
                {current.services.length} listed
              </span>
            </div>
            <div className="mt-4 h-px bg-[linear-gradient(90deg,rgba(237,207,121,0.6),transparent)]" />

            <AnimatePresence mode="wait">
              <motion.ul
                key={current.title}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0 }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.03 } },
                }}
                className="mt-6 flex flex-wrap gap-2.5"
              >
                {current.services.map((s) => (
                  <motion.li
                    key={s}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="rounded-full border border-[#edcf79]/35 bg-white/[0.06] px-4 py-2 text-[14px] text-white/85 transition-colors duration-300 hover:border-[#edcf79] hover:text-[#edcf79]"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   04 — MODERN TECHNOLOGY
========================================================= */

function Technology() {
  const reveal = useReveal();

  const photos = [
    {
      src: "/images/hero/hospital-infra4.png",
      alt: "Cardiac procedure room",
      label: "Cardiac facilities",
    },
    {
      src: "/images/hero/hospital-infra5.png",
      alt: "Advanced medical imaging equipment",
      label: "Modern equipment",
    },
  ];

  return (
    <section id="technology" className={`bg-[#f4eedf] ${SECTION}`}>
      <div
        className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16`}
      >
        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {photos.map((p, i) => (
            <motion.figure
              key={p.src}
              {...reveal(i * 0.12)}
              className={`group relative aspect-[3/4] overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[#0d3a50] shadow-[0_26px_50px_-28px_rgba(6,40,58,0.55)] sm:rounded-[28px] ${
                i === 1 ? "mt-8 sm:mt-12" : ""
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 28vw, 45vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.75),transparent_55%)]" />
              <div className="pointer-events-none absolute inset-2 rounded-[14px] border border-[#edcf79]/30 sm:inset-2.5 sm:rounded-[22px]" />
              <figcaption className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
                <span
                  className={`${serif.className} block text-[20px] font-semibold leading-tight text-white sm:text-[26px]`}
                >
                  {p.label}
                </span>
                <span className="mt-2 block h-px w-8 bg-[#edcf79] transition-all duration-500 group-hover:w-16" />
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div {...reveal(0.1)}>
          <Heading
            eyebrow="Clinical excellence"
            title="Modern technology."
            highlight="Expert care."
            description="Advanced medical equipment and skilled clinical teams supporting cardiac treatment, patient safety and recovery."
          />

          <ul className="mt-8 border-t border-[rgba(169,131,39,0.25)]">
            {TECH_POINTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-4 border-b border-[rgba(169,131,39,0.25)] py-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
                  <Icon size={19} />
                </span>
                <span
                  className={`${serif.className} text-[24px] font-semibold text-[#063b5c]`}
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/appointment"
              className={`inline-flex h-12 items-center gap-2.5 rounded-full border border-[#d6ad45]/60 bg-[linear-gradient(135deg,#0a3a50,#052334)] px-6 text-[14px] font-semibold text-[#f1d98f] shadow-[0_12px_28px_-10px_rgba(6,40,58,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-10px_rgba(214,173,69,0.55)] ${FOCUS_LIGHT}`}
            >
              <CalendarDays size={17} />
              Book appointment
            </Link>
            <Link
              href="/doctors"
              className={`inline-flex h-12 items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.5)] px-6 text-[14px] font-semibold text-[#063b5c] transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
            >
              Meet our doctors
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function SpecialitiesPage() {
  return (
    <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0] text-[#2c2a25]">
      <Hero />
      <Directory />
      <Spotlight />
      <Technology />
    </main>
  );
}