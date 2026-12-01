
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import StickyTitle from "./components/StickyTitle";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCards,
  EffectCoverflow,
  Pagination,
  Navigation,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Project screenshots
import campusImage from "../assets/campus-connect.png";
import revenueImage from "../assets/revenue-dashboard.png";
import disasterImage from "../assets/disaster-portal.png";
import amazonImage from "../assets/amazon-clone.png";
import civilImage from "../assets/civil-department.png";

const GITHUB_USERNAME = "pratik50034";

// Custom project information and images
const PROJECT_DETAILS = {
  "campus-connect": {
    title: "Campus Connect",
    category: "MERN Stack",
    image: campusImage,
    desc: "A full-stack campus social networking platform that enables students to connect, interact, share updates and build a collaborative college community.",
  },

  "revenue-analytics-dashboard": {
    title: "Revenue Analytics Dashboard",
    category: "Web Development",
    image: revenueImage,
    desc: "An interactive analytics dashboard designed to visualize revenue data, track business performance and present meaningful insights through data-driven interfaces.",
  },

  "Disaster-Management-Portal": {
    title: "Disaster Management Portal",
    category: "MERN Stack",
    image: disasterImage,
    desc: "A disaster management platform developed during UPES CSA Hackathon 4.0, working with cyclone and other disaster-related datasets to support information management and verification.",
  },

  "Amazon-clone": {
    title: "Amazon Clone",
    category: "Frontend Development",
    image: amazonImage,
    desc: "An e-commerce website clone created to practise frontend development and responsive web design.",
  },

  "CIvil-dept-clone-website": {
    title: "Civil Department Website",
    category: "Web Development",
    image: civilImage,
    desc: "A website clone focused on presenting Civil Engineering department information through a structured web interface.",
  },

  // "Project-": {
  //   title: "Project",
  //   category: "Web Development",
  //   desc: "An additional development project. Explore the GitHub repository to see its implementation.",
  // },
};

const formatRepoName = (name) =>
  name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

