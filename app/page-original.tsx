"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Activity,
  Clock3,
  Ambulance,
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  Heart,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Siren,
  Stethoscope,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import Header from "./components/Header";
import Footer from "./components/Footer";
/* =========================================================
   CLINICAL DEPARTMENTS
========================================================= */

const clinicalDepartments = [
  {
    title: "Cardiology",
    image: "/images/clinical/cardiology.png",
  },
  {
    title: "Cathlab",
    image: "/images/clinical/cathlab.png",
  },
  {
    title: "Doctors",
    image: "/images/clinical/doctors.png",
  },
  {
    title: "Nursing",
    image: "/images/clinical/nursing.png",
  },
  {
    title: "Operation Theater",
    image: "/images/clinical/operation-theater.png",
  },
  {
    title: "Pathology",
    image: "/images/clinical/pathology.png",
  },
  {
    title: "Physiotherapy",
    image: "/images/clinical/physiotherapy.png",
  },
  {
    title: "Pulmonology",
    image: "/images/clinical/pulmonology.png",
  },
  {
    title: "Radiology",
    image: "/images/clinical/radiology.png",
  },
  {
    title: "C.S.S.D.",
    image: "/images/clinical/cssd.png",
  },
  {
  title: "Dietitian",
  image: "/images/clinical/dietitian.png",
},
];
/* =========================================================
   DOCTORS
========================================================= */

const doctors = [
  {
    name: "Dr. Pushpraj Patel",
    specialty: "Senior Interventional Cardiologist",
    qualification: "MD Medicine, DNB Cardiology",
    department: "Cardiology & Cardiothoracic Surgery",
    experience:
      "Advanced Cath Lab, Angioplasty & Pacemaker Treatments",
    available: "Mon – Sat • 10:00 AM – 2:00 PM",
    fee: "Consultation Fee ₹800",
    description:
      "Advanced cardiac care, angioplasty, pacemaker treatments and Cath Lab procedures.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9F4sGwIPAfjaseZrWxH4LwEJ5n4wiuTcy_PTkVSQLMf5iy8g-skhfZek&s=10",
  },

  {
    name: "Dr. Sudip Chowdhury",
    specialty: "Cardiothoracic & Vascular Surgeon",
    qualification: "CTVS Specialist",
    department: "Cardiology & Cardiothoracic Surgery",
    experience:
      "Bypass Surgery, Valve Surgery & Trauma Care",
    available: "Mon – Sat • By Appointment",
    fee: "Consultation Fee ₹1000",
    description:
      "Specialised in bypass surgery, valve surgery and complex cardiothoracic procedures.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZb8-Hm2KiYG7udel61S2VW5N9sQVIi9jn-tmwNcJ-Lb-poNXfN8c_3-ZT&s=10",
  },

  {
    name: "Dr. Abhishek Shrivastava",
    specialty: "Consultant Endocrinologist",
    qualification: "MBBS, MD",
    department: "Endocrinology & Metabolism",
    experience:
      "Diabetes, Metabolic & Hormonal Care",
    available: "Mon – Sat • 11:00 AM – 3:00 PM",
    fee: "Consultation Fee ₹700",
    description:
      "Focused care for diabetes, metabolic disorders and hormonal conditions.",
    image:
      "https://diabetesspecialistin.com/wp-content/uploads/2025/03/Frame-48097349-1024x1024-2.png",
  },
];

/* =========================================================
   HERO IMAGES
========================================================= */

const heroImages = [
    "/images/hero/hospital-exterior.png",
  "/images/hero/patient-room.png",
  "/images/hero/doctor-patient.png",
];

/* =========================================================
   REVIEWS
========================================================= */

const reviews = [
  {
    text: "From the first consultation to recovery, every member of the Golden Heart team made us feel cared for and respected.",
    name: "Rahul Verma",
    city: "Patient",
  },
  {
    text: "The hospital feels modern, calm and professional. The doctors genuinely listen and explain everything clearly.",
    name: "Priya Sharma",
    city: "Patient",
  },
  {
    text: "Excellent doctors, caring staff and outstanding facilities. Golden Heart truly puts patients first.",
    name: "Amit Singh",
    city: "Patient",
  },
];

/* =========================================================
   STATS
========================================================= */

const stats = [
  {
    value: 25,
    suffix: "+",
    label: "Years of Excellence",
  },
  {
    value: 50,
    suffix: "K+",
    label: "Patients Served",
  },
  {
    value: 100,
    suffix: "+",
    label: "Medical Experts",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Emergency Support",
  },
];

/* =========================================================
   ANIMATED COUNTER
========================================================= */

/* =========================================================
   ANIMATED COUNTER — STARTS WHEN STATS ENTER VIEW
========================================================= */

function Counter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.5,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) {
      setCount(0);
      return;
    }

    let start = 0;

    const duration = 1600;
    const steps = 50;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;

      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref}>
      <strong className="block m-0 text-[28px] font-extrabold leading-none tracking-[-1px] text-[#063b5c] max-[1100px]:text-[26px] max-[700px]:text-[27px]">
        {count}
        <span className="text-[#b08a2e]">{suffix}</span>
      </strong>
    </div>
  );
}
/* =========================================================
   HOME
========================================================= */

