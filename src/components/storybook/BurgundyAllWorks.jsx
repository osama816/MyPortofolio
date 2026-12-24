import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronDown, Eye } from "lucide-react";
import { ALL_WORKS } from "../../data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";

const FILTERS = [
  "ALL WORKS",
  "FLAGSHIP & .NET",
  "FULL-STACK & PHP",
  "FRONTEND UI",
];

export function BurgundyAllWorks({ onBackToFolders, onReturnHome }) {
  const [activeFilter, setActiveFilter] = useState("ALL WORKS");
  const [hoveredRow, setHoveredRow] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const hoverTimerRef = useRef(null);
  const suppressHoverRef = useRef(false);

  useEffect(() => {
    let scrollUnlockTimer = null;

    const handleAutoScroll = (e) => {
      const active = Boolean(e.detail);
      suppressHoverRef.current = active;
      if (active) {
        clearTimeout(hoverTimerRef.current);
        setHoveredRow(null);
      }
    };

    const handleWindowScroll = () => {
      // Ignore transient hover triggers while user is actively scrolling fast across rows
      suppressHoverRef.current = true;
      clearTimeout(hoverTimerRef.current);
      clearTimeout(scrollUnlockTimer);
      scrollUnlockTimer = setTimeout(() => {
        if (!document.body.classList.contains("auto-nav-scrolling")) {
          suppressHoverRef.current = false;
        }
      }, 140);
    };

    window.addEventListener("portfolio:autoscroll", handleAutoScroll);
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => {
      clearTimeout(hoverTimerRef.current);
      clearTimeout(scrollUnlockTimer);
      window.removeEventListener("portfolio:autoscroll", handleAutoScroll);
      window.removeEventListener("scroll", handleWindowScroll);
    };
  }, []);

  const scheduleHoverOpen = (workId) => {
    clearTimeout(hoverTimerRef.current);
    if (suppressHoverRef.current || document.body.classList.contains("auto-nav-scrolling")) {
      return;
    }
    hoverTimerRef.current = setTimeout(() => {
      if (!suppressHoverRef.current && !document.body.classList.contains("auto-nav-scrolling")) {
        setHoveredRow(workId);
      }
    }, 75);
  };

  const clearHoverOpen = () => {
    clearTimeout(hoverTimerRef.current);
    setHoveredRow(null);
  };

  const visibleWorks =
    activeFilter === "ALL WORKS"
      ? ALL_WORKS
      : ALL_WORKS.filter((w) => w.category === activeFilter);

  return (
    <section
      id="all-works"
      className="relative min-viewport-lock bg-[#141B2D] text-white px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Top Back to Flagship Folder Stack Pill */}
        {onBackToFolders && (
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToFolders}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300 transition-colors hover:bg-amber-300 hover:text-[#141B2D]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Flagship Folders</span>
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 hidden sm:inline">
              // Complete Project Archive
            </span>
          </div>
        )}

        {/* Gigantic Bold White Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.9] text-[clamp(2.7rem,10vw,9.5rem)] text-white">
            ALL WORKS
          </h2>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/75 pb-2">
            Hover any row to inspect · {ALL_WORKS.length} Systems
          </span>
        </div>

        {/* Filter Pills Row */}
        <div className="mt-8 pb-8 border-b border-white/20 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 mr-2">
            Filter:
          </span>
          {FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setHoveredRow(null);
                }}
                className={`rounded-full px-4 sm:px-5 py-2 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-[#F59E0B] text-[#0F172A] shadow-md"
                    : "border border-white/30 text-white hover:bg-white/15"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Hover-to-Open Project Accordion Rows (ALL closed by default!) */}
        <div className="divide-y divide-white/15">
          {visibleWorks.map((work) => {
            const isOpen = hoveredRow === work.id;
            return (
              <article
                key={work.id}
                onMouseEnter={() => scheduleHoverOpen(work.id)}
                onMouseLeave={clearHoverOpen}
                onClick={() => {
                  clearTimeout(hoverTimerRef.current);
                  setHoveredRow((prev) => (prev === work.id ? null : work.id));
                }}
                className={`transition-colors duration-300 cursor-pointer ${
                  isOpen ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                }`}
              >
                {/* Collapsed Compact Header Line */}
                <div className="py-6 sm:py-7 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-1 font-mono text-xs text-amber-300/90">
                    {work.num}
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white transition-transform duration-300 flex items-center gap-3">
                      <span className={isOpen ? "translate-x-1.5 text-amber-300 transition-all" : "transition-all"}>
                        {work.title}
                      </span>
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
                      {work.subtitle}
                    </p>
                  </div>

                  <p className="md:col-span-4 text-xs sm:text-sm leading-relaxed text-white/75 line-clamp-2">
                    {work.summary}
                  </p>

                  <div className="md:col-span-3 flex flex-wrap md:justify-end items-center gap-2">
                    {work.previewLink && (
                      <a
                        href={work.previewLink}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8] text-[#0F172A] px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider hover:bg-[#F59E0B] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {work.githubLink && (
                      <a
                        href={work.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 rounded-full border border-white/35 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-white/15 transition-colors"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <ChevronDown
                      className={`h-4 w-4 text-white/60 transition-transform duration-300 ml-1 ${
                        isOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Smoothly Revealed Full-Width Uncropped Project Showcase on Hover */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 sm:px-4 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        {/* Framed Uncropped 21:10 Screenshot */}
                        <div className="lg:col-span-7">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(work);
                            }}
                            className="group block w-full overflow-hidden rounded-2xl bg-[#0B101D] border border-white/15 shadow-2xl text-left"
                          >
                            <div className="flex items-center justify-between px-3.5 py-2 bg-[#080C16] border-b border-white/10">
                              <div className="flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                              </div>
                              <span className="font-mono text-[10px] text-slate-400 truncate max-w-[140px] xs:max-w-[200px] sm:max-w-[260px]">
                                {work.previewLink || work.githubLink}
                              </span>
                              <span className="font-mono text-[9px] text-sky-400">
                                click to expand
                              </span>
                            </div>

                            <div className="aspect-[21/10] w-full bg-[#0B101D] flex items-center justify-center overflow-hidden">
                              <img
                                src={work.imageUrl}
                                alt={work.title}
                                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                              />
                            </div>
                          </button>
                        </div>

                        {/* Details + Tech Stack + Expand Case Study */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                          <p className="text-sm leading-relaxed text-white/85">
                            {work.summary}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {work.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(work);
                              }}
                              className="inline-flex items-center gap-2 rounded-full bg-white text-[#141B2D] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider hover:bg-amber-300 transition-colors"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>Inspect Full View</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>

        {(onBackToFolders || onReturnHome) && (
          <div className="mt-14 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              Complete Systems Archive · {ALL_WORKS.length} Shipped Builds
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {onBackToFolders && (
                <button
                  type="button"
                  onClick={onBackToFolders}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 text-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white hover:text-[#141B2D]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Flagship</span>
                </button>
              )}
              {onReturnHome && (
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] text-[#0F172A] px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-105 hover:bg-amber-300"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Return to Studio Desk</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
