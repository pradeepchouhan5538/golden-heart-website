
"use client";

import { useState } from "react";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {  CalendarDays,  Clock3 ,UserRound,  Phone,  Mail,  Stethoscope,  ArrowLeft,  CheckCircle2,  HeartPulse,
  MapPin,  ShieldCheck,  ArrowUpRight,} from "lucide-react";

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

  
 const field =
  "w-full rounded-xl border border-white/80 bg-[#edf2ef] px-3 py-2 text-xs text-[#23464a] shadow-[inset_3px_3px_6px_#dce3df,inset_-3px_-3px_6px_#ffffff] outline-none transition placeholder:text-[#9baaa5] focus:border-[#b38b3b]/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(179,139,59,0.10)]";

  const label =
    "mb-1 block text-[11px] font-bold text-[#405b5a]";

  return (
    <main className="min-h-screen bg-[#f2f5f2] text-[#203f42]">

    <Header />

    {/* COMPACT APPOINTMENT HERO */}
    <section className="relative z-0 clear-both overflow-hidden border-b border-[#d9e5dd] bg-linear-to-r from-[#e6efea] via-[#f7f7f0] to-[#f1e8d5] pt-17.5 sm:pt-18.5">
      <div className="mx-auto flex min-h-22.5 max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:min-h-24.5 sm:px-7 sm:py-3 lg:px-10">

        {/* Left Content */}
        <div className="min-w-0">

          {/* Breadcrumb */}
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold leading-3 sm:text-[11px]">
            <Link
              href="/"
              className="text-[#607b71] transition-colors hover:text-[#ad8738]"
            >
              Home
            </Link>

            <span className="text-[#aab7ae]">&gt;</span>

            <span className="text-[#ad8738]">Appointment</span>
          </div>

          {/* Heading */}
          <h1 className="text-lg font-extrabold leading-6 tracking-tight text-[#1c4144] sm:text-3xl sm:leading-7">
            Book an{" "}
            <span className="text-[#ad8738]">Appointment</span>
          </h1>

          {/* Description */}
          <p className="mt-1 text-[10px] leading-4 text-[#647b73] sm:text-xs">
            Connect with our medical team and request your preferred consultation.
          </p>
        </div>

        {/* Calendar Icon */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/80 bg-white/65 text-[#3e7165] shadow-sm sm:h-10 sm:w-10">
          <CalendarDays
            className="h-4.5 w-4.5 sm:h-5 sm:w-5"
            strokeWidth={1.5}
          />
        </div>

      </div>
    </section>


    {/* MAIN CONTENT */}
    <section className="mx-auto max-w-7xl bg-[#edf2ef] px-3 py-4 sm:px-6 sm:py-5 lg:px-10">
      <div className="grid items-stretch gap-3 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)]">

        {/* HOSPITAL INFORMATION CARD */}
        <aside className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/70 bg-[#edf2ef] shadow-[8px_8px_18px_#d5dcd8,-8px_-8px_18px_#ffffff]">

          {/* Card Header */}
          <div className="relative overflow-hidden bg-[#173f40] p-4 text-white shadow-[inset_0_-2px_8px_rgba(0,0,0,0.12)]">
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/10" />

            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#e4c77e]/25 bg-white/10 text-[#e8ca79] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.12),inset_-2px_-2px_5px_rgba(255,255,255,0.08)]">
              <HeartPulse size={19} />
            </div>

            <h2 className="relative mt-2.5 text-lg font-bold leading-6">
              Your Health, Our Priority
            </h2>

            <p className="relative mt-1 text-xs leading-5 text-white/75">
              Request a consultation at Golden Heart Hospital, Jabalpur.
            </p>
          </div>

          {/* Hospital Details */}
          <div className="flex-1 space-y-3 p-3.5">

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[#edf2ef] text-[#3e7165] shadow-[4px_4px_8px_#d5dcd8,-4px_-4px_8px_#ffffff]">
                <Phone size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#82918a]">Hospital Contact</p>
                <a
                  href="tel:+917047334733"
                  className="mt-0.5 block text-xs font-bold text-[#26494a] hover:text-[#ad8738]"
                >
                  +91 70473 34733
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[#edf2ef] text-[#3e7165] shadow-[4px_4px_8px_#d5dcd8,-4px_-4px_8px_#ffffff]">
                <Clock3 size={15} />
              </div>
              <div>
                <p className="text-xs text-[#82918a]">Appointment</p>
                <p className="mt-0.5 text-xs font-semibold text-[#26494a]">
                  Confirmation required
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[#edf2ef] text-[#3e7165] shadow-[4px_4px_8px_#d5dcd8,-4px_-4px_8px_#ffffff]">
                <MapPin size={15} />
              </div>
              <div>
                <p className="text-xs text-[#82918a]">Visit Us</p>
                <p className="mt-0.5 text-xs font-semibold leading-5 text-[#26494a]">
                  Wright Town, Jabalpur, MP
                </p>
              </div>
            </div>

            {/* Contact Note */}
            <div className="flex items-start gap-2 rounded-xl border border-white/70 bg-[#edf2ef] p-2.5 shadow-[inset_3px_3px_6px_#dce3df,inset_-3px_-3px_6px_#ffffff]">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[#477b64]" />
              <p className="text-xs leading-5 text-[#647970]">
                Please provide accurate contact details for follow-up.
              </p>
            </div>
          </div>

          {/* Emergency Card */}
          <div className="mx-3 mb-3 mt-auto rounded-xl border border-red-100 bg-[#fff5f4] p-3 shadow-[4px_4px_10px_#eadbd9,-4px_-4px_10px_#ffffff]">
            <p className="flex items-center gap-2 text-xs font-extrabold text-red-700">
              <HeartPulse size={15} />
              Need Emergency Care?
            </p>

            <p className="mt-1.5 text-xs leading-5 text-red-800/80">
              For urgent medical emergencies, call directly instead of using this form.
            </p>

            <a
              href="tel:+917047334733"
              className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-3 py-2.5 text-xs font-bold text-white transition hover:bg-red-700"
            >
              <Phone size={13} />
              Call Emergency Contact
              <ArrowUpRight size={13} />
            </a>
          </div>
        </aside>

        {/* APPOINTMENT FORM CARD */}
        <div className="h-full rounded-2xl border border-white/70 bg-[#edf2ef] p-3.5 shadow-[8px_8px_18px_#d5dcd8,-8px_-8px_18px_#ffffff] sm:p-4 lg:p-5">

          {submitted ? (
            <div className="flex min-h-70 flex-col items-center justify-center px-3 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[#edf2ef] text-[#38815b] shadow-[5px_5px_10px_#d5dcd8,-5px_-5px_10px_#ffffff]">
                <CheckCircle2 size={26} />
              </div>

              <h2 className="mt-3 text-lg font-extrabold text-[#214747]">
                Form Completed
              </h2>

              <p className="mt-2 max-w-md text-xs leading-5 text-[#758780]">
                This is a frontend demo. Your appointment request has not been
                sent to the hospital. Connect a backend to enable actual appointment requests.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 rounded-lg bg-[#204e49] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#173d39]"
              >
                Fill Again
              </button>
            </div>
          ) : (
            <>
              {/* Form Heading */}
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#dce4df] pb-3">
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.15em] text-[#ad8738]">
                    PATIENT REGISTRATION
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-[#214747] sm:text-xl">
                    Appointment Details
                  </h2>

                  <p className="mt-1 text-xs text-[#82918a]">
                    Complete the fields below to request a visit.
                  </p>
                </div>

                <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[#edf2ef] text-[#477b64] shadow-[4px_4px_8px_#d5dcd8,-4px_-4px_8px_#ffffff] sm:flex">
                  <Stethoscope size={18} />
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid gap-x-3 gap-y-3 sm:grid-cols-2">

                  {/* Patient Name */}
                  <div>
                    <label className={label}>Patient Name *</label>
                    <div className="relative">
                      <UserRound
                        size={14}
                        className="absolute left-3 top-3 text-[#91a29a]"
                      />
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={updateField}
                        placeholder="Enter full name"
                        className={`${field} pl-9`}
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className={label}>Mobile Number *</label>
                    <div className="relative">
                      <Phone
                        size={14}
                        className="absolute left-3 top-3 text-[#91a29a]"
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
                        className={`${field} pl-9`}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className={label}>Email Address</label>
                    <div className="relative">
                      <Mail
                        size={14}
                        className="absolute left-3 top-3 text-[#91a29a]"
                      />
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateField}
                        placeholder="name@example.com"
                        className={`${field} pl-9`}
                      />
                    </div>
                  </div>

                  {/* Department */}
                  <div>
                    <label className={label}>Department *</label>
                    <div className="relative">
                      <Stethoscope
                        size={14}
                        className="absolute left-3 top-3 text-[#91a29a]"
                      />
                      <select
                        required
                        name="department"
                        value={form.department}
                        onChange={updateField}
                        className={`${field} appearance-none pl-9`}
                      >
                        <option value="">Select department</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="Cardiac Surgery">Cardiac Surgery</option>
                        <option value="Neurology">Neurology</option>
                        <option value="Orthopedics">Orthopedics</option>
                        <option value="General Medicine">General Medicine</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Doctor */}
                  <div>
                    <label className={label}>Preferred Doctor</label>
                    <input
                      name="doctor"
                      value={form.doctor}
                      onChange={updateField}
                      placeholder="Doctor name (optional)"
                      className={field}
                    />
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label className={label}>Preferred Date *</label>
                    <input
                      required
                      type="date"
                      name="date"
                      min={new Date().toLocaleDateString("en-CA")}
                      value={form.date}
                      onChange={updateField}
                      className={field}
                    />
                  </div>

                  {/* Preferred Time */}
                  <div>
                    <label className={label}>Preferred Time *</label>
                    <select
                      required
                      name="time"
                      value={form.time}
                      onChange={updateField}
                      className={field}
                    >
                      <option value="">Select preferred time</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                    </select>
                  </div>

                  {/* Reason */}
                  <div>
                    <label className={label}>Reason for Visit</label>
                    <input
                      name="reason"
                      value={form.reason}
                      onChange={updateField}
                      placeholder="Brief reason (optional)"
                      className={field}
                    />
                  </div>
                </div>

                {/* Form Footer */}
                <div className="mt-4 flex flex-col gap-3 border-t border-[#dce4df] pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-xs leading-5 text-[#85938c]">
                    Your preferred date and time require hospital confirmation.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#204b46] to-[#347264] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  >
                    Request Appointment
                    <CalendarDays size={14} />
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>


    <Footer />
      
    </main>
  );
}
