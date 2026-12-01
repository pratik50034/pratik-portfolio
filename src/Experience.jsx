
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Trophy,
  Database,
  CalendarDays,
} from "lucide-react";

import StickyTitle from "./components/StickyTitle";

const experiences = [
  {
    type: "INTERNSHIP",
    title: "Frontend Developer Intern",
    organization: "JUDIX India Pvt. Ltd.",
    duration: "June 2025 – August 2025",
    icon: BriefcaseBusiness,
    hoverText: "My frontend development internship at JUDIX India.",
    description:
      "Worked as a Frontend Developer Intern, contributing to responsive and production-ready user interfaces.",
    points: [
      "Developed responsive UI components using React.",
      "Built reusable components and interactive forms.",
      "Worked on API integration and frontend state management.",
      "Collaborated with backend developers to improve application functionality and user experience.",
    ],
    tags: ["React.js", "JavaScript", "HTML", "CSS", "API Integration"],
  },
  {
    type: "ACHIEVEMENT",
    title: "2nd Runner-up – UPES CSA Hackathon 4.0",
    organization: "UPES | Team Leader",
    duration: "February 2025",
    icon: Trophy,
    hoverText: "Our team's second-place finish among 164 participating teams.",
    description:
      "Led a team of four members and secured second position among 164 participating teams.",
    points: [
      "Led the development of a MERN-stack Disaster Management Portal.",
      "Built a disaster visualization system using interactive heat maps.",
      "Contributed to backend architecture, database design, and API development.",
      "Designed MongoDB schemas and implemented Node.js/Express APIs.",
    ],
    tags: ["MERN Stack", "Team Leadership", "Hackathon"],
  },
  
];

function ExperienceCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      whileHover={{ y: -5, scale: 1.01 }}
      className="relative w-full bg-input-bg/50 backdrop-blur-md border border-primary/10 rounded-2xl shadow-md text-left p-5 md:p-8 transition-all duration-300"
      data-hover-text={item.hoverText}
    >
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">

        <div className="flex items-start gap-4">

          <div className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center bg-primary/10 text-primary border border-primary/10">
            <Icon size={24} />
          </div>

          <div>
            <span className="text-xs tracking-[0.18em] font-semibold text-primary">
              {item.type}
            </span>

            <h3 className="font-syne font-medium text-[1.1rem] md:text-[1.3rem] mt-1 text-light-text">
              {item.title}
            </h3>

            <p className="text-sm mt-1 text-muted-text">
              {item.organization}
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2 text-sm text-muted-text sm:mt-1 shrink-0">
          <CalendarDays size={15} />
          <span>{item.duration}</span>
        </div>

      </div>

      {/* Description */}
      <p className="text-sm md:text-base leading-relaxed text-muted-text mb-5">
        {item.description}
      </p>

      {/* Contributions */}
      <ul className="space-y-3 mb-6">
        {item.points.map((point, pointIndex) => (
          <li key={pointIndex} className="flex items-start gap-3">

            <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-primary" />

            <span className="text-sm leading-relaxed text-light-text">
              {point}
            </span>

          </li>
        ))}
      </ul>

      {/* Technology Tags */}
      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary font-space"
          >
            {tag}
          </span>
        ))}
      </div>

    </motion.article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      data-section="experience"
      className="flex flex-col justify-center items-center pt-[120px] pb-10 px-5 relative text-center"
    >

      {/* Sticky Section Heading */}
      <StickyTitle className="text-muted-text mb-8 font-bebas tracking-tighter text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        Experience & Achievements
      </StickyTitle>

      {/* Section Introduction */}
      <p className="font-space text-muted-text text-sm md:text-base max-w-xl mb-6">
        Every opportunity, challenge and collaboration has contributed
        to my growth as a developer and problem solver.
      </p>

      {/* Experience Cards */}
      <div className="flex flex-col gap-8 w-full max-w-[1024px] mx-auto mt-10">

        {experiences.map((item, index) => (
          <ExperienceCard
            key={item.title}
            item={item}
            index={index}
          />
        ))}

      </div>

      {/* Closing Statement */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-space text-sm md:text-base text-muted-text mt-12"
      >
        Always learning, building, and looking for opportunities to
        create meaningful technology.
      </motion.p>

    </section>
  );
}
