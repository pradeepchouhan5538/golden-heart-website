"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion,useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BedDouble,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Cpu,
  Cross,
  GraduationCap,
  HeartPulse,
  MapPin,
  Phone,
  ScanLine,
  Scale,
  ShieldCheck,
  Users,
  Scissors, Sparkles, CalendarCheck, ArrowUpRight,Stethoscope ,Search 
} from "lucide-react";




const FACILITIES = [
  { icon: HeartPulse, value: "2", label: "Cath Labs", note: "Advanced angiography & angioplasty" },
  { icon: Activity, value: "CTVS", label: "ICU", note: "Dedicated post-surgery critical care" },
  { icon: BedDouble, value: "HDU", label: "High Dependency Unit", note: "Proactive, specialised monitoring" },
  { icon: Scissors, value: "Modular", label: "Cardiac OT", note: "Latest high-end operation theatre" },
];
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

/* =========================================================
   CONTENT
========================================================= */

const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";

const STATS = [
  { icon: BedDouble, value: 40, label: "Bedded hospital" },
  { icon: HeartPulse, value: 9, label: "Bedded CCU" },
  { icon: Activity, value: 9, label: "Bedded CTVS-ICU" },
  { icon: Users, value: 12, label: "Bedded HDU" },
  { icon: ScanLine, value: 2, label: "Cath Labs" },
];

const EXCELLENCE = [
  {
    icon: ScanLine,
    title: "Cardiac Cath Labs",
    text: "Our exceptional facilities include 2 Cath Labs, supported by dedicated critical-care infrastructure designed for complex cardiac procedures and continuous patient monitoring.",
  },
  {
    icon: Cross,
    title: "Modular cardiac OT",
    text: "The latest high-end modular cardiac operation theatre, built for successfully performing critical surgeries.",
  },
  {
    icon: Activity,
    title: "Critical care units",
    text: "A dedicated critical care unit, a CTVS-ICU and a High Dependency Unit designed to provide proactive and specialised care.",
  },
  {
    icon: Users,
    title: "Personalised patient care",
    text: "We focus on personalised patient care to deliver optimal outcomes. Our exceptional team, along with world-class technology, offers an excellent healthcare experience to all our patients.",
  },
];

const ENVIRONMENT = [
  {
    number: "01",
    image: "/images/hero/infra1.webp",
    title: "Comfortable patient rooms",
    description:
      "Thoughtfully arranged interiors focused on patient comfort and a pleasant stay.",
  },
  {
    number: "02",
    image: "/images/hero/infra2.webp",
    title: "Welcoming reception",
    description:
      "A warm, organised reception to help patients and visitors feel welcome.",
  },
  {
    number: "03",
    image: "/images/hero/infra3.webp",
    title: "Clean & spacious interiors",
    description:
      "Bright interiors and organised waiting spaces for a comfortable hospital visit.",
  },
];

const VALUES = [
  {
    icon: Scale,
    title: "Ethics & experience",
    text: "A holistic approach to heart care, grounded in ethics and experience.",
  },
  {
    icon: Users,
    title: "Personalised care",
    text: "Attention to every patient, aimed at the best possible outcome.",
  },
  {
    icon: ClipboardCheck,
    title: "Meticulous treatment",
    text: "A careful, thorough approach led by our cardiac specialists.",
  },
  {
    icon: Cpu,
    title: "World-class technology",
    text: "State-of-the-art amenities and modern cardiac facilities.",
  },
];

const INSURANCE = [
  ["Acko Health Insurance", "acko.png"],
  ["Aditya Birla Health Insurance", "aditya-birla.png"],
  ["Bajaj Allianz", "bajaj-allianz.png"],
  ["Bharti AXA Health Insurance", "bharti-axa.png"],
  ["Care Health Insurance", "care.png"],
  ["Cholamandalam MS Health Insurance", "cholamandalam.png"],
  ["Digit Health Insurance", "digit.png"],
  ["Edelweiss Health Insurance", "edelweiss.png"],
  ["Future Generali Health Insurance", "future-generali.png"],
  ["HDFC Ergo", "hdfc-ergo.png"],
  ["ICICI Lombard", "icici-lombard.png"],
  ["IFFCO Tokio Health Insurance", "iffco-tokio.png"],
  ["Kotak Health Insurance", "kotak.png"],
  ["Liberty Health Insurance", "liberty.png"],
  ["ManipalCigna Health Insurance", "manipal-cigna.png"],
  ["Max Bupa Health Insurance", "max-bupa.png"],
  ["National Insurance", "national-insurance.png"],
  ["Navi General", "navi.png"],
  ["New India Assurance", "new-india.png"],
  ["Oriental Insurance", "oriental.png"],
  ["Raheja QBE", "raheja-qbe.png"],
  ["Reliance General Insurance", "reliance.png"],
  ["Royal Sundaram General Insurance", "royal-sundaram.png"],
  ["SBI Health Insurance", "sbi.png"],
  ["Shriram General Insurance", "shriram.png"],
  ["Star Health Insurance", "star-health.png"],
  ["TATA AIG Health Insurance", "tata-aig.png"],
  ["United India Insurance", "united-india.png"],
].map(([name, file]) => ({ name, logo: `/images/insurance/${file}` }));

const INSURANCE_VISIBLE = 8;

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

