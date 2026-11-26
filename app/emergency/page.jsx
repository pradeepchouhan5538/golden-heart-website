
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  PhoneCall,
  ArrowUpRight,
  ArrowRight,
  Ambulance,
  HeartPulse,
  ShieldCheck,
  MapPin,
  Activity,
  Siren,
  Headset,
  ClipboardList,
  UserRound,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock3,
  Stethoscope,
} from "lucide-react";

const WRAP =
  "mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]";

const EASE = [0.22, 1, 0.36, 1];

const contacts = [
  {
    number: "+91 70473 34733",
    title: "Hospital emergency contact",
    subtitle: "Golden Heart Hospital",
    href: "tel:+917047334733",
    code: "GH / 01",
    type: "primary",
  },
  {
    number: "+91 95840 24074",
    title: "Alternate contact",
    subtitle: "Additional hospital number",
    href: "tel:+919584024074",
    code: "GH / 02",
    type: "secondary",
  },
  {
    number: "112",
    title: "National emergency helpline",
    subtitle: "India emergency services",
    href: "tel:112",
    code: "IND / 112",
    type: "national",
  },
];

const journey = [
  {
    number: "01",
    title: "Make contact",
    description:
      "Call the hospital team or national emergency services, depending on the urgency.",
    icon: PhoneCall,
  },
  {
    number: "02",
    title: "Explain the situation",
    description:
      "Share the patient's location, symptoms and essential details as clearly as possible.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Follow professional guidance",
    description:
      "Follow instructions from emergency services or qualified medical professionals.",
    icon: HeartPulse,
  },
];

