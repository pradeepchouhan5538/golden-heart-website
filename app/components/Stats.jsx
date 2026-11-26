"use client";

import { useEffect, useRef, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";
import { motion } from "framer-motion";
import { HeartPulse, ShieldCheck, Star, Stethoscope } from "lucide-react";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const EASE = [0.22, 1, 0.36, 1];

// Same edges as the header capsule and the hero
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))]";

const STATS = [
  { icon: HeartPulse, value: 4, suffix: "+", label: "Years of care" },
  { icon: Star, value: 5000, suffix: "+", label: "Patient reviews" },
  { icon: Stethoscope, value: 24, suffix: "/7", label: "Emergency support" },
  { icon: ShieldCheck, text: "NABH", label: "Accredited" },
];

/* Counts up once, the first time it scrolls into view */
function Counter({ value, suffix }) {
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
    const steps = 50;
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      setCount(Math.min(value, Math.round((value * n) / steps)));
      if (n >= steps) clearInterval(timer);
    }, 1600 / steps);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {count}
      <span className="text-[#c39a3a]">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    // Sits directly BELOW the hero (no negative margin, nothing overlaps the hero)
    <section
      aria-label="Golden Heart Hospital at a glance"
      className="relative pb-2 pt-4 sm:pt-5"
    >
      <div className={WRAP}>
        <div className="relative grid grid-cols-4 gap-px overflow-hidden rounded-[22px] border border-[rgba(169,131,39,0.4)] bg-[rgba(169,131,39,0.25)] shadow-[0_20px_44px_-26px_rgba(40,30,8,0.35)] sm:rounded-[28px] max-[950px]:grid-cols-2">
          {/* gold hairline along the top edge */}
          <span className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-[linear-gradient(90deg,transparent,#edcf79,transparent)]" />

          {STATS.map(({ icon: Icon, value, suffix, text, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              className="flex items-center gap-4 bg-[#fffdf8] px-7 py-6 max-[950px]:px-5 max-[700px]:gap-3 max-[700px]:px-4 max-[700px]:py-4"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#c39a3a]/50 bg-[#06283a] text-[#edcf79] shadow-[0_0_0_4px_#f4eedf] max-[700px]:h-10 max-[700px]:w-10">
                <Icon size={20} />
              </span>

              <div className="min-w-0">
                <strong
                  className={`${serif.className} block text-[38px] font-semibold leading-none text-[#063b5c] max-[700px]:text-[28px]`}
                >
                  {text ?? <Counter value={value} suffix={suffix} />}
                </strong>
                <span className="mt-2 block text-[13px] leading-tight text-[#6b6657] max-[700px]:mt-1.5 max-[700px]:text-[12px]">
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