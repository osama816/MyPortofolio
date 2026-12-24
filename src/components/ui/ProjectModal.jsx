import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";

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
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#F4F0E8] dark:bg-[#121210] text-[#0A0A09] dark:text-[#F4F0E8] hairline-all"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 hairline-b">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]">
                {project.badge || project.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center hairline-all hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-[#F4F0E8] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Artwork */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A09] hairline-b">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Editorial Details */}
            <div className="p-6 sm:p-10 space-y-6">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 font-serif italic text-xl text-[#6F6A60] dark:text-[#8E8A80]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <p className="text-base leading-relaxed text-[#6F6A60] dark:text-[#8E8A80]">
                {project.summary}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-3 pt-4 hairline-t">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-[#0A0A09] dark:text-[#F4F0E8]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="hairline-all px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#6F6A60] dark:text-[#8E8A80]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-4 pt-6 hairline-t">
                {project.previewLink && (
                  <a
                    href={project.previewLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E8] hover:opacity-90 transition-opacity"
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
                    className="inline-flex items-center gap-2 hairline-all px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                  >
                    <i className="fa-brands fa-github text-sm" />
                    <span>Source Code</span>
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
