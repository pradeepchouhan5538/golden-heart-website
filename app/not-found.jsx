
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fbf5f2] px-5 font-sans">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-[#e9d9bd]/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#f0d8da]/30 blur-3xl" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#12384c] via-[#b78332] to-[#a65f67]" />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative flex flex-col items-center"
      >
        {/* 404 Number */}
        <div className="relative flex items-center justify-center gap-1 sm:gap-3">
          {["4", "0", "4"].map((digit, index) => (
            <motion.span
              key={`${digit}-${index}`}
              initial={{ opacity: 0, y: 30, rotateX: -35 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: index * 0.13,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="select-none font-serif text-[clamp(7rem,27vw,14rem)] font-bold leading-[0.8] tracking-[-0.09em] text-[#12384c]"
            >
              {digit}
            </motion.span>
          ))}

          <motion.div
            aria-hidden="true"
            animate={{
              scaleX: [0.25, 1, 0.25],
              opacity: [0.25, 0.9, 0.25],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-5 left-1/2 h-0.75 w-32 -translate-x-1/2 rounded-full bg-linear-to-r from-transparent via-[#b78332] to-transparent sm:w-48"
          />
        </div>
        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.45 }}
          className="mt-9 text-[10px] font-bold uppercase tracking-[0.28em] text-[#a65f67] sm:text-xs"
        >
          Page Not Found
        </motion.p>

        {/* Home Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.5 }}
          className="mt-6"
        >
          <Link
            href="/"
            aria-label="Back to home"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#12384c] px-7 text-[11px] font-extrabold tracking-[0.13em] text-white shadow-[0_8px_22px_rgba(18,56,76,0.16)] transition duration-300 hover:-translate-y-1 hover:bg-[#1b5068] hover:shadow-[0_13px_28px_rgba(18,56,76,0.22)]"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            BACK TO HOME

            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </motion.div>
    </main>
  );
}
