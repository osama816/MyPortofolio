import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";

export function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#FCF9F2] text-[#1E221B] shadow-2xl border border-black/10"
          >
            {/* Sticky top bar */}
            <div
              className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b border-black/10"
              style={{
                backgroundColor: project.themeBg || "#1D3557",
                color: project.themeText || "#FFFFFF",
              }}
            >
              <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] truncate max-w-[75%]">
                {project.tabLabel || `${project.num || ""} — ${project.title}`}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/20 hover:bg-black/35 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero Screenshot */}
            <div className="p-5 sm:p-8 space-y-6">
              <div className="overflow-hidden rounded-2xl bg-[#0F172A] shadow-lg border border-black/10">
                <div className="flex items-center justify-between px-4 py-2 bg-[#0B101D] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-400 truncate max-w-xs">
                    {project.previewLink || project.githubLink || project.title}
                  </span>
                </div>
                <div className="aspect-[21/10] w-full bg-[#0F172A] flex items-center justify-center">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E221B]">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-base font-medium text-[#5D5346]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#4B443A]">
                {project.summary || project.eyebrow}
              </p>

              {project.bullets && project.bullets.length > 0 && (
                <div className="rounded-2xl bg-[#F2ECE0] p-5 space-y-2.5">
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D3557]">
                    Key Highlights
                  </h4>
                  {project.bullets.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#2E2A23]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D3557]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {project.tags && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#E3ECF7] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D3557]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-black/10">
                {project.previewLink && (
                  <a
                    href={project.previewLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D3557] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#142640] transition-colors"
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1E221B] hover:border-[#6D0F24] hover:text-[#6D0F24] transition-colors"
                  >
                    <i className="fa-brands fa-github text-sm" />
                    <span>GitHub Repo</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
