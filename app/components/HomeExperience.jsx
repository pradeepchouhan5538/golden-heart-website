"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Building2,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FileCheck2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  Stethoscope,
} from "lucide-react";

/* =========================================================
   DESIGN SYSTEM (shared with Header, Hero, Footer)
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

// Same edges as the header capsule and the other sections
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))] sm:px-3";

const SECTION = "py-16 sm:py-20 lg:py-24";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";
const FOCUS_DARK_TEXT =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";

const GOLD_BTN = `inline-flex h-12 items-center gap-2.5 rounded-full bg-[#edcf79] px-6 text-[14px] font-semibold text-[#06283a] transition-colors duration-300 hover:bg-white ${FOCUS}`;

/* =========================================================
   CONTENT — replace with verified hospital data
========================================================= */

const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";
const ADDRESS_LINES = [
  "1179/1, Plot No. 109 & 112, Opp. Keshav Kuti,",
  "Wright Town, Jabalpur, Madhya Pradesh 482002",
];
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Golden+Heart+Hospital+Wright+Town+Jabalpur";
const MAP_EMBED =
  "https://maps.google.com/maps?q=Golden%20Heart%20Hospital%20Wright%20Town%20Jabalpur&t=&z=15&ie=UTF8&iwloc=&output=embed";

// NOTE: facility photographs should reflect currently available infrastructure.
const FACILITIES = [
  {
    number: "01",
    title: "Advanced Diagnostics",
    description:
      "Diagnostic services and medical technology supporting clinical evaluation.",
    image: "/images/facilities/MRI.webp",
    alt: "Hospital diagnostic facilities",
    icon: Microscope,
  },
  {
    number: "02",
    title: "Operation Theatres",
    description:
      "Surgical facilities designed to support coordinated clinical care.",
    image: "/images/facilities/Operating.webp",
    alt: "Operation theatre",
    icon: Activity,
  },
  {
    number: "03",
    title: "Patient Rooms",
    description:
      "Accommodation designed with comfort, privacy and care in mind.",
    image: "/images/facilities/City-Views.webp",
    alt: "Patient room",
    icon: BedDouble,
  },
  {
    number: "04",
    title: "Clinical Care Facilities",
    description:
      "Hospital facilities supporting patients throughout their treatment journey.",
    image: "/images/facilities/Doctor-Patient.webp",
    alt: "A doctor with a patient",
    icon: Building2,
  },
];

const PATIENT_STEPS = [
  {
    number: "01",
    title: "Book your appointment",
    description:
      "Choose your preferred department or doctor and enquire about an appointment.",
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Consult our experts",
    description:
      "Meet the appropriate medical professional to discuss your healthcare needs.",
    icon: Stethoscope,
  },
  {
    number: "03",
    title: "Diagnosis & treatment",
    description:
      "Follow the investigations and treatment plan recommended by your doctor.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Follow-up & recovery",
    description:
      "Stay connected with your care team for follow-up guidance as advised.",
    icon: HeartHandshake,
  },
];

/* Add only genuine, permission-approved reviews:
   { name: "Patient Name", treatment: "Department", review: "…", rating: 5 }
   While this list is empty the whole section is hidden. */
const TESTIMONIALS = [];

/* Add only confirmed insurance / TPA partners:
   { name: "Insurer", logo: "/images/insurance/example.png" } */
const INSURANCE_PARTNERS = [];

const INSURANCE_POINTS = [
  {
    icon: ShieldCheck,
    title: "Insurance enquiries",
    text: "Ask about policy coverage and current hospital empanelment.",
  },
  {
    icon: FileCheck2,
    title: "Documentation guidance",
    text: "Understand the documents required for insurance processing.",
  },
  {
    icon: CreditCard,
    title: "Cashless assistance",
    text: "Confirm eligibility and pre-authorisation requirements with the team.",
  },
];