export default function Home() {
  const [doctorIndex, setDoctorIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [clinicalIndex, setClinicalIndex] = useState(0);
  const [clinicalDirection, setClinicalDirection] = useState(1);
  /* =====================================================
     HERO AUTO SLIDER - 2 SECONDS
  ===================================================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);
 /* =====================================================
   CLINICAL SERVICES — ONE CARD SLIDER
===================================================== */
useEffect(() => {
  const timer = setInterval(() => {
    setClinicalDirection(1);

    setClinicalIndex(
      (prev) => (prev + 1) % clinicalDepartments.length
    );
  }, 3500);

  return () => clearInterval(timer);
}, []);
  /* =====================================================
     DOCTOR AUTO SLIDER - 2 SECONDS
  ===================================================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setDoctorIndex((prev) => (prev + 1) % doctors.length);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  /* =====================================================
     REVIEW AUTO SLIDER - 2 SECONDS
  ===================================================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const nextDoctor = () => {
    setDoctorIndex((prev) => (prev + 1) % doctors.length);
  };

  const prevDoctor = () => {
    setDoctorIndex(
      (prev) => (prev - 1 + doctors.length) % doctors.length
    );
  };

return (
    <main className="min-h-screen overflow-x-hidden bg-[#f5f9fb] text-[#16323f] font-[Arial,Helvetica,sans-serif] text-[13px] leading-[1.85]">

      {/* =================================================
          HEADER
      ================================================= */}

      <Header />

{/* =================================================
    HERO
================================================= */}

<section className="relative mt-17 flex min-h-120 items-center overflow-hidden bg-[#063b5c] text-white max-[700px]:mt-19 max-[700px]:min-h-162.5">

  {/* HERO IMAGE SLIDER */}
  <div className="absolute inset-0 z-0 overflow-hidden">

    <AnimatePresence mode="sync">

      <motion.div
        key={heroIndex}
        className="absolute inset-0 origin-center bg-position-[0%_center] bg-cover bg-no-repeat"
        initial={{
          opacity: 0,
          scale: 1.08,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          scale: 1.04,
        }}
        transition={{
          duration: 1,
          ease: "easeInOut",
        }}
        style={{
          backgroundImage: `url(${heroImages[heroIndex]})`,
        }}
      />

    </AnimatePresence>

    <div className="pointer-events-none absolute inset-y-0 left-0 z-1 w-[42%] bg-[linear-gradient(90deg,rgba(3,15,22,0.72)_0%,rgba(3,15,22,0.48)_55%,rgba(3,15,22,0.08)_100%)] backdrop-blur-[2px]" />

    <div className="pointer-events-none absolute inset-0 z-1 bg-[radial-gradient(circle_at_82%_45%,rgba(214,173,69,0.08),transparent_25%),linear-gradient(90deg,rgba(3,10,14,0.10)_0%,rgba(3,10,14,0.03)_45%,rgba(3,10,14,0.04)_100%)]" />

  </div>

  {/* PREMIUM GOLD / TEAL ORBS */}

  <motion.div
    className="pointer-events-none absolute z-1 rounded-full border border-[rgba(214,173,69,0.16)] -right-55 -top-42.5 h-137.5 w-137.5 shadow-[0_0_100px_rgba(214,173,69,0.06)]"
    animate={{
      y: [0, -25, 0],
      x: [0, 10, 0],
      scale: [1, 1.08, 1],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  <motion.div
    className="pointer-events-none absolute z-1 rounded-full border border-[rgba(214,173,69,0.16)] -bottom-40 right-[17%] h-67.5 w-67.5"
    animate={{
      y: [0, 25, 0],
      x: [0, -10, 0],
      scale: [1, 1.12, 1],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />

  <div className="pointer-events-none absolute right-[8%] top-[25%] z-1 h-105 w-105 bg-[radial-gradient(circle,rgba(214,173,69,0.12),rgba(10,122,120,0.05)_40%,transparent_70%)] blur-[20px]" />

  <div className="relative z-2 mx-auto grid min-h-125 w-[min(1180px,calc(100%-48px))] grid-cols-[1.05fr_0.95fr] items-center gap-15 max-[700px]:min-h-162.5 max-[700px]:w-[min(calc(100%-28px),620px)]">

    {/* =================================================
        HERO LEFT
    ================================================= */}

    <motion.div
      className="relative -top-12.5 w-125 max-w-full overflow-hidden rounded-[28px] border border-[rgba(237,207,121,0.38)] bg-[linear-gradient(135deg,rgba(24,23,19,0.32),rgba(48,43,32,0.16))] p-7.5 shadow-[0_30px_80px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.16),0_0_45px_rgba(214,173,69,0.08)] backdrop-blur-[20px] backdrop-saturate-125 max-[700px]:rounded-[22px] max-[700px]:px-6 before:pointer-events-none before:absolute before:-right-20 before:-top-37.5 before:h-65 before:w-65 before:rounded-full before:bg-[rgba(237,207,121,0.2)] before:blur-[60px] before:content-[''] after:pointer-events-none after:absolute after:-bottom-17.5 after:left-10 after:h-25 after:w-55 after:rounded-full after:bg-[rgba(214,173,69,0.16)] after:blur-[45px] after:content-['']"
      initial={{
        opacity: 0,
        y: 50,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
      }}
    >

     {/* EYEBROW */}

<motion.div
  className="relative z-2 flex items-center gap-2.5 text-[9px] font-extrabold tracking-[2px] text-[#edcf79] max-[700px]:text-[7px] max-[700px]:tracking-[1.4px]"
  initial={{
    opacity: 0,
    letterSpacing: "6px",
  }}
  animate={{
    opacity: 1,
    letterSpacing: "2px",
  }}
  transition={{
    duration: 1.2,
  }}
>
  <span className="h-px w-7 bg-[#d6ad45]" />
  GOLDEN HEART HOSPITAL • JABALPUR
  <span className="h-px w-7 bg-[#d6ad45]" />
</motion.div>

{/* MAIN HEADING */}

<motion.h1
  className="relative z-2 mt-3.5 mb-5 max-w-full text-[clamp(46px,4.5vw,64px)] font-medium leading-[0.96] tracking-[-2.8px] text-[#fffaf0] max-[700px]:my-5 max-[700px]:text-[clamp(43px,12vw,62px)] max-[430px]:text-[43px]"
  initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 0.2,
    duration: 0.9,
  }}
>
  Your Health
  <br />
 is Our Heartbeat.
</motion.h1>

{/* DESCRIPTION */}

<motion.p
  className="relative z-2 mb-5 max-w-full text-[13px] leading-[1.75] text-[#c5beb2] max-[700px]:text-xs"
  initial={{
    opacity: 0,
    y: 20,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 0.5,
    duration: 0.8,
  }}
>
  Golden Heart Hospital is a specialised cardiac care hospital
  in Jabalpur, providing advanced heart treatment through
  experienced medical professionals, modern technology and
  compassionate patient care.
</motion.p>

{/* HOSPITAL LOCATION */}

<motion.a
  href="https://www.google.com/maps/search/?api=1&query=Golden+Heart+Hospital+Wright+Town+Jabalpur"
  target="_blank"
  rel="noopener noreferrer"
  className="group relative z-2 mt-4.5 flex w-fit items-center gap-2 text-[13px] font-semibold tracking-[0.3px] text-white/80 transition duration-300 hover:text-white max-[700px]:items-start max-[700px]:text-xs max-[700px]:leading-normal"
  initial={{
    opacity: 0,
    y: 15,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 0.75,
    duration: 0.7,
  }}
>
  <MapPin size={15} />

  <span>
    Wright Town, Jabalpur, Madhya Pradesh 482002
  </span>

  <ArrowRight size={13} className="shrink-0 text-[#edcf79] opacity-0 -translate-x-1.25 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 max-[700px]:opacity-100 max-[700px]:translate-x-0" />
</motion.a>
</motion.div>

    {/* =================================================
        HERO RIGHT
    ================================================= */}

    <motion.div
      className="relative h-125"
      initial={{
        opacity: 0,
        x: 70,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1,
        delay: 0.3,
      }}
    >

      {/* MEDICAL TEAM CARD */}

      <motion.div
        className="relative isolate z-5 top-12 -right-70 flex w-61.25 items-center gap-3 overflow-hidden rounded-[18px] border border-[rgba(237,207,121,0.42)] bg-[linear-gradient(135deg,rgba(28,27,23,0.88),rgba(67,57,39,0.72))] px-3 py-2.5 shadow-[0_20px_45px_rgba(0,0,0,0.30),0_0_25px_rgba(214,173,69,0.10),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-[22px] backdrop-saturate-135 transition duration-300 hover:-translate-y-0.75 hover:border-[rgba(237,207,121,0.45)]"
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-[-120%] top-0 h-full w-[70%] skew-x-[-20deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.13),transparent)]"
          animate={{ left: ["-120%", "140%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-full border border-[rgba(237,207,121,0.35)] bg-[rgba(214,173,69,0.1)] text-[#d6ad45] shadow-[0_0_20px_rgba(214,173,69,0.12),inset_0_1px_0_rgba(255,255,255,0.15)]">
          <Stethoscope size={20} />
        </div>

        <div>
        <small className="block text-[7px] font-extrabold tracking-[1.8px] text-[#edcf79]">MEDICAL TEAM</small>
          <strong className="mt-0.75 block text-[11px] leading-[1.35] text-white">Specialists Available</strong>
        </div>

        <div className="ml-auto h-1.75 w-1.75 shrink-0 rounded-full bg-[#72c98b] shadow-[0_0_12px_#72c98b]" />

      </motion.div>

      {/* CENTRAL HEART */}

      <motion.div
        className="absolute left-1/2 top-26.25 grid h-62.5 w-62.5 -translate-x-1/2 place-items-center text-[#d6ad45] drop-shadow-[0_0_25px_rgba(214,173,69,0.25)] before:pointer-events-none before:absolute before:inset-6.25 before:z-0 before:rounded-full before:bg-[radial-gradient(circle,rgba(214,173,69,0.12),rgba(10,122,120,0.05)_45%,transparent_70%)] before:backdrop-blur-xs"
        animate={{
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >

        <div className="absolute inset-5 rounded-full border border-[rgba(214,173,69,0.22)]" />
        <motion.div
          className="absolute inset-0 rounded-full border border-[rgba(214,173,69,0.22)]"
          animate={{ opacity: [0, 1, 0], scale: [0.65, 1, 1.25] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
        />

        <Heart
          className="relative z-3 drop-shadow-[0_0_22px_rgba(214,173,69,0.3)]"
          size={80}
          strokeWidth={1}
        />

        <div className="absolute -left-7.5 top-26.25 h-13.75 w-77.5 overflow-hidden opacity-70">
          <motion.span
            className="absolute -left-107.5 top-1.25 h-11.25 w-107.5 border-t border-[#d6ad45]"
            animate={{ left: [-430, 320] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute left-27.5 -top-4 h-8 w-16.25 skew-y-[-35deg] border-b-2 border-l-2 border-[#d6ad45]" />
          </motion.span>
        </div>

      </motion.div>

    </motion.div>

  </div>

  {/* =================================================
      HERO SLIDER DOTS
  ================================================= */}

  <div className="absolute bottom-8 left-1/2 z-5 flex -translate-x-1/2 gap-1.75 max-[700px]:bottom-5.5">

    {heroImages.map((_, index) => (

      <button
        key={index}
        onClick={() => setHeroIndex(index)}
        className={`h-0.75 w-5.5 rounded-[5px] border-0 bg-[rgba(255,255,255,0.25)] p-0 transition-all duration-300 ${
          index === heroIndex ? "w-11.25 bg-[#d6ad45]" : ""
        }`}
        aria-label={`Show slide ${index + 1}`}
      />

    ))}

  </div>

  {/* SCROLL */}

  <a
    href="#about"
    className="absolute bottom-6.25 right-6.25 z-5 flex flex-col items-center gap-1.75 text-[7px] tracking-[2px] text-[#777168] max-[700px]:hidden"
  >

    <motion.span
      animate={{ y: [0, 5, 0] }}
      transition={{ duration: 1.7, repeat: Infinity }}
    >
      <ArrowDown className="text-[#d6ad45]" size={15} />
    </motion.span>
  </a>

</section>

     {/* =================================================
    HOSPITAL INTRODUCTION
================================================= */}

<section className="relative z-20 -mt-10.5 bg-[#f5f9fb] pb-3.5 max-[950px]:-mt-6.25 max-[950px]:pb-13.75 max-[700px]:mt-0 max-[700px]:py-5 max-[700px]:pb-7.5">

<div className="grid w-full grid-cols-4 overflow-hidden rounded-[18px] border border-[rgba(10,122,120,0.16)] bg-[linear-gradient(135deg,#fff,#f5fbfa_45%,#e8f5f2)] shadow-[0_20px_55px_rgba(6,59,92,0.12),0_5px_18px_rgba(6,59,92,0.05),inset_0_1px_0_rgba(255,255,255,0.9)] max-[950px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:w-[min(calc(100%-28px),620px)] max-[430px]:w-[min(calc(100%-24px),1100px)]">
    {stats.map((stat, index) => (

      <motion.div
        className="group relative flex min-h-20 min-w-0 items-center gap-4 border border-[rgba(214,173,69,0.35)] px-6 py-3 shadow-[inset_0_0_0_1px_rgba(214,173,69,0.06),0_0_14px_rgba(214,173,69,0.08)] transition duration-300 hover:border-[rgba(214,173,69,0.75)] hover:bg-[linear-gradient(135deg,rgba(255,255,255,0.95),rgba(224,244,240,0.85))] hover:shadow-[inset_0_0_0_1px_rgba(237,207,121,0.18),0_0_20px_rgba(214,173,69,0.22),0_12px_30px_rgba(6,59,92,0.12)] max-[1100px]:gap-3 max-[1100px]:px-4 max-[950px]:min-h-27.5 max-[950px]:p-5 max-[700px]:min-h-17 max-[700px]:px-3.5 max-[700px]:py-2.25 before:pointer-events-none before:absolute before:right-0 before:top-[25%] before:h-1/2 before:w-px before:bg-[linear-gradient(to_bottom,transparent,rgba(6,59,92,0.16),transparent)] last:before:hidden max-[700px]:before:top-auto max-[700px]:before:right-[10%] max-[700px]:before:bottom-0 max-[700px]:before:h-px max-[700px]:before:w-[80%] max-[700px]:before:bg-[linear-gradient(to_right,transparent,rgba(6,59,92,0.12),transparent)]"
        key={stat.label}
        initial={{
          opacity: 0,
          y: 35,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 0.6,
          delay: index * 0.12,
        }}
      >

        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#063b5c,#0a7a78)] text-white shadow-[0_10px_25px_rgba(6,59,92,0.18)] transition duration-300 group-hover:-translate-y-1 group-hover:-rotate-3 group-hover:shadow-[0_15px_30px_rgba(6,59,92,0.25)] max-[1100px]:h-11.5 max-[1100px]:w-11.5 max-[700px]:h-10 max-[700px]:w-10">
          {index === 0 && <HeartPulse size={22} />}
          {index === 1 && <Users size={22} />}
          {index === 2 && <Stethoscope size={22} />}
          {index === 3 && <Ambulance size={22} />}
        </div>

        <div className="min-w-0">

          <div className="leading-none">
           <Counter
  value={stat.value}
  suffix={stat.suffix}

/>
          </div>

          <span className="mt-1 block whitespace-nowrap text-[9px] font-extrabold uppercase leading-[1.2] tracking-[0.9px] text-[#718087]">{stat.label}</span>

        </div>

      </motion.div>

    ))}

  </div>

</section>

{/* =================================================
    CLINICAL SERVICES
================================================= */}

<section  className="relative overflow-hidden bg-[#f5f9fb] py-5 pb-11.25 max-[900px]:py-10.5 max-[900px]:pb-13.75 max-[600px]:py-8.75 max-[600px]:pb-11.25" id="about">
  <div className="relative z-2 mx-auto grid w-[min(1180px,calc(100%-48px))] grid-cols-[1.08fr_0.92fr] items-center gap-9.5 max-[900px]:grid-cols-1 max-[900px]:gap-8.75 max-[600px]:gap-7 max-[900px]:w-[min(calc(100%-36px),1100px)] max-[700px]:w-[min(calc(100%-28px),620px)] max-[430px]:w-[min(calc(100%-24px),1100px)]">
    {/* LEFT CONTENT */}
    <motion.div className="relative max-w-162.5 pl-4.5 max-[900px]:max-w-full max-[600px]:pl-3.5 before:absolute before:left-0 before:top-0.75 before:h-18 before:w-0.5 before:bg-[linear-gradient(to_bottom,#d6ad45,rgba(214,173,69,0.08))]"
     initial={{  opacity: 0,  x: -45, scale: 0.97,}}
    whileInView={{  opacity: 1,  x: 0, scale: 1,}}
    viewport={{  once: false,  amount: 0.25,}}
    transition={{  duration: 0.8,  ease: [0.22, 1, 0.36, 1],}}  >
      <motion.div   className="flex items-center gap-2.25 mb-4.5 text-[9px] font-extrabold tracking-[2.5px] text-[#a98327]"
        initial={{ opacity: 0,  y: 15, }}
        whileInView={{ opacity: 1,   y: 0, }}
        viewport={{ once: false,  }}
        transition={{ duration: 0.6,  }} >
        <span />  ABOUT GOLDEN HEART HOSPITAL </motion.div>

      <motion.h2
        className="relative mt-4.25 mb-4.25 text-[clamp(42px,4.2vw,58px)] font-medium leading-[1.03] tracking-[-2px] text-[#063b5c] after:mt-3.75 after:block after:h-0.5 after:w-13.75 after:bg-[linear-gradient(90deg,#d6ad45,transparent)] after:content-[''] max-[600px]:text-[38px] max-[600px]:tracking-[-1.3px]"
        initial={{ opacity: 0,   y: 25, }}
        whileInView={{  opacity: 1,  y: 0, }}
        viewport={{ once: false, }}
        transition={{  duration: 0.7, delay: 0.1, }} >
        Complete care.
        <br />
        <em>Under one roof.</em>
      </motion.h2>

      <motion.p  className="mb-3 max-w-155 text-[14px] leading-[1.75] text-[#16323f] max-[600px]:text-[13px]"
        initial={{ opacity: 0, y: 20,  }}
        whileInView={{ opacity: 1,  y: 0, }}
        viewport={{ once: false,  }}
        transition={{ duration: 0.7, delay: 0.2, }} >
        Golden Heart Hospital brings together clinical expertise,
        diagnostic services, patient care and essential hospital
        support services within one integrated healthcare ecosystem.
      </motion.p>

      <motion.p
        className="mb-3 max-w-155 text-[13px] leading-[1.75] text-[#64748b] max-[600px]:text-xs"
        initial={{ opacity: 0, y: 20,  }}
        whileInView={{  opacity: 1,   y: 0, }}
        viewport={{ once: false,  }}
        transition={{ duration: 0.7,   delay: 0.3,  }}  >
        From Cardiology, Cathlab and Operation Theater services
        to Radiology, Pathology, Nursing and Physiotherapy,
        our hospital teams work together to support patients
        throughout their healthcare journey.
      </motion.p>

      <motion.a
        href="/about"  
        className="mt-2.75 inline-flex min-h-11.5 w-fit items-center gap-2.25 bg-[#063b5c] px-4.5 py-3 text-[10px] font-extrabold text-[#d6ad45] shadow-[0_12px_28px_rgba(6,59,92,0.14)] transition duration-300 hover:bg-[#d6ad45] hover:text-[#063b5c]"
        initial={{  opacity: 0, y: 15, }}
        whileInView={{  opacity: 1,  y: 0,  }}
        viewport={{ once: false, }}
        transition={{  duration: 0.6,  delay: 0.4, }}
        whileHover={{  x: 6, }} >
        Explore Our Clinical Care
        <ArrowRight size={16} />
      </motion.a>
    </motion.div>
    {/* RIGHT HEART VISUAL */}
<motion.div
  className="relative isolate h-100 w-full justify-self-end overflow-visible max-[900px]:mx-auto max-[900px]:max-w-155 max-[900px]:justify-self-center max-[900px]:h-95 max-[600px]:h-77.5 max-[430px]:h-71.25"
  initial={{
    opacity: 0,
    x: 60,
    scale: 0.94,
  }}
  whileInView={{
    opacity: 1,
    x: 0,
    scale: 1,
  }}
  viewport={{
    once: false,
    amount: 0.25,
  }}
  transition={{
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1],
  }}
>
  {/* HEART IMAGE */}
  <div className="absolute inset-0 z-2 overflow-hidden rounded-[27px] border border-[rgba(214,173,69,0.28)] bg-[url('/images/about-heart.png')] bg-cover bg-center bg-no-repeat shadow-[0_24px_52px_rgba(6,59,92,0.14),0_4px_18px_rgba(214,173,69,0.07)] max-[600px]:rounded-[20px] before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(245,249,251,0.16),transparent_32%,transparent_82%)]" />

  {/* SOFT GOLD GLOW */}
  <div className="pointer-events-none absolute right-[8%] top-[20%] z-3 h-45 w-45 rounded-full bg-[rgba(214,173,69,0.13)] blur-[42px]" />

  {/* GOLD ORBIT */}
  <motion.div
    className="pointer-events-none absolute right-[13%] top-[48%] z-4 h-28.75 w-82.5 rotate-[-17deg] rounded-[50%] border border-[rgba(214,173,69,0.48)] max-[600px]:right-[14%] max-[600px]:h-21.25 max-[600px]:w-60"
    animate={{
      rotate: 360,
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear",
    }}
  />

  {/* FLOATING HEALTHCARE CARD */}
  <motion.div
    className="absolute bottom-12 -left-10.5 z-10 box-border w-63.75 rounded-2xl border border-[rgba(214,173,69,0.32)] bg-[rgba(255,255,255,0.97)] p-4 shadow-[0_20px_42px_rgba(6,59,92,0.20),0_5px_18px_rgba(214,173,69,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-[15px] max-[900px]:left-3 max-[600px]:bottom-12 max-[600px]:left-2 max-[600px]:w-58.75 max-[600px]:p-3.5 max-[430px]:left-1.25 max-[430px]:w-55 max-[430px]:p-3"
    initial={{
      opacity: 0,
      y: 25,
      scale: 0.94,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
      scale: 1,
    }}
    viewport={{
      once: false,
      amount: 0.3,
    }}
    transition={{
      duration: 0.7,
      delay: 0.25,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <div className="flex items-center gap-2.5">
      <div className="grid h-9.5 w-9.5 shrink-0 place-items-center rounded-[11px] bg-[linear-gradient(135deg,#063b5c,#0a5c82)] text-white shadow-[0_8px_18px_rgba(6,59,92,0.18)]">
        <HeartPulse size={18} />
      </div>

      <div>
        <span className="mb-0.75 block text-[7px] font-black tracking-[1.5px] text-[#a98327]">GOLDEN HEART</span>
        <strong className="block text-[13px] font-black leading-[1.2] text-[#063b5c]">Integrated Healthcare</strong>
      </div>
    </div>

    <div className="my-3 h-px bg-[linear-gradient(90deg,rgba(214,173,69,0.55),rgba(6,59,92,0.08),transparent)]" />
<div className="grid gap-2.25">

  <div className="flex items-center gap-2 text-[12px] leading-[1.3] text-[#16323f]">
    <Check size={11} className="shrink-0 text-[#063b5c]" />
    <span>Clinical Care</span>
  </div>

  <div className="flex items-center gap-2 text-[12px] leading-[1.3] text-[#16323f]">
    <Check size={11} className="shrink-0 text-[#063b5c]" />
    <span>Advanced Diagnostics</span>
  </div>

  <div className="flex items-center gap-2 text-[12px] leading-[1.3] text-[#16323f]">
    <Check size={11} className="shrink-0 text-[#063b5c]" />
    <span>Patient Support</span>
  </div>

  <div className="flex items-center gap-2 text-[12px] leading-[1.3] text-[#16323f]">
    <Check size={11} className="shrink-0 text-[#063b5c]" />
    <span>Hospital Operations</span>
  </div>

</div>

    <div className="relative mt-3 border-l-2 border-[#d6ad45] bg-[rgba(6,59,92,0.055)] px-2.75 py-2.25">
      <span className="mb-0.75 block text-[7px] font-black tracking-[1.4px] text-[#a98327]">ONE HOSPITAL</span>
      <strong className="block text-[11px] font-black text-[#063b5c]">Many teams. One purpose.</strong>
      <Heart className="absolute right-2.25 top-1/2 -translate-y-1/2 text-[#d6ad45] opacity-65" size={17} />
    </div>
  </motion.div>
</motion.div>
  </div>
</section>

<section
  className="relative overflow-hidden bg-white py-7.5 pb-8 max-[650px]:py-9.5"
  id="clinical-excellence"
>
  <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[900px]:w-[min(calc(100%-36px),1100px)] max-[700px]:w-[min(calc(100%-28px),620px)] max-[430px]:w-[min(calc(100%-24px),1100px)]">

    {/* HEADER */}
   <motion.div
  className="relative z-2 mb-5"
  initial={{
    opacity: 0,
    y: -45,
    scale: 0.97,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}
  viewport={{
    once: false,
    amount: 0.2,
  }}
  transition={{
    duration: 0.9,
    ease: [0.22, 1, 0.36, 1],
  }}
>
      <div> <div className="relative flex items-center gap-2.5 mb-1.75 text-[9px] font-extrabold uppercase tracking-[2.5px] text-[#a98327] before:h-px before:w-6.75 before:bg-[#d6ad45] after:h-px after:w-6.75 after:bg-[#d6ad45]">  OUR CLINICAL SERVICES  </div>
        <h2 className="m-0 text-[clamp(34px,4vw,50px)] font-medium leading-[1.04] tracking-[-2.2px] text-[#063b5c] max-[650px]:text-[33px] max-[650px]:tracking-[-1.7px]">Care across <em className="not-italic text-[#a98327]"> every stage.</em></h2>
        <p className="mt-1.25 text-[12px] leading-[1.4] text-[#64748b] max-[650px]:text-[11px]">
          Specialised departments. Personalised care.
        </p>
      </div>
    </motion.div>
{/* 3 CARD CAROUSEL */}

<motion.div
  className="relative flex w-full items-center px-10.5 max-[650px]:px-5.5"

  /* SECTION SCROLL PAR BOTTOM SE POP */
  initial={{
    opacity: 0,
    y: 55,
    scale: 0.96,
  }}

  whileInView={{
    opacity: 1,
    y: 0,
    scale: 1,
  }}

  viewport={{
    once: false,
    amount: 0.25,
  }}

  transition={{
    duration: 0.75,
    ease: [0.22, 1, 0.36, 1],
  }}
>

  {/* LEFT ARROW */}

  <button
    type="button"
    className="absolute -left-1 z-10 grid h-10 w-10 place-items-center rounded-full border border-[rgba(169,131,39,0.35)] bg-[#fffdf9] text-[#a98327] shadow-[0_8px_18px_rgba(6,59,92,0.08)] transition duration-300 hover:scale-[1.06] hover:border-[#063b5c] hover:bg-[#063b5c] hover:text-white max-[650px]:-left-px max-[650px]:h-9 max-[650px]:w-9"

    onClick={() => {
      setClinicalDirection(-1);

      setClinicalIndex(
        (prev) =>
          (prev - 1 + clinicalDepartments.length) %
          clinicalDepartments.length
      );
    }}

    aria-label="Previous clinical services"
  >
    <ChevronLeft size={20} />
  </button>


  {/* THREE CARDS */}

  <div className="relative min-h-57.5 w-full overflow-hidden max-[650px]:min-h-63.75">

    <div className="grid w-full grid-cols-3 justify-center gap-5 max-[900px]:gap-3.75 max-[650px]:grid-cols-1">

      <AnimatePresence initial={false} mode="popLayout">

        {[0, 1, 2].map((offset) => {

          const department =
            clinicalDepartments[
              (clinicalIndex + offset) %
              clinicalDepartments.length
            ];

          return (
            <motion.a
              href="/specialities"
              key={department.title}

              layout

              initial={{
                opacity: 0,
                x: clinicalDirection === 1 ? 90 : -90,
              }}

              animate={{
                opacity: 1,
                x: 0,
              }}

              exit={{
                opacity: 0,
                x: clinicalDirection === 1 ? -90 : 90,
              }}

              transition={{
                layout: {
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                },

                opacity: {
                  duration: 0.3,
                },

                x: {
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}

              className="group relative h-56.25 w-full overflow-visible rounded-[26px] border border-[rgba(169,131,39,0.20)] bg-[#fffdf9] p-0 shadow-[0_10px_28px_rgba(6,59,92,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[rgba(169,131,39,0.35)] hover:shadow-[0_16px_32px_rgba(6,59,92,0.10)] max-[900px]:h-58.75 max-[650px]:mx-auto max-[650px]:h-61.25 max-[650px]:max-w-82.5 before:pointer-events-none before:absolute before:-left-px before:-top-px before:z-6 before:h-15.5 before:w-15.5 before:rounded-tl-[26px] before:border-l-2 before:border-t-2 before:border-[#d6ad45] after:pointer-events-none after:absolute after:-bottom-px after:-right-px after:z-6 after:h-15.5 after:w-15.5 after:rounded-br-[26px] after:border-b-2 after:border-r-2 after:border-[#d6ad45]"
            >

              {/* IMAGE AREA */}

              <div className="relative flex h-42.5 items-center justify-center max-[900px]:h-40 max-[650px]:h-41.25">

                <div className="relative z-2 h-38.75 w-38.75 overflow-hidden rounded-full border-[7px] border-white bg-[#eef5f8] shadow-[0_8px_22px_rgba(6,59,92,0.12)] max-[900px]:h-36.25 max-[900px]:w-36.25 max-[650px]:h-36.25 max-[650px]:w-36.25">

                  <img
                    src={department.image}
                    alt={department.title}
                    className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />

                </div>


                {/* GOLD FLOATING ICON */}

                <span className="absolute bottom-px left-[calc(50%-79px)] z-5 grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#fffdf9] bg-[linear-gradient(135deg,#d6ad45,#a98327)] text-white shadow-[0_6px_15px_rgba(169,131,39,0.25)] max-[900px]:left-[calc(50%-73px)] max-[650px]:left-[calc(50%-73px)]">

                  <HeartPulse
                    size={16}
                    strokeWidth={2}
                  />

                </span>

              </div>


              {/* CARD TITLE */}

              <div className="absolute bottom-4.25 left-4.5 p-0">

                <h3 className="m-0 text-[17px] font-bold leading-[1.2] tracking-[-0.3px] text-[#063b5c]">
                  {department.title}
                </h3>

              </div>


              {/* ARROW */}

              <span className="absolute bottom-3.25 right-4.25 grid h-8 w-8 place-items-center rounded-full border border-[rgba(169,131,39,0.40)] bg-[#fffdf9] text-[#a98327] transition duration-300 group-hover:translate-x-0.5 group-hover:bg-[#063b5c] group-hover:text-[#edcf79]">

                <ArrowRight size={15} />

              </span>

            </motion.a>
          );
        })}

      </AnimatePresence>

    </div>

  </div>


  {/* RIGHT ARROW */}

  <button
    type="button"
    className="absolute -right-1 z-10 grid h-10 w-10 place-items-center rounded-full border border-[rgba(169,131,39,0.35)] bg-[#fffdf9] text-[#a98327] shadow-[0_8px_18px_rgba(6,59,92,0.08)] transition duration-300 hover:scale-[1.06] hover:border-[#063b5c] hover:bg-[#063b5c] hover:text-white max-[650px]:-right-px max-[650px]:h-9 max-[650px]:w-9"

    onClick={() => {
      setClinicalDirection(1);

      setClinicalIndex(
        (prev) =>
          (prev + 1) %
          clinicalDepartments.length
      );
    }}

    aria-label="Next clinical services"
  >
    <ChevronRight size={20} />
  </button>

</motion.div>
{/* SLIDER DOTS */}

<div className="relative z-5 mt-3.25 flex items-center justify-center gap-1.75">

  {clinicalDepartments.map((_, index) => (

    <button
      type="button"
      key={index}

      className={`h-1.75 w-1.75 rounded-full border-0 bg-[#cbd5dc] p-0 transition-all duration-300 ${
        index === clinicalIndex
          ? "w-5 rounded-[10px] bg-[#a98327]"
          : ""
      }`}

     onClick={() => {
  setClinicalDirection(index > clinicalIndex ? 1 : -1);
  setClinicalIndex(index);
}}

      aria-label={`Show clinical service ${index + 1}`}
    />

  ))}

</div>

  </div>
</section>

{/* =================================================
    DOCTORS
================================================= */}

<section className="overflow-hidden bg-[#f5f9fb] py-9.5 pb-15 max-[600px]:py-13.75" id="doctors">
  <div className="mx-auto w-[min(1180px,calc(100%-48px))] max-[900px]:w-[min(calc(100%-36px),1100px)] max-[700px]:w-[min(calc(100%-28px),620px)] max-[430px]:w-[min(calc(100%-24px),1100px)]">

    {/* DOCTORS HEADER */}
    <motion.div
      className="relative z-2 mb-6 max-[600px]:mb-5"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <span className="relative flex items-center gap-2.5 mb-1.75 text-[9px] font-extrabold uppercase tracking-[2.5px] text-[#a98327] before:h-px before:w-6.75 before:bg-[#d6ad45] after:h-px after:w-6.75 after:bg-[#d6ad45]">
        OUR DOCTORS
      </span>

      <h2 className="m-0 text-[clamp(34px,4vw,50px)] font-medium leading-[1.04] tracking-[-2.2px] text-[#063b5c] max-[600px]:text-[34px] max-[600px]:tracking-[-1.5px]">
        Specialists You Can <span className="text-[#a98327]">Trust</span>
      </h2>

      <p className="mt-1.25 text-xs leading-[1.4] text-[#64748b]">
        Experienced specialists providing advanced,
        compassionate and personalised healthcare.
      </p>
    </motion.div>


    {/* DOCTOR CARD */}
    <div className="group relative isolate mx-auto grid h-81.25 min-h-81.25 w-[min(100%,1120px)] grid-cols-[37%_63%] overflow-hidden rounded-2xl border border-[rgba(6,59,92,0.12)] bg-white shadow-[0_16px_40px_rgba(6,59,92,0.08),0_3px_10px_rgba(6,59,92,0.04)] max-[900px]:h-auto max-[900px]:min-h-155 max-[900px]:grid-cols-1 max-[600px]:min-h-162.5 max-[600px]:rounded-[9px] before:absolute before:left-0 before:top-0 before:z-5 before:h-0.5 before:w-full before:bg-[linear-gradient(90deg,#a98327,#edcf79_45%,transparent_75%)]">
      {/* ==============  LEFT — DOCTOR IMAGE ===================== */}
      <motion.div
        className="relative h-81.25 w-full overflow-hidden rounded-[16px_90px_90px_16px] bg-[#edf3f5] max-[900px]:h-67.5 max-[600px]:h-61.25"
        initial={{
          opacity: 0,
          x: -50,
          scale: 0.97,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <AnimatePresence mode="wait">

          <motion.img
            key={doctors[doctorIndex].name}
            src={doctors[doctorIndex].image}
            alt={doctors[doctorIndex].name}
            className="absolute inset-0 h-full w-full object-cover object-[center_18%] scale-[1.01] transition-transform duration-600 group-hover:scale-[1.025]"

            initial={{
              opacity: 0,
              scale: 1.04,
            }}

            animate={{
              opacity: 1,
              scale: 1,
            }}

            exit={{
              opacity: 0,
              scale: 1.02,
            }}

            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

        </AnimatePresence>


        {/* SPECIALTY ON IMAGE */}
        <div className="absolute bottom-3.75 left-4.5 z-3 rounded-r-[3px] border-l-[3px] border-[#d6ad45] bg-[rgba(255,255,255,0.95)] px-3 py-1.75 text-[9px] font-extrabold leading-tight text-[#063b5c] shadow-[0_6px_18px_rgba(6,59,92,0.10)] max-[600px]:bottom-3.5 max-[600px]:left-3.5 max-[600px]:text-[10px]">
          {doctors[doctorIndex].specialty}
        </div>

      </motion.div>


      {/* =================================================
          RIGHT — DOCTOR INFORMATION
      ================================================= */}

      <motion.div
        className="relative h-81.25 w-full overflow-hidden bg-[radial-gradient(circle_at_94%_8%,rgba(214,173,69,0.13),transparent_28%),linear-gradient(135deg,#ffffff_0%,#f8fbfc_55%,#edf4f6_100%)] px-7 pb-4.5 pt-5.25 max-[900px]:h-87.5 max-[900px]:px-6.5 max-[900px]:py-6.25 max-[600px]:h-101.25 max-[600px]:px-5 max-[600px]:py-5.75 before:absolute before:left-0 before:top-6.25 before:bottom-6.25 before:w-px before:bg-[linear-gradient(180deg,transparent,rgba(214,173,69,0.55),transparent)]"

        initial={{
          opacity: 0,
          x: 50,
          scale: 0.97,
        }}

        whileInView={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}

        viewport={{
          once: false,
          amount: 0.25,
        }}

        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
<div className="relative z-2 w-full">

  <AnimatePresence mode="wait">

    <motion.div
      key={doctors[doctorIndex].name}

      initial={{
        opacity: 0,
        x: 20,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      exit={{
        opacity: 0,
        x: -20,
      }}

      transition={{
        duration: 0.4,
      }}
    >

      {/* DEPARTMENT */}
      <span className="mb-0.5 block text-[8px] font-extrabold uppercase leading-[1.2] tracking-[2.2px] text-[#a98327]">
        {doctors[doctorIndex].department}
      </span>


      {/* NAME */}
      <h3 className="m-0 text-[clamp(28px,2.7vw,36px)] font-semibold leading-[1.05] tracking-[-1px] text-[#063b5c] max-[600px]:text-[27px]">
        {doctors[doctorIndex].name}
      </h3>


      {/* SPECIALITY */}
      <h4 className="mt-1.25 text-xs font-bold leading-[1.3] text-[#a98327] max-[600px]:text-xs">
        {doctors[doctorIndex].specialty}
      </h4>


      {/* QUALIFICATION */}
      <div className="mt-2.5 border-b border-[rgba(6,59,92,0.10)] pb-2">
        <strong className="text-[11px] font-bold leading-[1.3] text-[#063b5c]">
          {doctors[doctorIndex].qualification}
        </strong>
      </div>


      {/* EXPERIENCE */}
      <div className="mt-2.25 max-w-162.5 max-[600px]:mt-2.5">

        <p className="m-0 text-[11px] font-bold leading-[1.35] text-[#063b5c]">
          {doctors[doctorIndex].experience}
        </p>

        <p className="mt-0.75 max-w-162.5 text-[10.5px] font-normal leading-[1.45] text-[#5e727d]">
          {doctors[doctorIndex].description}
        </p>

      </div>


      {/* AVAILABILITY + FEE */}
      <div className="mt-3 grid grid-cols-[1.35fr_0.75fr] gap-2.5">

        <div className="flex min-h-12 flex-col justify-center rounded-[9px] border border-[rgba(6,59,92,0.07)] bg-[rgba(237,244,247,0.78)] px-3 py-2 last:border-[rgba(214,173,69,0.18)] last:bg-[rgba(214,173,69,0.08)]">
          <span className="mb-0.75 text-[7px] font-extrabold leading-none tracking-[1.4px] text-[#81919a]">AVAILABLE</span>

          <strong className="whitespace-nowrap text-[10px] font-bold leading-[1.2] text-[#063b5c]">
            {doctors[doctorIndex].available}
          </strong>
        </div>


        <div className="flex min-h-12 flex-col justify-center rounded-[9px] border border-[rgba(6,59,92,0.07)] bg-[rgba(237,244,247,0.78)] px-3 py-2 last:border-[rgba(214,173,69,0.18)] last:bg-[rgba(214,173,69,0.08)]">
          <span className="mb-0.75 text-[7px] font-extrabold leading-none tracking-[1.4px] text-[#81919a]">CONSULTATION</span>

          <strong className="whitespace-nowrap text-[10px] font-bold leading-[1.2] text-[#063b5c]">
            {doctors[doctorIndex].fee.replace(
              "Consultation Fee ",
              ""
            )}
          </strong>
        </div>

      </div>


      {/* BOOK + ARROWS */}
      <div className="mt-2.25 flex items-center gap-2.25">

        <motion.a
          href="/appointment"
          className="flex min-h-9.75 flex-1 items-center justify-center gap-2 rounded-[7px] border border-[#d6ad45] bg-[linear-gradient(135deg,#d6ad45,#edcf79)] px-4 text-[10px] font-extrabold text-[#063b5c] shadow-[0_7px_18px_rgba(214,173,69,0.18)] transition duration-300 hover:shadow-[0_11px_24px_rgba(214,173,69,0.28)]"

          whileHover={{
            y: -2,
          }}

          whileTap={{
            scale: 0.98,
          }}
        >
          <CalendarDays size={17} />

          <span>
            Book Appointment
          </span>

          <ArrowRight size={16} />
        </motion.a>


        <div className="flex shrink-0 gap-1.5">

          <button
            type="button"
            onClick={prevDoctor}
            aria-label="Previous doctor"
            className="grid h-9.75 w-9.75 place-items-center rounded-full border border-[rgba(6,59,92,0.14)] bg-[rgba(255,255,255,0.9)] text-[#063b5c] transition duration-300 hover:-translate-y-0.5 hover:bg-[#063b5c] hover:text-white"
          >
            <ChevronLeft size={17} />
          </button>

          <button
            type="button"
            onClick={nextDoctor}
            aria-label="Next doctor"
            className="grid h-9.75 w-9.75 place-items-center rounded-full border border-[rgba(6,59,92,0.14)] bg-[rgba(255,255,255,0.9)] text-[#063b5c] transition duration-300 hover:-translate-y-0.5 hover:bg-[#063b5c] hover:text-white"
          >
            <ChevronRight size={17} />
          </button>

        </div>

      </div>

    </motion.div>

  </AnimatePresence>

</div>

      </motion.div>

    </div>

  </div>
</section>
{/* =================================================
    EMERGENCY CARE
================================================= */}

<section className="relative overflow-hidden bg-[#1a080c] py-6 md:py-7">

  {/* BACKGROUND IMAGE */}

  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('/images/emergency/emergency-bg.png')",
    }}
  />

  {/* DARK PREMIUM OVERLAY */}

  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,5,9,0.97)_0%,rgba(35,7,14,0.93)_42%,rgba(35,7,14,0.72)_72%,rgba(20,5,9,0.80)_100%)]" />

  {/* GOLD AMBIENT GLOW */}

  <div className="pointer-events-none absolute -left-40 -bottom-45 h-105 w-105 rounded-full bg-[rgba(214,173,69,0.10)] blur-[80px]" />

  <div className="pointer-events-none absolute right-[18%] -top-30 h-80 w-80 rounded-full bg-[rgba(220,35,55,0.10)] blur-[80px]" />


  {/* GOLD CURVE */}

  <div className="pointer-events-none absolute -bottom-28.75 left-[-5%] h-45 w-[75%] rotate-[7deg] rounded-[50%] border-t border-[rgba(214,173,69,0.55)] shadow-[0_-5px_25px_rgba(214,173,69,0.10)]" />


  {/* CONTENT */}

  <div className="relative z-10 mx-auto grid w-[min(1180px,calc(100%-48px))] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] max-[700px]:w-[min(calc(100%-28px),620px)]">


    {/* =================================================
        LEFT — EMERGENCY SERVICES
    ================================================= */}

    <motion.div
      className="grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[600px]:gap-2.5"
      initial={{
        opacity: 0,
        x: -45,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: false,
        amount: 0.25,
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
    >


      {/* AMBULANCE */}

      <motion.div
        className="group relative flex h-32 flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[rgba(237,207,121,0.25)] bg-[rgba(255,255,255,0.055)] backdrop-blur-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.20),inset_0_1px_0_rgba(255,255,255,0.10)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(237,207,121,0.60)] hover:bg-[rgba(255,255,255,0.09)] max-[900px]:h-30 max-[600px]:h-28"
        whileHover={{ scale: 1.02 }}
      >

        <div className="absolute left-1/2 top-0 h-px w-[65%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#edcf79,transparent)] opacity-70" />

        <div className="mb-2.5 grid h-12 w-12 place-items-center rounded-full border border-[rgba(237,207,121,0.55)] bg-[radial-gradient(circle,rgba(220,35,55,0.35),rgba(100,10,25,0.25))] text-white shadow-[0_0_28px_rgba(220,35,55,0.18),inset_0_0_20px_rgba(214,173,69,0.08)] max-[600px]:h-11 max-[600px]:w-11 max-[600px]:mb-2">

          <Ambulance
            size={22}
            strokeWidth={1.6}
            className="text-[#fff8e5] max-[600px]:h-6 max-[600px]:w-6"
          />

        </div>

        <span className="relative text-[11px] font-semibold tracking-wide text-white max-[600px]:text-[10px]">
          Ambulance
        </span>

      </motion.div>


      {/* ICU */}

      <motion.div
        className="group relative flex h-32 flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[rgba(237,207,121,0.25)] bg-[rgba(255,255,255,0.055)] backdrop-blur-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.20),inset_0_1px_0_rgba(255,255,255,0.10)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(237,207,121,0.60)] hover:bg-[rgba(255,255,255,0.09)] max-[900px]:h-30 max-[600px]:h-28"
        whileHover={{ scale: 1.02 }}
      >

        <div className="absolute left-1/2 top-0 h-px w-[65%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#edcf79,transparent)] opacity-70" />

        <div className="mb-2.5 grid h-12 w-12 place-items-center rounded-full border border-[rgba(237,207,121,0.55)] bg-[radial-gradient(circle,rgba(220,35,55,0.35),rgba(100,10,25,0.25))] text-white shadow-[0_0_28px_rgba(220,35,55,0.18),inset_0_0_20px_rgba(214,173,69,0.08)] max-[600px]:h-11 max-[600px]:w-11 max-[600px]:mb-2">

          <Activity
            size={22}
            strokeWidth={1.6}
            className="text-[#fff8e5] max-[600px]:h-6 max-[600px]:w-6"
          />

        </div>

        <span className="relative text-[11px] font-semibold tracking-wide text-white max-[600px]:text-[10px]">
          ICU
        </span>

      </motion.div>


      {/* EMERGENCY */}

      <motion.div
        className="group relative flex h-32 flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[rgba(237,207,121,0.25)] bg-[rgba(255,255,255,0.055)] backdrop-blur-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.20),inset_0_1px_0_rgba(255,255,255,0.10)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(237,207,121,0.60)] hover:bg-[rgba(255,255,255,0.09)] max-[900px]:h-30 max-[600px]:h-28"
        whileHover={{ scale: 1.02 }}
      >

        <div className="absolute left-1/2 top-0 h-px w-[65%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#edcf79,transparent)] opacity-70" />

        <div className="mb-2.5 grid h-12 w-12 place-items-center rounded-full border border-[rgba(237,207,121,0.55)] bg-[radial-gradient(circle,rgba(220,35,55,0.35),rgba(100,10,25,0.25))] text-white shadow-[0_0_28px_rgba(220,35,55,0.18),inset_0_0_20px_rgba(214,173,69,0.08)] max-[600px]:h-11 max-[600px]:w-11 max-[600px]:mb-2">

          <Siren
            size={22}
            strokeWidth={1.6}
            className="text-[#fff8e5] max-[600px]:h-6 max-[600px]:w-6"
          />

        </div>

        <span className="relative text-[11px] font-semibold tracking-wide text-white max-[600px]:text-[10px]">
          Emergency
        </span>

      </motion.div>


      {/* ON-CALL */}

      <motion.div
        className="group relative flex h-32 flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[rgba(237,207,121,0.25)] bg-[rgba(255,255,255,0.055)] backdrop-blur-[18px] shadow-[0_18px_40px_rgba(0,0,0,0.20),inset_0_1px_0_rgba(255,255,255,0.10)] transition duration-300 hover:-translate-y-1.5 hover:border-[rgba(237,207,121,0.60)] hover:bg-[rgba(255,255,255,0.09)] max-[900px]:h-30 max-[600px]:h-28"
        whileHover={{ scale: 1.02 }}
      >

        <div className="absolute left-1/2 top-0 h-px w-[65%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,#edcf79,transparent)] opacity-70" />

        <div className="mb-2.5 grid h-12 w-12 place-items-center rounded-full border border-[rgba(237,207,121,0.55)] bg-[radial-gradient(circle,rgba(220,35,55,0.35),rgba(100,10,25,0.25))] text-white shadow-[0_0_28px_rgba(220,35,55,0.18),inset_0_0_20px_rgba(214,173,69,0.08)] max-[600px]:h-11 max-[600px]:w-11 max-[600px]:mb-2">

          <Stethoscope
            size={22}
            strokeWidth={1.6}
            className="text-[#fff8e5] max-[600px]:h-6 max-[600px]:w-6"
          />

        </div>

        <span className="relative text-[11px] font-semibold tracking-wide text-white max-[600px]:text-[10px]">
          On-Call
        </span>

      </motion.div>

    </motion.div>


    {/* =================================================
        RIGHT — EMERGENCY CONTENT
    ================================================= */}

    <motion.div
      className="relative lg:pl-4"
      initial={{
        opacity: 0,
        x: 45,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: false,
        amount: 0.25,
      }}
      transition={{
        duration: 0.8,
        delay: 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >

      {/* SMALL HEADING */}

      <div className="mb-2 flex items-center gap-3">

        <span className="h-px w-8 bg-[#edcf79]" />

        <span className="text-[9px] font-extrabold tracking-[3.5px] text-[#edcf79]">
          EMERGENCY CARE
        </span>

      </div>


      {/* 24/7 */}

      <h2 className="m-0 flex items-baseline gap-3 whitespace-nowrap leading-none max-[700px]:flex-wrap max-[700px]:gap-2">

        <span className="bg-[linear-gradient(180deg,#fff1bd_0%,#edcf79_35%,#c58e22_100%)] bg-clip-text text-[clamp(42px,4vw,56px)] font-black tracking-[-2px] text-transparent">
          24/7
        </span>

        <span className="text-[clamp(24px,2.5vw,34px)] font-medium leading-none tracking-[-1px] text-white">
          Emergency Support
        </span>

      </h2>


      {/* TAGLINE */}

      <p className="mt-4 text-[13px] leading-normal text-white/65">
        Quick response. Advanced care.
      </p>


      {/* CALL BUTTON */}

      <a
        href="tel:+917047334733"
        className="group mt-5 flex w-fit items-center gap-3 rounded-full border border-[rgba(255,120,130,0.65)] bg-[linear-gradient(90deg,#b9162e,#ee2945)] py-1.25 pl-1.25 pr-3.5 text-white shadow-[0_12px_35px_rgba(220,35,55,0.30),0_0_25px_rgba(220,35,55,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(220,35,55,0.42)]"
      >

        <span className="grid h-8.5 w-8.5 place-items-center rounded-full bg-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">

          <Phone
            size={15}
            strokeWidth={2}
          />

        </span>

        <span className="text-[10px] font-extrabold tracking-wide">
          +91 7047334733
        </span>

        <ArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />

      </a>


      {/* LOCATION */}

      <div className="mt-4 flex items-center gap-2 text-[11px] text-white/60">

        <MapPin
          size={14}
          className="shrink-0 text-[#edcf79]"
        />

        <span>
          Wright Town, Jabalpur • 482002
        </span>

      </div>

    </motion.div>

  </div>

</section>

<Footer />

  {/* =================================================
      FLOATING EMERGENCY
  ================================================= */}

  <motion.a
    href="tel:+919575300267"
    className="fixed bottom-5 right-5 z-999 flex min-h-11.5 items-center gap-2 border border-[#d6ad45] bg-[#d6ad45] px-3.75 text-[10px] font-extrabold text-[#063b5c] shadow-[0_12px_35px_rgba(0,0,0,0.22)] max-[700px]:bottom-3 max-[700px]:right-3 max-[700px]:min-h-10.5 max-[700px]:px-3"
    animate={{
      scale: [1, 1.04, 1],
    }}
    transition={{
      duration: 1.8,
      repeat: Infinity,
    }}
  >
    <Ambulance size={19} />
    <span>Emergency</span>
  </motion.a>

    </main>
  );
}
