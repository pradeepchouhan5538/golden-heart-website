"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Stethoscope,
} from "lucide-react";

/* ---------------------------------------------------------------
   SLIDES — edit captions / alt text to describe each photo, and use
   `position` (any CSS object-position) to keep the subject in frame
   when the image is cropped on narrow screens, e.g. "30% center".
---------------------------------------------------------------- */
const SLIDES = [
  {
    src: "/images/hero/hospital-exterior2.png",
    alt: "Golden Heart Hospital building",
    caption: "Golden Heart Hospital",
    position: "center",
  },
  {
    src: "/images/hero/patient-room.png",
    alt: "A comfortable patient room",
    caption: "Comfortable patient rooms",
    position: "center",
  },
  {
    src: "/images/hero/doctor-patient.png",
    alt: "A doctor speaking with a patient",
    caption: "Personal, expert care",
    position: "center",
  },
];

const INTERVAL = 5000; // ms per slide

// Same edges as the header capsule and the other sections
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))]";

const GLASS =
  "border border-white/35 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 hover:bg-[#edcf79] hover:text-[#06283a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";

export default function Hero() {
  const total = SLIDES.length;
  const reduceMotion = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [touchX, setTouchX] = useState(null);

  const playing =
    !userPaused && !hovered && !focused && !tabHidden && !reduceMotion;

  const go = (i) => setIndex((i + total) % total);

  // AUTOPLAY — stops on hover, focus, hidden tab, reduced motion or pause
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((p) => (p + 1) % total), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, playing, total]);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // SWIPE (touch)
  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
    setTouchX(null);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      // top margin = header height (topbar + capsule). Reduce if SHOW_TOPBAR = false in Header
      aria-roledescription="carousel"
      aria-label="Hospital highlights"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      className={`${WRAP} relative isolate mt-[120px] h-[clamp(340px,40vw,500px)] overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[#06283a] shadow-[0_30px_60px_-30px_rgba(6,40,58,0.55)] sm:mt-[124px] sm:rounded-[28px]`}
    >
      {/* SLIDES — all rendered once and cross-faded, so nothing re-mounts.
          Only the first is preloaded (it is the LCP image). */}
      {SLIDES.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={i === index ? slide.alt : ""}
          fill
          priority={i === 0}
          quality={85}
          sizes="(min-width: 1320px) 1280px, 100vw"
          style={{ objectPosition: slide.position }}
          aria-hidden={i !== index}
          draggable={false}
          className={`select-none object-cover transition-[opacity,transform] duration-[1200ms] ease-out motion-reduce:transition-none ${
            i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          }`}
        />
      ))}

      {/* Scrims keep the chips and controls legible on any photo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-[linear-gradient(to_bottom,rgba(6,40,58,0.35),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-[linear-gradient(to_top,rgba(6,40,58,0.6),transparent)]" />

      {/* Fine inner gold frame */}
      <div className="pointer-events-none absolute inset-2 z-10 rounded-[16px] border border-[#edcf79]/25 sm:inset-2.5 sm:rounded-[20px]" />

      {/* Screen-reader announcement (only when not auto-playing) */}
      <div className="sr-only" aria-live={playing ? "off" : "polite"}>
        {`Slide ${index + 1} of ${total}: ${SLIDES[index].caption}`}
      </div>

      {/* MEDICAL TEAM CHIP */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute left-4 top-4 z-20 flex items-center gap-2.5 rounded-full border border-[rgba(169,131,39,0.4)] bg-[rgba(255,252,245,0.9)] py-1.5 pl-1.5 pr-3.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md sm:left-6 sm:top-6 sm:gap-3 sm:py-2 sm:pl-2 sm:pr-4"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#06283a] text-[#edcf79] sm:h-9 sm:w-9">
          <Stethoscope size={16} />
        </span>
        <span className="leading-tight">
          <span className="hidden text-[12px] text-[#6b6657] sm:block">
            Medical team
          </span>
          <span className="block text-[13px] font-semibold text-[#063b5c] sm:text-[14px]">
            Specialists available
          </span>
        </span>
        <span className="h-2 w-2 rounded-full bg-[#3fa66a]" />
      </motion.div>

      {/* CAPTION — bottom left */}
      <div className="absolute bottom-5 left-6 z-20 hidden sm:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="rounded-full border border-[rgba(169,131,39,0.4)] bg-[rgba(255,252,245,0.9)] px-4 py-2 text-[13px] font-semibold text-[#063b5c] backdrop-blur-md"
          >
            {SLIDES[index].caption}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ARROWS — tablet / desktop (swipe on touch) */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className={`absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full md:grid ${GLASS}`}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className={`absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full md:grid ${GLASS}`}
      >
        <ChevronRight size={20} />
      </button>

      {/* PROGRESS DOTS — the active one fills while the slide plays */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-5">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show slide ${i + 1}: ${slide.caption}`}
            aria-current={i === index}
            className="grid h-6 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]"
          >
            <span
              className={`relative block h-1 overflow-hidden rounded-full bg-white/40 transition-[width] duration-500 ${
                i === index ? "w-12" : "w-6"
              }`}
            >
              {i === index && (
                <motion.span
                  key={`${index}-${playing}`}
                  className="absolute inset-0 origin-left rounded-full bg-[#edcf79]"
                  initial={{ scaleX: playing ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: playing ? INTERVAL / 1000 : 0,
                    ease: "linear",
                  }}
                />
              )}
            </span>
          </button>
        ))}
      </div>

      {/* PAUSE + SCROLL */}
      <div className="absolute bottom-2.5 right-3 z-20 flex items-center gap-2 sm:bottom-4 sm:right-5">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
          className={`grid h-10 w-10 place-items-center rounded-full ${GLASS}`}
        >
          {userPaused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <a
          href="#about"
          aria-label="Scroll to About"
          className={`hidden h-10 w-10 place-items-center rounded-full md:grid ${GLASS}`}
        >
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}