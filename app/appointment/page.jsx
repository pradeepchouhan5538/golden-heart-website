
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  UserRound,
  Phone,
  Mail,
  Stethoscope,
  CheckCircle2,
  HeartPulse,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  ChevronRight,
  CalendarCheck,
} from "lucide-react";

const WRAP =
  "mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]";

export default function AppointmentPage() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

  const updateField = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "h-[46px] w-full rounded-xl border border-[#e5e5dc] bg-[#fbfaf6] px-4 text-[13px] font-medium text-[#173b43] outline-none transition duration-300 placeholder:font-normal placeholder:text-[#a6aaa2] hover:border-[#c7b17d] focus:border-[#b99755] focus:bg-white focus:ring-4 focus:ring-[#b99755]/10";

  const labelClass =
    "mb-2 block text-[11px] font-bold tracking-[0.04em] text-[#405b5a]";

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5ef] text-[#173b43]">


{/* ================= SOFT PREMIUM APPOINTMENT HERO ================= */}
<section className="relative isolate overflow-hidden border-b border-[#e9e4d8] bg-[#f5f3ec] pt-32 sm:pt-32">

  {/* Soft background accents */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#e7e9dc]/65 blur-[75px]" />
    <div className="absolute -bottom-32 left-[28%] h-64 w-64 rounded-full bg-[#eee5d3]/60 blur-[80px]" />
  </div>

  <div className={`${WRAP} relative py-7 sm:py-9 lg:py-11`}>

    {/* Breadcrumb */}
    <div className="mb-6 flex items-center gap-2 text-[10px] font-semibold text-[#8a9488] sm:text-[11px]">
      <Link href="/" className="transition hover:text-[#a8874e]">
        Home
      </Link>
      <ChevronRight size={12} className="text-[#b5b8aa]" />
      <span className="font-bold text-[#a8874e]">Appointment</span>
    </div>

    <div className="grid items-center gap-7 md:grid-cols-[1fr_auto] lg:gap-12">

      {/* Left content */}
      <div>
        <div className="mb-3 flex items-center gap-2.5">
          <span className="h-px w-7 bg-[#b99b62]" />
          <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#a8874e] sm:text-[10px]">
            GOLDEN HEART HOSPITAL
          </span>
        </div>

        <h1 className="font-serif text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#193d43]">
          Book your
          <span className="ml-2 italic text-[#a98a53]">
            appointment.
          </span>
        </h1>

        <p className="mt-3 max-w-[540px] text-[12px] leading-6 text-[#77847b] sm:text-[13px]">
          Take the next step towards better health. Request a consultation
          with our medical team at a time that works for you.
        </p>
      </div>

      {/* Right information panel */}
      <div className="flex items-center gap-4 rounded-2xl border border-[#e7e1d3] bg-white/65 px-4 py-4 shadow-[0_8px_30px_-24px_rgba(38,60,49,0.25)] backdrop-blur-sm sm:min-w-[250px] sm:px-5">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#e9dfc8] bg-[#f6f1e5] text-[#a8894f]">
          <CalendarDays size={20} strokeWidth={1.5} />
        </div>

        <div>
          <p className="text-[9px] font-extrabold tracking-[0.15em] text-[#a8894f]">
            APPOINTMENT REQUEST
          </p>
          <p className="mt-1 text-[12px] font-bold text-[#24464a]">
            Start your care journey
          </p>
          <p className="mt-1 text-[10px] text-[#929b91]">
            Hospital confirmation required
          </p>
        </div>
      </div>
    </div>

    {/* Bottom details */}
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e0d4] pt-4 sm:mt-8">
      <p className="text-[9px] font-bold tracking-[0.16em] text-[#92998e]">
        WRIGHT TOWN · JABALPUR
      </p>

      <a
        href="tel:+917047334733"
        className="group inline-flex items-center gap-2 text-[11px] font-bold text-[#45665c] transition hover:text-[#a8874e]"
      >
        <Phone size={13} />
        +91 70473 34733
        <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </div>

  </div>
</section>


      {/* ================= MAIN CONTENT ================= */}
      <section className={`${WRAP} py-8 sm:py-11 lg:py-14`}>
        <div className="grid items-start gap-6 lg:grid-cols-[0.72fr_1.55fr] lg:gap-8">

          {/* ================= HOSPITAL PANEL ================= */}
          <aside className="relative overflow-hidden rounded-[22px] bg-[#153945] text-white shadow-[0_20px_55px_-30px_rgba(16,47,59,0.5)]">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/[0.08]" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-[#d9bd83]/15" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-[#d9bd83]/[0.07] blur-3xl" />

            <div className="relative p-5 sm:p-6">

              {/* Panel heading */}
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-extrabold tracking-[0.22em] text-[#d9bd83]">
                  GOLDEN HEART
                </span>
                <Sparkles size={16} className="text-[#d9bd83]/80" />
              </div>

              <div className="mt-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d9bd83]/25 bg-[#d9bd83]/10 text-[#e2c58a]">
                  <HeartPulse size={24} strokeWidth={1.5} />
                </div>

                <h2 className="mt-5 max-w-[270px] font-serif text-[30px] leading-[1.1] text-[#fffaf0] sm:text-[34px]">
                  Here for your
                  <br />
                  <span className="italic text-[#d9bd83]">
                    health journey.
                  </span>
                </h2>

                <p className="mt-4 max-w-[290px] text-[12px] leading-6 text-white/55">
                  Our team is here to help you take the next step towards
                  the care you need.
                </p>
              </div>

              {/* Contact details */}
              <div className="mt-8 border-t border-white/10">

                <div className="flex items-center gap-4 border-b border-white/10 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-[#dfc38b]">
                    <Phone size={17} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[9px] font-bold tracking-[0.16em] text-white/40">
                      HOSPITAL CONTACT
                    </p>
                    <a
                      href="tel:+917047334733"
                      className="mt-1 block text-[14px] font-bold tracking-wide text-white transition hover:text-[#e5c88e]"
                    >
                      +91 70473 34733
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 border-b border-white/10 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-[#dfc38b]">
                    <Clock3 size={17} />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold tracking-[0.16em] text-white/40">
                      APPOINTMENT
                    </p>
                    <p className="mt-1 text-[12px] font-semibold text-white/85">
                      Confirmation required
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-[#dfc38b]">
                    <MapPin size={17} />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold tracking-[0.16em] text-white/40">
                      FIND OUR HOSPITAL
                    </p>
                    <p className="mt-1 text-[12px] font-semibold leading-5 text-white/85">
                      Wright Town, Jabalpur, MP
                    </p>
                  </div>
                </div>
              </div>

              {/* Emergency contact */}
              <div className="mt-3 rounded-2xl border border-[#e9a5a0]/20 bg-[#a43e3c]/15 p-4">
                <div className="flex items-center gap-2 text-[#f0b2a9]">
                  <HeartPulse size={16} />
                  <p className="text-[10px] font-extrabold tracking-[0.12em]">
                    NEED EMERGENCY CARE?
                  </p>
                </div>

                <p className="mt-2 text-[11px] leading-5 text-white/60">
                  For urgent medical emergencies, call the hospital directly
                  instead of using this form.
                </p>

                <a
                  href="tel:+917047334733"
                  className="mt-4 flex items-center justify-between rounded-xl bg-[#a63d3b] px-4 py-3 text-[11px] font-extrabold text-white transition hover:bg-[#bd4945]"
                >
                  <span className="flex items-center gap-2">
                    <Phone size={14} />
                    Call Hospital
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* Bottom signature */}
            <div className="relative flex items-center justify-between border-t border-white/10 px-5 py-4 sm:px-6">
              <span className="text-[9px] font-bold tracking-[0.18em] text-white/30">
                CARE WITH COMPASSION
              </span>
              <span className="font-serif text-[17px] italic text-[#d9bd83]/65">
                GH
              </span>
            </div>
          </aside>

          {/* ================= FORM PANEL ================= */}
          <div
            id="appointment-form"
            className="scroll-mt-32 overflow-hidden rounded-[22px] border border-[#e8e4d9] bg-[#fffefa] shadow-[0_20px_65px_-40px_rgba(31,57,54,0.25)]"
          >
            {submitted ? (
              <div className="flex min-h-[520px] flex-col items-center justify-center px-5 py-12 text-center sm:px-10">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#d8c79e] bg-[#f7f3e8] text-[#3f8064]">
                  <CheckCircle2 size={36} strokeWidth={1.5} />
                  <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-4 border-white bg-[#c5a566]" />
                </div>

                <p className="mt-7 text-[10px] font-extrabold tracking-[0.22em] text-[#b18c4e]">
                  REQUEST COMPLETED
                </p>

                <h2 className="mt-3 font-serif text-4xl text-[#173b43]">
                  Thank you.
                </h2>

                <p className="mt-4 max-w-md text-[13px] leading-7 text-[#7a8880]">
                  This is currently a frontend demonstration. Your appointment
                  request has not been sent to the hospital. Connect a backend
                  to enable actual appointment requests.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#173b43] px-7 py-3.5 text-[11px] font-bold text-white transition hover:bg-[#24535a]"
                >
                  Fill Again
                  <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <div className="p-5 sm:p-7 lg:p-9">

                {/* Form title */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eae7dd] pb-6">
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="h-px w-6 bg-[#b99553]" />
                      <p className="text-[9px] font-extrabold tracking-[0.22em] text-[#b18c4e]">
                        PATIENT REGISTRATION
                      </p>
                    </div>

                    <h2 className="font-serif text-[32px] leading-tight text-[#173b43] sm:text-[38px]">
                      Appointment Details
                    </h2>

                    <p className="mt-2 text-[12px] leading-6 text-[#89938c]">
                      Tell us a little about yourself and your preferred visit.
                    </p>
                  </div>

                  <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-[#e8e2d1] bg-[#f8f5ec] text-[#a7894e] sm:flex">
                    <CalendarCheck size={23} strokeWidth={1.4} />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-7">

                  {/* Section 01 */}
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-serif text-[20px] italic text-[#b99553]">
                      01
                    </span>
                    <div>
                      <h3 className="text-[12px] font-extrabold tracking-wide text-[#25474b]">
                        Personal Information
                      </h3>
                      <p className="mt-0.5 text-[10px] text-[#9aa39c]">
                        Basic details to identify your appointment
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

                    {/* Patient Name */}
                    <div>
                      <label className={labelClass}>
                        Patient Name <span className="text-[#b48c4c]">*</span>
                      </label>
                      <div className="relative">
                        <UserRound
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <input
                          required
                          name="name"
                          value={form.name}
                          onChange={updateField}
                          placeholder="Enter full name"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className={labelClass}>
                        Mobile Number <span className="text-[#b48c4c]">*</span>
                      </label>
                      <div className="relative">
                        <Phone
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <input
                          required
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={updateField}
                          pattern="[0-9]{10}"
                          maxLength={10}
                          inputMode="numeric"
                          placeholder="10-digit mobile number"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Email Address</label>
                      <div className="relative">
                        <Mail
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="name@example.com"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section divider */}
                  <div className="my-8 border-t border-dashed border-[#dedbcf]" />

                  {/* Section 02 */}
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-serif text-[20px] italic text-[#b99553]">
                      02
                    </span>
                    <div>
                      <h3 className="text-[12px] font-extrabold tracking-wide text-[#25474b]">
                        Consultation Preferences
                      </h3>
                      <p className="mt-0.5 text-[10px] text-[#9aa39c]">
                        Choose your preferred department and schedule
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">

                    {/* Department */}
                    <div>
                      <label className={labelClass}>
                        Department <span className="text-[#b48c4c]">*</span>
                      </label>
                      <div className="relative">
                        <Stethoscope
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <select
                          required
                          name="department"
                          value={form.department}
                          onChange={updateField}
                          className={`${inputClass} appearance-none pl-11 pr-9`}
                        >
                          <option value="">Select department</option>
                          <option value="Cardiology">Cardiology</option>
                          <option value="Cardiac Surgery">Cardiac Surgery</option>
                          <option value="Neurology">Neurology</option>
                          <option value="Orthopedics">Orthopedics</option>
                          <option value="General Medicine">General Medicine</option>
                          <option value="Other">Other</option>
                        </select>
                        <ChevronRight
                          size={15}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-[#a6a99e]"
                        />
                      </div>
                    </div>

                    {/* Doctor */}
                    <div>
                      <label className={labelClass}>Preferred Doctor</label>
                      <div className="relative">
                        <UserRound
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <input
                          name="doctor"
                          value={form.doctor}
                          onChange={updateField}
                          placeholder="Doctor name (optional)"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    {/* Date */}
                    <div>
                      <label className={labelClass}>
                        Preferred Date <span className="text-[#b48c4c]">*</span>
                      </label>
                      <div className="relative">
                        <CalendarDays
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <input
                          required
                          type="date"
                          name="date"
                          min={new Date().toLocaleDateString("en-CA")}
                          value={form.date}
                          onChange={updateField}
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    {/* Time */}
                    <div>
                      <label className={labelClass}>
                        Preferred Time <span className="text-[#b48c4c]">*</span>
                      </label>
                      <div className="relative">
                        <Clock3
                          size={15}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a6a99e]"
                        />
                        <select
                          required
                          name="time"
                          value={form.time}
                          onChange={updateField}
                          className={`${inputClass} appearance-none pl-11 pr-9`}
                        >
                          <option value="">Select preferred time</option>
                          <option value="Morning">Morning</option>
                          <option value="Afternoon">Afternoon</option>
                          <option value="Evening">Evening</option>
                        </select>
                        <ChevronRight
                          size={15}
                          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-[#a6a99e]"
                        />
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="sm:col-span-2">
                      <label className={labelClass}>Reason for Visit</label>
                      <textarea
                        name="reason"
                        value={form.reason}
                        onChange={updateField}
                        rows={3}
                        placeholder="Briefly describe the reason for your visit (optional)"
                        className="w-full resize-y rounded-xl border border-[#e5e5dc] bg-[#fbfaf6] px-4 py-3 text-[13px] font-medium text-[#173b43] outline-none transition placeholder:font-normal placeholder:text-[#a6aaa2] hover:border-[#c7b17d] focus:border-[#b99755] focus:bg-white focus:ring-4 focus:ring-[#b99755]/10"
                      />
                    </div>
                  </div>

                  {/* Submit area */}
                  <div className="mt-8 border-t border-[#eae7dd] pt-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                      <div className="flex max-w-[330px] items-start gap-3">
                        <ShieldCheck
                          size={18}
                          className="mt-0.5 shrink-0 text-[#78927b]"
                        />
                        <p className="text-[10px] leading-5 text-[#929b93]">
                          Your preferred date and time are subject to hospital
                          confirmation. Our team can follow up using your contact details.
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-4 rounded-full bg-[#173b43] px-7 py-3 text-[11px] font-extrabold tracking-wide text-white shadow-[0_8px_20px_-10px_rgba(23,59,67,0.6)] transition duration-300 hover:-translate-y-1 hover:bg-[#24545b] hover:shadow-[0_14px_25px_-12px_rgba(23,59,67,0.6)]"
                      >
                        Request Appointment
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d9bd83] text-[#173b43] transition-transform group-hover:translate-x-1">
                          <ArrowRight size={14} />
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= BOTTOM SIGNATURE ================= */}
      <section className={`${WRAP} pb-10 sm:pb-14`}>
        <div className="flex flex-col gap-3 border-t border-[#e4dfd2] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-bold tracking-[0.2em] text-[#a39f91]">
            GOLDEN HEART HOSPITAL · JABALPUR
          </p>

          <p className="font-serif text-[15px] italic text-[#a78a53]">
            Care that begins with you.
          </p>
        </div>
      </section>
    </main>
  );
}
