import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Eye } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "../data/portfolioData";
import { ProjectModal } from "./ui/ProjectModal";

gsap.registerPlugin(ScrollTrigger);

export function WorkStage() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const trackRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const trigger = triggerRef.current;
        if (!track || !trigger) return;

        const getDistance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getDistance()}`,
            onUpdate: (self) => {
              setProgress(self.progress);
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

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] hairline-t overflow-x-clip"
    >
      {/* Editorial Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-20 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF4D00]">
            04 // Selected Commissions &amp; Graduation
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight">
            Flagship{" "}
            <span className="font-serif italic font-normal normal-case text-[#FF4D00]">
              Exhibition.
            </span>
          </h2>
        </div>

        <p className="max-w-sm font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F6A60] dark:text-[#8E8A80]">
          01 Bosla (ITI .NET) — 02 Noor Al-Mamlaka — 03 Atamn QR
        </p>
      </div>

      {/* Pinned Horizontal Exhibition Track (Desktop lg+) */}
      <div
        ref={triggerRef}
        className="relative lg:h-screen lg:flex lg:flex-col lg:justify-center"
      >
        {/* Minimal Exhibition Telemetry Bar */}
        <div className="hidden lg:flex mx-auto w-full max-w-[1440px] px-12 items-center justify-between mb-6 font-mono text-[11px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-4">
            <span className="text-[#FF4D00] font-semibold">
              0{activeSlide + 1} / 0{FLAGSHIP_PROJECTS.length}
            </span>
            <div className="h-[1px] w-44 bg-[#0A0A09]/15 dark:bg-[#F4F0E8]/15 relative">
              <div
                className="h-[2px] -top-[0.5px] absolute left-0 bg-[#FF4D00] transition-all duration-150"
                style={{ width: `${Math.max(10, progress * 100)}%` }}
              />
            </div>
          </div>
          <span className="text-[#6F6A60] dark:text-[#8E8A80]">
            {FLAGSHIP_PROJECTS[activeSlide]?.title} —{" "}
            {FLAGSHIP_PROJECTS[activeSlide]?.badge}
          </span>
        </div>

        {/* Horizontal Panels */}
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-10 lg:gap-14 px-5 sm:px-8 lg:px-12 pb-16 lg:pb-0 lg:w-max"
        >
          {FLAGSHIP_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="w-full lg:w-[86vw] xl:w-[80vw] max-w-[1220px] shrink-0 hairline-all bg-[#EBE5D9]/55 dark:bg-[#121210] grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Typographic Plate */}
              <div className="lg:col-span-5 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6 lg:hairline-r">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#FF4D00]">
                    PLATE {project.index}
                  </span>
                  <span className="hairline-all px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6F6A60] dark:text-[#8E8A80]">
                    {project.badge}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95]">
                    {project.title}
                  </h3>
                  <p className="font-serif italic text-xl sm:text-2xl text-[#6F6A60] dark:text-[#8E8A80]">
                    {project.subtitle}
                  </p>
                  <p className="pt-2 text-sm sm:text-base leading-relaxed text-[#6F6A60] dark:text-[#8E8A80]">
                    {project.summary}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="hairline-all px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3 hairline-t">
                    <a
                      href={project.previewLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#FF4D00] px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4F0E8] transition-opacity hover:opacity-90"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 hairline-all px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Full-Bleed Exhibition Visual */}
              <div
                onClick={() => setSelectedProject(project)}
                data-cursor="pill"
                data-cursor-label="INSPECT"
                className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[500px] overflow-hidden cursor-pointer group bg-[#0A0A09]"
              >
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A09]/45 via-transparent to-transparent" />
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
