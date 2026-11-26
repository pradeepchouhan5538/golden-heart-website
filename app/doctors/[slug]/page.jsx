"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doctors as staticDoctors } from "@/data/doctors";
import {
  getDoctorBySlug,
  getRelatedDoctors,
} from "@/lib/doctors";
import { Cormorant_Garamond } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BriefcaseMedical,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  HeartPulse,
  IndianRupee,
  ShieldCheck,
  Stethoscope,
  Trophy,
} from "lucide-react";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const EASE = [0.22, 1, 0.36, 1];
const PHONE_DISPLAY = "+91 70473 34733";
const PHONE_HREF = "tel:+917047334733";



const detailItems = [
  { key: "qualification", label: "Qualification", icon: GraduationCap },
  { key: "department", label: "Department", icon: Building2 },
  { key: "experience", label: "Experience", icon: BriefcaseMedical },
];

function SectionHeading({ eyebrow, title, highlight }) {
  return (
    <div className="mb-6">
      <p className="mb-2 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a98327]">
        <span className="h-[2px] w-7 rounded-full bg-[#c39a3a]" />
        {eyebrow}
      </p>
      <h2 className={`${serif.className} text-[clamp(30px,3.2vw,43px)] font-semibold leading-[1.02] tracking-[-0.02em] text-[#06283a]`}>
        {title} {highlight && <em className="font-medium text-[#a98327]">{highlight}</em>}
      </h2>
    </div>
  );
}

