
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  HeartHandshake,
  Stethoscope,
  Microscope,
  ShieldCheck,
  HeartPulse,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Stethoscope,
    title: "Expert Clinical Care",
    description:
      "Dedicated clinical teams delivering specialised care with attention to every patient's needs.",
  },
  {
    number: "02",
    icon: HeartPulse,
    title: "Integrated Healthcare",
    description:
      "Multiple medical departments and essential healthcare services brought together under one roof.",
  },
  {
    number: "03",
    icon: Microscope,
    title: "Diagnostic Support",
    description:
      "Diagnostic services that support accurate evaluation and informed treatment decisions.",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "Patient-First Approach",
    description:
      "A compassionate approach focused on patient comfort, support and personalised attention.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

export default function WhyChoose() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="relative isolate overflow-hidden border-y border-[#c9a34d]/15 bg-[#fbf8f0] py-20 sm:py-24 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#d7b45d]/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#0a3a50]/[0.06] blur-[100px]" />

      <div className="relative mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]">

        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 text-center sm:mb-16"
        >
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[#c5a04a]/30 bg-white/70 px-4 py-2">
            <Sparkles size={14} className="text-[#a98327]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.23em] text-[#99751f]">
              The Golden Heart Difference
            </span>
          </div>

          <h2
            id="why-choose-heading"
            className="font-serif text-[clamp(34px,4.5vw,57px)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#092f43]"
          >
            Why Choose{" "}
            <span className="italic text-[#ae8730]">
              Golden Heart?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] text-[14px] leading-[1.9] text-[#777064] sm:text-[16px]">
            Healthcare is more than treatment. It is expertise,
            compassion and a commitment to making every step
            of your healthcare journey meaningful.
          </p>
        </motion.div>

        {/* Main layout */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">

          {/* LEFT: Cinematic image */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="relative mx-auto w-full max-w-[590px] lg:mx-0"
          >
            {/* Gold offset frame */}
            <div className="absolute -right-2 -top-2 h-full w-full rounded-[28px] border border-[#c5a04a]/45 sm:-right-3 sm:-top-3" />

            {/* Image */}
            <div className="group relative h-[390px] overflow-hidden rounded-[25px] border border-white bg-[#0a3549] shadow-[0_28px_65px_-28px_rgba(5,38,55,0.48)] sm:h-[480px] lg:h-[555px]">

              <Image
                src="/images/about-heart.png"
                alt="Golden Heart Hospital healthcare environment"
                fill
                sizes="(min-width: 1024px) 48vw, (min-width: 640px) 80vw, 100vw"
                className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
              />

              {/* Cinematic overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061e2c]/95 via-[#082e40]/20 to-[#082e40]/5" />

              {/* Image top label */}
              <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#082b3c]/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.19em] text-white backdrop-blur-xl">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#edcf79]" />
                  Healthcare with a purpose
                </span>
              </div>

              {/* Image bottom content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">

                <div className="mb-4 h-px w-14 bg-[#edcf79]" />

                <h3 className="max-w-[380px] font-serif text-[34px] font-semibold leading-[1.08] text-white sm:text-[43px]">
                  Care that brings
                  <br />
                  <span className="italic text-[#edcf79]">
                    everything together.
                  </span>
                </h3>

                <p className="mt-4 max-w-[390px] text-[13px] leading-[1.8] text-white/75 sm:text-[14px]">
                  Clinical expertise, diagnostic services and
                  patient support working together for your care.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Clinical Care", "Diagnostics", "Patient Support"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-white/[0.09] px-3 py-2 text-[10px] font-medium text-white/90 backdrop-blur-md"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Floating information panel */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="absolute -bottom-5 right-3 z-10 flex max-w-[245px] items-center gap-3 rounded-2xl border border-[#d5bd82]/60 bg-[#fffdf8]/95 p-3.5 shadow-[0_18px_45px_-16px_rgba(6,40,58,0.28)] backdrop-blur-xl sm:-right-5 sm:bottom-8 sm:max-w-[265px] sm:p-4"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#092f43] text-[#edcf79]">
                <ShieldCheck size={23} strokeWidth={1.6} />
              </div>

              <div>
                <p className="font-serif text-[18px] font-semibold leading-tight text-[#092f43]">
                  One Purpose
                </p>
                <p className="mt-1 text-[11px] text-[#777064]">
                  Your health, our priority.
                </p>
              </div>

              <Sparkles
                size={17}
                className="ml-auto shrink-0 text-[#b38b32]"
              />
            </motion.div>
          </motion.div>

          {/* RIGHT: Feature list */}
          <div className="pt-5 lg:pt-0">

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: EASE }}
              className="mb-7"
            >
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.23em] text-[#a98327]">
                What makes us different
              </p>

              <h3 className="max-w-[470px] font-serif text-[29px] font-semibold leading-[1.16] text-[#092f43] sm:text-[36px]">
                A thoughtful approach to every aspect of your care.
              </h3>
            </motion.div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.article
                    key={feature.number}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 22 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.6,
                      delay: shouldReduceMotion ? 0 : index * 0.09,
                      ease: EASE,
                    }}
                    className="group relative overflow-hidden rounded-[19px] border border-[#d9cdaF]/65 bg-white/75 p-5 shadow-[0_8px_28px_-20px_rgba(6,40,58,0.28)] transition-all duration-500 hover:-translate-y-1 hover:border-[#c5a04a]/70 hover:bg-white hover:shadow-[0_20px_38px_-20px_rgba(6,40,58,0.22)] sm:p-6"
                  >
                    {/* Hover accent */}
                    <span className="absolute left-0 top-0 h-full w-[3px] origin-bottom scale-y-0 bg-[#c5a04a] transition-transform duration-500 group-hover:scale-y-100" />

                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-[15px] border border-[#d4b66d]/40 bg-[#f8f3e7] text-[#9b7626] transition-all duration-500 group-hover:border-[#0a3549] group-hover:bg-[#0a3549] group-hover:text-[#edcf79]">
                        <Icon size={22} strokeWidth={1.6} />
                      </div>

                      <span className="font-serif text-[25px] font-semibold text-[#d6c49a]/80 transition-colors group-hover:text-[#b48b32]">
                        {feature.number}
                      </span>
                    </div>

                    <h4 className="font-serif text-[21px] font-semibold leading-tight text-[#10394c] sm:text-[23px]">
                      {feature.title}
                    </h4>

                    <p className="mt-3 text-[12px] leading-[1.85] text-[#777064] sm:text-[13px]">
                      {feature.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2">
                      <span className="h-px w-7 bg-[#c5a04a] transition-all duration-500 group-hover:w-12" />
                      <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#a98327]">
                        Golden Heart Care
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#d9cdaF]/70 pt-6"
            >
              <p className="max-w-[260px] text-[12px] leading-relaxed text-[#777064]">
                Discover the departments and services that support your care.
              </p>

              <Link
                href="/specialities"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#092f43] px-6 text-[12px] font-semibold text-[#f1d98f] shadow-[0_10px_24px_-10px_rgba(6,40,58,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#12475d] hover:shadow-[0_15px_30px_-10px_rgba(6,40,58,0.45)]"
              >
                Explore Departments

                <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 transition-all duration-300 group-hover:bg-[#edcf79] group-hover:text-[#092f43]">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
