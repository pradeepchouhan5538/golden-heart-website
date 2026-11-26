
"use client";

import { useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import {
  LazyMotion,
  domAnimation,
  m as motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Headset,
  HeartPulse,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Send,
  ShieldCheck,
  TrainFront,
  UserRound,
  MessageCircle,
  Sparkles,
} from "lucide-react";

/* =========================================================
   SHARED DESIGN SYSTEM — SAME AS BLOGS PAGE
========================================================= */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Top spacing comes from <main className="pt-32 sm:pt-32">.
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]";

const EASE = [0.22, 1, 0.36, 1];

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";

const GOLD_BTN =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f5e19b] to-[#d6b255] px-5 text-[13px] font-semibold text-[#06283a] shadow-[0_14px_30px_-12px_rgba(237,207,121,0.55)] transition duration-300 hover:-translate-y-0.5";

/* =========================================================
   HOSPITAL INFORMATION
========================================================= */

const hospital = {
  phone: "+91 7047334733",
  alternate: "+91 9584024074",
  email: "goldenheart@global.org.in",
  address:
    "1179/1, opp. Keshav Kutti, Wright Town, Jabalpur, Madhya Pradesh 482002, India",
};

const hospitalDirections =
  "https://www.google.com/maps/dir/?api=1&destination=Golden%20Heart%20Hospital%2C%20Wright%20Town%20Jabalpur";

const airportDirections =
  "https://www.google.com/maps/dir/?api=1&origin=Jabalpur%20Airport%2C%20Madhya%20Pradesh&destination=Golden%20Heart%20Hospital%2C%20Wright%20Town%20Jabalpur";

const railwayDirections =
  "https://www.google.com/maps/dir/?api=1&origin=Jabalpur%20Railway%20Station%2C%20Madhya%20Pradesh&destination=Golden%20Heart%20Hospital%2C%20Wright%20Town%20Jabalpur";

/* =========================================================
   REUSABLE COMPONENTS
========================================================= */

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const reduce = useReducedMotion();

  const offset =
    direction === "left"
      ? { x: -22, y: 0 }
      : direction === "right"
      ? { x: 22, y: 0 }
      : { x: 0, y: 22 };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduce ? 0 : 0.65,
        delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, light = false }) {
  return (
    <div
      className={`flex items-center gap-3 text-[13px] font-semibold ${
        light ? "text-[#edcf79]" : "text-[#a98327]"
      }`}
    >
      <span className="h-px w-8 bg-current" />
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title, sub, light = false }) {
  return (
    <div className="max-w-2xl">
      <SectionLabel light={light}>{kicker}</SectionLabel>

      <h2
        className={`${serif.className} mt-2.5 text-[clamp(30px,3.2vw,43px)] font-semibold leading-[1.05] tracking-[-0.02em] ${
          light ? "text-white" : "text-[#06283a]"
        }`}
      >
        {title}
      </h2>

      {sub && (
        <p
          className={`mt-2.5 max-w-xl text-[13px] leading-[1.75] ${
            light ? "text-white/60" : "text-[#5d6b6e]"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   HERO
========================================================= */

function Hero({ reduce }) {
  return (
    <section className={WRAP}>
      <div className="relative isolate overflow-hidden rounded-[30px] border border-[#e8dfce] bg-gradient-to-br from-[#fffdf8] via-[#f8f2e4] to-[#efe5cf] shadow-[0_20px_55px_-38px_rgba(6,40,58,0.35)]">

        {/* Hero image */}
        <div className="absolute inset-y-0 right-0 w-full sm:w-[65%]">
          <img
            src="/images/hero/call-hero1.png"
            alt="Golden Heart Hospital"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[55%_center]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#fffdf8] via-[#fffdf8]/95 via-[20%] to-transparent sm:via-[#fffdf8]/80 sm:via-[25%]" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#f0e7d4]/50 via-transparent to-[#fffdf8]/10" />

        </div>

        {/* Decorative texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 0% 0%, rgba(237,207,121,0.22), transparent 38%), radial-gradient(circle at 100% 100%, rgba(85,170,160,0.14), transparent 38%)",
          }}
        />

        <div className="relative grid items-center gap-6 px-5 py-7 sm:px-8 sm:py-9 lg:min-h-[490px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-5 lg:px-10 lg:py-8">

          {/* Left content */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative z-10"
          >
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 text-[12px] font-medium text-[#7b806f] sm:text-[13px]"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="transition hover:text-[#a98327]"
                  >
                    Home
                  </Link>
                </li>

                <li aria-hidden="true" className="text-[#c39a3a]">
                  /
                </li>

                <li
                  aria-current="page"
                  className="font-semibold text-[#a98327]"
                >
                  Contact
                </li>
              </ol>
            </nav>

            <SectionLabel>We're here to help</SectionLabel>

            <h1
              className={`${serif.className} mt-4 max-w-[570px] text-[clamp(39px,4.3vw,60px)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#092f40]`}
            >
              Let's Start a
              <br />
              <em className="font-medium text-[#a98327]">
                Conversation.
              </em>
            </h1>

            <p className="mt-4 max-w-md text-[13px] leading-[1.8] text-[#5d6b6e] sm:text-[14px]">
              Your health journey matters to us. Reach out to our team
              for appointments, hospital information and personalised
              assistance.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className={`${GOLD_BTN} ${FOCUS}`}
              >
                <CalendarDays size={15} />
                Book appointment
                <ArrowRight size={14} />
              </Link>

              <a
                href="tel:+917047334733"
                className={`inline-flex h-11 items-center gap-2 rounded-full border border-[#d9c9a5] bg-white/80 px-5 text-[13px] font-semibold text-[#183c49] transition hover:border-[#a98327] hover:bg-white ${FOCUS}`}
              >
                <Phone size={15} />
                Call us
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#d6bd84] bg-white/80 text-[#a98327]">
                <ShieldCheck size={18} />
              </span>

              <div>
                <p className="text-[11px] font-bold text-[#244b54]">
                  Here for your care, around the clock
                </p>

                <p className="mt-0.5 text-[10px] text-[#7b806f]">
                  Hospital support available 24/7
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right decorative visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="relative hidden min-h-[330px] items-end justify-end lg:flex"
          >
            <div className="absolute bottom-7 right-5 h-[265px] w-[265px] rounded-full border border-[#d1ae64]/40" />
            <div className="absolute bottom-12 right-10 h-[225px] w-[225px] rounded-full border border-[#d1ae64]/25" />

            <div className="relative mb-8 mr-5 max-w-[245px] rounded-[22px] border border-white/80 bg-white/85 p-5 shadow-[0_20px_45px_-25px_rgba(6,40,58,0.35)] backdrop-blur-md">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#092f40] text-[#edcf79]">
                <HeartPulse size={21} />
              </span>

              <p className={`${serif.className} text-[23px] font-semibold leading-tight text-[#092f40]`}>
                Your health.
                <br />
                Our priority.
              </p>

              <p className="mt-2 text-[11px] leading-5 text-[#75817c]">
                Compassionate care begins with a conversation.
              </p>

              <div className="mt-4 h-px bg-[#e9dfc9]" />

              <div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-[#8c702f]">
                <Sparkles size={13} />
                We're listening
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* =========================================================
   CONTACT OPTIONS
========================================================= */

function ContactCard({
  icon: Icon,
  title,
  value,
  description,
  href,
  featured = false,
  delay = 0,
}) {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      whileHover={{ y: -4 }}
      className={`group relative flex min-w-0 items-center gap-4 overflow-hidden rounded-[22px] border p-4 transition-all duration-300 sm:p-5 ${
        featured
          ? "border-[#c39a3a]/50 bg-[#06283a] text-white shadow-[0_15px_30px_-20px_rgba(6,40,58,0.6)]"
          : "border-[#e8dfcd] bg-[#fffdf8] text-[#092f40] shadow-[0_10px_25px_-20px_rgba(6,40,58,0.35)] hover:border-[#c39a3a]/70"
      }`}
    >
      <div
        className={`absolute -right-10 -top-12 h-32 w-32 rounded-full border ${
          featured ? "border-white/10" : "border-[#c39a3a]/15"
        }`}
      />

      <span
        className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-all duration-300 group-hover:scale-105 ${
          featured
            ? "bg-gradient-to-b from-[#f5e19b] to-[#d6b255] text-[#06283a]"
            : "bg-[#f4eedf] text-[#a98327] group-hover:bg-[#06283a] group-hover:text-[#edcf79]"
        }`}
      >
        <Icon size={21} strokeWidth={1.7} />
      </span>

      <span className="relative min-w-0 flex-1">
        <span
          className={`block text-[11px] font-semibold uppercase tracking-[0.12em] ${
            featured ? "text-white/55" : "text-[#a98327]"
          }`}
        >
          {title}
        </span>

        <span className="mt-1 block break-words text-[15px] font-bold tracking-[-0.025em] sm:text-[16px]">
          {value}
        </span>

        <span
          className={`mt-1 block text-[11px] ${
            featured ? "text-white/60" : "text-[#7b806f]"
          }`}
        >
          {description}
        </span>
      </span>

      <ArrowUpRight
        size={17}
        className={`relative shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${
          featured ? "text-[#edcf79]" : "text-[#a98327]"
        }`}
      />
    </motion.a>
  );
}

function ContactOptions() {
  return (
    <section className={`${WRAP} mt-6 sm:mt-8`}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <ContactCard
          icon={Phone}
          title="Primary contact"
          value={hospital.phone}
          description="Speak directly with our team"
          href="tel:+917047334733"
          featured
        />

        <ContactCard
          icon={Headset}
          title="Alternate contact"
          value={hospital.alternate}
          description="Additional assistance line"
          href="tel:+919584024074"
          delay={0.07}
        />

        <ContactCard
          icon={CalendarDays}
          title="Appointments"
          value="Plan your visit"
          description="Quick and convenient booking"
          href="/appointment"
          delay={0.14}
        />
      </div>
    </section>
  );
}

/* =========================================================
   HOSPITAL LOCATION
========================================================= */

function LocationSection() {
  return (
    <section className={`${WRAP} mt-14 sm:mt-16`}>
      <Reveal className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <SectionTitle
          kicker="Find your way"
          title={
            <>
              Visit Our <em className="font-medium text-[#a98327]">Hospital.</em>
            </>
          }
        />

        <p className="max-w-[310px] text-[13px] leading-[1.8] text-[#687477] sm:text-right">
          Find our location and plan your journey with convenient
          directions to the hospital.
        </p>
      </Reveal>

      <Reveal>
        <div className="grid overflow-hidden rounded-[26px] border border-[#e8dfcd] bg-[#fffdf8] shadow-[0_20px_45px_-30px_rgba(6,40,58,0.35)] lg:grid-cols-[1.65fr_0.85fr]">

          {/* Map */}
          <div className="group relative min-h-[280px] overflow-hidden bg-[#e6ede8] sm:min-h-[360px] lg:min-h-[420px]">
            <iframe
              title="Golden Heart Hospital Jabalpur map"
              src="https://maps.google.com/maps?q=Golden%20Heart%20Hospital%2C%20Wright%20Town%2C%20Jabalpur&z=16&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="absolute bottom-4 left-4 rounded-xl border border-white/80 bg-white/95 p-3 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#06283a] text-[#edcf79]">
                  <MapPin size={17} />
                </span>

                <div>
                  <p className="text-[11px] font-bold text-[#092f40]">
                    Golden Heart Hospital
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#7b806f]">
                    Wright Town, Jabalpur
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Information */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#fffdf8] via-[#f8f2e4] to-[#efe9d9] p-5 sm:p-7 lg:p-7 xl:p-8">

            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#c39a3a]/20" />

            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#06283a] text-[#edcf79] shadow-lg">
                <MapPin size={22} />
              </span>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#a98327]">
                Our location
              </p>

              <h3
                className={`${serif.className} mt-2 text-[30px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#092f40] sm:text-[34px]`}
              >
                Golden Heart
                <br />
                Hospital.
              </h3>

              <p className="mt-3 text-[13px] leading-[1.8] text-[#687477]">
                Conveniently located in Wright Town, Jabalpur.
                We look forward to welcoming you.
              </p>

              <div className="mt-5 rounded-2xl border border-[#e4d9c2] bg-white/75 p-4">
                <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#a98327]">
                  <Navigation size={14} />
                  Hospital address
                </p>

                <p className="text-[12px] font-medium leading-[1.8] text-[#526b6d]">
                  {hospital.address}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e7eee4] text-[#507d61]">
                  <Clock3 size={18} />
                </span>

                <div>
                  <p className="text-[12px] font-bold text-[#244b54]">
                    Open 24 hours
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#7b806f]">
                    7 days a week
                  </p>
                </div>
              </div>
            </div>

            <a
              href={hospitalDirections}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-6 flex h-11 items-center justify-between rounded-full bg-[#06283a] px-5 text-[12px] font-semibold text-white transition-colors hover:bg-[#a98327] ${FOCUS}`}
            >
              <span className="flex items-center gap-2">
                <Navigation size={15} />
                Get directions
              </span>

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   TRAVEL INFORMATION
========================================================= */

function TravelCard({
  icon: Icon,
  title,
  distance,
  description,
  href,
  delay,
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      whileHover={{ y: -4 }}
      className={`group flex min-w-0 items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.055] p-4 transition-all duration-300 hover:border-[#edcf79]/50 hover:bg-white/[0.10] sm:p-5 ${FOCUS}`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#edcf79]/15 text-[#edcf79] transition-colors group-hover:bg-[#edcf79] group-hover:text-[#06283a]">
        <Icon size={22} strokeWidth={1.6} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
          {title}
        </span>

        <span className="mt-1 block text-[25px] font-semibold tracking-[-0.04em] text-white">
          {distance}
          <small className="ml-1 text-[11px] font-medium tracking-normal text-white/45">
            km approx.
          </small>
        </span>

        <span className="mt-1 block text-[11px] text-white/50">
          {description}
        </span>
      </span>

      <ArrowRight
        size={17}
        className="shrink-0 text-[#edcf79] transition-transform group-hover:translate-x-1"
      />
    </motion.a>
  );
}

function TravelSection() {
  return (
    <section className={`${WRAP} mt-14 sm:mt-16`}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[26px] border border-[#c39a3a]/40 bg-[linear-gradient(115deg,#06283a,#0a3a48)] p-5 shadow-[0_20px_45px_-30px_rgba(6,40,58,0.7)] sm:p-7 lg:p-9">

          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-[#edcf79]/15" />
          <div className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-[#edcf79]/10" />

          <div className="relative grid items-center gap-7 lg:grid-cols-[0.75fr_1.25fr]">

            <div>
              <SectionTitle
                light
                kicker="Travel information"
                title={
                  <>
                    Getting Here
                    <br />
                    <em className="font-medium text-[#edcf79]">
                      Made Easier.
                    </em>
                  </>
                }
                sub="Convenient connections from nearby transport hubs make your hospital visit easier."
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <TravelCard
                icon={Plane}
                title="Jabalpur Airport"
                distance="13.5"
                description="Directions from airport"
                href={airportDirections}
                delay={0.05}
              />

              <TravelCard
                icon={TrainFront}
                title="Jabalpur Railway Station"
                distance="2.6"
                description="Directions from railway station"
                href={railwayDirections}
                delay={0.12}
              />
            </div>

          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   ENQUIRY FORM
========================================================= */

function FormField({
  icon: Icon,
  name,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <label className="relative block min-w-0">
      <Icon
        size={16}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a98327]"
      />

      <input
        name={name}
        type={type}
        required={required}
        autoComplete={
          name === "name"
            ? "name"
            : name === "email"
            ? "email"
            : name === "phone"
            ? "tel"
            : "off"
        }
        placeholder={placeholder}
        className={`h-[46px] w-full rounded-full border border-[#e2d8c5] bg-white/80 pl-11 pr-4 text-[13px] text-[#183747] outline-none transition-all placeholder:text-[#92918a] hover:border-[#c39a3a] focus:border-[#a98327] focus:bg-white focus:ring-2 focus:ring-[#d6b255]/15 ${FOCUS}`}
      />
    </label>
  );
}

function EnquirySection() {
  const [sent, setSent] = useState(false);

  function handleEmailSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const subject = String(
      form.get("subject") || "Website enquiry"
    ).trim();
    const message = String(form.get("message") || "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href =
      `mailto:${hospital.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section className={`${WRAP} mt-14 sm:mt-16`}>
      <Reveal className="mb-7 text-center">
        <div className="flex justify-center">
          <SectionLabel>We're listening</SectionLabel>
        </div>

        <h2
          className={`${serif.className} mt-2.5 text-[clamp(30px,3.2vw,43px)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#06283a]`}
        >
          How Can We{" "}
          <em className="font-medium text-[#a98327]">
            Help You?
          </em>
        </h2>

        <p className="mx-auto mt-2.5 max-w-xl text-[13px] leading-[1.75] text-[#5d6b6e]">
          Have a question or need assistance? Send us a message.
          Our team will be happy to help.
        </p>
      </Reveal>

      <Reveal>
        <div className="grid overflow-hidden rounded-[26px] border border-[#e8dfce] bg-[#fffdf8] shadow-[0_20px_55px_-35px_rgba(6,40,58,0.35)] lg:grid-cols-[0.78fr_1.22fr]">

          {/* LEFT PANEL */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#06283a] via-[#0a3949] to-[#124b57] p-6 text-white sm:p-8 lg:p-9">

            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#edcf79]/15" />
            <div className="pointer-events-none absolute -right-7 -top-7 h-40 w-40 rounded-full border border-[#edcf79]/10" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#edcf79]/30 bg-white/[0.06] px-3.5 py-2 text-[11px] font-semibold text-[#edcf79]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#edcf79]" />
                Get in touch
              </span>

              <h3
                className={`${serif.className} mt-6 text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[40px]`}
              >
                We're Just
                <br />
                a Message
                <br />
                <em className="font-medium text-[#edcf79]">
                  Away.
                </em>
              </h3>

              <p className="mt-4 max-w-[320px] text-[13px] leading-[1.8] text-white/60">
                Whether you need information about our services or
                help arranging your visit, we're here to make things easier.
              </p>

              {/* Email */}
              <a
                href={`mailto:${hospital.email}`}
                className="group mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-all hover:border-[#edcf79]/40 hover:bg-white/[0.10]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-[#f5e19b] to-[#d6b255] text-[#06283a]">
                  <Mail size={20} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] text-white/50">
                    Email us directly
                  </span>

                  <span className="mt-1 block break-all text-[12px] font-bold text-white">
                    {hospital.email}
                  </span>
                </span>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-[#edcf79] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* Availability */}
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#edcf79]/25 text-[#edcf79]">
                  <Clock3 size={19} />
                </span>

                <div>
                  <p className="text-[12px] font-bold">
                    Open 24 hours
                  </p>
                  <p className="mt-1 text-[10px] text-white/45">
                    7 days a week
                  </p>
                </div>

                <span className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-[#a8d3b9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#74c69d]" />
                  Available
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <MessageCircle size={18} className="shrink-0 text-[#edcf79]" />

                <p className="text-[11px] leading-5 text-white/60">
                  Need immediate assistance?{" "}
                  <a
                    href="tel:+917047334733"
                    className="font-bold text-[#edcf79] hover:text-white"
                  >
                    Call our team.
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="min-w-0 p-5 sm:p-8 lg:p-9">

            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <SectionLabel>Write to us</SectionLabel>

                <h3
                  className={`${serif.className} mt-2 text-[29px] font-semibold leading-tight tracking-[-0.02em] text-[#092f40]`}
                >
                  Send an Enquiry.
                </h3>

                <p className="mt-1 text-[11px] text-[#858b83]">
                  Fields marked * are required.
                </p>
              </div>

              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f4eedf] text-[#a98327] sm:grid">
                <Send size={21} />
              </span>
            </div>

            <form onSubmit={handleEmailSubmit}>
              <div className="grid gap-3.5 sm:grid-cols-2">

                <FormField
                  icon={UserRound}
                  name="name"
                  placeholder="Your full name *"
                  required
                />

                <FormField
                  icon={Mail}
                  name="email"
                  type="email"
                  placeholder="Email address *"
                  required
                />

                <FormField
                  icon={Phone}
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                />

                <FormField
                  icon={MessageCircle}
                  name="subject"
                  placeholder="Subject *"
                  required
                />

                <label className="relative block sm:col-span-2">
                  <Send
                    size={16}
                    className="pointer-events-none absolute left-4 top-4 text-[#a98327]"
                  />

                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us how we can help you... *"
                    className={`min-h-[130px] w-full resize-y rounded-[18px] border border-[#e2d8c5] bg-white/80 py-3.5 pl-11 pr-4 text-[13px] leading-6 text-[#183747] outline-none transition-all placeholder:text-[#92918a] hover:border-[#c39a3a] focus:border-[#a98327] focus:bg-white focus:ring-2 focus:ring-[#d6b255]/15 ${FOCUS}`}
                  />
                </label>

              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#e9dfcd] pt-5 sm:flex-row sm:items-center">

                <p className="max-w-[245px] text-[11px] leading-[1.7] text-[#858b83]">
                  Your enquiry will open your default email application
                  with the message prepared.
                </p>

                <button
                  type="submit"
                  className={`${GOLD_BTN} ${FOCUS} shrink-0`}
                >
                  {sent ? "Open email again" : "Send your enquiry"}

                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

              </div>
            </form>
          </div>

        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function CallPage() {
  const reduce = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0] pb-14 pt-32 text-[#06283a] sm:pt-32">

        <Hero reduce={reduce} />

        <ContactOptions />

        <LocationSection />

        <TravelSection />

        <EnquirySection />

      </main>
    </LazyMotion>
  );
}
