import profilePhoto from "../assets/pratik.png";
import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import StickyTitle from "./components/StickyTitle";
import { useTheme } from "./context/ThemeContext";
import { useStats } from "./context/StatsContext";

// Profile card in place of the previous owner's personal portrait
function ProfileCard({  }) {
  

  return (
    <div
      className="w-full max-w-[400px] aspect-[4/5] bg-input-bg/50 backdrop-blur-md border border-primary/10 rounded-2xl p-4 shadow-md select-none hover:scale-[1.02] transition-all duration-300 overflow-hidden flex justify-center items-center"
      data-hover-text="Engineering ideas into meaningful solutions."
    >
      <div className="w-full h-full rounded-xl border border-primary/10 flex justify-center items-center relative overflow-hidden">
       <img
          src={profilePhoto}
          alt="Pratik Kumar"
          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>
    </div>
  );
}

// Count Up Animation Component
function Counter({ value, suffix = "", duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const ref = useRef(null);

  useEffect(() => {
    const start = countRef.current;
    const end = Number(value) || 0;

    if (start === end) return;

    const totalMilliseconds = duration * 1000;
    const startTime = performance.now();
    let animationFrameId;

    const updateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;

      if (elapsedTime >= totalMilliseconds) {
        countRef.current = end;
        setCount(end);
        return;
      }

      const progress = elapsedTime / totalMilliseconds;
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(
        easeProgress * (end - start) + start
      );

      countRef.current = currentCount;
      setCount(currentCount);
      animationFrameId = requestAnimationFrame(updateCount);
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const { theme } = useTheme();

  const contentRef = useRef(null);
  const { githubStats, leetcodeData } = useStats();

  // Use actual fetched statistics; don't display invented fallback numbers
  const githubContributions =
    githubStats?.contributions > 0
      ? Math.floor(githubStats.contributions / 10) * 10
      : 0;

  const leetcodeSolved =
    leetcodeData?.totalSolved > 0
      ? leetcodeData.totalSolved
      : 0;

  const stats = [
    {
      value: 3,
      suffix: "+",
      label: "Projects Built",
      hoverText: "Building projects through practical problem solving.",
    },
    {
      value: githubContributions,
      suffix: "+",
      label: "GitHub Contributions",
      hoverText: "Consistent learning and development through code.",
    },
    {
      value: leetcodeSolved,
      suffix: "+",
      label: "LeetCode Solved",
      hoverText: "Practising data structures and algorithms.",
    },
    {
      value: 1,
      suffix: "",
      label: "Hackathon Runner-up",
      hoverText: "Second runner-up at UPES CSA Hackathon 4.0.",
    },
  ];

  return (
    <section
      id="about"
      className="flex flex-col justify-center items-center py-24 px-5 text-center relative bg-bg"
    >
      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        About Me
      </StickyTitle>

      <div
        ref={contentRef}
        className="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch text-left px-4 mt-16"
      >
        {/* Left Column: Personal Profile Card */}
        <motion.div
          className="md:col-span-5 flex justify-center items-center w-full"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        >
          <ProfileCard theme={theme} />
        </motion.div>

        {/* Right Column: Bio & Counter Stats */}
        <motion.div
          className="md:col-span-7 flex flex-col justify-start md:justify-between gap-6 md:gap-0 w-full py-1 md:h-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            type: "spring",
            stiffness: 50,
            damping: 20,
            delay: 0.1
          }}
        >
          {/* Bio Paragraph */}
          <div className="flex flex-col gap-4">
            <p className="font-space text-lg text-primary font-semibold">
              B.Tech Civil Engineering Student @ IIT Patna
            </p>

            <p className="font-space text-[0.95rem] leading-[1.7] text-muted-text">
              I am a Civil Engineering undergraduate at IIT Patna with a strong
              interest in software development, problem solving and emerging
              technologies. I enjoy exploring how engineering concepts and
              technology can come together to solve real-world problems.
            </p>

            <p className="font-space text-[0.95rem] leading-[1.7] text-muted-text">
              My technical interests include C++, Python, Data Structures and
              Algorithms, full-stack web development using the MERN stack,
              and AI/ML. I enjoy building practical applications, learning
              new technologies and continuously improving my development
              skills through hands-on projects.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-input-bg/50 backdrop-blur-md border border-primary/10 border-l-4 border-l-neutral-500 rounded-2xl p-4 shadow-md hover:border-l-accent transition-all duration-300 about-card"
                data-hover-text={stat.hoverText}
              >
                <div className="text-primary text-3xl font-bold font-syne mb-1.5">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-muted-text text-[0.7rem] sm:text-[0.75rem] uppercase tracking-wider font-space font-medium leading-none">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