function MotionSection({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay: reduce ? 0 : delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function DoctorProfilePage() {
  const params = useParams();
  const router = useRouter();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  // Render the active local profile immediately, then refresh from the API.
  const [doctor, setDoctor] = useState(
    () =>
      staticDoctors.find(
        (item) => item.slug === slug && item.isActive !== false
      ) || null
  );
  const [relatedDoctors, setRelatedDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    if (!slug) {
      setLoading(false);
      setDoctor(null);
      setRelatedDoctors([]);
      return () => {
        mounted = false;
      };
    }

    const localDoctor =
      staticDoctors.find(
        (item) => item.slug === slug && item.isActive !== false
      ) || null;

    setDoctor(localDoctor);
    setRelatedDoctors([]);
    setLoading(true);

    getDoctorBySlug(slug)
      .then(async (profile) => {
        if (!mounted) return;

        if (!profile || profile.isActive === false) {
          setDoctor(null);
          setRelatedDoctors([]);
          return;
        }

        setDoctor(profile);

        const related = await getRelatedDoctors(profile);
        if (mounted) {
          setRelatedDoctors(
            Array.isArray(related)
              ? related.filter(
                  (item) =>
                    item.slug !== profile.slug && item.isActive !== false
                )
              : []
          );
        }
      })
      .catch((error) => {
        console.error("Unable to load doctor profile:", error);
        if (mounted) {
          setDoctor(localDoctor);
          setRelatedDoctors([]);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading && !doctor) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#fbf8f0] px-4 py-16 text-[#06283a]">
        <div className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f4eedf] text-[#a98327]">
            <Stethoscope size={26} />
          </span>
          <p className="mt-4 text-sm font-semibold text-[#6b6657]">
            Loading doctor profile...
          </p>
        </div>
      </main>
    );
  }

  if (!doctor) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#fbf8f0] px-4 py-16 text-[#06283a]">
        <div className="w-full max-w-md rounded-[28px] border border-[#e7dcc4] bg-white p-8 text-center shadow-[0_20px_55px_-35px_rgba(6,40,58,0.35)]">
          <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#f4eedf] text-[#a98327]">
            <Stethoscope size={26} />
          </span>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a98327]">Golden Heart Hospital</p>
          <h1 className={`${serif.className} mt-2 text-3xl font-semibold`}>Doctor profile not found</h1>
          <p className="mt-2 text-sm leading-6 text-[#6b6657]">This doctor profile could not be found. Please return to our doctors directory.</p>
          <button
            type="button"
            onClick={() => router.push("/doctors")}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#06283a] px-5 text-sm font-semibold text-white transition hover:bg-[#0b4656]"
          >
            <ArrowLeft size={16} /> Back to Doctors
          </button>
        </div>
      </main>
    );
  }

  const feeText = /^\d+(\.\d+)?$/.test(String(doctor.fee))
    ? `₹${doctor.fee}`
    : doctor.fee;

  const detailValues = [
    { icon: GraduationCap, label: "Qualification", value: doctor.qualification },
    { icon: Stethoscope, label: "Department", value: doctor.department },
    { icon: BriefcaseMedical, label: "Experience", value: doctor.experience },
    { icon: CalendarDays, label: "Availability", value: doctor.availability },
    { icon: IndianRupee, label: "Consultation fee", value: feeText },
  ];


// Related doctors are loaded from the shared API helper above.


  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#fbf8f0] pb-14 pt-28 text-[#06283a] sm:pt-32">
      {/* Soft editorial background details */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden">
        <div className="absolute -left-40 top-16 h-[420px] w-[420px] rounded-full bg-[#edcf79]/20 blur-[110px]" />
        <div className="absolute -right-40 top-24 h-[460px] w-[460px] rounded-full bg-[#c39a3a]/10 blur-[120px]" />
        <div className="absolute right-[7%] top-24 hidden h-72 w-72 rounded-full border border-[#c39a3a]/15 lg:block" />
      </div>

      <div className="mx-auto w-[min(1280px,calc(100%-28px))] sm:w-[min(1280px,calc(100%-48px))]">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 text-[12px] font-medium text-[#7b806f] sm:mb-7 sm:text-[13px]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <button onClick={() => router.push("/")} className="transition hover:text-[#a98327]">Home</button>
            </li>
            <li aria-hidden="true" className="text-[#c39a3a]">/</li>
            <li>
              <button onClick={() => router.push("/doctors")} className="transition hover:text-[#a98327]">Doctors</button>
            </li>
            <li aria-hidden="true" className="text-[#c39a3a]">/</li>
            <li aria-current="page" className="font-semibold text-[#a98327]">{doctor.name}</li>
          </ol>
        </nav>

        {/* Doctor profile hero */}

{/* DOCTOR PROFILE — PREMIUM HERO */}
<section className="relative isolate grid items-center gap-7 overflow-hidden rounded-[30px] border border-[#e8dfce] bg-[#f8f5ed] px-4 py-7 shadow-[0_20px_55px_-38px_rgba(6,40,58,0.35)] sm:px-7 sm:py-9 lg:min-h-[440px] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-10 lg:py-8">

  {/* BACKGROUND ARTWORK */}
  
{/* VISIBLE MEDICAL BACKGROUND */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[30px]">
  <img
    src="/images/doctor-profile-hero.png"
    alt=""
    className="absolute inset-0 h-full w-full object-cover object-center opacity-100"
  />

  {/* Keep text readable without hiding artwork */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#fbf8f0]/75 via-[#fbf8f0]/25 to-transparent" />

  {/* Soft lower blend */}
  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fbf8f0]/30 to-transparent" />
</div>

{/* SUBTLE DECORATIVE GLOW */}
<div className="pointer-events-none absolute right-0 top-0 z-[1] h-64 w-64 rounded-full bg-[#55aaa0]/10 blur-[90px]" />


  {/* LEFT CONTENT */}
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: EASE }}
    className="relative z-10 order-2 lg:order-1"
  >
    {/* HOSPITAL / DEPARTMENT */}
    <div className="mb-5 flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#d6c18d]/60 bg-white/80 text-[#a78337] shadow-sm">
        <HeartPulse size={20} />
      </span>

      <div>
        <p className="text-[9px] font-extrabold uppercase tracking-[0.23em] text-[#a78337]">
          Golden Heart Hospital
        </p>
        <p className="mt-0.5 text-[11px] font-semibold text-[#557078]">
          {doctor.department || doctor.specialty}
        </p>
      </div>

      <span className="h-px flex-1 bg-gradient-to-r from-[#c39a3a]/60 to-transparent" />
    </div>

    {/* DOCTOR NAME */}
    <h1 className={`${serif.className} max-w-[620px] text-[clamp(39px,4.3vw,60px)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#092f40]`}>
      {doctor.name}
    </h1>

    {/* SPECIALTY */}
    <div className="mt-3 flex items-center gap-2.5">
      <span className="h-[2px] w-8 rounded-full bg-[#bd984c]" />
      <p className={`${serif.className} text-[clamp(19px,2.3vw,27px)] italic text-[#a78337]`}>
        {doctor.specialty}
      </p>
    </div>

    {/* QUALIFICATION */}
    <div className="mt-5 flex max-w-[540px] items-start gap-3 border-y border-[#c9b98f]/45 py-3.5">
      <GraduationCap size={21} className="mt-0.5 shrink-0 text-[#a78337]" />
      <div>
        <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a78337]">
          Professional Qualifications
        </p>
        <p className="text-[12px] font-semibold leading-[1.7] text-[#34515a] sm:text-[13px]">
          {doctor.qualification}
        </p>
      </div>
    </div>

    {/* DESCRIPTION */}
    <p className="mt-4 max-w-[510px] text-[12px] leading-[1.8] text-[#63757a] sm:text-[13px]">
      {doctor.description}
    </p>

    {/* EXPERIENCE + DEPARTMENT */}
    <div className="mt-5 flex max-w-[440px] items-center gap-5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e7eee9] text-[#276b68]">
          <BriefcaseMedical size={17} />
        </span>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-[#8a9288]">
            Experience
          </p>
          <p className="mt-0.5 text-[12px] font-bold text-[#092f40]">
            {doctor.experience}
          </p>
        </div>
      </div>

      <span className="h-8 w-px bg-[#d8ceb9]" />

      <div className="flex min-w-0 items-center gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f3ead8] text-[#a78337]">
          <Building2 size={17} />
        </span>
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-wider text-[#8a9288]">
            Department
          </p>
          <p className="mt-0.5 truncate text-[12px] font-bold text-[#092f40]">
            {doctor.department}
          </p>
        </div>
      </div>
    </div>

    {/* ACTION BUTTONS */}
    <div className="mt-6 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => router.push("/contact")}
        className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#092f40] px-5 text-[12px] font-bold text-white shadow-[0_10px_25px_-12px_rgba(9,47,64,0.65)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#124c59]"
      >
        <CalendarDays size={16} className="text-[#edcf79]" />
        Book Consultation
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
      </button>

      <button
        type="button"
        onClick={() => router.push("/doctors")}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#d5c7a8] bg-white/75 px-4 text-[12px] font-semibold text-[#294b53] transition hover:border-[#b18c43] hover:bg-white"
      >
        <ArrowLeft size={15} />
        Back to Doctors
      </button>
    </div>
  </motion.div>

  {/* RIGHT DOCTOR PORTRAIT */}
  <motion.div
    initial={{ opacity: 0, x: 25 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
    className="relative z-10 order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:ml-auto"
  >
    {/* GOLDEN FRAME */}
    <div className="absolute -right-3 -top-3 h-[92%] w-[88%] rounded-[28px] border border-[#c39a3a]/60" />

    {/* PORTRAIT */}
    <div className="relative h-[330px] overflow-hidden rounded-[25px] border-[5px] border-[#D6B56D] bg-[#dce8e4] shadow-[0_20px_50px_-15px_rgba(6,63,66,0.35)] sm:h-[390px] lg:h-[405px]">
  <img
    src={doctor.image}
    alt={doctor.name}
    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.025]"
  />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06283a]/65 via-transparent to-[#06283a]/5" />

      {/* PORTRAIT CAPTION */}
      <div className="absolute bottom-5 left-5 z-10">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#edcf79]">
          Golden Heart Hospital
        </p>
        <p className={`${serif.className} mt-1 text-[25px] font-semibold text-white`}>
          Excellence in Care.
        </p>
      </div>
    </div>

    {/* FLOATING PROFESSIONAL BADGE */}

{/* FLOATING PROFESSIONAL BADGE */}
<motion.div
  animate={{ y: [0, -7, 0] }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  whileHover={{ scale: 1.04 }}
  className="absolute -left-3 top-7 z-20 flex items-center gap-2
    overflow-hidden rounded-xl
    border border-white/85
    bg-white/60 px-2.5 py-2
    shadow-[0_14px_32px_-12px_rgba(6,40,58,0.35)]
    backdrop-blur-[10px]
    ring-1 ring-[#c39a3a]/25
    sm:-left-6"
>
  {/* GLASS SHINE */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/80 via-white/15 to-transparent" />

  {/* SOFT LIGHT REFLECTION */}
  <div className="pointer-events-none absolute -right-5 -top-7 h-16 w-16 rounded-full bg-white/60 blur-2xl" />

  {/* TOP HIGHLIGHT */}
  <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-white" />

  {/* ICON */}
  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/20 bg-gradient-to-br from-[#12495a] to-[#092f40] text-[#edcf79] shadow-md">
    <ShieldCheck size={16} />
  </span>

  {/* CONTENT */}
  <div className="relative z-10">
    <p className="text-[8px] font-extrabold uppercase tracking-[0.15em] text-[#a78337]">
      Professional Care
    </p>
    <p className="mt-0.5 text-[10px] font-bold text-[#092f40]">
      Expert Consultation
    </p>
  </div>
</motion.div>





  </motion.div>

</section>



{/* PROFESSIONAL INFORMATION — PREMIUM CREDENTIALS STRIP */}
<MotionSection className="relative z-20 mt-10 sm:mt-12">
  <div className="relative overflow-hidden rounded-[26px] border border-[#c39a3a]/45 bg-[#06283a] shadow-[0_24px_55px_-30px_rgba(6,40,58,0.7)]">

    {/* BACKGROUND DETAILS */}
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(237,207,121,0.13),transparent_42%),linear-gradient(115deg,#06283a,#0b3a49_55%,#06283a)]" />
    <div className="pointer-events-none absolute -right-16 -top-24 h-52 w-52 rounded-full border border-[#edcf79]/10" />
    <div className="pointer-events-none absolute -right-8 -top-16 h-36 w-36 rounded-full border border-[#edcf79]/10" />

    <div className="relative grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">

      {detailValues.map(({ icon: Icon, label, value }, index) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: index * 0.07 }}
          className={`group relative min-w-0 px-3 py-4 transition-colors duration-300 hover:bg-white/[0.055] sm:px-4 sm:py-5 lg:px-4
            ${index === 4 ? "col-span-2 sm:col-span-1" : ""}
            ${index === 2 ? "sm:border-r-0 lg:border-r lg:border-r-white/10" : ""}
            ${index === 3 ? "sm:border-l-0 lg:border-l lg:border-l-white/10" : ""}
          `}
        >
          {/* GOLDEN TOP ACCENT */}
          <div className="absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-[#edcf79]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="flex items-start gap-3">

            {/* ICON CONTAINER */}
            <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#edcf79]/20 bg-gradient-to-br from-[#edcf79]/15 to-white/[0.04] text-[#edcf79] shadow-[0_5px_18px_-8px_rgba(237,207,121,0.35)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#edcf79]/50 group-hover:bg-[#edcf79]/20">
              <div className="absolute inset-0 rounded-xl bg-[#edcf79]/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              <Icon size={19} strokeWidth={1.7} className="relative z-10" />
            </div>

            {/* INFORMATION */}
            <div className="min-w-0 pt-0.5">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#edcf79]/80">
                {label}
              </p>

              <p className="mt-1.5 break-words text-[12px] font-semibold leading-[1.55] text-white/95 sm:text-[13px]">
                {value || "To be confirmed"}
              </p>
            </div>
          </div>
        </motion.div>
      ))}

    </div>
  </div>
</MotionSection>


        {/* Expertise and recognition */}
        <section className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <MotionSection>
            <SectionHeading eyebrow="Clinical capabilities" title="Areas of" highlight="expertise" />
            <p className="-mt-2 mb-5 max-w-xl text-[13px] leading-6 text-[#6b756f]">
              Clinical services and procedures associated with this specialist profile.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(doctor.surgeryExamples || []).length > 0 ? (
                doctor.surgeryExamples.map((item, index) => (
                  <motion.div
                    key={`${item}-${index}`}
                    whileHover={{ y: -3 }}
                    className="group flex min-h-[88px] items-center gap-3 rounded-[18px] border border-[#e7dcc4] bg-white/80 p-4 shadow-[0_10px_28px_-24px_rgba(6,40,58,0.5)] transition hover:border-[#c39a3a]/70 hover:bg-white"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#f4eedf] text-[#a98327] transition group-hover:bg-[#06283a] group-hover:text-[#edcf79]">
                      <Activity size={20} />
                    </span>
                    <span className="text-[13px] font-semibold leading-5 text-[#183c49]">{item}</span>
                  </motion.div>
                ))
              ) : (
                <div className="rounded-[18px] border border-dashed border-[#d8c9a9] bg-white/60 p-5 text-[13px] leading-6 text-[#6b756f] sm:col-span-2">
                  {doctor.surgeryDescription || "Clinical expertise details will be added after confirmation by the hospital."}
                </div>
              )}
            </div>
            <p className="mt-4 text-[11px] leading-5 text-[#8a887c]">{doctor.surgeryDescription}</p>
          </MotionSection>

          <MotionSection delay={0.08}>
            <SectionHeading eyebrow="Professional milestones" title="Awards &" highlight="recognition" />
            <div className="rounded-[22px] border border-[#e7dcc4] bg-[linear-gradient(145deg,#fffdf8,#f7f0e2)] p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] text-[#06283a] shadow-sm">
                  <Trophy size={22} />
                </span>
                <div className="min-w-0">
                  <h3 className={`${serif.className} text-[25px] font-semibold leading-tight text-[#06283a]`}>Recognition & achievements</h3>
                  <p className="mt-1 text-[12px] leading-5 text-[#6b756f]">{doctor.awardDescription}</p>
                </div>
              </div>
              {(doctor.awardExamples || []).length > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {doctor.awardExamples.map((item, index) => (
                    <li key={`${item}-${index}`} className="flex items-start gap-2.5 rounded-xl border border-[#e8dcc2] bg-white/75 px-3.5 py-3 text-[12px] font-semibold leading-5 text-[#344c50]">
                      <Award size={16} className="mt-0.5 shrink-0 text-[#a98327]" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-[#d8c9a9] bg-white/60 px-4 py-4">
                  <CheckCircle2 size={18} className="shrink-0 text-[#a98327]" />
                  <p className="text-[12px] leading-5 text-[#6b756f]">Verified awards and recognitions will be displayed here once provided by the hospital.</p>
                </div>
              )}
            </div>
          </MotionSection>
        </section>



{/* RELATED CONSULTANTS — COMPACT PREMIUM UI */}
{relatedDoctors.length > 0 && (
  <MotionSection className="mt-14 sm:mt-16">

    {/* HEADER */}
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <SectionHeading
          eyebrow="Meet our medical team"
          title="Other"
          highlight="Consultants"
        />
        <p className="-mt-2 text-[12px] leading-5 text-[#748078]">
          Explore more specialists in {doctor.specialty}
        </p>
      </div>

      <button
        type="button"
        onClick={() => router.push("/doctors")}
        className="group mb-1 inline-flex items-center gap-2 rounded-full border border-[#d9c9a5] bg-white/70 px-4 py-2 text-[11px] font-bold text-[#183c49] transition hover:border-[#a78337] hover:bg-[#092f40] hover:text-white"
      >
        All Doctors
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </button>
    </div>

    {/* COMPACT CARDS */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {relatedDoctors.map((item, index) => (
        <motion.article
          key={item.slug}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: index * 0.07 }}
          whileHover={{ y: -4 }}
          className="group relative overflow-hidden rounded-[20px] border border-[#e8dfcd] bg-white/85 p-3 shadow-[0_12px_32px_-25px_rgba(6,40,58,0.4)] transition-all duration-300 hover:border-[#c39a3a]/60 hover:shadow-[0_18px_38px_-23px_rgba(6,40,58,0.35)]"
        >
          {/* SUBTLE CARD GLOW */}
          <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#edcf79]/15 blur-3xl transition-opacity group-hover:opacity-100" />

          <div className="relative flex gap-3.5">

            {/* DOCTOR IMAGE */}
            <div className="relative h-[118px] w-[100px] shrink-0 overflow-hidden rounded-[15px] bg-[#e8eee9] sm:h-[125px] sm:w-[105px]">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#06283a]/30 to-transparent" />

              <span className="absolute bottom-2 left-2 grid h-6 w-6 place-items-center rounded-lg border border-white/40 bg-white/80 text-[#a78337] shadow-sm backdrop-blur">
                <Stethoscope size={13} />
              </span>
            </div>

            {/* DOCTOR DETAILS */}
            <div className="flex min-w-0 flex-1 flex-col py-1">

              <span className="mb-2 flex w-fit max-w-full items-center gap-1 rounded-full border border-[#e9dfca] bg-[#faf6eb] px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-[#9a7935]">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#c39a3a]" />
                Same Specialty
              </span>

              <h3 className={`${serif.className} text-[21px] font-bold leading-[1.05] text-[#092f40] sm:text-[22px]`}>
                {item.name}
              </h3>

              <p className="mt-1.5 line-clamp-1 text-[10px] font-semibold text-[#a78337]">
                {item.specialty}
              </p>

              <div className="mt-auto flex items-center gap-1.5 pt-3 text-[10px] font-semibold text-[#6e7d78]">
                <BriefcaseMedical size={13} className="shrink-0 text-[#34736b]" />
                {item.experience}
              </div>
            </div>
          </div>

          {/* BOTTOM ACTION */}
          <div className="relative mt-3 flex items-center justify-between border-t border-[#eee7d9] pt-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#a59a81]">
              Consultant Profile
            </span>

            <button
              type="button"
              onClick={() => router.push(`/doctors/${item.slug}`)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#092f40] px-3.5 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:bg-[#a78337]"
            >
              View Profile
              <ArrowRight size={12} />
            </button>
          </div>
        </motion.article>
      ))}
    </div>
  </MotionSection>
)}



        {/* Closing consultation band */}
        <MotionSection className="mt-14 sm:mt-16">
          <div className="relative overflow-hidden rounded-[26px] border border-[#c39a3a]/65 bg-[linear-gradient(115deg,#06283a,#0a3a48)] px-5 py-7 shadow-[0_24px_55px_-34px_rgba(6,40,58,0.8)] sm:px-8 sm:py-8">
            <div aria-hidden="true" className="absolute -right-12 -top-24 h-64 w-64 rounded-full border border-[#edcf79]/20" />
            <div aria-hidden="true" className="absolute -right-2 -top-16 h-48 w-48 rounded-full border border-[#edcf79]/15" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#edcf79]">Golden Heart Hospital</p>
                <h2 className={`${serif.className} mt-1 text-[29px] font-semibold leading-tight text-white sm:text-[34px]`}>Take the next step in your care.</h2>
                <p className="mt-1 text-[12px] leading-5 text-white/65">Contact our team to confirm consultation details and availability.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => router.push("/contact")}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[linear-gradient(135deg,#f3e2a6,#c39a3a)] px-4 text-[12px] font-bold text-[#06283a] transition hover:-translate-y-0.5"
                >
                  <CalendarDays size={15} /> Book Consultation <ArrowRight size={14} />
                </button>
                <a href={PHONE_HREF} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-4 text-[12px] font-semibold text-white transition hover:border-[#edcf79] hover:text-[#edcf79]">
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </MotionSection>
      </div>
    </main>
  );
}