/* Counts up once, the first time it scrolls into view */
function Counter({ value }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const steps = 40;
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      setCount(Math.min(value, Math.round((value * n) / steps)));
      if (n >= steps) clearInterval(timer);
    }, 1400 / steps);
    return () => clearInterval(timer);
  }, [started, value]);

  return <span ref={ref}>{count}</span>;
}

/* =========================================================
   01 — HERO
========================================================= */

function Hero() {
  return (
    <section
      // top margin = header height (topbar + capsule); reduce if SHOW_TOPBAR = false
      className={`${WRAP} relative mt-[120px] overflow-hidden rounded-[22px] border border-[rgba(237,207,121,0.35)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] sm:mt-[124px] sm:rounded-[28px]`}
    >
      <Glow position="85% 25%" strength={0.22} />
      <Glow position="0% 100%" />
      <div className="pointer-events-none absolute inset-2 rounded-[16px] border border-[#edcf79]/20 sm:inset-2.5 sm:rounded-[22px]" />

      <div className="relative grid items-center gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-5 lg:py-12">
        {/* copy */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-white/60">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-[#edcf79]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#edcf79]">
                About us
              </li>
            </ol>
          </nav>

          <div className="mb-4 flex items-center gap-3 text-[14px] font-semibold text-[#edcf79]">
            <span className="h-px w-8 bg-current" />
            Trusted cardiac care
          </div>

          <h1
  className={`${serif.className} text-[clamp(38px,5.8vw,72px)] font-semibold leading-[1] tracking-[-0.015em] text-white`}
>
            Clinical <em className="italic text-[#edcf79]">excellence</em>
            <br />
            in cardiac care.
          </h1>

          <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-white/75">
            Golden Heart Hospital is the leading cardiac care facility in the
            city of Jabalpur in Mahakoshal region.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/appointment" className={GOLD_BTN}>
              <CalendarDays size={17} />
              Book appointment
            </Link>
            <Link href="/doctors" className={OUTLINE_BTN}>
              Meet our doctors
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px]"
        >
          <div className="absolute inset-0 rounded-full border border-[#edcf79]/50 bg-[linear-gradient(145deg,#0d4a63,#06283a_70%)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]" />
          <div className="absolute inset-[7%] rounded-full border border-[#edcf79]/20" />
          <div className="absolute -inset-3 rounded-full border border-dashed border-[#edcf79]/20" />

          <img
            src="/images/hero/hospitalimageabout.png"
            alt="Golden Heart Hospital, Jabalpur"
            fetchPriority="high"
            decoding="async"
            className="absolute left-1/2 top-1/2 w-[114%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_25px_28px_rgba(0,0,0,0.35)] lg:w-[124%]"
          />

          {/* NABH badge */}
          <div className="absolute -right-1 top-[6%] flex items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.45)] bg-[#fffdf8] py-1.5 pl-1.5 pr-4 shadow-[0_16px_34px_-12px_rgba(0,0,0,0.5)] sm:right-0">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
              <ShieldCheck size={17} />
            </span>
            <span className="leading-tight">
              <span className="block text-[12px] text-[#6b6657]">Accredited</span>
              <span className="block text-[14px] font-semibold text-[#063b5c]">
                NABH hospital
              </span>
            </span>
          </div>

          {/* beds badge */}
          <div className="absolute -left-1 bottom-[8%] flex items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.45)] bg-[#fffdf8] py-1.5 pl-1.5 pr-4 shadow-[0_16px_34px_-12px_rgba(0,0,0,0.5)] sm:left-0">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
              <BedDouble size={17} />
            </span>
            <span className="leading-tight">
              <span className="block text-[12px] text-[#6b6657]">Hospital</span>
              <span className="block text-[14px] font-semibold text-[#063b5c]">
                40 beds
              </span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   02 — STATS
========================================================= */

function Stats() {
  return (
    <section
      aria-label="Hospital at a glance"
      className="relative pb-2 pt-4 sm:pt-5"
    >
      <div className={WRAP}>
        <div className="grid grid-cols-5 gap-px overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[rgba(169,131,39,0.25)] shadow-[0_20px_44px_-26px_rgba(40,30,8,0.35)] sm:rounded-[28px] max-[950px]:grid-cols-2">
          {STATS.map(({ icon: Icon, value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
              className="flex items-center gap-3.5 bg-[#fffdf8] px-5 py-5 max-[950px]:last:col-span-2 max-[700px]:gap-3 max-[700px]:px-4 max-[700px]:py-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#c39a3a]/50 bg-[#06283a] text-[#edcf79] shadow-[0_0_0_4px_#f4eedf]">
                <Icon size={19} />
              </span>
              <div className="min-w-0">
                <strong
                  className={`${serif.className} block text-[38px] font-semibold leading-none text-[#063b5c] max-[700px]:text-[30px]`}
                >
                  <Counter value={value} />
                </strong>
                <span className="mt-1.5 block text-[13px] leading-tight text-[#6b6657]">
                  {label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   03 — STORY + LEAD CARDIOLOGIST
========================================================= */

const B = ({ children }) => (
  <strong className="font-semibold text-[#063b5c]">{children}</strong>
);

function DoctorCard() {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });

  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${gx} ${gy}, rgba(237,207,121,0.22), transparent 65%)`;

  const onMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div style={{ perspective: 1200 }} className="mx-auto w-full max-w-[430px] lg:max-w-[450px]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-[clamp(540px,80svh,600px)] lg:h-[min(640px,calc(100svh-9rem))]"
      >
        {/* animated gold beam border */}
        <div className="absolute inset-0 overflow-hidden rounded-[32px] p-[1.5px] shadow-[0_50px_90px_-40px_rgba(6,40,58,0.85)]">
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
    className="aspect-square w-[250%] shrink-0 bg-[conic-gradient(from_0deg,transparent_0_68%,#edcf79_84%,#fff3c4_90%,transparent_100%)]"
  />
</div>

          {/* card body */}
          <article className="relative flex h-full flex-col overflow-hidden rounded-[30.5px] bg-[#041c2b]">
            {/* aurora */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#0b5a86]/60 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-[#c39a3a]/25 blur-3xl" />
            {/* cursor spotlight */}
            <motion.div className="pointer-events-none absolute inset-0 z-20" style={{ background: spotlight }} />

            {/* photo */}
            <div className="relative min-h-0 flex-1">
              {/* TODO: host this photo locally in /public instead of a remote URL */}
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9F4sGwIPAfjaseZrWxH4LwEJ5n4wiuTcy_PTkVSQLMf5iy8g-skhfZek&s=10"
                alt="Dr Pushpraj Patel"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[center_12%] [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
              />

              {/* top pill */}
              <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold tracking-wide text-[#edcf79] backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#edcf79] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#edcf79]" />
                </span>
                Leading our cardiac team
              </span>

              {/* ECG line across the photo bottom */}
              <svg
                className="absolute inset-x-0 bottom-3 z-10 h-10 w-full"
                viewBox="0 0 400 40"
                preserveAspectRatio="none"
                fill="none"
              >
                <motion.path
                  d="M0 20 H120 L135 6 L150 34 L165 12 L175 20 H400"
                  stroke="#edcf79"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </div>

            {/* info */}
            <div className="relative z-10 -mt-2 shrink-0 px-5 pb-5 sm:px-6 sm:pb-6">
              <h3
                className={`${serif.className} text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.1] text-white`}
              >
                Dr. Pushpraj{" "}
                <span className="bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] bg-clip-text text-transparent">
                  Patel
                </span>
              </h3>
              <p className="mt-1.5 text-[13.5px] font-medium tracking-wide text-white/70">
                Senior Interventional Cardiologist
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {["MD Medicine", "DNB Cardiology"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#edcf79]/30 bg-[#edcf79]/10 px-3 py-1.5 text-[12px] font-semibold text-[#edcf79]"
                  >
                    <GraduationCap size={13} />
                    {t}
                  </span>
                ))}
              </div>

              <p className="mt-3.5 text-[12.5px] leading-relaxed text-white/60">
                Advanced cardiac care, angioplasty, pacemaker treatments and Cath Lab procedures.
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <Link
                  href="/contact"
                  className={`inline-flex flex-1 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] px-5 py-3 text-[13.5px] font-bold text-[#06283a] transition-shadow duration-300 hover:shadow-[0_12px_32px_-10px_rgba(237,207,121,0.9)] ${FOCUS_LIGHT}`}
                >
                  Book Appointment
                </Link>
                <Link
                  href="/doctors"
                  aria-label="View profile & availability"
                  className={`group/p grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-[#edcf79] backdrop-blur-md transition-colors hover:bg-white/20 ${FOCUS_LIGHT}`}
                >
                  <ArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover/p:-translate-y-0.5 group-hover/p:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </article>
        </div>

        {/* floating 3D chips (outside overflow-hidden so they pop out) */}
        <div
          style={{ transform: "translateZ(70px)" }}
          className="absolute -left-2 top-[26%] flex items-center gap-2.5 rounded-2xl border border-white/50 bg-white/85 px-3.5 py-2.5 shadow-[0_20px_44px_-18px_rgba(6,59,92,0.6)] backdrop-blur-xl sm:-left-7"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#063b5c,#0b5a86)] text-[#edcf79]">
            <HeartPulse size={18} />
          </span>
          <div className="leading-tight">
            <p className="text-[18px] font-bold text-[#063b5c]">2</p>
            <p className="text-[11px] font-medium text-[#6b6657]">Cath Labs</p>
          </div>
        </div>

        <div
          style={{ transform: "translateZ(90px)" }}
          className="absolute -right-2 top-[46%] flex items-center gap-2.5 rounded-2xl border border-white/50 bg-white/85 px-3.5 py-2.5 shadow-[0_20px_44px_-18px_rgba(6,59,92,0.6)] backdrop-blur-xl sm:-right-7"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#edcf79,#c39a3a)] text-[#06283a]">
            <Stethoscope size={18} />
          </span>
          <div className="leading-tight">
            <p className="text-[12.5px] font-bold text-[#063b5c]">Angioplasty</p>
            <p className="text-[11px] font-medium text-[#6b6657]">& Pacemaker</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Story() {
  const reveal = useReveal();

  return (
    <section
      id="story"
      className={`${SECTION} relative overflow-hidden lg:flex lg:min-h-[100svh] lg:items-center`}
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,#fffdf8_0%,#f7f0de_55%,#eef3f6_100%)]" />
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-[#edcf79]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#063b5c]/10 blur-3xl" />

      <div
        className={`${WRAP} grid items-center gap-8 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:py-0`}
      >
        {/* LEFT: content */}
        <motion.div {...reveal()}>
          <Heading eyebrow="Our story" title="A heart-first" highlight="approach." />

          <p
            className={`${serif.className} mt-5 border-l-2 border-[#c39a3a] pl-5 text-[clamp(17px,1.6vw,22px)] font-medium leading-[1.5] text-[#063b5c]`}
          >
            Golden Heart Hospital is the leading cardiac care facility in
            Jabalpur, Mahakoshal region, led by the brilliant cardiac
            specialist <B>Dr Pushpraj Patel</B>.
          </p>

          <p className="mt-4 max-w-[60ch] text-[clamp(14px,1.05vw,15.5px)] leading-[1.75] text-[#3d3a33]">
            A holistic approach built on <B>ethics and experience</B>, with
            meticulous treatment and <B>personalised patient care</B> backed by
            world-class technology for the best possible outcomes.
          </p>

          {/* facilities bento */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            {FACILITIES.map(({ icon: Icon, value, label, note }, i) => (
              <motion.div
                key={label}
                {...reveal(0.06 * (i + 1))}
                className="group relative overflow-hidden rounded-2xl border border-[rgba(169,131,39,0.28)] bg-white/70 p-4 shadow-[0_18px_40px_-26px_rgba(6,59,92,0.45)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#c39a3a] hover:shadow-[0_26px_50px_-24px_rgba(169,131,39,0.55)] sm:p-5"
              >
                <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#edcf79]/30 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-2">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#063b5c,#0b5a86)] text-[#edcf79] shadow-md">
                    <Icon size={19} />
                  </span>
                  <span
                    className={`${serif.className} bg-[linear-gradient(135deg,#a98327,#e3c365)] bg-clip-text text-[clamp(22px,2.2vw,30px)] font-semibold leading-none text-transparent`}
                  >
                    {value}
                  </span>
                </div>
                <h4 className="mt-3 text-[14px] font-semibold text-[#063b5c] sm:text-[15px]">
                  {label}
                </h4>
                <p className="mt-0.5 text-[12px] leading-snug text-[#6b6657] sm:text-[13px]">
                  {note}
                </p>
              </motion.div>
            ))}
          </div>

          {/* HexaHealth strip */}
          {/* Book appointment */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-[rgba(169,131,39,0.3)] bg-[#063b5c] p-3 pl-5 sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
            <p className="flex items-center gap-2.5 text-[12.5px] leading-snug text-white/85 sm:text-[13.5px]">
              <CalendarCheck size={17} className="shrink-0 text-[#edcf79]" />
              Priority appointments with our top cardiac specialists
            </p>

            <Link
              href="/contact"
              className={`group/book inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#edcf79,#c39a3a)] px-6 py-3 text-[13.5px] font-semibold text-[#06283a] shadow-lg transition-all duration-300 hover:shadow-[0_12px_30px_-10px_rgba(237,207,121,0.8)] ${FOCUS_LIGHT}`}
            >
              Book Appointment
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover/book:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
<motion.aside {...reveal(0.12)} className="w-full">
  <DoctorCard />
</motion.aside>
      </div>
    </section>
  );
}

/* =========================================================
   04 — CENTRES OF EXCELLENCE (dark bento)
========================================================= */

const EXCELLENCE_EXTRA = [
  { kind: "big", value: "2", label: "Cath Labs", note: "Continuous patient monitoring" },
  { kind: "tags", items: ["Latest high-end", "Modular theatre", "Critical surgeries"] },
  { kind: "beds", items: [["CCU", 9], ["CTVS-ICU", 9], ["HDU", 12]] },
  { kind: "tags", items: ["Ethics & experience", "Personalised care", "World-class technology"] },
];

function Excellence() {
  const reveal = useReveal();
  const [active, setActive] = useState(0);
  const { icon: Icon, title, text } = EXCELLENCE[active];
  const extra = EXCELLENCE_EXTRA[active];

  return (
    <section
      id="excellence"
      className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}
    >
      <Glow position="90% 0%" strength={0.2} />
      <Glow position="5% 100%" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-8 sm:mb-12">
          <Heading
            light
            eyebrow="Advanced care facilities"
            title="Equipped for the"
            highlight="most complex care."
            description="Dedicated cardiac infrastructure, from the Cath Labs to critical care, working together around the patient."
          />
        </motion.div>

        <motion.div
          {...reveal(0.08)}
          className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8"
        >
          {/* TABS */}
          <div
            role="tablist"
            aria-label="Care facilities"
            className="-mx-1 flex gap-2.5 overflow-x-auto px-1 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {EXCELLENCE.map((item, i) => {
              const on = i === active;
              const TabIcon = item.icon;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`relative flex shrink-0 items-center gap-3.5 overflow-hidden rounded-full border px-4 py-3 text-left transition-colors duration-300 lg:rounded-[22px] lg:px-5 lg:py-4 ${
                    on
                      ? "border-[#edcf79]/70"
                      : "border-white/15 hover:border-[#edcf79]/40"
                  } ${FOCUS}`}
                >
                  {on && (
                    <motion.span
                      layoutId="exc-active"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 bg-[linear-gradient(135deg,rgba(237,207,121,0.22),rgba(237,207,121,0.06))]"
                    />
                  )}
                  <span
                    className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                      on
                        ? "border-transparent bg-[#edcf79] text-[#06283a]"
                        : "border-[#edcf79]/40 text-[#edcf79]"
                    }`}
                  >
                    <TabIcon size={18} strokeWidth={1.7} />
                  </span>
                  <span className="relative min-w-0">
                    <span
                      className={`${serif.className} block text-[13px] font-semibold leading-none ${
                        on ? "text-[#edcf79]" : "text-[#edcf79]/60"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`${serif.className} mt-1 block whitespace-nowrap text-[19px] font-semibold leading-tight transition-colors duration-300 lg:text-[24px] ${
                        on ? "text-white" : "text-white/70"
                      }`}
                    >
                      {item.title}
                    </span>
                  </span>
                  <ArrowRight
                    size={17}
                    className={`relative ml-auto hidden shrink-0 text-[#edcf79] transition-all duration-300 lg:block ${
                      on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* PANEL */}
          <div className="rounded-[26px] bg-[linear-gradient(145deg,#edcf79,rgba(169,131,39,0.5)_45%,rgba(243,226,166,0.8))] p-[1.5px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:rounded-[32px]">
            <div
              role="tabpanel"
              className="relative h-full min-h-[420px] overflow-hidden rounded-[24.5px] bg-[linear-gradient(160deg,#0a3a55,#051f2e)] sm:rounded-[30.5px] lg:min-h-[460px]"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#c39a3a]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-[#0b5a86]/50 blur-3xl" />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="relative flex h-full flex-col p-7 sm:p-10"
                >
                  {/* giant outlined numeral */}
                  <span
                    aria-hidden="true"
                    className={`${serif.className} pointer-events-none absolute -right-2 -top-4 select-none text-[clamp(150px,18vw,230px)] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(237,207,121,0.22)]`}
                  >
                    {String(active + 1).padStart(2, "0")}
                  </span>

                  <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[#06283a] shadow-[0_16px_36px_-12px_rgba(237,207,121,0.7)]">
                    <Icon size={28} strokeWidth={1.6} />
                  </span>

                  <h3
                    className={`${serif.className} relative mt-6 text-[clamp(32px,3.6vw,46px)] font-semibold leading-[1.05] text-white`}
                  >
                    {title}
                  </h3>
                  <p className="relative mt-3 max-w-[52ch] text-[15px] leading-[1.75] text-white/70 sm:text-[16px]">
                    {text}
                  </p>

                  {/* facility-specific highlight */}
                  <div className="relative mt-6">
                    {extra.kind === "big" && (
                      <div className="inline-flex items-center gap-5 rounded-[22px] border border-white/15 bg-white/[0.07] px-6 py-4 backdrop-blur-md">
                        <span
                          className={`${serif.className} bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] bg-clip-text text-[64px] font-semibold leading-none text-transparent`}
                        >
                          {extra.value}
                        </span>
                        <span className="leading-tight">
                          <span className="block text-[17px] font-semibold text-white">
                            {extra.label}
                          </span>
                          <span className="mt-1 block text-[13px] text-white/60">
                            {extra.note}
                          </span>
                        </span>
                      </div>
                    )}

                    {extra.kind === "tags" && (
                      <div className="flex flex-wrap gap-2.5">
                        {extra.items.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-2 rounded-full border border-[#edcf79]/35 bg-[#edcf79]/10 px-4 py-2 text-[13px] font-semibold text-[#edcf79]"
                          >
                            <HeartPulse size={14} />
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {extra.kind === "beds" && (
                      <ul className="grid max-w-md gap-3.5">
                        {extra.items.map(([n, b], idx) => (
                          <li key={n}>
                            <div className="mb-1.5 flex items-center justify-between text-[14px]">
                              <span className="text-white/80">{n}</span>
                              <span className="font-semibold text-[#edcf79]">
                                {b} beds
                              </span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(b / 12) * 100}%` }}
                                transition={{ duration: 0.9, delay: 0.15 + idx * 0.12, ease: EASE }}
                                className="h-full rounded-full bg-[linear-gradient(90deg,#c39a3a,#f3e2a6)]"
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Link
                    href="/appointment"
                    className={`group/c relative mt-auto inline-flex w-fit items-center gap-2.5 pt-7 text-[14px] font-semibold text-[#edcf79] transition-colors hover:text-white ${FOCUS}`}
                  >
                    Book an appointment
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover/c:translate-x-1"
                    />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   05 — HOSPITAL ENVIRONMENT (expanding gallery)
========================================================= */

const ENV_DURATION = 5000; // ms per slide

function Environment() {
  const reveal = useReveal();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = ENVIRONMENT.length;

  const go = (dir) => setActive((a) => (a + dir + total) % total);

  // auto-play (restarts on every change / pause toggle)
  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % total), ENV_DURATION);
    return () => clearTimeout(t);
  }, [active, paused, reduce, total]);

  const CTRL = `grid h-12 w-12 place-items-center rounded-full border border-[rgba(169,131,39,0.5)] text-[#063b5c] transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`;

  return (
    <section
      id="environment"
      className={`relative overflow-hidden bg-[#fbf8f0] ${SECTION}`}
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#edcf79]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#063b5c]/10 blur-3xl" />

      <div className={`${WRAP} relative`}>
        {/* header row */}
        <div className="mb-8 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.div {...reveal()}>
            <Heading
              eyebrow="Our hospital environment"
              title="Comfort, cleanliness"
              highlight="& care."
              description="A welcoming and well-maintained hospital environment designed with patient comfort, hygiene and care in mind."
            />
          </motion.div>

          <motion.div {...reveal(0.1)} className="flex items-center gap-5">
            <p
              className={`${serif.className} text-[44px] font-semibold leading-none text-[#063b5c]`}
              aria-live="polite"
            >
              {String(active + 1).padStart(2, "0")}
              <span className="ml-1 text-[22px] text-[#a98327]/70">
                / {String(total).padStart(2, "0")}
              </span>
            </p>
            <div className="flex gap-2.5">
              <button type="button" aria-label="Previous" onClick={() => go(-1)} className={CTRL}>
                <ArrowRight size={18} className="rotate-180" />
              </button>
              <button type="button" aria-label="Next" onClick={() => go(1)} className={CTRL}>
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* gallery */}
        <motion.ul
          {...reveal(0.05)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="flex h-[620px] flex-col gap-3 sm:h-[600px] lg:h-[clamp(420px,62svh,560px)] lg:flex-row lg:gap-4"
        >
          {ENVIRONMENT.map((item, i) => {
            const on = i === active;
            return (
              <li
                key={item.number}
                style={{ flexGrow: on ? 6 : 1 }}
                className="group relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.45)] bg-[#0d3a50] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.6)] transition-[flex-grow] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-[28px]"
              >
                {/* photo with slow zoom-out */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: on ? 1 : 1.15 }}
                  transition={{
                    duration: on ? 6 : 1.1,
                    ease: "easeOut",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 65vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.85)_0%,rgba(6,40,58,0.15)_55%,transparent_85%)]" />
                <div
                  className={`absolute inset-0 bg-[#06283a] transition-opacity duration-700 ${
                    on ? "opacity-0" : "opacity-55"
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-2 rounded-[16px] border transition-colors duration-500 sm:inset-2.5 sm:rounded-[22px] ${
                    on ? "border-[#edcf79]/60" : "border-[#edcf79]/20"
                  }`}
                />

                {/* collapsed label */}
                <div
                  className={`pointer-events-none absolute inset-0 z-[5] flex items-center justify-between gap-3 px-6 transition-opacity duration-500 lg:flex-col lg:px-0 lg:py-7 ${
                    on ? "opacity-0" : "opacity-100 delay-300"
                  }`}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-[#edcf79]/60 bg-[#06283a]/60 backdrop-blur-md">
                    <span className={`${serif.className} text-[18px] font-semibold text-[#edcf79]`}>
                      {item.number}
                    </span>
                  </span>
                  <span
                    className={`${serif.className} text-[22px] font-semibold leading-none text-white lg:rotate-180 lg:text-[24px] lg:[writing-mode:vertical-rl]`}
                  >
                    {item.title}
                  </span>
                </div>

                {/* expanded glass caption */}
                <div
                  className={`pointer-events-none absolute bottom-4 left-4 z-20 w-[min(400px,calc(100%-2rem))] transition-all duration-700 sm:bottom-6 sm:left-6 ${
                    on
                      ? "translate-y-0 opacity-100 delay-300"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <div className="rounded-[22px] border border-white/20 bg-[#06283a]/55 p-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)]  sm:p-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={`${serif.className} text-[30px] font-semibold leading-none text-[#edcf79]`}
                      >
                        {item.number}
                      </span>
                      <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(237,207,121,0.7),transparent)]" />
                    </div>
                    <h3
                      className={`${serif.className} mt-3 text-[clamp(26px,2.8vw,36px)] font-semibold leading-[1.08] text-white`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-white/75">
                      {item.description}
                    </p>

                    {/* progress bar */}
                    <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/15">
                      {on && (
                        <motion.div
                          key={`${active}-${paused}`}
                          initial={{ scaleX: paused || reduce ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused || reduce ? 0 : ENV_DURATION / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="h-full w-full rounded-full bg-[linear-gradient(90deg,#c39a3a,#f3e2a6)]"
                        />
                      )}
                    </div>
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
   06 — NABH + VALUES
========================================================= */

function Quality() {
  const reveal = useReveal();

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="quality"
      className={`relative overflow-hidden border-y border-[rgba(169,131,39,0.2)] bg-[linear-gradient(180deg,#f4eedf,#fbf8f0)] ${SECTION}`}
    >
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#edcf79]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#063b5c]/10 blur-3xl" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-10 sm:mb-14">
          <Heading
            eyebrow="Quality & values"
            title="Built on ethics,"
            highlight="experience and care."
          />
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-7">
          {/* NABH — beam border card */}
          <motion.div
            {...reveal(0.05)}
            className="relative overflow-hidden rounded-[26px] p-[1.5px] shadow-[0_40px_80px_-40px_rgba(6,40,58,0.8)] sm:rounded-[32px]"
          >
            {/* rotating gold beam */}
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="aspect-square w-[250%] shrink-0 bg-[conic-gradient(from_0deg,transparent_0_68%,#edcf79_84%,#fff3c4_90%,transparent_100%)]"
              />
            </div>

            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[24.5px] bg-[linear-gradient(160deg,#0a3a55,#041c2b)] px-7 py-10 text-center sm:rounded-[30.5px] sm:px-10 sm:py-12">
              <Glow position="50% 0%" strength={0.25} />
              <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#c39a3a]/25 blur-3xl" />

              {/* seal with rotating text ring */}
              <div className="relative grid h-[210px] w-[210px] place-items-center sm:h-[240px] sm:w-[240px]">
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 220 220"
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  <defs>
                    <path
                      id="nabh-ring"
                      d="M110,110 m-92,0 a92,92 0 1,1 184,0 a92,92 0 1,1 -184,0"
                    />
                  </defs>
                  <text
                    fill="#edcf79"
                    fontSize="12"
                    fontWeight="600"
                    letterSpacing="3"
                    opacity="0.9"
                  >
                    <textPath
                      href="#nabh-ring"
                      textLength="570"
                      lengthAdjust="spacing"
                    >
                      NABH ACCREDITED • NABH ACCREDITED • NABH ACCREDITED •
                    </textPath>
                  </text>
                </motion.svg>

                <div className="absolute inset-[10%] rounded-full border border-dashed border-[#edcf79]/35" />

                <div className="relative grid h-[58%] w-[58%] place-items-center rounded-full border border-[#edcf79]/70 bg-[#fffdf8] shadow-[0_0_0_8px_rgba(237,207,121,0.12),0_20px_50px_-12px_rgba(237,207,121,0.5)]">
                  <img
                    src="/images/nabh-certificate.png"
                    alt="NABH accredited hospital certificate"
                    loading="lazy"
                    className="h-[72%] w-[72%] object-contain"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[#06283a] shadow-lg"
                  >
                    <ShieldCheck size={17} />
                  </motion.span>
                </div>
              </div>

              <p className="relative mt-7 inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#edcf79]">
                <span className="h-px w-6 bg-[#edcf79]/70" />
                Certificate
                <span className="h-px w-6 bg-[#edcf79]/70" />
              </p>
              <h3
                className={`${serif.className} relative mt-2 text-[clamp(28px,3vw,36px)] font-semibold leading-[1.08] text-white`}
              >
                NABH accredited{" "}
                <span className="bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] bg-clip-text text-transparent">
                  hospital
                </span>
              </h3>
              <p className="relative mx-auto mt-3 max-w-xs text-[14px] leading-[1.7] text-white/65">
                National Accreditation Board for Hospitals and Healthcare
                Providers
              </p>
            </div>
          </motion.div>

          {/* values */}
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...reveal(0.08 + i * 0.07)}
                onMouseMove={onMove}
                className="group relative overflow-hidden rounded-[24px] border border-[rgba(169,131,39,0.3)] bg-white/80 p-7 shadow-[0_18px_40px_-28px_rgba(40,30,8,0.35)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-[#c39a3a] hover:shadow-[0_30px_56px_-26px_rgba(169,131,39,0.55)] sm:rounded-[30px] sm:p-8"
              >
                {/* cursor spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(237,207,121,0.28), transparent 60%)",
                  }}
                />

                {/* outlined numeral */}
                <span
                  aria-hidden="true"
                  className={`${serif.className} pointer-events-none absolute -right-1 -top-3 select-none text-[96px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(169,131,39,0.28)] transition-[-webkit-text-stroke-color] duration-500 sm:text-[110px]`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(135deg,#063b5c,#0b5a86)] text-[#edcf79] shadow-[0_14px_28px_-12px_rgba(6,59,92,0.7)] transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] group-hover:text-[#06283a]">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                  <h3
                    className={`${serif.className} mt-6 text-[clamp(24px,2.2vw,29px)] font-semibold leading-tight text-[#063b5c]`}
                  >
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#6b6657]">
                    {text}
                  </p>
                  <span className="mt-5 block h-[2px] w-10 rounded-full bg-[linear-gradient(90deg,#c39a3a,#edcf79)] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   07 — INSURANCE PARTNERS
========================================================= */

function InsuranceLogo({ p, hidden = false }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="group/c relative mr-4 flex h-[112px] w-[200px] shrink-0 flex-col items-center justify-center gap-2 rounded-[20px] border border-[rgba(169,131,39,0.25)] bg-white px-4 shadow-[0_14px_30px_-22px_rgba(40,30,8,0.4)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#c39a3a] hover:shadow-[0_24px_44px_-24px_rgba(169,131,39,0.55)]"
    >
      <span className="relative block h-12 w-full">
        <Image
          src={p.logo}
          alt={hidden ? "" : p.name}
          fill
          sizes="200px"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.srcset = "";
            e.currentTarget.src = "/images/about/2560.jpg";
          }}
          className="object-contain opacity-75 grayscale transition-[filter,opacity] duration-300 group-hover/c:opacity-100 group-hover/c:grayscale-0"
        />
      </span>
      <span className="line-clamp-1 text-[11.5px] font-semibold text-[#063b5c]">
        {p.name}
      </span>
      <span className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,#c39a3a,transparent)] opacity-0 transition-opacity duration-300 group-hover/c:opacity-100" />
    </div>
  );
}

function MarqueeRow({ items, reverse = false }) {
  const loop = [...items, ...items];
  const fade = "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)";

  return (
    <div
      className="group/marq overflow-hidden py-2"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      <div
        className={`flex w-max group-hover/marq:[animation-play-state:paused] motion-reduce:[animation:none] ${
          reverse
            ? "[animation:ins-marquee-rev_80s_linear_infinite]"
            : "[animation:ins-marquee_80s_linear_infinite]"
        }`}
      >
        {loop.map((p, i) => (
          <InsuranceLogo key={`${p.name}-${i}`} p={p} hidden={i >= items.length} />
        ))}
      </div>
    </div>
  );
}

function Insurance() {
  const reveal = useReveal();
  const [all, setAll] = useState(false);
  const [query, setQuery] = useState("");

  const half = Math.ceil(INSURANCE.length / 2);
  const rowA = INSURANCE.slice(0, half);
  const rowB = INSURANCE.slice(half);

  const filtered = INSURANCE.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const CHIPS = [
    { icon: ShieldCheck, label: "Cashless facility" },
    { icon: Users, label: "Multiple insurance partners" },
    { icon: ClipboardCheck, label: "Easy processing" },
  ];

  return (
    <section
      id="insurance"
      className={`relative overflow-hidden bg-[linear-gradient(180deg,#fbf8f0,#fffdf8_40%,#fbf8f0)] ${SECTION}`}
    >
      <style>{`
        @keyframes ins-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes ins-marquee-rev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>

      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[70%] -translate-x-1/2 rounded-full bg-[#edcf79]/25 blur-3xl" />

      <div className={`${WRAP} relative`}>
        <motion.div {...reveal()} className="mb-10 sm:mb-12">
          <Heading
            centered
            eyebrow="Cashless & insurance"
            title="Health insurance"
            highlight="plans accepted."
            description="We accept multiple insurance providers for cashless treatment and convenient healthcare services."
          />

          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#063b5c,#0b5a86)] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(6,59,92,0.8)]">
              <strong className={`${serif.className} text-[20px] leading-none text-[#edcf79]`}>
                <Counter value={INSURANCE.length} />
              </strong>
              insurance partners
            </span>
            {CHIPS.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6ad45]/45 bg-white/80 px-4 py-2 text-[13px] font-semibold text-[#063b5c] backdrop-blur-sm"
              >
                <Icon size={14} className="text-[#a98327]" />
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* full-width marquee */}
      <motion.div {...reveal(0.1)} className="relative space-y-3">
        <MarqueeRow items={rowA} />
        <MarqueeRow items={rowB} reverse />
      </motion.div>

      <div className={`${WRAP} relative`}>
        {/* view all + search */}
        <div className="mt-9 flex flex-col items-center gap-5">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className={`group inline-flex h-12 items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.5)] bg-white/70 px-6 text-[14px] font-semibold text-[#063b5c] backdrop-blur-sm transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS_LIGHT}`}
          >
            {all ? "Hide all partners" : `View all ${INSURANCE.length} partners`}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${all ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence initial={false}>
            {all && (
              <motion.div
                key="all"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="w-full overflow-hidden"
              >
                <div className="pt-2">
                  {/* search */}
                  <label className="relative mx-auto mb-6 block max-w-md">
                    <span className="sr-only">Search insurance partner</span>
                    <Search
                      size={17}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a98327]"
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search your insurance provider"
                      className="h-12 w-full rounded-full border border-[rgba(169,131,39,0.4)] bg-white pl-11 pr-4 text-[14px] text-[#063b5c] shadow-[0_14px_30px_-22px_rgba(40,30,8,0.4)] outline-none transition-colors placeholder:text-[#6b6657]/70 focus:border-[#c39a3a]"
                    />
                  </label>

                  {filtered.length ? (
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                      {filtered.map((p) => (
                        <li
                          key={p.name}
                          className="group relative flex flex-col items-center gap-3 rounded-[20px] border border-[rgba(169,131,39,0.25)] bg-white p-4 text-center transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#c39a3a] hover:shadow-[0_22px_40px_-24px_rgba(40,30,8,0.45)]"
                        >
                          <span className="relative block h-14 w-full">
                            <Image
                              src={p.logo}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 45vw"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.srcset = "";
                                e.currentTarget.src = "/images/about/2560.jpg";
                              }}
                              className="object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                            />
                          </span>
                          <span className="text-[13px] font-semibold leading-snug text-[#063b5c]">
                            {p.name}
                          </span>
                          <span className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,#c39a3a,transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="py-8 text-center text-[14px] text-[#6b6657]">
                      No partner found for &ldquo;{query}&rdquo;. Please call the
                      hospital to confirm your insurer.
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* disclaimer */}
        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3.5 rounded-[20px] border border-[rgba(169,131,39,0.28)] bg-white/70 p-4 backdrop-blur-sm sm:items-center sm:p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#06283a] text-[#edcf79]">
            <ShieldCheck size={18} />
          </span>
          <p className="text-[13px] leading-[1.7] text-[#6b6657]">
            Cashless treatment is subject to insurer terms, policy eligibility
            and pre-authorisation. Please confirm with the hospital before
            admission.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   08 — CLOSING CTA
========================================================= */

function Cta() {
  const reveal = useReveal();

  return (
    <section className={`relative overflow-hidden bg-[#06283a] ${SECTION}`}>
      <Glow position="50% 0%" strength={0.22} />

      <motion.div
        {...reveal()}
        className={`${WRAP} relative text-center`}
      >
        <Heading
          light
          centered
          eyebrow="Golden Heart Hospital"
          title="Ready to book a"
          highlight="consultation?"
          description="Speak to our team, or reserve a visit with one of our cardiac specialists."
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
      </motion.div>
    </section>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function AboutPage() {
  return (
    <main className="relative flow-root min-h-screen overflow-x-clip bg-[#fbf8f0]">
      <Hero />
      <Stats />
      <Story />
      <Excellence />
      <Environment />
      <Quality />
      <Insurance />
      <Cta />
    </main>
  );
}