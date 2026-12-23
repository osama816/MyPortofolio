import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, CheckCircle2 } from "lucide-react";

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white dark:bg-[#0B0F19] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-sky-500"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Preview Banner */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-sky-400/40 bg-sky-500/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md">
                    {project.badge || project.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {project.subtitle && (
                <p className="font-mono text-xs uppercase tracking-widest text-sky-500">
                  {project.subtitle}
                </p>
              )}

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-3 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.03] p-5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
                {project.previewLink && (
                  <a
                    href={project.previewLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.02]"
                  >
                    <span>Launch Live Site</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 px-6 py-3 text-sm font-bold text-slate-800 dark:text-white transition-colors hover:border-sky-400"
                  >
                    <i className="fa-brands fa-github text-base" />
                    <span>View Source Code</span>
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
