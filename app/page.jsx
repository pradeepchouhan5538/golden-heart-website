"use client";

import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Activity,
  Ambulance,
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Heart,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
} from "lucide-react";

import Hero from "./components/Hero";
import HomeExperience from "./components/HomeExperience";
import Stats from "./components/Stats";
import WhyChoose from "./components/WhyChoose";
import Doctors from "./components/Doctors";
import Clinical from "./components/Clinical";



const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});


const EASE = [0.22, 1, 0.36, 1];

// Same edges as the header capsule, so everything lines up
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))]";

const H2 = `${serif.className} text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.01em] text-[#063b5c]`;

const NAVY_BTN =
  "bg-[linear-gradient(135deg,#0a3a50,#052334)] text-[#f1d98f] border border-[#d6ad45]/60 shadow-[0_12px_28px_-10px_rgba(6,40,58,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-10px_rgba(214,173,69,0.55)]";



const healthInsights = [
  {
    category: "Heart health",
    title: "Protect your heart",
    description:
      "Learn about heart health, preventive care, and habits that support a healthier life.",
    icon: HeartPulse,
    link: "/blogs",
  },
  {
    category: "Patient guide",
    title: "Your hospital visit",
    description:
      "Understand appointments, hospital visits, and the essential steps in your care journey.",
    icon: ClipboardList,
    link: "/blogs",
  },
  {
    category: "Daily wellness",
    title: "Everyday wellbeing",
    description:
      "Explore practical wellness tips and simple habits for healthier everyday living.",
    icon: ShieldCheck,
    link: "/blogs",
  },
];

const emergencyServices = [
  { label: "Ambulance", icon: Ambulance },
  { label: "ICU", icon: Activity },
  { label: "Emergency", icon: Siren },
  { label: "On-call", icon: Stethoscope },
];



function Reveal({ children, className = "", x = 0, y = 20, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <div
      className={`mb-3 flex items-center gap-3 text-[14px] font-semibold ${
        light ? "text-[#edcf79]" : "text-[#a98327]"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#edcf79]" : "bg-[#c39a3a]"}`} />
      {children}
    </div>
  );
}