/* Update answers to match the hospital's actual policies. */
const FAQS = [
  {
    question: "How can I book an appointment?",
    answer:
      "You can contact our hospital team by phone or enquire through the appointment facility on our website. Appointment availability should be confirmed with the hospital.",
  },
  {
    question: "How can I find the right doctor?",
    answer:
      "Explore our Doctors and Specialities pages to find the relevant department and available medical professionals.",
  },
  {
    question: "How can I enquire about admission?",
    answer:
      "Please contact the hospital directly for admission requirements, availability, documentation and related assistance.",
  },
  {
    question: "Does the hospital provide cashless treatment?",
    answer:
      "Cashless eligibility depends on your insurance policy and the hospital's current empanelment arrangements. Contact the hospital team to confirm before admission.",
  },
  {
    question: "What documents should I bring for my visit?",
    answer:
      "Please carry relevant previous prescriptions, investigation reports, identification and insurance documents where applicable. Confirm any additional requirements with the hospital.",
  },
  {
    question: "How can I get information about emergency services?",
    answer:
      "For emergency assistance, contact the hospital directly using the emergency contact number displayed on this website.",
  },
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

/* Soft gold glow, drawn with a gradient (cheaper than a blurred div) */
function Glow({ position }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(55% 45% at ${position}, rgba(196,154,66,0.16), transparent 70%)`,
      }}
    />
  );
}

/* =========================================================
   01 — FACILITIES  (expanding gallery)
========================================================= */


function Facilities() {
  const reveal = useReveal();
  const [active, setActive] = useState(0);

  return (
    <section
      id="facilities"
      className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}
    >
      <Glow position="90% 0%" />
      <Glow position="5% 100%" />

      <div className={`${WRAP} relative`}>
        <motion.div
          {...reveal()}
          className="mb-7 flex flex-wrap items-end justify-between gap-4 lg:mb-8"
        >
          <Heading
            light
            eyebrow="Infrastructure & technology"
            title="Designed around"
            highlight="better care."
            description="Explore the hospital environment, facilities and clinical infrastructure that support patient care."
          />

          <Link
            href="/specialities"
            className={`group inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-[#edcf79]/50 px-4 text-[13px] font-semibold text-[#edcf79] transition-colors duration-300 hover:bg-[#edcf79] hover:text-[#06283a] ${FOCUS}`}
          >
            Explore departments
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        <motion.ul
          {...reveal(0.05)}
          className="flex h-[560px] flex-col gap-2.5 sm:h-[520px] lg:h-[410px] lg:flex-row lg:gap-3 xl:h-[440px]"
        >
          {FACILITIES.map((f, i) => {
            const on = i === active;
            const Icon = f.icon;

            return (
              <li
                key={f.number}
                style={{ flexGrow: on ? 5 : 1 }}
                className="relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[20px] border border-[rgba(237,207,121,0.3)] bg-[#0d3a50] shadow-[0_20px_45px_-25px_rgba(0,0,0,0.7)] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-[24px]"
              >
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 65vw, 100vw"
                  className={`object-cover transition-all duration-[1100ms] ease-out motion-reduce:transition-none ${
                    on ? "scale-100" : "scale-110"
                  }`}
                />

                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.96)_0%,rgba(6,40,58,0.35)_55%,transparent_85%)]" />

                <div
                  className={`absolute inset-0 bg-[#06283a] transition-opacity duration-700 ${
                    on ? "opacity-0" : "opacity-50"
                  }`}
                />

                {/* Gold frame */}
                <div
                  className={`pointer-events-none absolute inset-2 rounded-[15px] border transition-colors duration-500 ${
                    on ? "border-[#edcf79]/60" : "border-[#edcf79]/20"
                  }`}
                />

                {/* Collapsed label */}
                <div
                  className={`pointer-events-none absolute inset-0 z-[5] flex items-center justify-between gap-3 px-5 transition-opacity duration-500 lg:flex-col lg:px-0 lg:py-5 ${
                    on ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span
                    className={`${serif.className} text-[22px] font-semibold leading-none text-[#edcf79]`}
                  >
                    {f.number}
                  </span>

                  <span
                    className={`${serif.className} text-[19px] font-semibold leading-none text-white lg:rotate-180 lg:text-[21px] lg:[writing-mode:vertical-rl]`}
                  >
                    {f.title}
                  </span>

                  <Icon size={18} className="text-[#edcf79]" />
                </div>

                {/* Expanded content */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 transition-opacity duration-500 sm:p-6 lg:p-7 ${
                    on ? "opacity-100 delay-300" : "opacity-0"
                  }`}
                >
                  <div className="min-w-[260px] max-w-md">
                    <div className="mb-3 flex items-center gap-2.5">
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-[#edcf79]/60 bg-[#06283a]/70 text-[#edcf79]">
                        <Icon size={17} />
                      </span>

                      <span
                        className={`${serif.className} text-[27px] font-semibold leading-none text-[#edcf79]`}
                      >
                        {f.number}
                      </span>
                    </div>

                    <h3
                      className={`${serif.className} text-[clamp(27px,2.5vw,36px)] font-semibold leading-[1.08] text-white`}
                    >
                      {f.title}
                    </h3>

                    <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
                      {f.description}
                    </p>

                    <Link
                      href="/specialities"
                      tabIndex={on ? 0 : -1}
                      className={`group/link pointer-events-auto mt-4 inline-flex items-center gap-2 rounded text-[13px] font-semibold text-[#edcf79] transition-colors hover:text-white ${FOCUS}`}
                    >
                      Explore departments
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                {/* Selector */}
                <button
                  type="button"
                  aria-label={`Show ${f.title}`}
                  aria-expanded={on}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`absolute inset-0 z-10 cursor-pointer ${FOCUS}`}
                />
              </li>
            );
          })}
        </motion.ul>

        <p className="mt-4 text-[12px] text-white/50">
          Select a space to explore it.
        </p>
      </div>
    </section>
  );
}


/* =========================================================
   02 — PATIENT JOURNEY  (line draws itself as you scroll)
========================================================= */

function Journey() {
  const reveal = useReveal();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="patient-journey"
      className={`relative overflow-hidden bg-[#fbf8f0] ${SECTION}`}
    >
      <Glow position="50% 0%" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-12 sm:mb-16">
          <Heading
            centered
            eyebrow="Your healthcare journey"
            title="Care made"
            highlight="simpler."
            description="From your first enquiry to follow-up care, understand the steps involved in your healthcare journey."
          />
        </motion.div>

        <div ref={ref} className="relative pt-9">
          {/* track + gold line that fills with scroll */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[12.5%] top-9 hidden h-px bg-[rgba(169,131,39,0.25)] lg:block"
          >
            <motion.div
              style={{ scaleX: progress }}
              className="h-[2px] -translate-y-px origin-left bg-[linear-gradient(90deg,#a98327,#edcf79,#a98327)]"
            />
          </div>

          <ol className="grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {PATIENT_STEPS.map(({ number, title, description, icon: Icon }, i) => (
              <motion.li
                key={number}
                {...reveal(i * 0.1)}
                className="group relative rounded-[24px] border border-[rgba(169,131,39,0.3)] bg-white px-6 pb-8 pt-14 text-center shadow-[0_18px_40px_-28px_rgba(40,30,8,0.35)] transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-[#c39a3a] hover:shadow-[0_30px_55px_-26px_rgba(40,30,8,0.5)]"
              >
                {/* large outlined numeral (clipped by its own wrapper, so the medallion above can overflow the card) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]"
                >
                  <span
                    className={`${serif.className} absolute -bottom-3 left-1/2 -translate-x-1/2 select-none text-[140px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(169,131,39,0.28)] transition-[-webkit-text-stroke-color] duration-500 group-hover:[-webkit-text-stroke:1px_rgba(169,131,39,0.6)]`}
                  >
                    {number}
                  </span>
                </span>

                <span className="absolute left-1/2 top-0 z-10 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#c39a3a]/70 bg-[#06283a] text-[#edcf79] shadow-[0_0_0_6px_#fbf8f0,0_14px_28px_-8px_rgba(6,40,58,0.6)] transition-colors duration-500 group-hover:bg-[#edcf79] group-hover:text-[#06283a]">
                  <Icon size={26} strokeWidth={1.6} />
                </span>

                <div className="relative">
                  <span className="text-[13px] font-semibold text-[#a98327]">
                    Step {number}
                  </span>
                  <h3
                    className={`${serif.className} mt-1 text-[26px] font-semibold leading-tight text-[#063b5c]`}
                  >
                    {title}
                  </h3>
                  <p className="mt-3 pb-14 text-[15px] leading-[1.7] text-[#6b6657]">
                    {description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          {...reveal(0.15)}
          className="relative mt-14 overflow-hidden rounded-[22px] bg-[#06283a] p-7 sm:rounded-[28px] sm:px-10 sm:py-9"
        >
          <Glow position="100% 0%" />
          <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/25 sm:inset-2.5 sm:rounded-[22px]" />
          <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3
                className={`${serif.className} text-[28px] font-semibold leading-tight text-white sm:text-[32px]`}
              >
                Ready to take the next step?
              </h3>
              <p className="mt-1 text-[15px] text-white/70">
                Find the appropriate department for your healthcare needs.
              </p>
            </div>
            <Link href="/specialities" className={`${GOLD_BTN} shrink-0`}>
              Find a department
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   03 — PATIENT STORIES (hidden until real reviews are added)
========================================================= */

function Stories() {
  const reveal = useReveal();
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section
      id="patient-stories"
      className={`border-y border-[rgba(169,131,39,0.2)] bg-[#f4eedf] ${SECTION}`}
    >
      <div className={WRAP}>
        <motion.div {...reveal()} className="mb-12">
          <Heading
            eyebrow="Patient experiences"
            title="Stories that"
            highlight="matter."
            description="Patient experiences help us understand what matters most throughout the care journey."
          />
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={`${t.name}-${i}`}
              {...reveal(i * 0.08)}
              className="relative rounded-[24px] border border-[rgba(169,131,39,0.3)] bg-[#fffdf8] p-8 shadow-[0_18px_40px_-28px_rgba(40,30,8,0.35)]"
            >
              <span
                aria-hidden="true"
                className={`${serif.className} absolute right-7 top-3 text-[80px] leading-none text-[#edcf79]/50`}
              >
                “
              </span>
              <div
                className="mb-5 flex gap-1 text-[#c39a3a]"
                aria-label={`${t.rating} out of 5`}
              >
                {Array.from({ length: Math.min(5, Math.max(0, t.rating || 0)) }).map(
                  (_, s) => (
                    <Star key={s} size={16} fill="currentColor" />
                  )
                )}
              </div>
              <p className="text-[16px] leading-[1.8] text-[#3d3a33]">
                {t.review}
              </p>
              <div className="mt-6 border-t border-[rgba(169,131,39,0.2)] pt-5">
                <h3
                  className={`${serif.className} text-[22px] font-semibold text-[#063b5c]`}
                >
                  {t.name}
                </h3>
                <p className="mt-0.5 text-[14px] text-[#a98327]">
                  {t.treatment}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   04 — INSURANCE
========================================================= */

function Insurance() {
  const reveal = useReveal();

  return (
    <section id="insurance" className={`bg-[#fffdf8] ${SECTION}`}>
      <div
        className={`${WRAP} grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20`}
      >
        <motion.div {...reveal()}>
          <Heading
            eyebrow="Insurance & financial assistance"
            title="Understand your"
            highlight="coverage."
            description="Get in touch with the hospital team to enquire about insurance documentation, policy requirements and cashless eligibility."
          />

          <ul className="mt-8 border-t border-[rgba(169,131,39,0.25)]">
            {INSURANCE_POINTS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="flex items-start gap-5 border-b border-[rgba(169,131,39,0.25)] py-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
                  <Icon size={20} />
                </span>
                <div>
                  <h3
                    className={`${serif.className} text-[24px] font-semibold leading-tight text-[#063b5c]`}
                  >
                    {title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.65] text-[#6b6657]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[13px] leading-[1.7] text-[#6b6657]">
            Cashless treatment and reimbursement are subject to insurer terms,
            policy eligibility, pre-authorisation and hospital empanelment.
            Please verify directly before admission.
          </p>
        </motion.div>

        <motion.div
          {...reveal(0.15)}
          className="relative overflow-hidden rounded-[22px] bg-[#06283a] p-7 shadow-[0_30px_60px_-30px_rgba(6,40,58,0.55)] sm:rounded-[28px] sm:p-11"
        >
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#edcf79]/20"
          />
          <div
            aria-hidden="true"
            className="absolute -right-14 -top-14 h-52 w-52 rounded-full border border-[#edcf79]/15"
          />
          <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/20 sm:inset-2.5 sm:rounded-[22px]" />

          <div className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[#edcf79]/40 text-[#edcf79]">
              <ShieldCheck size={26} />
            </span>

            <p className="mt-8 text-[14px] font-semibold text-[#edcf79]">
              Need assistance?
            </p>
            <h3
              className={`${serif.className} mt-2 max-w-sm text-[clamp(32px,3.6vw,42px)] font-semibold leading-[1.08] text-white`}
            >
              Let our team guide you through the process.
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-white/70">
              Contact the hospital to check accepted insurance providers,
              required documents and cashless treatment arrangements.
            </p>

            {INSURANCE_PARTNERS.length > 0 && (
              <div className="mt-7 border-t border-white/15 pt-6">
                <p className="mb-4 text-[13px] text-white/60">
                  Insurance partners
                </p>
                <div className="flex flex-wrap gap-3">
                  {INSURANCE_PARTNERS.map((p) => (
                    <div key={p.name} className="rounded-xl bg-white p-3">
                      <Image
                        src={p.logo}
                        alt={p.name}
                        width={100}
                        height={40}
                        className="h-8 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <a href={PHONE_HREF} className={`${GOLD_BTN} mt-8`}>
              <Phone size={16} />
              Contact hospital team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   05 — FAQ
========================================================= */

function Faqs() {
  const reveal = useReveal();
  const [open, setOpen] = useState(0);

  return (
    <section id="faqs" className={`bg-[#f4eedf] ${SECTION}`}>
      <div
        className={`${WRAP} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}
      >
        <motion.div {...reveal()} className="lg:sticky lg:top-32 lg:self-start">
          <Heading
            eyebrow="Patient information"
            title="Frequently asked"
            highlight="questions."
            description="Find useful information about appointments, departments, admissions and hospital services."
          />

          <div className="mt-8 flex items-center gap-4 rounded-[20px] border border-[rgba(169,131,39,0.3)] bg-[#fffdf8] p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
              <MessageCircle size={20} />
            </span>
            <div>
              <p
                className={`${serif.className} text-[22px] font-semibold leading-tight text-[#063b5c]`}
              >
                Still have questions?
              </p>
              <a
                href={PHONE_HREF}
                className={`mt-0.5 inline-flex items-center gap-1.5 rounded text-[14px] font-semibold text-[#a98327] transition-colors hover:text-[#063b5c] ${FOCUS_DARK_TEXT}`}
              >
                <Phone size={14} />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div {...reveal(0.1)} className="space-y-3">
          {FAQS.map((faq, i) => {
            const active = open === i;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-[18px] border transition-[border-color,box-shadow,background-color] duration-300 ${
                  active
                    ? "border-[#c39a3a] bg-[#fffdf8] shadow-[0_18px_36px_-26px_rgba(40,30,8,0.45)]"
                    : "border-[rgba(169,131,39,0.25)] bg-[#fffdf8]/70 hover:border-[rgba(169,131,39,0.5)]"
                }`}
              >
                <h3>
                  <button
                    id={`faq-btn-${i}`}
                    type="button"
                    aria-expanded={active}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(active ? -1 : i)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 ${FOCUS_DARK_TEXT}`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`${serif.className} text-[18px] font-semibold ${
                          active ? "text-[#a98327]" : "text-[#c8b98e]"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`${serif.className} text-[20px] font-semibold leading-snug text-[#063b5c] sm:text-[22px]`}
                      >
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                        active
                          ? "rotate-180 bg-[#06283a] text-[#edcf79]"
                          : "bg-[#f4eedf] text-[#a98327]"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mx-5 border-t border-[rgba(169,131,39,0.2)] pb-5 pt-4 text-[15px] leading-[1.75] text-[#6b6657] sm:ml-[68px] sm:mr-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   06 — VISIT US
========================================================= */

function ContactRow({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#edcf79] text-[#06283a]">
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <h3
          className={`${serif.className} text-[22px] font-semibold leading-tight text-white`}
        >
          {title}
        </h3>
        <div className="mt-1.5 text-[15px] leading-[1.7] text-white/70">
          {children}
        </div>
      </div>
    </div>
  );
}

function Visit() {
  const reveal = useReveal();

  return (
    // id is "visit" (not "contact"): the Footer already uses id="contact"
    <section
      id="visit"
      className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}
    >
      <Glow position="0% 100%" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-10 sm:mb-14">
          <Heading
            light
            eyebrow="Visit Golden Heart"
            title="We’re here"
            highlight="to help."
            description="Connect with our hospital team or find directions to visit us."
          />
        </motion.div>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          {/* contact details */}
          <motion.div
            {...reveal(0.08)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.25)] bg-white/[0.06] p-6 sm:rounded-[28px] sm:p-9"
          >
            <div className="space-y-7">
              <ContactRow icon={MapPin} title="Hospital address">
                {ADDRESS_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </ContactRow>

              <div className="h-px bg-white/10" />

              <ContactRow icon={Phone} title="Contact number">
                <a
                  href={PHONE_HREF}
                  className="text-[17px] font-semibold text-[#edcf79] transition-colors hover:text-white"
                >
                  {PHONE_DISPLAY}
                </a>
              </ContactRow>

              <div className="h-px bg-white/10" />

              <ContactRow icon={Clock3} title="Emergency & hours">
                Open 24 hours, 7 days a week. For emergency assistance,
                contact the hospital directly.
              </ContactRow>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href={PHONE_HREF} className={GOLD_BTN}>
                <Phone size={16} />
                Call hospital
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-12 items-center gap-2.5 rounded-full border border-white/30 px-6 text-[14px] font-semibold text-white transition-colors duration-300 hover:border-[#edcf79] hover:text-[#edcf79] ${FOCUS}`}
              >
                <Navigation size={16} />
                Get directions
              </a>
            </div>
          </motion.div>

          {/* map */}
          <motion.div
            {...reveal(0.16)}
            className="group relative min-h-[340px] overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#dfe5dd] sm:min-h-[460px] sm:rounded-[28px]"
          >
            <iframe
              title="Golden Heart Hospital location in Wright Town, Jabalpur"
              src={MAP_EMBED}
              className="absolute inset-0 h-full w-full border-0 transition-[filter] duration-700 [filter:grayscale(0.6)_sepia(0.2)_contrast(1.05)] group-hover:[filter:none]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-[rgba(169,131,39,0.35)] bg-[#fffdf8] p-3.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] sm:inset-x-5 sm:bottom-5 sm:p-4 ${FOCUS_DARK_TEXT}`}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
                <MapPin size={19} />
              </span>
              <span className="min-w-0 leading-tight">
                <span
                  className={`${serif.className} block text-[20px] font-semibold text-[#063b5c]`}
                >
                  Golden Heart Hospital
                </span>
                <span className="block truncate text-[13px] text-[#6b6657]">
                  Wright Town, Jabalpur
                </span>
              </span>
              <ArrowUpRight
                size={18}
                className="ml-auto shrink-0 text-[#a98327] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          {...reveal(0.2)}
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center"
        >
          <div>
            <p
              className={`${serif.className} text-[28px] font-semibold leading-tight text-white sm:text-[32px]`}
            >
              Golden Heart Hospital
            </p>
            <p className="mt-1 text-[14px] text-white/60">
              Compassion. Care. Commitment.
            </p>
          </div>

          <Link
            href="/specialities"
            className={`group inline-flex items-center gap-3 rounded text-[14px] font-semibold text-[#edcf79] transition-colors hover:text-white ${FOCUS}`}
          >
            Explore our healthcare services
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   MAIN
========================================================= */

export default function HomeExperience() {
  return (
    <div className="overflow-x-clip">
      <Facilities />
      <Journey />
      <Stories />
      <Insurance />
      <Faqs />
      <Visit />
    </div>
  );
}