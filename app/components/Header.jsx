"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  LogIn,
  Menu,
  Phone,
  X,
} from "lucide-react";
import LoginModal from "./LoginModal";

/* ---------------------------------------------------------------
   EDIT THESE — placeholders, replace with the hospital's real info
---------------------------------------------------------------- */
const PHONE = "+91 70473 34733";
const OPD_HOURS = "OPD: Mon – Sat, 9:00 AM – 6:00 PM";
const SHOW_TOPBAR = true; // set false to remove the slim helpline strip

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const MotionLink = motion.create(Link);
const EASE = [0.22, 1, 0.36, 1];

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/specialities", label: "Department" },
  { href: "/doctors", label: "Doctors" },
  { href: "/events", label: "Events" },
  { href: "/blogs", label: "Blogs" },
  { href: "/call", label: "Contact" },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.18 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 22 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

/* Gold gradient used for the wordmark */
const GOLD_TEXT =
  "bg-[linear-gradient(110deg,#8a6a1c,#c39a3a_50%,#8a6a1c)] bg-clip-text text-transparent";

function EmergencyDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b33a2f] opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b33a2f]" />
    </span>
  );
}

function Wordmark({ compact = false }) {
  return (
    <div className="flex flex-col leading-none">
      <span
        className={`${serif.className} ${GOLD_TEXT} whitespace-nowrap font-bold leading-[0.95] tracking-[0.04em] ${
          compact ? "text-[24px]" : "text-[27px] max-[430px]:text-[21px]"
        }`}
      >
        Golden Heart
      </span>
      <span className="mt-1.5 flex items-center gap-2 text-[8.5px] font-bold tracking-[0.42em] text-[#b33a2f] max-[430px]:text-[7px]">
        <span className="h-px w-5 bg-[#b33a2f]/50" />
        HOSPITAL
      </span>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  // Reading-progress line along the bottom edge of the header
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname?.startsWith(`${href}/`);

  const activeHref = navItems.find((i) => isActive(i.href))?.href ?? null;
  const pillTarget = hovered ?? activeHref;

  // HEADER SCROLL STATE
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // CLOSE MOBILE MENU ON DESKTOP
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1180) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // CLOSE MENU WHEN ROUTE CHANGES
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // LOCK PAGE SCROLL + ESC TO CLOSE WHILE DRAWER IS OPEN
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const openLogin = () => {
    setMenuOpen(false);
    setLoginOpen(true);
  };

  const telHref = `tel:${PHONE.replace(/\s/g, "")}`;

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-[1000] font-sans">
        {/* =====================================================
            TOP STRIP — collapses once the page is scrolled
        ====================================================== */}
        {SHOW_TOPBAR && (
          <motion.div
            initial={false}
            animate={
              scrolled ? { height: 0, opacity: 0 } : { height: 36, opacity: 1 }
            }
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden bg-[#06283a] text-[#f1d98f]"
          >
            <div className="mx-auto flex h-9 w-[min(1280px,calc(100%-32px))] items-center justify-between text-[12px] font-medium">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <EmergencyDot />
                <span>24×7 Emergency</span>
                <span className="font-bold text-white">{PHONE}</span>
              </a>

              <span className="hidden items-center gap-2 text-[#e3cf94] sm:inline-flex">
                <Clock size={13} />
                {OPD_HOURS}
              </span>
            </div>
          </motion.div>
        )}

        {/* =====================================================
            MAIN BAR — floating capsule
        ====================================================== */}
        <div className="px-3 pt-3 sm:px-5">
          <div
            className={`relative mx-auto flex h-16 w-full max-w-[1280px] items-center gap-3 rounded-[22px] border border-[rgba(169,131,39,0.3)] bg-[rgba(255,252,245,0.84)] px-3 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-500 sm:h-[68px] sm:px-5 ${
              scrolled
                ? "shadow-[0_22px_50px_-18px_rgba(40,30,8,0.35),inset_0_1px_0_rgba(255,255,255,0.9)]"
                : "shadow-[0_10px_30px_-14px_rgba(40,30,8,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]"
            }`}
          >
           
            {/* LOGO */}
            <Link
              href="/"
              onClick={closeMenu}
              aria-label="Golden Heart Hospital — home"
              className="group flex min-w-0 shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a98327]"
            >
              <img
                src="/ghlogo.png"
                alt="Golden Heart Hospital"
                className="
              block
              h-[62px]
              w-[275px]
              object-contain
              object-left
              transition-transform
              duration-300
              group-hover:scale-[1.02]
              max-[700px]:h-[50px]
              max-[700px]:w-[215px]
              max-[430px]:w-[180px]
            "
                fetchPriority="high"
              />
            </Link>


            {/* DESKTOP NAVIGATION */}
            <nav
              aria-label="Primary"
              className="hidden min-w-0 flex-1 justify-center min-[1180px]:flex"
            >
              <ul
                onMouseLeave={() => setHovered(null)}
                className="flex items-center gap-0.5"
              >
                {navItems.map(({ href, label }) => {
                  const active = isActive(href);
                  const lit = pillTarget === href;

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={closeMenu}
                        onMouseEnter={() => setHovered(href)}
                        onFocus={() => setHovered(href)}
                        onBlur={() => setHovered(null)}
                        aria-current={active ? "page" : undefined}
                        className={`relative inline-flex h-10 items-center whitespace-nowrap rounded-full px-3.5 text-[13.5px] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327] ${
                          lit ? "text-[#7a5d16]" : "text-[#4a463d]"
                        }`}
                      >
                        {lit && (
                          <motion.span
                            layoutId="header-nav-pill"
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-full bg-[linear-gradient(180deg,rgba(237,207,121,0.3),rgba(169,131,39,0.14))] shadow-[inset_0_0_0_1px_rgba(169,131,39,0.32)]"
                          />
                        )}
                        <span className="relative">{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* RIGHT ACTIONS */}
            <div className="ml-auto flex shrink-0 items-center gap-2">
              {/* EMERGENCY — desktop */}
              <Link
                href="/emergency"
                onClick={closeMenu}
                className="hidden h-10 items-center gap-2 rounded-full border border-[#b33a2f]/25 bg-[#b33a2f]/[0.06] px-3.5 text-[13px] font-bold text-[#a3302a] transition-colors duration-300 hover:bg-[#b33a2f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b33a2f] min-[1180px]:inline-flex"
              >
                <EmergencyDot />
                Emergency
              </Link>

              {/* LOGIN */}
              <motion.button
                type="button"
                onClick={openLogin}
                aria-label="Login"
                whileTap={{ scale: 0.95 }}
                className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-[rgba(169,131,39,0.4)] bg-white/60 px-3 text-[13px] font-semibold text-[#063b5c] transition-colors duration-300 hover:bg-[#063b5c] hover:text-[#edcf79] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327] sm:h-11 sm:min-w-11"
              >
                <LogIn size={17} />
                <span className="hidden min-[1320px]:inline">Login</span>
              </motion.button>

              {/* BOOK APPOINTMENT — desktop */}
              <MotionLink
                href="/appointment"
                onClick={closeMenu}
                whileTap={{ scale: 0.97 }}
                className="group relative hidden h-11 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-[#d6ad45]/60 bg-[linear-gradient(135deg,#0a3a50,#052334)] px-5 text-[13px] font-bold tracking-wide text-[#f1d98f] shadow-[0_8px_22px_-8px_rgba(6,40,58,0.6)] transition-shadow duration-300 hover:shadow-[0_12px_30px_-8px_rgba(214,173,69,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327] min-[1180px]:inline-flex"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28),transparent)] transition-transform duration-700 group-hover:translate-x-[400%]"
                />
                <CalendarDays size={16} className="relative" />
                <span className="relative">Book Appointment</span>
              </MotionLink>

              {/* MENU BUTTON — mobile / tablet */}
              <motion.button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                whileTap={{ scale: 0.92 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(169,131,39,0.4)] bg-[#06283a] text-[#f1d98f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327] sm:h-11 sm:w-11 min-[1180px]:hidden"
              >
                <Menu size={20} />
              </motion.button>
            </div>

            {/* READING PROGRESS — gold hairline on the bottom edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] rounded-full bg-[rgba(169,131,39,0.14)]"
            >
              <motion.span
                style={{ scaleX: progress, transformOrigin: "0% 50%" }}
                className="block h-full w-full rounded-full bg-[linear-gradient(90deg,#a98327,#edcf79,#a98327)]"
              />
            </span>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE DRAWER — sits outside <header> so the header's
          backdrop-filter can't trap its fixed positioning
      ====================================================== */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="fixed inset-0 z-[1090] bg-[rgba(6,30,44,0.5)] backdrop-blur-[3px] min-[1180px]:hidden"
            />

            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: EASE }}
              className="fixed right-0 top-0 z-[1100] flex h-dvh w-[min(88vw,390px)] flex-col bg-[#fbf8f0] shadow-[-30px_0_60px_-20px_rgba(6,30,44,0.4)] min-[1180px]:hidden"
            >
              {/* Drawer head */}
              <div className="flex items-center justify-between px-6 pb-4 pt-5">
                <img
                  src="/ghlogo.png"
                  alt="Golden Heart Hospital"
                  className="h-[54px] w-[235px] object-contain object-left"
                />
                <motion.button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  whileTap={{ scale: 0.9 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(169,131,39,0.4)] bg-white text-[#063b5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a98327]"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="mx-6 h-px bg-[linear-gradient(90deg,rgba(169,131,39,0.6),rgba(169,131,39,0))]" />

              {/* Links */}
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-2">
                <motion.ul variants={listVariants} initial="hidden" animate="show">
                  {navItems.map(({ href, label }) => {
                    const active = isActive(href);

                    return (
                      <motion.li key={href} variants={itemVariants}>
                        <Link
                          href={href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className={`${serif.className} group flex items-center justify-between border-b border-[rgba(169,131,39,0.15)] py-3.5 text-[26px] font-semibold leading-none transition-colors ${
                            active
                              ? "text-[#8a6a1c]"
                              : "text-[#2c2a25] hover:text-[#8a6a1c]"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            {active && (
                              <span className="h-5 w-[3px] rounded-full bg-[#c39a3a]" />
                            )}
                            {label}
                          </span>
                          <ArrowRight
                            size={16}
                            className={
                              active
                                ? "text-[#a98327]"
                                : "text-[#b9ad92] transition-transform group-hover:translate-x-1"
                            }
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </nav>

              {/* Actions */}
              <div className="space-y-3 border-t border-[rgba(169,131,39,0.2)] bg-[#f6f0e0] px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
                <Link
                  href="/emergency"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-2xl border border-[#b33a2f]/25 bg-[#b33a2f]/[0.07] p-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b33a2f] text-white">
                    <Phone size={17} />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[13px] font-bold text-[#a3302a]">
                      Emergency, open 24×7
                    </span>
                    <span className="text-[13px] font-semibold text-[#4a463d]">
                      {PHONE}
                    </span>
                  </span>
                </Link>

                <Link
                  href="/appointment"
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-[#d6ad45]/60 bg-[linear-gradient(135deg,#0a3a50,#052334)] text-[14px] font-bold tracking-wide text-[#f1d98f]"
                >
                  <CalendarDays size={17} />
                  Book Appointment
                </Link>

                <button
                  type="button"
                  onClick={openLogin}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[rgba(169,131,39,0.45)] bg-white/70 text-[14px] font-semibold text-[#063b5c]"
                >
                  <LogIn size={17} />
                  Login
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </MotionConfig>
  );
}