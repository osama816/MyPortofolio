import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";

export function Credentials() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selected = selectedIndex !== null ? CERTIFICATES[selectedIndex] : null;

  const next = () =>
    setSelectedIndex((p) => (p === null ? 0 : (p + 1) % CERTIFICATES.length));
  const prev = () =>
    setSelectedIndex((p) =>
      p === null ? 0 : (p - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex]);

  return (
    <section
      id="credentials"
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 hairline-t"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF4D00]">
              06 // Verified Credentials
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
              Honors &amp;{" "}
              <span className="font-serif italic font-normal normal-case text-[#FF4D00]">
                Certifications.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#6F6A60] dark:text-[#8E8A80]">
            Click any plate to inspect full-resolution credentials from ITI, AWS, NTI, and IBM.
          </p>
        </div>

        {/* Hairline Architectural Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0A0A09]/15 dark:bg-[#F4F0E8]/12 hairline-all">
          {CERTIFICATES.map((cert, idx) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor="pill"
              data-cursor-label="INSPECT"
              className={`group text-left bg-[#F4F0E8] dark:bg-[#0A0A09] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors hover:bg-[#EBE5D9] dark:hover:bg-[#121210] ${
                idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#0A0A09] hairline-all ${
                  idx === 0 ? "aspect-[16/9] lg:aspect-[21/9]" : "aspect-[16/10]"
                }`}
              >
                <img
                  src={cert.image}
                  alt={cert.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#0A0A09]/70 text-[#F4F0E8] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D00]">
                    {cert.issuer}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-[#0A0A09] dark:text-[#F4F0E8]">
                    {cert.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#6F6A60] dark:text-[#8E8A80]">
                  0{idx + 1}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Editorial Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#F4F0E8] dark:bg-[#121210] hairline-all text-[#0A0A09] dark:text-[#F4F0E8]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 hairline-b">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D00]">
                  {selected.issuer} — {selectedIndex + 1} / {CERTIFICATES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close"
                  className="flex h-8 w-8 items-center justify-center hairline-all hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-[#F4F0E8] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative bg-[#0A0A09] p-4 sm:p-6">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#0A0A09]/70 text-[#F4F0E8] hairline-all hover:bg-[#FF4D00] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <img
                  src={selected.image}
                  alt={selected.name}
                  className="mx-auto max-h-[70vh] w-full object-contain"
                />

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#0A0A09]/70 text-[#F4F0E8] hairline-all hover:bg-[#FF4D00] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="px-6 py-4 hairline-t">
                <h3 className="font-display text-lg font-bold">{selected.name}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
