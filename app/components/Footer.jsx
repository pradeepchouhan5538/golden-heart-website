"use client";

import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { ArrowUp, Clock3, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

/* ---------------------------------------------------------------
   Compact, timeless footer: one serif + one sans, solid navy,
   hairline gold rules, no blur, no looping motion.
---------------------------------------------------------------- */

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Same edges as the header capsule and the home page sections
const WRAP =
  "mx-auto w-[min(1280px,calc(100%-24px))] sm:w-[min(1280px,calc(100%-40px))] sm:px-3";

const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Golden+Heart+Hospital+Wright+Town+Jabalpur";

const EXPLORE_LINKS = [
  ["About Us", "/about"],
  ["Departments", "/specialities"],
  ["Doctors", "/doctors"],
  ["Events", "/events"],
  ["Blogs", "/blogs"],
  ["Emergency", "/emergency"],
  ["Book Appointment", "/appointment"],
];

// TODO: replace with the hospital's real profile URLs
const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com/", Icon: FaInstagram },
  { label: "YouTube", href: "https://www.youtube.com/", Icon: FaYoutube },
  { label: "LinkedIn", href: "https://www.linkedin.com/", Icon: FaLinkedinIn },
  { label: "X", href: "https://x.com/", Icon: FaXTwitter },
];

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edcf79]";

function ColumnHeading({ children }) {
  return (
    <div className="mb-4">
      <h3
        className={`${serif.className} text-[22px] font-semibold leading-none text-white`}
      >
        {children}
      </h3>
      <span className="mt-2 block h-px w-8 bg-[#edcf79]" />
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#06283a] text-[#c9d3d9]">
      <div className="h-px bg-[linear-gradient(90deg,transparent,#edcf79,transparent)]" />

      {/* =====================================================
          COLUMNS
      ====================================================== */}
      <div
        className={`${WRAP} grid gap-7 py-9 md:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_1.2fr] lg:gap-12 max-[700px]:py-7`}
      >
        {/* BRAND */}
        <div className="md:col-span-2 lg:col-span-1">
          <Link
            href="/"
            aria-label="Golden Heart Hospital — home"
            className={`inline-flex items-center gap-3 rounded-lg ${FOCUS}`}
          >
            <img
              src="/images/blogs/goldenheart4.png"
              alt=""
              className="h-12 w-12 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span
                className={`${serif.className} bg-[linear-gradient(110deg,#edcf79,#c39a3a_55%,#edcf79)] bg-clip-text text-[26px] font-bold tracking-[0.04em] text-transparent`}
              >
                Golden Heart
              </span>
              <span className="mt-1.5 flex items-center gap-2 text-[8.5px] font-bold tracking-[0.42em] text-[#e5584d]">
                <span className="h-px w-5 bg-[#e5584d]/60" />
                HOSPITAL
              </span>
            </span>
          </Link>

          <p
            className={`${serif.className} mt-3 text-[19px] font-medium leading-snug text-white`}
          >
            For a healthier tomorrow.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`grid h-9 w-9 place-items-center rounded-full border border-[#edcf79]/40 text-[#edcf79] transition-colors duration-300 hover:bg-[#edcf79] hover:text-[#06283a] ${FOCUS}`}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* EXPLORE */}
        <nav aria-label="Footer">
          <ColumnHeading>Explore</ColumnHeading>
          <ul className="grid grid-cols-2 gap-x-6">
            {EXPLORE_LINKS.map(([label, href]) => (
              <li key={label}>
                <Link
                  href={href}
                  className={`block rounded py-1.5 text-[14px] text-[#d5dde2] transition-colors duration-300 hover:text-[#edcf79] ${FOCUS}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* VISIT */}
        <div>
          <ColumnHeading>Visit us</ColumnHeading>
          <ul className="grid gap-2.5 text-[14px] leading-[1.6] text-[#d5dde2]">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 shrink-0 text-[#edcf79]" />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-transparent underline-offset-4 transition-colors duration-300 hover:text-[#edcf79] hover:decoration-[#edcf79]/60"
              >
                1179/1, Plot No. 109 &amp; 112, Opp. Keshav Kuti,
                <br />
                Wright Town, Jabalpur, Madhya Pradesh 482002
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock3 size={16} className="shrink-0 text-[#edcf79]" />
              Open 24 hours, 7 days a week
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-[#edcf79]" />
              <a
                href={PHONE_HREF}
                className="transition-colors duration-300 hover:text-[#edcf79]"
              >
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* =======================================================
          BOTTOM BAR
      ======================================================== */}
      <div className="border-t border-[#edcf79]/15 bg-[#041d2b]">
        <div
          className={`${WRAP} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 text-[13px] text-[#9fb0ba]`}
        >
          <span>
            © {new Date().getFullYear()} Golden Heart Hospital, Jabalpur. All
            rights reserved.
          </span>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#edcf79]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#edcf79]"
            >
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className={`grid h-8 w-8 place-items-center rounded-full border border-[#edcf79]/40 text-[#edcf79] transition-colors duration-300 hover:bg-[#edcf79] hover:text-[#041d2b] ${FOCUS}`}
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}