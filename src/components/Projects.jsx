import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Eye, Globe, Layers3 } from "lucide-react";
import { ARCHIVE_PROJECTS, FLAGSHIP_PROJECTS } from "../data/portfolioData";
import { Tilt3DCard } from "./ui/Tilt3DCard";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { ProjectModal } from "./ui/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

const ARCHIVE_CATEGORIES = ["All", "Full-Stack", "Backend & PHP", "Frontend"];

function Projects() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const trackRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [archiveFilter, setArchiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const trigger = triggerRef.current;
        if (!track || !trigger) return;

        const getScrollDistance = () =>
          Math.max(track.scrollWidth - window.innerWidth, 0);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
            onUpdate: (self) => {
              setScrollProgress(self.progress);
              const idx = Math.min(
                FLAGSHIP_PROJECTS.length - 1,
                Math.round(self.progress * (FLAGSHIP_PROJECTS.length - 1))
              );
              setActiveSlide(idx);
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredArchive =
    archiveFilter === "All"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === archiveFilter);

  const formatDisplayUrl = (url) => {
    try {
      const u = new URL(url);
      if (u.hostname.startsWith("xn--")) return "نورالمملكة.com/en";
      return `${u.hostname}${u.pathname === "/" ? "" : u.pathname}`;
    } catch {
      return url;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-x-clip"
    >
      {/* Section Intro */}
      <div className="maxWidth px-[5%] mb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              04 // Flagship Showcase
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Featured{" "}
              <span className="text-gradient-editorial">Production Work.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-sky-600 dark:text-sky-300">
              <Layers3 className="h-3.5 w-3.5" />
              Scroll to pan flagship projects →
            </span>
          </div>
        </motion.div>
      </div>

      {/* Pinned Horizontal Scroll Track (Desktop lg+) + Clean Stack on Mobile */}
      <div ref={triggerRef} className="relative lg:h-screen lg:flex lg:flex-col lg:justify-center">
        {/* Desktop Horizontal Progress HUD */}
        <div className="hidden lg:flex maxWidth w-full px-[5%] items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-sky-500">
              0{activeSlide + 1}
            </span>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-slate-300/60 dark:bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-150"
                style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
              />
            </div>
            <span className="font-mono text-xs text-slate-400">
              0{FLAGSHIP_PROJECTS.length}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span>{FLAGSHIP_PROJECTS[activeSlide]?.title}</span>
            <span>//</span>
            <span className="text-sky-500">
              {FLAGSHIP_PROJECTS[activeSlide]?.badge}
            </span>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-8 lg:gap-12 px-[5%] lg:w-max"
        >
          {FLAGSHIP_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="w-full lg:w-[82vw] xl:w-[76vw] max-w-[1160px] shrink-0"
            >
              <div className="glass-panel border-beam-glow relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-2xl">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-65`}
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
                  {/* Left Story Column */}
                  <div className="lg:col-span-5 flex flex-col gap-5">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-5xl sm:text-6xl font-extrabold text-slate-300/70 dark:text-white/15 leading-none">
                        {project.index}
                      </span>
                      <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-300">
                        {project.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-slate-300/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <MagneticWrapper strength={0.22}>
                        <a
                          href={project.previewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.03]"
                        >
                          <span>Live Preview</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </MagneticWrapper>

                      <MagneticWrapper strength={0.2}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white hover:border-sky-400 transition-colors"
                        >
                          <Eye className="h-4 w-4 text-sky-500" />
                          <span>Case Study</span>
                        </button>
                      </MagneticWrapper>
                    </div>
                  </div>

                  {/* Right 3D Tilt Browser Frame */}
                  <div className="lg:col-span-7">
                    <Tilt3DCard
                      maxTilt={7}
                      glareColor={`${project.accent}28`}
                      data-cursor="pill"
                      data-cursor-label="CASE STUDY"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer overflow-hidden rounded-2xl border border-slate-300/70 dark:border-white/15 bg-slate-900 shadow-2xl"
                    >
                      {/* Fake Browser Chrome */}
                      <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="flex items-center gap-1.5 rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
                          <Globe className="h-3 w-3 text-sky-400" />
                          <span>{formatDisplayUrl(project.previewLink)}</span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                          Live
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </Tilt3DCard>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Archive Bento Grid */}
      <div className="maxWidth px-[5%] mt-20 md:mt-24">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              Project Archive
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              More Built &amp; Shipped Systems
            </h3>
          </div>

          {/* Filter Pills */}
          <div className="glass-panel inline-flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5 w-fit">
            {ARCHIVE_CATEGORIES.map((category) => {
              const active = archiveFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setArchiveFilter(category)}
                  className={`relative rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="archiveFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredArchive.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
            >
              <Tilt3DCard
                maxTilt={8}
                data-cursor="pill"
                data-cursor-label="EXPLORE"
                className="glass-panel group rounded-3xl overflow-hidden flex flex-col justify-between h-full transition-colors hover:border-sky-400/50"
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-black/60 border border-white/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md">
                      {project.badge}
                    </span>
                  </div>

                  <div className="p-6 pb-3">
                    <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 flex flex-col gap-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-sky-600 dark:text-sky-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="rounded-full bg-slate-200/70 dark:bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-300">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 pt-2 border-t border-slate-200/60 dark:border-white/10">
                    {project.previewLink && (
                      <a
                        href={project.previewLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-3 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
                      >
                        <span>Preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 bg-white/60 dark:bg-white/[0.04] px-3 py-2.5 text-xs font-bold text-slate-800 dark:text-white transition-colors hover:border-sky-400"
                      >
                        <i className="fa-brands fa-github text-sm" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