function About() {
  return (
    <section id="about" className="scroll-mt-28 py-20 max-[900px]:py-14">
      <div
        className={`${WRAP} grid grid-cols-[1.05fr_0.95fr] items-center gap-16 sm:px-3 max-[900px]:grid-cols-1 max-[900px]:gap-12`}
      >
        <Reveal x={-30} y={0}>
          <Eyebrow>About Golden Heart Hospital</Eyebrow>
          <h2 className={H2}>Complete care, under one roof.</h2>

          <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.8] text-[#3d3a33]">
            Golden Heart Hospital brings together clinical expertise,
            diagnostic services, patient care and essential hospital support
            services within one integrated healthcare ecosystem.
          </p>
          <p className="mt-4 max-w-[34rem] text-[15px] leading-[1.8] text-[#6b6657]">
            From Cardiology, Cathlab and Operation Theater services to
            Radiology, Pathology, Nursing and Physiotherapy, our teams work
            together to support patients throughout their healthcare journey.
          </p>

          <Link
            href="/about"
            className={`group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[14px] font-semibold ${NAVY_BTN}`}
          >
            Explore our clinical care
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <Reveal
          x={30}
          y={0}
          delay={0.1}
          className="relative h-[460px] max-[900px]:mx-auto max-[900px]:h-[400px] max-[900px]:w-full max-[900px]:max-w-[560px]"
        >
          {/* offset gold frame */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-[#c39a3a]/50" />

          <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-[rgba(169,131,39,0.35)] bg-[url('/images/about-heart.png')] bg-cover bg-center shadow-[0_30px_60px_-28px_rgba(6,40,58,0.45)]" />

          {/* floating card */}
          <div className="absolute -left-8 bottom-10 w-[270px] rounded-[20px] border border-[rgba(169,131,39,0.35)] bg-[rgba(255,252,245,0.94)] p-5 shadow-[0_24px_50px_-18px_rgba(40,30,8,0.4)] backdrop-blur-xl max-[900px]:left-3 max-[430px]:w-[236px] max-[430px]:p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
                <HeartPulse size={20} />
              </span>
              <div className="leading-tight">
                <span className="block text-[12px] text-[#a98327]">
                  Golden Heart
                </span>
                <strong
                  className={`${serif.className} block text-[21px] font-semibold text-[#063b5c]`}
                >
                  Integrated healthcare
                </strong>
              </div>
            </div>

            <div className="my-4 h-px bg-[linear-gradient(90deg,rgba(169,131,39,0.6),transparent)]" />

            <ul className="grid gap-2.5">
              {[
                "Clinical care",
                "Advanced diagnostics",
                "Patient support",
                "Hospital operations",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[14px] text-[#2c2a25]"
                >
                  <Check size={14} className="shrink-0 text-[#a98327]" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="relative mt-4 rounded-xl bg-[#06283a] px-4 py-3 pr-10">
              <strong
                className={`${serif.className} block text-[17px] font-semibold text-[#f1d98f]`}
              >
                Many teams. One purpose.
              </strong>
              <Heart
                size={16}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#edcf79]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HealthInsights() {
  return (
    <section className="py-20 max-[900px]:py-14">
      <div className={`${WRAP} sm:px-3`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow>Health insights</Eyebrow>
            <h2 className={H2}>Your guide to better health.</h2>
            <p className="mt-3 max-w-lg text-[16px] text-[#6b6657]">
              Expert guidance and simple ideas to help you make healthier
              choices.
            </p>
          </div>

          <Link
            href="/blogs"
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-[rgba(169,131,39,0.45)] px-5 text-[14px] font-semibold text-[#063b5c] transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79]"
          >
            View all articles
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
          {healthInsights.map(({ category, title, description, icon: Icon, link }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="group relative overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.25)] bg-[#fffdf8] p-7 shadow-[0_16px_36px_-22px_rgba(40,30,8,0.3)] transition-[border-color,box-shadow] duration-300 hover:border-[rgba(169,131,39,0.6)] hover:shadow-[0_26px_48px_-24px_rgba(40,30,8,0.4)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
                <Icon size={21} strokeWidth={1.8} />
              </span>

              <span className="mt-6 block text-[13px] font-semibold text-[#a98327]">
                {category}
              </span>
              <h3
                className={`${serif.className} mt-1 text-[28px] font-semibold leading-tight text-[#063b5c]`}
              >
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#6b6657]">
                {description}
              </p>

              <Link
                href={link}
                className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#063b5c] transition-colors duration-300 hover:text-[#a98327]"
              >
                Read more
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


function Emergency() {
  return (
    <section className="relative overflow-hidden bg-[#1a080c] py-20 max-[900px]:py-14">
      <div className="absolute inset-0 bg-[url('/images/emergency/emergency-bg.png')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,5,9,0.97)_0%,rgba(35,7,14,0.93)_42%,rgba(35,7,14,0.72)_72%,rgba(20,5,9,0.8)_100%)]" />
      <div className="pointer-events-none absolute -bottom-44 -left-40 h-[420px] w-[420px] rounded-full bg-[rgba(214,173,69,0.1)] blur-[80px]" />
      <div className="pointer-events-none absolute -top-28 right-[18%] h-80 w-80 rounded-full bg-[rgba(220,35,55,0.1)] blur-[80px]" />

      <div
        className={`${WRAP} relative z-10 grid items-center gap-14 sm:px-3 lg:grid-cols-[1.05fr_0.95fr]`}
      >
        <Reveal x={-30} y={0} className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[600px]:gap-3">
          {emergencyServices.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="relative flex h-36 flex-col items-center justify-center gap-3 overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.25)] bg-white/[0.06] backdrop-blur-xl shadow-[0_18px_40px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-300 hover:border-[rgba(237,207,121,0.6)] hover:bg-white/[0.09] max-[600px]:h-32"
            >
              <span className="absolute left-1/2 top-0 h-px w-[65%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#edcf79,transparent)] opacity-70" />
              <span className="grid h-13 w-13 place-items-center rounded-full border border-[rgba(237,207,121,0.55)] bg-[radial-gradient(circle,rgba(220,35,55,0.35),rgba(100,10,25,0.25))] text-[#fff8e5]">
                <Icon size={23} strokeWidth={1.6} />
              </span>
              <span className="text-[14px] font-semibold text-white">{label}</span>
            </div>
          ))}
        </Reveal>

        <Reveal x={30} y={0} delay={0.1}>
          <Eyebrow light>Emergency care</Eyebrow>

          <h2 className="flex flex-wrap items-baseline gap-x-4 gap-y-1 leading-none">
            <span
              className={`${serif.className} bg-[linear-gradient(180deg,#fff1bd_0%,#edcf79_35%,#c58e22_100%)] bg-clip-text text-[clamp(60px,7vw,92px)] font-bold tracking-[-0.02em] text-transparent`}
            >
              24/7
            </span>
            <span
              className={`${serif.className} text-[clamp(28px,3vw,40px)] font-medium text-white`}
            >
              Emergency support
            </span>
          </h2>

          <p className="mt-5 text-[16px] text-white/70">
            Quick response. Advanced care.
          </p>

          <a
            href="tel:+917047334733"
            className="group mt-7 flex w-fit items-center gap-3 rounded-full border border-[rgba(255,120,130,0.65)] bg-[linear-gradient(90deg,#b9162e,#ee2945)] py-1.5 pl-1.5 pr-5 text-white shadow-[0_12px_35px_rgba(220,35,55,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(220,35,55,0.45)]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
              <Phone size={17} strokeWidth={2} />
            </span>
            <span className="text-[16px] font-bold tracking-wide">
              +91 7047334733
            </span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <div className="mt-6 flex items-center gap-2.5 text-[14px] text-white/65">
            <MapPin size={16} className="shrink-0 text-[#edcf79]" />
            Wright Town, Jabalpur • 482002
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-x-hidden bg-[#fbf8f0] text-[#2c2a25]">
        
        <Hero />
        <Stats />
        <About />
       {/* WHY CHOOSE GOLDEN HEART */}
        <WhyChoose />
        <Clinical />
        <Doctors />
        {/* NEW HOMEPAGE SECTIONS */}
        <HomeExperience />
        <HealthInsights />
        <Emergency />
        {/* Floating emergency */}
        <a
          href="tel:+919575300267"
          className="fixed bottom-5 right-5 z-[999] flex h-12 items-center gap-2 rounded-full border border-[#edcf79]/70 bg-[linear-gradient(135deg,#b9162e,#8d2f25)] px-5 text-[14px] font-bold text-white shadow-[0_14px_35px_-8px_rgba(140,30,40,0.6)] transition-transform duration-300 hover:-translate-y-0.5 max-[700px]:bottom-3 max-[700px]:right-3"
        >
          <Ambulance size={19} />
          Emergency
        </a>
      </main>
    </MotionConfig>
  );
}