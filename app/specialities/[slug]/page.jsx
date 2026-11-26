"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Cormorant_Garamond } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import {
  Accessibility,
  Activity,
  Apple,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  HeartPulse,
  MapPin,
  Microscope,
  Phone,
  Scan,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  Wind,
} from "lucide-react";

/* =========================================================
   DESIGN SYSTEM (shared with the other pages)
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

const SERVICES_VISIBLE = 6;

/* =========================================================
   DATA
========================================================= */

const departments = [
  {
    slug: "cssd",
    title: "C.S.S.D.",
    subtitle: "Sterile Care",
    icon: ShieldCheck,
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
    slug: "cardiology",
    title: "Cardiology",
    subtitle: "Heart Care",
    icon: HeartPulse,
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
    slug: "cathlab",
    title: "Cathlab",
    subtitle: "Cardiac Procedures",
    icon: Activity,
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
    slug: "dietitian",
    title: "Dietitian",
    subtitle: "Nutrition Care",
    icon: Apple,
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
    slug: "doctors",
    title: "Doctors",
    subtitle: "Expert Consultation",
    icon: Stethoscope,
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
    slug: "nursing",
    title: "Nursing",
    subtitle: "Patient Care",
    icon: Users,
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
    slug: "operation-theater",
    title: "Operation Theater",
    subtitle: "Surgical Care",
    icon: Syringe,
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
    slug: "pathology",
    title: "Pathology",
    subtitle: "Laboratory Diagnostics",
    icon: Microscope,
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
    slug: "physiotherapy",
    title: "Physiotherapy",
    subtitle: "Rehabilitation Care",
    icon: Accessibility,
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
    slug: "pulmonology",
    title: "Pulmonology",
    subtitle: "Respiratory Care",
    icon: Wind,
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
    slug: "radiology",
    title: "Radiology",
    subtitle: "Medical Imaging",
    icon: Scan,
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

/* Only services with a real description get one — no filler text.
   Add more entries as the hospital supplies them. */
const serviceDescriptions = {
  "Open Heart Surgery":
    "A surgical procedure used to treat serious heart conditions by repairing or replacing damaged structures of the heart.",
  "Septal Myectomy":
    "A specialized cardiac surgery performed to remove excess heart muscle and improve blood flow through the heart.",
  "Coronary Angioplasty":
    "A minimally invasive procedure used to restore blood flow through narrowed or blocked coronary arteries.",
  "Coronary Angiography":
    "A diagnostic procedure used to examine the coronary arteries and identify blockages or narrowing.",
  "Heart Valve Replacement":
    "A procedure to replace a damaged heart valve and help restore normal blood flow through the heart.",
  "Pacemaker Implantation":
    "A procedure in which a pacemaker is placed to help regulate an abnormal or irregular heartbeat.",
  "Bypass Surgery":
    "A surgical procedure that creates a new route for blood to flow around blocked coronary arteries.",
};

/* NOTE: these are stock photos. Replace with the hospital's own
   department photographs when available. */
const U = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=85`;

const DEPARTMENT_GALLERY = {
  cardiology: [
    { title: "Cardiac Care", image: U("1628348068343-c6a848d2b6dd") },
    { title: "Heart Monitoring", image: U("1559757175-0eb30cd8c063") },
    { title: "Medical Equipment", image: U("1584982751601-97dcc096659c") },
  ],
  cathlab: [
    { title: "Cardiac Procedure", image: U("1551190822-a9333d879b1f") },
    { title: "Clinical Equipment", image: U("1584982751601-97dcc096659c") },
    { title: "Hospital Care", image: U("1586773860418-d37222d8fce3") },
  ],
  nursing: [
    { title: "Patient Care", image: U("1559839734-2b71ea197ec2") },
    { title: "Nursing Support", image: U("1576091160399-112ba8d25d1d") },
    { title: "Hospital Care", image: U("1586773860418-d37222d8fce3") },
  ],
  radiology: [
    { title: "Diagnostic Imaging", image: U("1516069677018-378515003435") },
    { title: "Medical Diagnostics", image: U("1584982751601-97dcc096659c") },
    { title: "Advanced Healthcare", image: U("1586773860418-d37222d8fce3") },
  ],
  "operation-theater": [
    { title: "Surgical Care", image: U("1551190822-a9333d879b1f") },
    { title: "Hospital Equipment", image: U("1584982751601-97dcc096659c") },
    { title: "Clinical Environment", image: U("1586773860418-d37222d8fce3") },
  ],
  cssd: [
    { title: "Sterile Processing", image: U("1584982751601-97dcc096659c") },
    { title: "Medical Instruments", image: U("1551190822-a9333d879b1f") },
    { title: "Hospital Hygiene", image: U("1586773860418-d37222d8fce3") },
  ],
  pathology: [
    { title: "Laboratory Diagnostics", image: U("1579154204601-01588f351e67") },
    { title: "Clinical Testing", image: U("1582719478250-c89cae4dc85b") },
    { title: "Diagnostic Care", image: U("1584982751601-97dcc096659c") },
  ],
  physiotherapy: [
    { title: "Rehabilitation", image: U("1571019613454-1cb2f99b2d8b") },
    { title: "Recovery & Mobility", image: U("1517836357463-d25dfeac3438") },
    { title: "Physical Wellness", image: U("1544367567-0f2fcb009e0b") },
  ],
  pulmonology: [
    { title: "Respiratory Care", image: U("1584982751601-97dcc096659c") },
    { title: "Clinical Monitoring", image: U("1586773860418-d37222d8fce3") },
    { title: "Patient Support", image: U("1576091160399-112ba8d25d1d") },
  ],
  dietitian: [
    { title: "Healthy Nutrition", image: U("1490645935967-10de6ba17061") },
    { title: "Fresh & Balanced Food", image: U("1512621776951-a57141f2eefd") },
    { title: "Nutrition & Wellness", image: U("1547592180-85f173990554") },
  ],
  doctors: [
    { title: "Medical Consultation", image: U("1612349317150-e413f6a5b16d") },
    { title: "Clinical Assessment", image: U("1582750433449-648ed127bb54") },
    { title: "Patient Care", image: U("1576091160399-112ba8d25d1d") },
  ],
};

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
}) {
  return (
    <div className="max-w-2xl">
      <div
        className={`mb-4 flex items-center gap-3 text-[14px] font-semibold ${
          light ? "text-[#edcf79]" : "text-[#a98327]"
        }`}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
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

function Hero({ department, number, total }) {
  const Icon = department.icon;

  return (
    <section
      // top margin = header height (topbar + capsule); reduce if SHOW_TOPBAR = false
      className={`${WRAP} relative mt-[120px] min-h-[420px] overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] sm:mt-[124px] sm:rounded-[28px] lg:min-h-[460px]`}
    >
      <Image
        src={department.image}
        alt=""
        fill
        priority
        sizes="(min-width: 1320px) 1280px, 100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#06283a_0%,rgba(6,40,58,0.94)_38%,rgba(6,40,58,0.5)_72%,rgba(6,40,58,0.3)_100%)]" />
      <div className="absolute inset-0 bg-[#06283a]/55 sm:hidden" />
      <Glow position="10% 100%" />
      <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/20 sm:inset-2.5 sm:rounded-[22px]" />

      <div className="relative flex min-h-[420px] items-center px-6 py-14 sm:px-12 lg:min-h-[460px]">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="max-w-2xl"
        >
          <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#edcf79]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/specialities"
                  className="transition-colors hover:text-[#edcf79]"
                >
                  Departments
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#edcf79]">
                {department.title}
              </li>
            </ol>
          </nav>

          <div className="mb-4 flex items-center gap-3 text-[14px] font-semibold text-[#edcf79]">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-[#edcf79]/50 text-[#edcf79]">
              <Icon size={18} />
            </span>
            {department.subtitle}
          </div>

          <h1
            className={`${serif.className} text-[clamp(44px,7vw,84px)] font-semibold leading-[0.98] tracking-[-0.015em] text-white`}
          >
            {department.title}
          </h1>

          <p className="mt-5 line-clamp-3 max-w-xl text-[17px] leading-[1.75] text-white/75">
            {department.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/appointment" className={GOLD_BTN}>
              <CalendarDays size={17} />
              Book consultation
            </Link>
            <Link href="/specialities" className={OUTLINE_BTN}>
              <ArrowLeft size={16} />
              All departments
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-6 right-6 hidden items-center gap-2 rounded-full border border-white/30 bg-[#06283a]/60 px-4 py-2 text-[14px] text-white/80 sm:flex">
          <span className={`${serif.className} text-[20px] font-semibold text-[#edcf79]`}>
            {number}
          </span>
          / {String(total).padStart(2, "0")}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   02 — OVERVIEW + PLAN YOUR VISIT
========================================================= */

function Overview({ department, number, total }) {
  const reveal = useReveal();
  const facts = [
    { label: "Focus", value: department.subtitle },
    { label: "Services", value: `${department.services.length} listed` },
    { label: "Department", value: `${number} of ${String(total).padStart(2, "0")}` },
  ];

  return (
    <section className={SECTION}>
      <div
        className={`${WRAP} grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16`}
      >
        <motion.div {...reveal()}>
          <Heading
            eyebrow="About this department"
            title={department.title}
            highlight="at Golden Heart."
          />

          <p
            className={`${serif.className} mt-7 border-l-2 border-[#c39a3a] pl-5 text-[clamp(21px,2.1vw,27px)] font-medium leading-[1.5] text-[#063b5c]`}
          >
            {department.description}
          </p>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.35)] bg-[rgba(169,131,39,0.25)] sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="bg-[#fffdf8] px-5 py-4">
                <dt className="text-[13px] text-[#6b6657]">{f.label}</dt>
                <dd
                  className={`${serif.className} mt-1 text-[24px] font-semibold leading-tight text-[#063b5c]`}
                >
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* plan your visit */}
        <motion.aside
          {...reveal(0.1)}
          className="relative overflow-hidden rounded-[22px] bg-[#06283a] p-7 shadow-[0_30px_60px_-30px_rgba(6,40,58,0.55)] sm:rounded-[28px] sm:p-9 lg:sticky lg:top-32"
        >
          <Glow position="100% 0%" strength={0.22} />
          <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/25 sm:inset-2.5 sm:rounded-[22px]" />
          <div className="relative">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-[#edcf79]/50 text-[#edcf79]">
              <CalendarDays size={22} />
            </span>
            <h3
              className={`${serif.className} mt-6 text-[34px] font-semibold leading-tight text-white`}
            >
              Plan your visit
            </h3>
            <p className="mt-3 text-[15px] leading-[1.7] text-white/70">
              Speak to our team to book a consultation with the{" "}
              {department.title} department.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <Link href="/appointment" className={`${GOLD_BTN} justify-center`}>
                <CalendarDays size={16} />
                Book consultation
              </Link>
              <a href={PHONE_HREF} className={`${OUTLINE_BTN} justify-center`}>
                <Phone size={15} />
                {PHONE_DISPLAY}
              </a>
            </div>

            <ul className="mt-7 space-y-3 border-t border-white/15 pt-6 text-[14px] text-white/70">
              <li className="flex items-start gap-3">
                <Clock3 size={16} className="mt-0.5 shrink-0 text-[#edcf79]" />
                Open 24 hours, 7 days a week
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#edcf79]" />
                Wright Town, Jabalpur, Madhya Pradesh 482002
              </li>
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

/* =========================================================
   03 — SERVICES
========================================================= */

function Services({ department }) {
  const reveal = useReveal();
  const [all, setAll] = useState(false);
  const Icon = department.icon;

  const list = department.services;
  const shown = all ? list : list.slice(0, SERVICES_VISIBLE);

  return (
    <section
      id="services"
      className={`scroll-mt-28 border-y border-[rgba(169,131,39,0.2)] bg-[#f4eedf] ${SECTION}`}
    >
      <div className={WRAP}>
        <motion.div {...reveal()} className="mb-10 sm:mb-14">
          <Heading
            eyebrow="What we offer"
            title="Services &"
            highlight="procedures."
            description={`${list.length} services available within ${department.title}.`}
          />
        </motion.div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {shown.map((service, i) => {
            const desc = serviceDescriptions[service];
            return (
              <motion.li
                key={service}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(i % SERVICES_VISIBLE, 5) * 0.05,
                  ease: EASE,
                }}
              >
                <div className="group relative h-full overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.3)] bg-[#fffdf8] p-6 shadow-[0_18px_40px_-28px_rgba(40,30,8,0.4)] transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-[#c39a3a] hover:shadow-[0_28px_50px_-26px_rgba(40,30,8,0.5)] sm:rounded-[26px] sm:p-7">
                  <span
                    aria-hidden="true"
                    className={`${serif.className} pointer-events-none absolute -right-1 -top-4 select-none text-[96px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(169,131,39,0.25)]`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#06283a] text-[#edcf79] transition-colors duration-500 group-hover:bg-[#edcf79] group-hover:text-[#06283a]">
                      <Icon size={18} />
                    </span>
                    <h3
                      className={`${serif.className} mt-5 pr-8 text-[26px] font-semibold leading-tight text-[#063b5c]`}
                    >
                      {service}
                    </h3>
                    {desc && (
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#6b6657]">
                        {desc}
                      </p>
                    )}
                    <span className="mt-5 block h-px w-8 bg-[#c39a3a] transition-all duration-500 group-hover:w-16" />
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {list.length > SERVICES_VISIBLE && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setAll((v) => !v)}
              aria-expanded={all}
              className={`inline-flex h-12 items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.5)] bg-[#fffdf8] px-6 text-[14px] font-semibold text-[#063b5c] transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
            >
              {all ? "Show fewer services" : `View all ${list.length} services`}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${all ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* =========================================================
   04 — GALLERY (expanding panels)
========================================================= */

function Gallery({ department, items }) {
  const reveal = useReveal();
  const [active, setActive] = useState(0);

  return (
    <section id="gallery" className={`bg-[#fbf8f0] ${SECTION}`}>
      <div className={WRAP}>
        <motion.div {...reveal()} className="mb-10 sm:mb-14">
          <Heading
            eyebrow="Gallery"
            title="A glimpse of"
            highlight={`${department.title}.`}
          />
        </motion.div>

        <motion.ul
          {...reveal(0.05)}
          className="flex h-[620px] flex-col gap-3 sm:h-[580px] lg:h-[500px] lg:flex-row lg:gap-4"
        >
          {items.map((item, i) => {
            const on = i === active;
            const n = String(i + 1).padStart(2, "0");
            return (
              <li
                key={`${item.title}-${i}`}
                style={{ flexGrow: on ? 6 : 1 }}
                className="relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[#0d3a50] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.55)] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-[28px]"
              >
                <img
                  src={item.image}
                  alt={`${department.title} - ${item.title}`}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-out motion-reduce:transition-none ${
                    on ? "scale-100" : "scale-110"
                  }`}
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.95)_0%,rgba(6,40,58,0.3)_55%,transparent_85%)]" />
                <div
                  className={`absolute inset-0 bg-[#06283a] transition-opacity duration-700 ${
                    on ? "opacity-0" : "opacity-50"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-2 rounded-[16px] border transition-colors duration-500 sm:inset-2.5 sm:rounded-[22px] ${
                    on ? "border-[#edcf79]/60" : "border-[#edcf79]/20"
                  }`}
                />

                <div
                  className={`pointer-events-none absolute inset-0 z-[5] flex items-center justify-between gap-3 px-6 transition-opacity duration-500 lg:flex-col lg:px-0 lg:py-7 ${
                    on ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span
                    className={`${serif.className} text-[26px] font-semibold leading-none text-[#edcf79]`}
                  >
                    {n}
                  </span>
                  <span
                    className={`${serif.className} text-[22px] font-semibold leading-none text-white lg:rotate-180 lg:text-[24px] lg:[writing-mode:vertical-rl]`}
                  >
                    {item.title}
                  </span>
                </div>

                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 p-6 transition-opacity duration-500 sm:p-10 ${
                    on ? "opacity-100 delay-300" : "opacity-0"
                  }`}
                >
                  <div className="min-w-[240px]">
                    <span
                      className={`${serif.className} text-[34px] font-semibold leading-none text-[#edcf79]`}
                    >
                      {n}
                    </span>
                    <h3
                      className={`${serif.className} mt-3 text-[clamp(30px,3.4vw,42px)] font-semibold leading-[1.05] text-white`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`Show ${item.title}`}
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
      </div>
    </section>
  );
}

/* =========================================================
   05 — CTA + PREVIOUS / NEXT DEPARTMENT
========================================================= */

function NeighbourCard({ item, direction }) {
  const Icon = item.icon;
  const next = direction === "next";

  return (
    <Link
      href={`/specialities/${item.slug}`}
      className={`group relative flex items-center gap-5 overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.3)] bg-white/[0.05] p-5 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[#edcf79]/70 sm:rounded-[26px] sm:p-6 ${
        next ? "flex-row-reverse text-right" : ""
      } ${FOCUS}`}
    >
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#edcf79]/50 text-[#edcf79] transition-colors duration-500 group-hover:bg-[#edcf79] group-hover:text-[#06283a]">
        <Icon size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[13px] text-[#edcf79] [&>svg]:shrink-0">
          {!next && <ArrowLeft size={14} />}
          {next ? "Next department" : "Previous department"}
          {next && <ArrowRight size={14} />}
        </span>
        <span
          className={`${serif.className} mt-1 block truncate text-[28px] font-semibold leading-tight text-white`}
        >
          {item.title}
        </span>
      </span>
    </Link>
  );
}

function Closing({ department, prev, next }) {
  const reveal = useReveal();

  return (
    <section className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}>
      <Glow position="50% 0%" strength={0.22} />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="text-center">
          <div className="mb-4 flex items-center justify-center gap-3 text-[14px] font-semibold text-[#edcf79]">
            <span className="h-px w-8 bg-current" />
            Golden Heart Hospital
            <span className="h-px w-8 bg-current" />
          </div>
          <h2
            className={`${serif.className} mx-auto max-w-3xl text-[clamp(34px,4.6vw,58px)] font-semibold leading-[1.05] text-white`}
          >
            Need to consult our{" "}
            <em className="italic text-[#edcf79]">{department.title}</em> team?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.75] text-white/70">
            Book a consultation or speak to our team. We will guide you to the
            right specialist.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/appointment" className={GOLD_BTN}>
              <CalendarDays size={17} />
              Book consultation
            </Link>
            <a href={PHONE_HREF} className={OUTLINE_BTN}>
              <Phone size={16} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </motion.div>

        <motion.div
          {...reveal(0.1)}
          className="mt-14 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2 sm:gap-5"
        >
          <NeighbourCard item={prev} direction="prev" />
          <NeighbourCard item={next} direction="next" />
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   NOT FOUND
========================================================= */

function NotFound() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#fbf8f0] text-[#2c2a25]">
      <section
        className={`${WRAP} mt-[120px] pb-20 pt-10 text-center sm:mt-[124px]`}
      >
        <div className="mx-auto max-w-2xl rounded-[28px] border border-[rgba(169,131,39,0.35)] bg-[#fffdf8] p-8 shadow-[0_30px_60px_-30px_rgba(40,30,8,0.4)] sm:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
            <Stethoscope size={22} />
          </span>
          <h1
            className={`${serif.className} mt-6 text-[40px] font-semibold leading-tight text-[#063b5c]`}
          >
            Department not found
          </h1>
          <p className="mt-3 text-[16px] leading-[1.7] text-[#6b6657]">
            The department you are looking for may be unavailable. Choose one
            from our list below.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {departments.map((d) => (
              <Link
                key={d.slug}
                href={`/specialities/${d.slug}`}
                className={`rounded-full border border-[rgba(169,131,39,0.4)] px-4 py-2 text-[14px] font-semibold text-[#063b5c] transition-colors hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
              >
                {d.title}
              </Link>
            ))}
          </div>
          <Link
            href="/specialities"
            className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#06283a] px-6 text-[14px] font-semibold text-[#edcf79]"
          >
            Explore departments
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function DepartmentDetailPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;

  const index = departments.findIndex((d) => d.slug === slug);
  if (index === -1) return <NotFound />;

  const total = departments.length;
  const department = departments[index];
  const number = String(index + 1).padStart(2, "0");
  const prev = departments[(index - 1 + total) % total];
  const next = departments[(index + 1) % total];
  const gallery = DEPARTMENT_GALLERY[department.slug] || [];

  return (
    <main className="min-h-screen overflow-x-clip bg-[#fbf8f0] text-[#2c2a25]">
      <Hero department={department} number={number} total={total} />
      <Overview department={department} number={number} total={total} />
      <Services department={department} />
      {gallery.length > 0 && <Gallery department={department} items={gallery} />}
      <Closing department={department} prev={prev} next={next} />
    </main>
  );
}