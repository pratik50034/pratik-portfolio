
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import StickyTitle from "./components/StickyTitle";
import { MapPin, Download, GraduationCap } from "lucide-react";

import iitPatnaImg from "../assets/iit_patna.jpg";
import davGandhinagarImg from "../assets/dav_gandhinagar.jpg";
import davBarkakanaImg from "../assets/dav_barkakana.jpg";

export default function Journey() {
  const journeyData = [
    {
      title: "Indian Institute of Technology, Patna",
      details: [
        "B.Tech in Civil Engineering",
        "(2024 - 2028)",
        "Undergraduate | 3rd Year",
      ],
      grade: ["CGPA - 7.78"],
      hoverText: "Currently pursuing Civil Engineering at IIT Patna.",
      image: iitPatnaImg,
      locationUrl: "https://maps.google.com/?q=IIT+Patna",
    },
    {
      title: "D.A.V. Public School, C.C.L. GandhiNagar",
      details: [
        "Intermediate - Physics, Chemistry & Mathematics",
        "(2022 - 2024)",
      ],
      grade: ["Percentage - 93%"],
      hoverText: "Completed my higher secondary education here.",
      image: davGandhinagarImg,
      locationUrl: "https://maps.google.com/?q=DAV+Public+School+CCL+Gandhinagar+Ranchi",
    },
    {
      title: "D.A.V. Public School, N.T.S. Barkakana",
      details: [
        "Secondary School Certification",
        "(Completed in 2022)",
      ],
      grade: ["Percentage - 94.8%"],
      hoverText: "My school journey started here!",
      image: davBarkakanaImg,
      locationUrl: "https://maps.google.com/?q=DAV+Public+School+NTS+Barkakana",
    },
  ];

  const [hasAnimated, setHasAnimated] = useState(false);
  const [isDriving, setIsDriving] = useState(false);

  const timelineRef = useRef(null);

  const timelineInView = useInView(timelineRef, {
    once: true,
    amount: 0.1,
  });

  useEffect(() => {
    if (timelineInView) {
      setHasAnimated(true);
      setIsDriving(true);

      const timer = setTimeout(() => {
        setIsDriving(false);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [timelineInView]);

  return (
    <section
      id="journey"
      className="flex flex-col justify-center items-center pt-[120px] pb-10 px-5 relative text-center"
    >
      <StickyTitle className="text-muted-text mb-8 font-bebas tracking-tighter text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        My Journey
      </StickyTitle>

      <p className="font-space text-muted-text text-sm md:text-base max-w-xl mb-6">
        Every step, every classroom and every experience has shaped my journey.
      </p>

      {/* Resume Download Button */}
      <a
        href="/resume.pdf"
        download="Pratik_Kumar_Resume.pdf"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-bg font-space font-semibold text-sm hover:scale-105 transition-transform duration-300 shadow-md"
      >
        <Download size={17} />
        Download Resume
      </a>

      <div
        ref={timelineRef}
        className="relative flex flex-col gap-[40px] md:gap-[60px] w-full max-w-[1024px] mx-auto mt-16 before:content-[''] before:absolute before:left-[14px] md:before:left-1/2 before:-translate-x-1/2 before:top-0 before:bottom-0 before:w-4 before:bg-neutral-200 dark:before:bg-neutral-800 before:border before:border-primary/10 before:rounded-full after:content-[''] after:absolute after:left-[14px] md:after:left-1/2 after:-translate-x-1/2 after:top-0 after:bottom-0 after:w-0 after:border-l-[2px] after:border-dashed after:border-neutral-400 dark:after:border-neutral-600 after:opacity-80"
      >
        {/* Animated Space Rover */}
        <motion.div
          className="absolute left-[14px] md:left-1/2 z-20 pointer-events-none"
          initial={{ top: "100%" }}
          animate={hasAnimated ? { top: "24px" } : { top: "100%" }}
          transition={{
            duration: 2.5,
            ease: "easeInOut",
          }}
          style={{
            x: "-50%",
            y: "-50%",
          }}
        >
          <svg
            width="28"
            height="36"
            viewBox="0 0 32 40"
            className={`text-primary fill-bg ${isDriving ? "animate-rover" : ""}`}
            style={{ overflow: "visible" }}
          >
            <rect x="1" y="6" width="4" height="8" rx="1.5" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1" />
            <rect x="27" y="6" width="4" height="8" rx="1.5" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1" />
            <rect x="1" y="26" width="4" height="8" rx="1.5" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1" />
            <rect x="27" y="26" width="4" height="8" rx="1.5" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1" />

            <line x1="5" y1="10" x2="27" y2="10" stroke="var(--bg)" strokeWidth="2" />
            <line x1="5" y1="30" x2="27" y2="30" stroke="var(--bg)" strokeWidth="2" />

            <rect x="5" y="4" width="22" height="32" rx="4" fill="var(--primary)" stroke="var(--bg)" strokeWidth="2" />

            <rect x="9" y="10" width="14" height="12" rx="2" fill="var(--bg)" stroke="var(--primary)" strokeWidth="1" />
            <rect x="10" y="12" width="12" height="8" rx="1" fill="none" stroke="var(--primary)" strokeWidth="1.5" />

            <circle cx="16" cy="16" r="3" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1.5" />
            <rect x="14" y="15" width="4" height="2" rx="0.5" fill="var(--bg)" />

            <rect x="8" y="32" width="16" height="3" rx="1" fill="var(--primary)" stroke="var(--bg)" strokeWidth="1" />

            <line x1="22" y1="8" x2="24" y2="5" stroke="var(--bg)" strokeWidth="1.5" />
            <circle cx="24" cy="5" r="1" fill="var(--bg)" />
          </svg>
        </motion.div>

        {/* Education Timeline */}
        {journeyData.map((journey, index) => (
          <JourneyCard
            key={journey.title}
            journey={journey}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

function JourneyCard({ journey, index }) {
  const cardRef = useRef(null);

  const isCardInView = useInView(cardRef, {
    once: true,
    margin: "-30% 0px",
  });

  const isActive = journey.details.some((detail) =>
    detail.toLowerCase().includes("undergraduate")
  );

  return (
    <div className="relative w-full">
      {/* Timeline Marker */}
      <div className="absolute left-[14px] md:left-1/2 -translate-x-1/2 -translate-y-1/2 top-[24px] z-10 flex items-center justify-center w-8 h-8">
        {index === 0 ? (
          <GraduationCap size={24} className="text-primary fill-bg" />
        ) : (
          <MapPin size={22} className="text-primary fill-bg" />
        )}

        {isActive && (
          <span className="absolute w-6 h-6 rounded-full bg-primary opacity-40 animate-ping" />
        )}
      </div>

      <motion.div
        ref={cardRef}
        className={`journey-card relative w-[calc(100%-20px)] md:w-[49%] bg-input-bg/50 backdrop-blur-md border border-primary/10 rounded-2xl shadow-md text-left p-[15px] md:p-5 ml-[24px] ${
          index % 2 === 0
            ? "md:ml-0 md:self-start"
            : "md:ml-auto md:self-end"
        }`}
        initial={{
          opacity: 0,
          x: index % 2 === 0 ? -100 : 100,
        }}
        animate={
          isCardInView
            ? { opacity: 1, x: 0 }
            : { opacity: 0, x: index % 2 === 0 ? -100 : 100 }
        }
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
          opacity: { duration: 0.8 },
        }}
        whileHover={{ scale: 1.02 }}
        data-hover-text={journey.hoverText}
      >
        {/* School / College Image */}
        <a
          href={journey.locationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-5 overflow-hidden rounded-xl border border-primary/10 group/img relative aspect-[16/9] w-full"
        >
          <img
            src={journey.image}
            alt={journey.title}
            className="w-full h-full object-cover brightness-90 contrast-[1.05] transition-all duration-500 ease-out group-hover/img:scale-105 group-hover/img:brightness-100"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-primary/0 group-hover/img:bg-primary/5 transition-colors duration-500" />
        </a>

        <h3 className="font-syne font-medium text-[1.1rem] md:text-[1.25rem] xl:text-[1.2rem] mb-[15px] md:mb-6">
          {journey.title}
        </h3>

        {journey.details.map((line, i) => (
          <p
            className="text-[#8f8b8bff] text-[0.8rem] md:text-[0.9rem] leading-[1.5]"
            key={i}
          >
            {line}
          </p>
        ))}

        {journey.grade.map((line, i) => (
          <div className="mt-4 flex" key={i}>
            <span className="bg-primary/10 text-primary border border-primary/20 text-[0.75rem] md:text-[0.8rem] font-space font-medium px-3 py-1 rounded-full shadow-xs">
              {line}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
