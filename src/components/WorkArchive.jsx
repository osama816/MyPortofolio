import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE_PROJECTS } from "../data/portfolioData";
import { ProjectModal } from "./ui/ProjectModal";

const FILTERS = ["All", "Full-Stack", "Backend & PHP", "Frontend"];

export function WorkArchive() {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const items =
    filter === "All"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="archive"
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 hairline-t"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header + Minimal Typographic Filters */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF4D00]">
              05 // Selected Archive
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
              Built &amp;{" "}
              <span className="font-serif italic font-normal normal-case text-[#FF4D00]">
                Shipped Index.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "bg-[#FF4D00] text-[#F4F0E8]"
                      : "hairline-all text-[#6F6A60] dark:text-[#8E8A80] hover:border-[#FF4D00] hover:text-[#0A0A09] dark:hover:text-[#F4F0E8]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: Hover-Reveal Table + Fixed Editorial Preview Plate */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 hairline-t">
            {items.map((project, idx) => (
              <div
                key={project.id}
                onMouseEnter={() => setHovered(project)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setSelected(project)}
                data-cursor="pill"
                data-cursor-label="OPEN"
                className="group cursor-pointer hairline-b py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:px-3 hover:bg-[#EBE5D9]/60 dark:hover:bg-[#121210]"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="font-mono text-xs text-[#FF4D00]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-3xl font-bold uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-2">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F6A60] dark:text-[#8E8A80]">
                      {project.badge} — {project.tags.slice(0, 3).join(" • ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center">
                  {project.previewLink && (
                    <a
                      href={project.previewLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest hover:text-[#FF4D00]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-[#6F6A60] dark:text-[#8E8A80] hover:text-[#FF4D00]"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right Live Hover Preview Plate (Desktop) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="hairline-all bg-[#EBE5D9]/50 dark:bg-[#121210] p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                <span>Preview Plate</span>
                <span className="text-[#FF4D00]">
                  {hovered ? hovered.badge : "Hover a row"}
                </span>
              </div>

              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0A0A09]">
                <AnimatePresence mode="wait">
                  {hovered ? (
                    <motion.img
                      key={hovered.id}
                      src={hovered.imageUrl}
                      alt={hovered.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <motion.img
                      key={items[0]?.id}
                      src={items[0]?.imageUrl}
                      alt={items[0]?.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.72 }}
                      className="h-full w-full object-cover grayscale"
                    />
                  )}
                </AnimatePresence>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#6F6A60] dark:text-[#8E8A80] min-h-[40px]">
                {(hovered || items[0])?.summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
