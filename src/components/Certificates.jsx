import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";
import { Tilt3DCard } from "./ui/Tilt3DCard";

function Certificates() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedCert =
    selectedIndex !== null ? CERTIFICATES[selectedIndex] : null;

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % CERTIFICATES.length
    );
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  return (
    <section id="certificates" className="relative py-24 md:py-32 overflow-hidden">
      <div className="maxWidth px-[5%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              05 // Credentials &amp; Honors
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Verified{" "}
              <span className="text-gradient-editorial">Certifications.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Click any credential to inspect it in high-resolution lightbox view with keyboard navigation.
          </p>
        </motion.div>

        {/* 3D Tilt Interactive Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
              className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
            >
              <Tilt3DCard
                maxTilt={8}
                data-cursor="pill"
                data-cursor-label="INSPECT"
                onClick={() => setSelectedIndex(idx)}
                className="glass-panel group cursor-pointer rounded-3xl overflow-hidden flex flex-col h-full transition-colors hover:border-sky-400/50"
              >
                <div
                  className={`relative overflow-hidden bg-slate-950 ${
                    idx === 0 ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={cert.image}
                    alt={cert.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300 backdrop-blur-md">
                    <Award className="h-3 w-3" />
                    <span>{cert.category}</span>
                  </div>

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-md">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
                      {cert.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    0{idx + 1}
                  </span>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Framer Motion Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[9990] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white dark:bg-[#0B0F19] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-sky-500 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-sky-500 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-sky-500 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="bg-slate-950 p-4 sm:p-6">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.name}
                  className="mx-auto max-h-[72vh] w-full rounded-xl object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-sky-500">
                    {selectedCert.issuer} • {selectedCert.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {selectedCert.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  {selectedIndex + 1} / {CERTIFICATES.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certificates;