function ProjectVisual({ project, mobile = false }) {
  return (
    <div
      className={`overflow-hidden rounded-xl w-full ${
        mobile ? "h-44" : "h-48"
      } shrink-0 relative bg-bg border border-primary/10 flex items-center justify-center`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/proj:scale-105"
        />
      ) : (
        <div className="text-center p-5">
          <span className="text-5xl font-caitog text-[#898989]">
            {project.title
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 3)}
          </span>

          <p className="mt-4 text-xs uppercase tracking-widest text-muted-text">
            {project.category}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);

  const isContainerInView = useInView(containerRef, {
    once: true,
    amount: 0.1,
  });

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  // Fetch public GitHub repositories
  useEffect(() => {
    let cancelled = false;

    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&type=owner`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 403
              ? "GitHub API rate limit reached. Please try again later."
              : `Unable to fetch GitHub repositories (${response.status}).`
          );
        }

        const repositories = await response.json();

       // Exclude forked repositories and the unwanted generic Project repository
const ownRepositories = repositories.filter(
  (repo) =>
    !repo.fork &&
    repo.name.toLowerCase() !== "project-" &&
    repo.name.toLowerCase() !== "project"
);

        const formattedProjects = ownRepositories.map((repo) => {
          const customDetails = PROJECT_DETAILS[repo.name] || {};

          return {
            id: repo.id,
            title: customDetails.title || formatRepoName(repo.name),
            category:
              customDetails.category ||
              repo.language ||
              "Software Development",
            image: customDetails.image || null,
            desc:
              customDetails.desc ||
              repo.description ||
              "Explore this project and its implementation on GitHub.",
            link: repo.html_url,
            stars: repo.stargazers_count,
          };
        });

        if (!cancelled) {
          setProjects(formattedProjects);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <section
      id="projects"
      className="flex flex-col justify-center items-center py-30 px-5 relative text-center bg-bg"
    >
      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        Featured Projects
      </StickyTitle>

      <motion.div
        ref={containerRef}
        className="w-full mt-12 relative overflow-visible"
        initial={{ opacity: 0, y: 50 }}
        animate={
          isContainerInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 50 }
        }
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
          delay: 0.15,
        }}
      >
        {/* Loading */}
        {loading && (
          <div className="py-20 text-muted-text font-space">
            Loading your GitHub projects...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="py-16 flex flex-col items-center gap-4">
            <p className="text-muted-text font-space">{error}</p>

            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline font-space"
            >
              Visit GitHub Profile ↗
            </a>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && projects.length === 0 && (
          <p className="py-16 text-muted-text font-space">
            No public repositories found.
          </p>
        )}

        {/* Desktop coverflow */}
        {!loading && !error && projects.length > 0 && !isMobile && (
          <div className="w-full max-w-6xl mx-auto px-5 overflow-visible">
            <Swiper
              key="desktop-projects"
              effect="coverflow"
              grabCursor={true}
              centeredSlides={true}
              slidesPerView="auto"
              loop={projects.length > 2}
              watchSlidesProgress={true}
              navigation={true}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              coverflowEffect={{
                rotate: 30,
                stretch: 0,
                depth: 120,
                modifier: 1.2,
                slideShadows: false,
              }}
              modules={[
                EffectCoverflow,
                Pagination,
                Navigation,
              ]}
              className="Carousal_003 !py-8"
              style={{
                "--swiper-navigation-color": "var(--text-primary)",
                "--swiper-pagination-color": "var(--text-primary)",
              }}
            >
              {projects.map((project) => (
                <SwiperSlide
                  key={project.id}
                  className="!w-[300px] sm:!w-[340px] md:!w-[370px] !h-auto flex justify-center rounded-2xl"
                >
                  {({ isActive }) => (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group/proj flex flex-col w-full h-full min-h-[390px] bg-input-bg/60 backdrop-blur-md border border-primary/10 rounded-2xl p-4 text-center no-underline transition-transform duration-300 hover:scale-[1.02] ${
                        isActive ? "shadow-lg" : "shadow-sm"
                      }`}
                    >
                      <ProjectVisual project={project} />

                      <h2 className="mt-5 text-xl font-syne font-bold shimmer-text">
                        {project.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-muted-text line-clamp-3">
                        {project.desc}
                      </p>

                      <div className="mt-auto pt-5 flex justify-between items-center">
                        <span className="text-xs text-muted-text">
                          {project.stars} ★
                        </span>

                        <span className="text-xs text-primary">
                          View on GitHub ↗
                        </span>
                      </div>
                    </a>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {/* Mobile cards */}
        {!loading && !error && projects.length > 0 && isMobile && (
          <div className="block w-full max-w-md px-5 mx-auto">
            <Swiper
              key="mobile-projects"
              effect="cards"
              grabCursor={true}
              loop={projects.length > 2}
              pagination={{
                clickable: true,
              }}
              modules={[EffectCards, Pagination]}
              className="Carousal_002 !py-6"
              style={{
                "--swiper-pagination-color": "var(--text-primary)",
              }}
            >
              {projects.map((project) => (
                <SwiperSlide
                  key={project.id}
                  className="!h-auto flex justify-center rounded-2xl"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/proj flex flex-col w-full min-h-[370px] bg-input-bg border border-primary/10 rounded-2xl p-4 transition-all duration-300 no-underline shadow-md project-card-3d"
                  >
                    <ProjectVisual project={project} mobile={true} />

                    <h2 className="mt-5 text-lg font-syne font-bold shimmer-text text-left">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-muted-text line-clamp-3 text-left">
                      {project.desc}
                    </p>

                    <div className="mt-auto pt-5 flex justify-between items-center">
                      <span className="text-xs text-muted-text">
                        {project.stars} ★
                      </span>

                      <span className="text-xs text-primary">
                        View on GitHub ↗
                      </span>
                    </div>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {/* All repositories link */}
        {!loading && !error && projects.length > 0 && (
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-12 text-sm font-space text-primary border-b border-primary/40 pb-1 hover:border-primary transition-all"
          >
            Explore All Repositories on GitHub ↗
          </a>
        )}
      </motion.div>
    </section>
  );
}
