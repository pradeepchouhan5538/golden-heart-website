
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  HeartPulse,
} from "lucide-react";

export default function LoginModal({ isOpen, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Apni existing authentication API yahan connect karein.
  };

  const inputStyle =
    "h-11 w-full rounded-xl border border-[#d8c6a8] bg-white pl-10 pr-3 text-xs text-[#272019] outline-none transition placeholder:text-[#a69a87] focus:border-[#a77b36] focus:ring-2 focus:ring-[#b58b49]/15";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[#453a2b]/35 p-3 backdrop-blur-sm sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose?.();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onMouseDown={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="relative grid w-full max-w-[850px] overflow-hidden rounded-[24px] border border-white/80 bg-[#fffdf8] shadow-[0_25px_70px_rgba(69,49,22,0.22)] md:grid-cols-2"
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => onClose?.()}
              aria-label="Close login"
              className="absolute right-3 top-3 z-30 grid h-8 w-8 place-items-center rounded-full border border-[#ddcfba] bg-white text-[#40352a] shadow-sm transition hover:bg-[#a77b36] hover:text-white"
            >
              <X size={16} />
            </button>

            {/* LEFT PANEL — STATIC LOGO */}
            <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden bg-[#f5f0e6] px-5 py-8 sm:min-h-[310px] md:min-h-[450px]">
              {/* Simple decorative circles */}
              <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full border border-[#c7a76b]/20" />
              <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-[#c7a76b]/25" />

              {/* Decorative dots */}
              <div className="absolute left-5 top-5 grid grid-cols-3 gap-2.5 sm:left-7 sm:top-7">
                {Array.from({ length: 7 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-3.5 w-3.5 rounded-full bg-[#f56624]"
                  />
                ))}
              </div>

              {/* No logo animation or hover effect */}
              <div className="relative z-10 flex items-center justify-center">
                <img
                  src="/images/golden-heart-3d.png"
                  alt="Golden Heart Hospital logo"
                  className="h-40 w-52 object-contain drop-shadow-[0_12px_10px_rgba(125,73,22,0.18)] sm:h-48 sm:w-60 md:h-52 md:w-60"
                />
              </div>

              {/* Hospital name */}
              <div className="relative z-10 mt-2 text-center">
                <h2 className="text-xl font-black tracking-[1.8px] text-[#ad1028] sm:text-2xl">
                  GOLDEN HEART
                </h2>

                <p className="mt-1 text-[9px] font-extrabold uppercase tracking-[2.5px] text-[#806128]">
                  Multispeciality Hospital
                </p>

                <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-[#b08d57]" />
              </div>

              {/* Subtle gold accent */}
              <div className="pointer-events-none absolute -bottom-12 -left-8 h-24 w-[115%] -rotate-6 rounded-[50%] border-t-2 border-[#c49a4c]/45 bg-gradient-to-r from-[#b78a3e]/15 via-[#f1d79b]/20 to-transparent" />
            </div>

            {/* RIGHT PANEL — COMPACT LOGIN */}
            <div className="relative flex items-center justify-center bg-gradient-to-br from-[#fffefa] via-[#faf5eb] to-[#eee3d1] px-6 py-9 sm:px-10 md:px-11">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e2c58a]/20 blur-[75px]" />

              <div className="relative z-10 w-full max-w-[320px]">
                {/* Icon + Patient Portal in one line */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d7bd8b] bg-gradient-to-br from-[#fff8e8] to-[#ead8b6] text-[#805d29] shadow-[3px_4px_9px_rgba(105,78,35,0.10)]">
                    <HeartPulse size={21} strokeWidth={1.8} />
                  </div>

                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[2.5px] text-[#94713b]">
                   Patient Portal
                    </p>
                   
                  </div>
                </div>

                {/* Heading */}
                <div className="mb-6">
                  <h1
                    id="login-title"
                    className="text-[32px] font-black tracking-tight text-[#211b16] sm:text-[36px]"
                  >
                    Login<span className="text-[#b58b49]">.</span>
                  </h1>

                  <p className="mt-1 text-xs text-[#817461]">
                    Sign in to your account.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="login-email"
                      className="mb-2 block text-[11px] font-semibold text-[#40362a]"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8565]"
                      />

                      <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        className={inputStyle}
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label
                      htmlFor="login-password"
                      className="mb-2 block text-[11px] font-semibold text-[#40362a]"
                    >
                      Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={15}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9b8565]"
                      />

                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        className={`${inputStyle} pr-11`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-[#99876e] transition hover:bg-[#b08d57]/10 hover:text-[#80602e]"
                      >
                        {showPassword ? (
                          <EyeOff size={15} />
                        ) : (
                          <Eye size={15} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* REMEMBER + FORGOT */}
                  <div className="flex items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-2 text-[10px] text-[#756957]">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) =>
                          setRememberMe(event.target.checked)
                        }
                        className="h-3.5 w-3.5 accent-[#a77b36]"
                      />
                      Remember me
                    </label>

                    <a
                      href="/forgot-password"
                      className="text-[10px] font-semibold text-[#80602e] transition hover:text-[#ad1028]"
                    >
                      Forgot password?
                    </a>
                  </div>

                  {/* LOGIN BUTTON */}
                  <button
                    type="submit"
                    className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#c9a96c]/50 bg-gradient-to-r from-[#86622f] via-[#b08b4b] to-[#c9aa6c] text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(128,96,46,0.18)] transition hover:brightness-105"
                  >
                    Log In
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </form>

                {/* SMALL FOOTER */}
                <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#b08d57]/20 pt-4">
                  <HeartPulse size={13} className="text-[#a78345]" />
                  <p className="text-[10px] text-[#8b7b65]">
                    Golden Heart Hospital, Jabalpur
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}