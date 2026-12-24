import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SKILLS } from "../data/portfolioData";
import { TechIcon } from "./ui/TechIcons";

const DISCIPLINES = [
  {
    id: "backend",
    num: "01",
    title: "Backend & API Systems",
    serif: "Engineered for Scale",
    summary:
      "Domain-driven .NET Core & Laravel services, authentication pipelines, relational modeling, and clean RESTful endpoints.",
    category: "Backend",
  },
  {
    id: "frontend",
    num: "02",
    title: "Interface & Motion",
    serif: "Crafted for Feeling",
    summary:
      "Responsive React & Angular applications elevated with editorial typography, WebGL shaders, GSAP choreography, and kinetic interaction.",
    category: "Frontend",
  },
  {
    id: "data-cloud",
    num: "03",
    title: "Data, Cloud & Workflow",
    serif: "Ready for Production",
    summary:
      "SQL Server & MySQL query tuning, AWS Cloud foundations, Git delivery workflows, and Figma-to-code design fidelity.",
    category: "Data & Cloud",
  },
];

export function Capabilities() {
  const [openId, setOpenId] = useState("backend");
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smoothVel = useSpring(vel, { damping: 50, stiffness: 320 });
  const skew = useTransform(smoothVel, [-2400, 2400], [-8, 8]);

  return (
    <section
      id="capabilities"
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] py-20 sm:py-28 hairline-t overflow-hidden"
    >
      {/* Monumental Velocity-Reactive Dual Typographic Marquee */}
      <div className="mb-20 space-y-2 py-6 hairline-t hairline-b overflow-hidden select-none">
        <motion.div style={{ skewX: skew }} className="ticker-left items-center gap-10">
          {["DOTNET CORE", "LARAVEL", "REACT", "ANGULAR", "TYPESCRIPT", "SQL SERVER", "AWS CLOUD", "WEBGL", "DOTNET CORE", "LARAVEL", "REACT", "ANGULAR", "TYPESCRIPT", "SQL SERVER", "AWS CLOUD", "WEBGL"].map(
            (term, i) => (
              <span
                key={`t1-${i}`}
                className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#0A0A09] dark:text-[#F4F0E8] whitespace-nowrap"
              >
                {term} <span className="text-[#FF4D00] mx-3">•</span>
              </span>
            )
          )}
        </motion.div>

        <motion.div style={{ skewX: skew }} className="ticker-right items-center gap-10">
          {["FULL-STACK", "CLEAN API", "GENAI", "THREE.JS", "GSAP", "LIVEWIRE", "TAILWIND", "MYSQL", "FULL-STACK", "CLEAN API", "GENAI", "THREE.JS", "GSAP", "LIVEWIRE", "TAILWIND", "MYSQL"].map(
            (term, i) => (
              <span
                key={`t2-${i}`}
                className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-stroke-editorial whitespace-nowrap"
              >
                {term} <span className="text-[#FF4D00]/70 mx-3">/</span>
              </span>
            )
          )}
        </motion.div>
      </div>

      {/* Hairline Interactive Capability Index */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF4D00]">
              03 // Capabilities &amp; Stack
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
              Technical{" "}
              <span className="font-serif italic font-normal normal-case text-[#FF4D00]">
                Arsenal.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#6F6A60] dark:text-[#8E8A80]">
            Select any discipline row to inspect the complete production toolchain behind each layer.
          </p>
        </div>

        <div className="hairline-t">
          {DISCIPLINES.map((disc) => {
            const isOpen = openId === disc.id;
            const items = SKILLS.filter((s) => s.category === disc.category);

            return (
              <div key={disc.id} className="hairline-b">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : disc.id)}
                  className="group w-full py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left transition-colors"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span className="font-mono text-xs text-[#FF4D00]">
                      {disc.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                        {disc.title}
                      </h3>
                      <span className="font-serif italic text-xl sm:text-2xl text-[#6F6A60] dark:text-[#8E8A80]">
                        {disc.serif}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 self-end md:self-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                      {items.length} Tools
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center hairline-all transition-colors ${
                        isOpen
                          ? "bg-[#FF4D00] border-[#FF4D00] text-[#F4F0E8]"
                          : "group-hover:border-[#FF4D00] group-hover:text-[#FF4D00]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-0 md:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#6F6A60] dark:text-[#8E8A80]">
                          {disc.summary}
                        </p>

                        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-px bg-[#0A0A09]/15 dark:bg-[#F4F0E8]/12 hairline-all">
                          {items.map((tech) => (
                            <div
                              key={tech.id}
                              className="group/item bg-[#F4F0E8] dark:bg-[#0A0A09] p-5 flex flex-col justify-between gap-4 transition-colors hover:bg-[#EBE5D9] dark:hover:bg-[#141412]"
                            >
                              <TechIcon
                                iconKey={tech.iconKey}
                                iconUrl={tech.iconUrl}
                                title={tech.title}
                                className="h-7 w-7 transition-transform duration-300 group-hover/item:scale-110"
                              />
                              <div>
                                <div className="font-display text-sm font-bold text-[#0A0A09] dark:text-[#F4F0E8]">
                                  {tech.title}
                                </div>
                                <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                                  {tech.level}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
