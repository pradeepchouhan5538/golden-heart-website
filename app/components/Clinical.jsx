"use client";

import Link from "next/link";
import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import { motion } from "framer-motion";
import { ArrowUpRight, LayoutGrid } from "lucide-react";

/* ---------------------------------------------------------------
   DESIGN NOTES
   Full-bleed photo cards: image, deep-navy fade, serif title and a
   fine gold frame. Every department visible at once, no autoplay.
   Tip: if a photo crops badly, give that department a `position`
   (any CSS object-position), e.g. position: "center top".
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

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a98327]";

// const DEPARTMENTS = [
//   { title: "Cardiology", image: "/images/clinical/cardiology.png" },
//   { title: "Cathlab", image: "/images/clinical/cathlab.png" },
//   { title: "Doctors", image: "/images/clinical/doctors.png" },
//   { title: "Nursing", image: "/images/clinical/nursing.png" },
//   { title: "Operation Theater", image: "/images/clinical/operation-theater.png" },
//   { title: "Pathology", image: "/images/clinical/pathology.png" },
//   { title: "Physiotherapy", image: "/images/clinical/physiotherapy.png" },
//   { title: "Pulmonology", image: "/images/clinical/pulmonology.png" },
//   { title: "Radiology", image: "/images/clinical/radiology.png" },
//   { title: "C.S.S.D.", image: "/images/clinical/cssd.png" },
//   { title: "Dietitian", image: "/images/clinical/dietitian.png" },
// ];
const DEPARTMENTS = [
  {
    title: "Cardiology",
    slug: "cardiology",
    image: "/images/clinical/cardiology.png",
  },
  {
    title: "Cathlab",
    slug: "cathlab",
    image: "/images/clinical/cathlab.png",
  },
  {
    title: "Doctors",
    slug: "doctors",
    image: "/images/clinical/doctors.png",
  },
  {
    title: "Nursing",
    slug: "nursing",
    image: "/images/clinical/nursing.png",
  },
  {
    title: "Operation Theater",
    slug: "operation-theater",
    image: "/images/clinical/operation-theater.png",
  },
  {
    title: "Pathology",
    slug: "pathology",
    image: "/images/clinical/pathology.png",
  },
  {
    title: "Physiotherapy",
    slug: "physiotherapy",
    image: "/images/clinical/physiotherapy.png",
  },
  {
    title: "Pulmonology",
    slug: "pulmonology",
    image: "/images/clinical/pulmonology.png",
  },
  {
    title: "Radiology",
    slug: "radiology",
    image: "/images/clinical/radiology.png",
  },
  {
    title: "C.S.S.D.",
    slug: "cssd",
    image: "/images/clinical/cssd.png",
  },
  {
    title: "Dietitian",
    slug: "dietitian",
    image: "/images/clinical/dietitian.png",
  },
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const CARD =
  "group relative block aspect-[4/3] overflow-hidden rounded-[18px] border bg-[#06283a] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 sm:rounded-[22px]";

const FRAME =
  "pointer-events-none absolute inset-2 rounded-[12px] border transition-all duration-500 group-hover:inset-1.5 sm:inset-2.5 sm:rounded-[16px]";

export default function Clinical() {
  return (
    <section
      id="clinical-excellence"
      className="scroll-mt-28 border-y border-[rgba(169,131,39,0.15)] bg-[#fffdf8] py-20 max-[900px]:py-14"
    >
      <div className={WRAP}>
        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-10 max-[900px]:mb-8"
        >
          <div className="mb-3 flex items-center gap-3 text-[14px] font-semibold text-[#a98327]">
            <span className="h-px w-8 bg-[#c39a3a]" />
            Our clinical services
          </div>
          <h2
            className={`${serif.className} text-[clamp(32px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.01em] text-[#063b5c]`}
          >
            Care across every stage.
          </h2>
          <p className="mt-3 max-w-xl text-[16px] leading-[1.7] text-[#6b6657]">
            Specialised departments. Personalised care.
          </p>
        </motion.div>

        {/* DEPARTMENTS */}
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
        >
          {DEPARTMENTS.map((dept) => (
            <motion.li key={dept.title} variants={item}>
              <Link
  href={`/specialities/${dept.slug}`}
  className={`${CARD} border-[rgba(169,131,39,0.35)] shadow-[0_16px_36px_-22px_rgba(6,40,58,0.6)] hover:border-[rgba(237,207,121,0.7)] hover:shadow-[0_28px_50px_-22px_rgba(214,173,69,0.5)] ${FOCUS}`}
>
                <Image
                  src={dept.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
                  style={{ objectPosition: dept.position ?? "center" }}
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08] motion-reduce:transition-none"
                />

                {/* deep-navy fade keeps the title readable on any photo */}
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,29,43,0.94)_0%,rgba(6,40,58,0.55)_38%,rgba(6,40,58,0.05)_72%)]" />

                {/* fine gold frame */}
                <span
                  className={`${FRAME} border-[#edcf79]/30 group-hover:border-[#edcf79]/70`}
                />

                {/* arrow */}
                <span className="absolute right-3.5 top-3.5 grid h-8 w-8 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#edcf79] group-hover:text-[#06283a] sm:right-4 sm:top-4 sm:h-9 sm:w-9">
                  <ArrowUpRight size={15} />
                </span>

                {/* title */}
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                  <h3
                    className={`${serif.className} text-[19px] font-semibold leading-[1.1] text-white sm:text-[24px]`}
                  >
                    {dept.title}
                  </h3>
                  <span className="mt-2 block h-px w-8 bg-[#edcf79] transition-all duration-500 group-hover:w-16" />
                </div>
              </Link>
            </motion.li>
          ))}

          {/* closing cell */}
          <motion.li variants={item}>
            <Link
              href="/specialities"
              className={`${CARD} flex flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#0a3a50,#052334)] text-center border-[#d6ad45]/60 shadow-[0_18px_40px_-20px_rgba(6,40,58,0.7)] hover:border-[#edcf79] hover:shadow-[0_28px_50px_-20px_rgba(214,173,69,0.5)] ${FOCUS}`}
            >
              <span
                className={`${FRAME} border-[#edcf79]/30 group-hover:border-[#edcf79]/70`}
              />

              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#edcf79]/50 text-[#edcf79] transition-colors duration-300 group-hover:bg-[#edcf79] group-hover:text-[#06283a] sm:h-14 sm:w-14">
                <LayoutGrid size={20} />
              </span>

              <div className="px-3">
                <h3
                  className={`${serif.className} text-[19px] font-semibold leading-tight text-[#f1d98f] sm:text-[24px]`}
                >
                  All departments
                </h3>
                <p className="mt-1 hidden text-[13px] text-white/70 sm:block">
                  Explore every specialty
                </p>
              </div>
            </Link>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}