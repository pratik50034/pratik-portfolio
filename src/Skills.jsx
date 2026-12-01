
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import StickyTitle from "./components/StickyTitle";

export default function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      index: "01",
      tagline: "Syntax & Logic",
      gridClass: "md:col-span-5",
      skillsGridClass: "grid-cols-2",
      skills: [
        {
          name: "C++",
          img: "https://cdn.simpleicons.org/cplusplus/00599C",
        },
        {
          name: "C",
          img: "https://cdn.simpleicons.org/c/ A8B9CC".replace(" ", ""),
        },
        {
          name: "Python",
          img: "https://cdn.simpleicons.org/python/3776AB",
        },
        {
          name: "JavaScript",
          img: "https://cdn.simpleicons.org/javascript/F7DF1E",
        },
        {
          name: "SQL",
          img: "https://cdn.simpleicons.org/mysql/4479A1",
        },
      ],
    },
    {
      title: "Frontend Development",
      index: "02",
      tagline: "Interfaces & UX",
      gridClass: "md:col-span-7",
      skillsGridClass: "grid-cols-2 sm:grid-cols-3",
      skills: [
        {
          name: "HTML5",
          img: "https://cdn.simpleicons.org/html5/E34F26",
        },
        {
          name: "CSS3",
          img: "https://cdn.simpleicons.org/css/1572B6",
        },
        {
          name: "JavaScript",
          img: "https://cdn.simpleicons.org/javascript/F7DF1E",
        },
        {
          name: "React.js",
          img: "https://cdn.simpleicons.org/react/61DAFB",
        },
        {
          name: "Tailwind CSS",
          img: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
        },
        {
          name: "Redux Toolkit",
          img: "https://cdn.simpleicons.org/redux/764ABC",
        },
      ],
    },
    {
      title: "Backend & Databases",
      index: "03",
      tagline: "APIs & Architecture",
      gridClass: "md:col-span-7",
      skillsGridClass: "grid-cols-2 sm:grid-cols-3",
      skills: [
        {
          name: "Node.js",
          img: "https://cdn.simpleicons.org/nodedotjs/339933",
        },
        {
          name: "Express.js",
          img: "https://cdn.simpleicons.org/express/ffffff",
        },
        {
          name: "MongoDB",
          img: "https://cdn.simpleicons.org/mongodb/47A248",
        },
        {
          name: "MySQL",
          img: "https://cdn.simpleicons.org/mysql/4479A1",
        },
        {
          name: "REST APIs",
          img: "https://cdn.simpleicons.org/postman/FF6C37",
        },
      ],
    },
    {
      title: "Tools & Technologies",
      index: "04",
      tagline: "Workflows & Infrastructure",
      gridClass: "md:col-span-5",
      skillsGridClass: "grid-cols-2",
      skills: [
        {
          name: "Git",
          img: "https://cdn.simpleicons.org/git/F05032",
        },
        {
          name: "GitHub",
          img: "https://cdn.simpleicons.org/github/181717",
        },
        {
          name: "Postman",
          img: "https://cdn.simpleicons.org/postman/FF6C37",
        },
       
        {
          name: "AI / ML",
          img: "https://cdn.simpleicons.org/tensorflow/FF6F00",
        },
      ],
    },
  ];

  const getSkillHoverText = (name) => {
    const descriptions = {
      "C++": "C++: developing problem-solving skills through DSA and competitive programming.",
      "C": "C: understanding programming fundamentals and memory concepts.",
      "Python": "Python: exploring programming, automation and data-driven applications.",
      "JavaScript": "JavaScript: building interactive and dynamic web applications.",
      "SQL": "SQL: querying and managing structured relational data.",
      "HTML5": "HTML: structuring modern web experiences.",
      "CSS3": "CSS: designing responsive and engaging interfaces.",
      "React.js": "React: building reusable component-based user interfaces.",
      "Tailwind CSS": "Tailwind CSS: creating responsive designs with utility-first styling.",
      "Redux Toolkit": "Redux Toolkit: managing application state efficiently.",
      "Node.js": "Node.js: running JavaScript on the server side.",
      "Express.js": "Express: creating backend routes and REST APIs.",
      "MongoDB": "MongoDB: working with flexible document-based databases.",
      "MySQL": "MySQL: managing relational databases and structured information.",
      "REST APIs": "REST APIs: connecting frontend applications with backend services.",
      "Git": "Git: version control and collaborative development.",
      "GitHub": "GitHub: managing repositories and collaborating on projects.",
      "Postman": "Postman: testing and debugging APIs.",
      "VS Code": "VS Code: my development environment.",
      "AI / ML": "AI/ML: exploring intelligent systems and machine learning."
    };

    return descriptions[name] || `Exploring ${name}.`;
  };

  return (
    <section
      id="skills"
      className="flex flex-col justify-center items-center py-20 px-5 text-center relative"
    >
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-[10s]" />

      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        Skills & Expertise
      </StickyTitle>

      <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 text-left px-4 mt-16">
        {categories.map((category, idx) => (
          <SkillCategory
            key={category.title}
            category={category}
            idx={idx}
            getSkillHoverText={getSkillHoverText}
          />
        ))}
      </div>
    </section>
  );
}

function SkillCategory({ category, idx, getSkillHoverText }) {
  const categoryRef = useRef(null);

  const isCategoryInView = useInView(categoryRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <motion.div
      ref={categoryRef}
      initial={{ opacity: 0, y: 40 }}
      animate={
        isCategoryInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 40 }
      }
      transition={{
        type: "spring",
        stiffness: 50,
        damping: 20,
        delay: idx * 0.1,
      }}
      className={`flex flex-col bg-input-bg/50 border border-primary/10 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-md transition-all duration-500 hover:border-primary/20 relative overflow-hidden group/card ${category.gridClass}`}
    >
      {/* Category Header */}
      <div className="flex flex-col gap-1 border-b border-primary/10 pb-4 mb-6">
        <div className="flex gap-3 items-center">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>

          <h3 className="text-primary font-syne font-bold text-xl md:text-2xl mt-1 tracking-tight">
            {category.title}
          </h3>
        </div>
      </div>

      {/* Skills Grid */}
      <div className={`grid gap-3.5 w-full ${category.skillsGridClass}`}>
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="group/skill flex items-center gap-3 bg-bg/50 dark:bg-input-bg/40 border border-primary/10 dark:border-primary/5 rounded-xl px-4 py-2.5 sm:py-3 shadow-xs select-none w-full"
            data-hover-text={getSkillHoverText(skill.name)}
          >
            <div className="w-5 h-5 flex items-center justify-center relative flex-shrink-0">
              <img
                src={skill.img}
                alt={skill.name}
                className="w-5 h-5 object-contain transition-all duration-300 !filter-none"
                loading="lazy"
              />
            </div>

            <span className="text-primary font-space font-medium text-sm truncate">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}




