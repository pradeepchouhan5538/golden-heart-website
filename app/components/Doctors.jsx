"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  IndianRupee,
} from "lucide-react";

/* ---------------------------------------------------------------
   DESIGN NOTES
   A directory, not a carousel: pick a doctor from the roster, read
   one large, calm profile. Same pattern as a classic hospital
   brochure, so it never looks dated, and it works for 3 doctors or
   30. No autoplay: patients choose at their own pace.
---------------------------------------------------------------- */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const EASE = [0.22, 1, 0.36, 1];

// Same edges as the header capsule and the other sections
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))] sm:px-3";

const NAVY_BTN =
  "bg-[linear-gradient(135deg,#0a3a50,#052334)] text-[#f1d98f] border border-[#d6ad45]/60 shadow-[0_12px_28px_-10px_rgba(6,40,58,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-10px_rgba(214,173,69,0.55)]";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]";

/* Edit doctors here. `available` is "Days • Hours". */
const DOCTORS = [
  {
    name: "Dr. Pushpraj Patel",
    specialty: "Senior Interventional Cardiologist",
    qualification: "MD Medicine, DNB Cardiology",
    department: "Cardiology & Cardiothoracic Surgery",
    description:
      "Advanced cardiac care, angioplasty, pacemaker treatments and Cath Lab procedures.",
    available: "Mon – Sat • 10:00 AM – 2:00 PM",
    fee: "₹800",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9F4sGwIPAfjaseZrWxH4LwEJ5n4wiuTcy_PTkVSQLMf5iy8g-skhfZek&s=10",
  },
  {
    name: "Dr. Sudip Chowdhury",
    specialty: "Cardiothoracic & Vascular Surgeon",
    qualification: "CTVS Specialist",
    department: "Cardiology & Cardiothoracic Surgery",
    description:
      "Specialised in bypass surgery, valve surgery and complex cardiothoracic procedures.",
    available: "Mon – Sat • By Appointment",
    fee: "₹1000",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZb8-Hm2KiYG7udel61S2VW5N9sQVIi9jn-tmwNcJ-Lb-poNXfN8c_3-ZT&s=10",
  },
  {
    name: "Dr. Abhishek Shrivastava",
    specialty: "Consultant Endocrinologist",
    qualification: "MBBS, MD",
    department: "Endocrinology & Metabolism",
    description:
      "Focused care for diabetes, metabolic disorders and hormonal conditions.",
    available: "Mon – Sat • 11:00 AM – 3:00 PM",
    fee: "₹700",
    image:
      "https://diabetesspecialistin.com/wp-content/uploads/2025/03/Frame-48097349-1024x1024-2.png",
  },
];