const preparation = [
  {
    number: "01",
    title: "Patient location",
    description:
      "Exact address, nearby landmark or current location.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Patient details",
    description:
      "Patient's age and other basic information, if known.",
    icon: UserRound,
  },
  {
    number: "03",
    title: "What happened?",
    description:
      "Describe the emergency and symptoms briefly.",
    icon: Activity,
  },
  {
    number: "04",
    title: "Medical information",
    description:
      "Known allergies, existing conditions and medicines, if relevant.",
    icon: FileText,
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
  amount = 0.15,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`h-px w-7 ${
          light ? "bg-[#e3c477]" : "bg-[#b4232f]"
        }`}
      />
      <span
        className={`text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[10px] sm:tracking-[0.3em] ${
          light ? "text-[#e3c477]" : "text-[#a47d35]"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  number,
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] tracking-widest text-[#b4232f]">
            {number}
          </span>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>

        <h2 className="mt-3 font-serif text-[clamp(29px,3.5vw,43px)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#06283a]">
          {title}
          <br className="hidden sm:block" />
          <span className="italic text-[#a47d32]">{accent}</span>
        </h2>
      </div>

      {description && (
        <p className="max-w-[350px] text-[11px] leading-[1.85] text-[#718080] sm:text-[12px]">
          {description}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   CONTACT CONSOLE
========================================================= */

function ContactConsole() {
  return (
    <section
      id="emergency-contacts"
      className={`${WRAP} mt-12 sm:mt-16`}
    >
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Direct Connections</Eyebrow>
            <h2 className="mt-2 font-serif text-[30px] font-semibold leading-none text-[#06283a] sm:text-[37px]">
              Help is one call away.
            </h2>
          </div>

          <span className="hidden font-mono text-[9px] tracking-widest text-[#9a927f] sm:block">
            CONTACT DIRECTORY / 001
          </span>
        </div>
      </Reveal>

      <div className="grid overflow-hidden border border-[#dfd5c2] bg-white lg:grid-cols-[1.12fr_0.88fr]">

        {/* PRIMARY CONTACT */}
        <Reveal className="relative flex min-h-[225px] flex-col justify-between overflow-hidden bg-[#092d3d] p-5 text-white sm:min-h-[255px] sm:p-8 lg:p-9">
          <div className="pointer-events-none absolute -right-16 -top-24 font-sans text-[240px] font-black leading-none tracking-[-0.12em] text-white/[0.035]">
            01
          </div>

          <div className="relative flex items-center justify-between">
            <Eyebrow light>Primary Hospital Contact</Eyebrow>
            <PhoneCall size={18} className="text-[#e3c477]" />
          </div>

          <div className="relative mt-9">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Golden Heart Hospital
            </p>

            <a
              href="tel:+917047334733"
              className="mt-2 block text-[clamp(25px,4vw,43px)] font-bold leading-tight tracking-[-0.045em] text-white transition hover:text-[#e3c477]"
            >
              +91 70473 34733
            </a>

            <a
              href="tel:+917047334733"
              className="mt-5 inline-flex h-10 items-center gap-3 bg-[#b4232f] px-5 text-[10px] font-bold uppercase tracking-[0.13em] transition hover:bg-[#d02d3b]"
            >
              Call Hospital
              <ArrowUpRight size={15} />
            </a>
          </div>

          <span className="absolute bottom-5 right-6 font-mono text-[8px] tracking-[0.18em] text-white/30 sm:bottom-7 sm:right-8">
            GH / JABALPUR
          </span>
        </Reveal>

        {/* SECONDARY CONTACTS */}
        <div className="flex flex-col justify-center divide-y divide-[#e9e1d3] px-5 sm:px-7">
          {contacts.slice(1).map((item, index) => (
            <Reveal key={item.type} delay={index * 0.08}>
              <a
                href={item.href}
                className="group flex items-center justify-between gap-3 py-5 sm:py-6"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[8px] tracking-[0.17em] text-[#a58a51]">
                    {item.code}
                  </p>

                  <p className="mt-1 text-[10px] font-semibold text-[#7b8580]">
                    {item.title}
                  </p>

                  <p className="mt-1 text-[clamp(19px,2.3vw,25px)] font-bold tracking-tight text-[#06283a] transition group-hover:text-[#b4232f]">
                    {item.number}
                  </p>

                  <p className="mt-0.5 text-[9px] text-[#9a9d94]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e7dece] text-[#947b4c] transition group-hover:border-[#b4232f] group-hover:bg-[#b4232f] group-hover:text-white">
                  <ArrowUpRight size={16} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <p className="mt-3 flex items-start gap-2 text-[9px] leading-[1.7] text-[#8c8b7f] sm:text-[10px]">
        <Info size={13} className="mt-0.5 shrink-0 text-[#a47d32]" />
        112 is India's national emergency number. The other two numbers
        are Golden Heart Hospital contacts.
      </p>
    </section>
  );
}

/* =========================================================
   PATIENT CARE FEATURE
========================================================= */

function PatientCare() {
  return (
    <section className={`${WRAP} mt-16 sm:mt-20`}>
      <SectionHeading
        number="02"
        eyebrow="Patient Support"
        title="Care begins with"
        accent="the right response."
        description="Clear communication and appropriate professional guidance are important during an emergency."
      />

      <div className="grid items-stretch gap-0 lg:grid-cols-[1.05fr_0.95fr]">

        {/* VISUAL IMAGE AREA */}
        <Reveal className="relative min-h-[290px] overflow-hidden bg-[#e8e3d6] sm:min-h-[370px] lg:min-h-[420px]">
          <img
            src="/images/hero/ambulance-interior.png"
            alt="Ambulance interior and patient transport equipment"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.025]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#06283a]/90 via-[#06283a]/10 to-transparent" />

          <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/30 bg-[#06283a]/55 px-3 py-2 backdrop-blur-md">
            <Ambulance size={14} className="text-[#e3c477]" />
            <span className="text-[8px] font-bold uppercase tracking-[0.17em] text-white">
              Patient Transport
            </span>
          </div>

          <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8">
            <p className="font-mono text-[9px] tracking-[0.2em] text-[#e3c477]">
              PATIENT CARE / 02
            </p>

            <h3 className="mt-2 max-w-[420px] font-serif text-[30px] font-semibold leading-[1.02] text-white sm:text-[40px]">
              Support through
              <br />
              every step.
            </h3>

            <p className="mt-3 max-w-[330px] text-[10px] leading-[1.8] text-white/70 sm:text-[11px]">
              Contact the hospital to discuss your situation and
              confirm available assistance.
            </p>
          </div>
        </Reveal>

        {/* JOURNEY PANEL */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-[#f4efe4] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#d9cba9]/60" />

          <div className="relative mb-7">
            <Eyebrow>How to proceed</Eyebrow>
            <h3 className="mt-2 font-serif text-[25px] font-semibold leading-tight text-[#06283a] sm:text-[30px]">
              Three important steps.
            </h3>
          </div>

          <div className="relative space-y-0">
            {journey.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.08}>
                  <div className="relative flex gap-4 border-t border-[#ded4c1] py-5 first:border-t-0 first:pt-0">
                    <div className="flex w-9 shrink-0 flex-col items-center">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9c9a8] bg-[#fbf8f0] text-[#a47d32]">
                        <Icon size={16} />
                      </div>
                      <span className="mt-2 font-mono text-[8px] tracking-widest text-[#a69a7f]">
                        {item.number}
                      </span>
                    </div>

                    <div className="min-w-0 pt-1">
                      <h4 className="text-[13px] font-bold text-[#06283a]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 max-w-[320px] text-[10px] leading-[1.8] text-[#718080] sm:text-[11px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="relative mt-3 border-l-2 border-[#b4232f] pl-3">
            <p className="text-[9px] leading-[1.7] text-[#7a7770]">
              For life-threatening situations, call 112 immediately.
              Do not delay emergency care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   PREPARATION GUIDE
========================================================= */

function PreparationGuide() {
  return (
    <section className={`${WRAP} mt-16 sm:mt-20`}>
      <div className="relative overflow-hidden border-y border-[#e5dac5] bg-[#f5f0e5] py-7 sm:py-10">

        <div className="grid gap-8 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-10">

          {/* EDITORIAL SIDE */}
          <Reveal>
            <Eyebrow>Before You Call</Eyebrow>

            <h2 className="mt-4 font-serif text-[clamp(35px,4vw,52px)] font-semibold leading-[0.95] tracking-[-0.035em] text-[#06283a]">
              Be ready.
              <br />
              <span className="italic text-[#b4232f]">
                Be clear.
              </span>
            </h2>

            <p className="mt-4 max-w-[320px] text-[10px] leading-[1.9] text-[#74807d] sm:text-[12px]">
              Having a few essential details ready can help you
              communicate more clearly when seeking assistance.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-[#06283a] text-[#e3c477]">
                <ClipboardList size={18} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#06283a]">
                  A simple information guide
                </p>
                <p className="mt-0.5 text-[9px] text-[#8c9187]">
                  Share whatever information is available.
                </p>
              </div>
            </div>
          </Reveal>

          {/* NUMBERED INFORMATION GRID */}
          <div className="grid sm:grid-cols-2">
            {preparation.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number} delay={index * 0.06}>
                  <div className="group relative flex min-h-[122px] gap-3 border-t border-[#ded4c1] py-4 sm:min-h-[145px] sm:px-4 sm:py-5 [&:nth-child(odd)]:sm:border-r [&:nth-child(odd)]:sm:pr-6 [&:nth-child(even)]:sm:pl-6">
                    <span className="font-mono text-[10px] text-[#b4232f]">
                      {item.number}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Icon
                          size={16}
                          className="text-[#a47d32] transition group-hover:text-[#b4232f]"
                        />
                        <h3 className="text-[12px] font-bold text-[#06283a] sm:text-[13px]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-2 max-w-[240px] text-[10px] leading-[1.8] text-[#78817d] sm:text-[11px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   EMERGENCY NOTICE
========================================================= */

function EmergencyNotice() {
  return (
    <section className={`${WRAP} mt-9 sm:mt-12`}>
      <Reveal>
        <div className="relative overflow-hidden bg-[#b4232f] px-5 py-5 text-white sm:px-7 sm:py-6">
          <div className="pointer-events-none absolute -right-10 -top-20 font-sans text-[160px] font-black leading-none text-white/[0.055]">
            !
          </div>

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-white/10">
                <AlertTriangle size={19} />
              </div>

              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/65">
                  Important Medical Information
                </p>

                <h3 className="mt-1 font-serif text-[23px] font-semibold leading-tight sm:text-[28px]">
                  Facing a medical emergency?
                </h3>

                <p className="mt-1.5 max-w-[580px] text-[10px] leading-[1.8] text-white/75 sm:text-[11px]">
                  In India, dial 112 for emergency assistance. Do not
                  delay urgent medical care while browsing this website.
                </p>
              </div>
            </div>

            <a
              href="tel:112"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start border border-white/40 px-5 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition hover:bg-white hover:text-[#b4232f] sm:self-center"
            >
              Call 112
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   FINAL EDITORIAL FOOTER
========================================================= */

function EmergencyFooter() {
  return (
    <section className={`${WRAP} mt-16 sm:mt-20`}>
      <Reveal>
        <div className="relative isolate overflow-hidden bg-[#06283a] px-5 py-8 text-white sm:px-9 sm:py-10 lg:px-12">

          <div className="pointer-events-none absolute -right-10 -top-20 select-none font-sans text-[220px] font-black leading-none tracking-[-0.12em] text-white/[0.035] sm:text-[300px]">
            GH
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow light>Golden Heart Hospital · Jabalpur</Eyebrow>

              <h2 className="mt-4 max-w-[600px] font-serif text-[clamp(31px,4.5vw,51px)] font-semibold leading-[0.98] tracking-[-0.03em]">
                In critical moments,
                <br />
                <span className="italic text-[#e3c477]">
                  know where to turn.
                </span>
              </h2>

              <p className="mt-4 max-w-[410px] text-[10px] leading-[1.85] text-white/55 sm:text-[11px]">
                Keep the hospital contact details accessible when
                you need assistance.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="tel:+917047334733"
                className="inline-flex h-11 items-center justify-center gap-2 bg-[#b4232f] px-5 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#d02d3b]"
              >
                <PhoneCall size={14} />
                Hospital
                <ArrowUpRight size={14} />
              </a>

              <a
                href="tel:112"
                className="inline-flex h-11 items-center justify-center gap-2 border border-white/25 px-5 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition hover:border-[#e3c477] hover:text-[#e3c477]"
              >
                National 112
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="relative mt-8 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[8px] tracking-[0.16em] text-white/40">
              GOLDEN HEART HOSPITAL / EMERGENCY
            </p>
            <p className="text-[8px] text-white/35">
              Jabalpur, Madhya Pradesh, India
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function EmergencyPage() {
  return (
    <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0] pb-24 pt-32 text-[#06283a] sm:pb-28 sm:pt-32 lg:pb-14">

      {/* 01 — SIGNATURE 112 HERO (UNCHANGED) */}
      <section className={WRAP}>
        <div className="relative isolate min-h-[390px] overflow-hidden rounded-[26px] border border-[#e8dfca] bg-[#f7f2e8] sm:min-h-[430px] lg:min-h-[455px]">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-3 top-[18px] select-none font-sans text-[190px] font-black leading-none tracking-[-0.12em] text-[#b4232f]/[0.075] sm:left-2 sm:top-0 sm:text-[270px] lg:text-[340px]"
          >
            112
          </div>

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                "radial-gradient(#8d897c 0.7px, transparent 0.7px)",
              backgroundSize: "19px 19px",
              maskImage:
                "linear-gradient(90deg, black, transparent 75%)",
            }}
          />

          <div className="absolute left-5 right-5 top-5 z-30 flex items-center justify-between sm:left-8 sm:right-8 sm:top-7">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#b4232f] shadow-[0_0_0_4px_rgba(180,35,47,.10)]" />
              <span className="text-[8px] font-bold uppercase tracking-[0.23em] text-[#725f4c] sm:text-[9px]">
                Golden Heart Hospital / Emergency
              </span>
            </div>

            <span className="text-[8px] font-semibold tracking-[0.15em] text-[#9b8d77] sm:text-[9px]">
              JABALPUR · INDIA
            </span>
          </div>

          <div
            className="absolute right-0 top-[66px] h-[235px] w-[58%] overflow-hidden sm:top-[55px] sm:h-[310px] sm:w-[55%] lg:top-[44px] lg:h-[350px] lg:w-[53%]"
            style={{
              clipPath:
                "polygon(18% 0, 100% 0, 100% 100%, 0 100%, 7% 25%)",
            }}
          >
            <img
              src="/images/hero/emergency4-hero.png"
              alt="Emergency services at Golden Heart Hospital"
              fetchPriority="high"
              className="h-full w-full object-cover object-[65%_center]"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#f7f2e8]/50 via-transparent to-[#06283a]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06283a]/50 via-transparent to-transparent" />

            <div className="absolute bottom-4 right-4 text-right sm:bottom-6 sm:right-6">
              <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-white/70">
                Emergency Response
              </p>
              <p className="mt-1 font-serif text-[17px] italic text-white sm:text-[22px]">
                Every second matters.
              </p>
            </div>
          </div>

          <div className="relative z-20 flex min-h-[390px] flex-col justify-end px-5 pb-[104px] pt-[105px] sm:min-h-[430px] sm:px-9 sm:pb-[115px] sm:pt-[110px] lg:min-h-[455px] lg:px-12 lg:pb-[120px]">
            <div className="relative max-w-[570px]">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-[2px] w-7 bg-[#b4232f]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#a47d32]">
                  When it can't wait
                </span>
              </div>

              <h1 className="font-serif text-[clamp(39px,5.5vw,69px)] font-semibold leading-[0.88] tracking-[-0.045em] text-[#06283a]">
                Your moment.
                <br />
                Your call.
                <span className="ml-2 italic text-[#b4232f]">
                  Our care.
                </span>
              </h1>

              <p className="mt-4 max-w-[310px] text-[10px] leading-[1.8] text-[#657174] sm:max-w-[360px] sm:text-[12px]">
                In urgent moments, reach Golden Heart Hospital for
                emergency-related assistance and guidance.
              </p>

              <a
                href="tel:+917047334733"
                className="mt-5 inline-flex h-11 items-center gap-3 bg-[#b4232f] px-5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_-13px_rgba(180,35,47,.75)] transition duration-300 hover:-translate-y-1 hover:bg-[#941d27]"
              >
                <PhoneCall size={15} />
                Call Hospital
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-[75px] left-0 z-10 hidden w-[58%] sm:block lg:bottom-[82px]">
            <svg
              viewBox="0 0 600 45"
              fill="none"
              className="h-9 w-full overflow-visible"
            >
              <path
                d="M0 24 H105 L122 24 L137 15 L150 34 L169 2 L188 39 L204 24 H300 L315 24 L328 17 L340 30 L352 24 H600"
                stroke="#B4232F"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="5 4"
                className="animate-pulse"
              />
            </svg>
          </div>

          <div className="absolute bottom-0 left-0 z-30 flex min-h-[66px] w-full items-center justify-between gap-2 bg-[#06283a] px-4 sm:min-h-[76px] sm:px-8 lg:px-10">
            <div className="min-w-0">
              <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#e3c477]">
                Hospital Emergency Contact
              </p>
              <p className="mt-1 truncate text-[15px] font-bold tracking-wide text-white sm:text-[20px]">
                +91 70473 34733
              </p>
            </div>

            <div className="hidden h-9 w-px bg-white/15 sm:block" />

            <div className="hidden sm:block">
              <p className="text-[8px] font-semibold uppercase tracking-[0.15em] text-white/50">
                India Emergency Helpline
              </p>
              <p className="mt-1 text-[17px] font-bold text-[#e3c477]">
                112
              </p>
            </div>

            <a
              href="tel:+917047334733"
              aria-label="Call Golden Heart Hospital"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[#e3c477] hover:bg-[#e3c477] hover:text-[#06283a]"
            >
              <PhoneCall size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* 02 — CONTACT CONSOLE */}
      <ContactConsole />

      {/* 03 — PATIENT CARE FEATURE */}
      <PatientCare />

      {/* 04 — PREPARATION GUIDE */}
      <PreparationGuide />

      {/* 05 — EMERGENCY NOTICE */}
      <EmergencyNotice />

      {/* 06 — FINAL EDITORIAL FOOTER */}
      <EmergencyFooter />

      {/* 07 — MOBILE FIXED CONTACT */}
      <div className="fixed bottom-3 left-3 right-3 z-50 lg:hidden">
        <div className="flex items-center justify-between gap-3 border border-white/15 bg-[#06283a]/95 p-2.5 pl-3 shadow-[0_12px_35px_rgba(0,0,0,.25)] backdrop-blur-xl">
          <div className="min-w-0">
            <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-[#e3c477]">
              Hospital Contact
            </p>
            <p className="mt-0.5 truncate text-[14px] font-bold text-white">
              +91 70473 34733
            </p>
          </div>

          <a
            href="tel:+917047334733"
            aria-label="Call Golden Heart Hospital"
            className="flex h-11 shrink-0 items-center justify-center gap-2 bg-[#b4232f] px-4 text-[10px] font-bold uppercase tracking-wide text-white transition active:scale-95"
          >
            <PhoneCall size={15} />
            Call Now
          </a>
        </div>
      </div>
    </main>
  );
}