function InfoBlock({ icon: Icon, label, children }) {
  return (
    <div className="rounded-2xl border border-[#d6ad45]/30 bg-[#f4eedf]/60 p-4">
      <div className="flex items-center gap-2 text-[12px] text-[#6b6657]">
        <Icon size={15} className="text-[#a98327]" />
        {label}
      </div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default function Doctors() {
  const total = DOCTORS.length;
  const [index, setIndex] = useState(0);
  const tabRefs = useRef([]);

  const doctor = DOCTORS[index];
  const parts = doctor.available.split("•").map((s) => s.trim());
  const days = parts.length > 1 ? parts[0] : "";
  const hours = parts[parts.length - 1];

  const select = (i, focus = false) => {
    const n = (i + total) % total;
    setIndex(n);
    const el = tabRefs.current[n];
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    if (focus) el?.focus({ preventScroll: true });
  };

  const onKeyDown = (e) => {
    const map = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: total - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <section
      id="doctors"
      className="scroll-mt-28 bg-[#f4eedf] py-20 max-[900px]:py-14"
    >
      <div className={WRAP}>
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-10 flex flex-wrap items-end justify-between gap-5 max-[900px]:mb-8"
        >
          <div>
            <div className="mb-3 flex items-center gap-3 text-[14px] font-semibold text-[#a98327]">
              <span className="h-px w-8 bg-[#c39a3a]" />
              Our doctors
            </div>
            <h2
              className={`${serif.className} text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.01em] text-[#063b5c]`}
            >
              Care led by trusted specialists.
            </h2>
            <p className="mt-3 max-w-xl text-[16px] leading-[1.7] text-[#6b6657]">
              Expert guidance, advanced treatment and personal attention from
              our medical team.
            </p>
          </div>

          <Link
            href="/doctors"
            className={`group inline-flex h-11 items-center gap-2 rounded-full border border-[rgba(169,131,39,0.45)] px-5 text-[14px] font-semibold text-[#063b5c] transition-colors duration-300 hover:bg-[#06283a] hover:text-[#edcf79] ${FOCUS}`}
          >
            Meet all doctors
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
          {/* ROSTER — vertical list on desktop, swipeable row on mobile */}
          <div
            role="tablist"
            aria-label="Our doctors"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] sm:-mx-5 sm:px-5 lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {DOCTORS.map((d, i) => {
              const active = i === index;
              return (
                <button
                  key={d.name}
                  ref={(el) => (tabRefs.current[i] = el)}
                  id={`doctor-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="doctor-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => select(i)}
                  className={`relative min-w-[240px] shrink-0 snap-start rounded-2xl border px-5 py-4 text-left transition-all duration-300 lg:min-w-0 ${FOCUS} ${
                    active
                      ? "border-[#c39a3a]/60 bg-[#fffdf8] shadow-[0_16px_36px_-22px_rgba(40,30,8,0.45)]"
                      : "border-transparent hover:bg-white/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-4 left-0 top-4 hidden w-[3px] rounded-full bg-[#c39a3a] transition-opacity duration-300 lg:block ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`${serif.className} block text-[22px] font-semibold leading-tight ${
                      active ? "text-[#063b5c]" : "text-[#3d3a33]"
                    }`}
                  >
                    {d.name}
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-[#6b6657]">
                    {d.specialty}
                  </span>
                </button>
              );
            })}
          </div>

          {/* PROFILE */}
          <div
            role="tabpanel"
            id="doctor-panel"
            aria-labelledby={`doctor-tab-${index}`}
            className="min-w-0"
          >
            <AnimatePresence mode="wait">
              <motion.article
                key={doctor.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="grid overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[#fffdf8] shadow-[0_30px_60px_-30px_rgba(40,30,8,0.4)] sm:rounded-[28px] md:grid-cols-[0.85fr_1.15fr]"
              >
                {/* portrait */}
                <div className="relative min-h-[300px] bg-[#ece5d3] md:min-h-[480px]">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-[center_15%]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(6,40,58,0.6),transparent)]" />
                  <div className="pointer-events-none absolute inset-3 rounded-[16px] border border-[#edcf79]/40 sm:rounded-[20px]" />
                  <span className="absolute bottom-6 left-6 right-6 text-[13px] font-semibold leading-snug text-white">
                    {doctor.department}
                  </span>
                </div>

                {/* details */}
                <div className="flex flex-col justify-center p-6 sm:p-9">
                  <span className="text-[14px] font-semibold text-[#a98327]">
                    {doctor.specialty}
                  </span>

                  <h3
                    className={`${serif.className} mt-2 text-[clamp(32px,3.6vw,46px)] font-semibold leading-[1.05] text-[#063b5c]`}
                  >
                    {doctor.name}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-[14px] text-[#6b6657]">
                    <GraduationCap size={16} className="shrink-0 text-[#a98327]" />
                    {doctor.qualification}
                  </p>

                  <div className="my-6 h-px w-full bg-[linear-gradient(90deg,rgba(169,131,39,0.55),transparent)]" />

                  <p className="max-w-[34rem] text-[16px] leading-[1.75] text-[#3d3a33]">
                    {doctor.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 max-[460px]:grid-cols-1">
                    <InfoBlock icon={CalendarDays} label="Availability">
                      <strong className="block text-[15px] font-semibold leading-snug text-[#063b5c]">
                        {hours}
                      </strong>
                      {days && (
                        <span className="mt-0.5 block text-[13px] text-[#6b6657]">
                          {days}
                        </span>
                      )}
                    </InfoBlock>

                    <InfoBlock icon={IndianRupee} label="Consultation fee">
                      <strong
                        className={`${serif.className} block text-[32px] font-bold leading-none text-[#063b5c]`}
                      >
                        {doctor.fee}
                      </strong>
                    </InfoBlock>
                  </div>

                  <Link
                    href="/appointment"
                    className={`mt-7 inline-flex h-12 w-fit items-center gap-2.5 rounded-full px-7 text-[14px] font-semibold ${NAVY_BTN} ${FOCUS}`}
                  >
                    <CalendarDays size={17} />
                    Book appointment
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}