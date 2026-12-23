import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useSmoothScroll } from "./SmoothScrollProvider";

const SECTIONS = [
  { id: "home", num: "01", label: "Intro" },
  { id: "about", num: "02", label: "About" },
  { id: "skills", num: "03", label: "Stack" },
  { id: "projects", num: "04", label: "Work" },
  { id: "certificates", num: "05", label: "Certs" },
  { id: "contact", num: "06", label: "Contact" },
];

export function ScrollHUD() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState("home");
  const [percent, setPercent] = useState(0);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const observers = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <>
      {/* Top progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500"
      />

      {/* Desktop Right-Side Telemetry Rail */}
      <aside
        aria-label="Section progress navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-3"
      >
        <div className="glass-panel rounded-2xl px-2.5 py-3 flex flex-col items-center gap-2.5 shadow-lg">
          <span className="font-mono text-[10px] font-semibold text-sky-500 dark:text-sky-400">
            {String(percent).padStart(2, "0")}%
          </span>

          <div className="h-24 w-[2px] rounded-full bg-slate-300/40 dark:bg-white/10 overflow-hidden relative">
            <motion.div
              style={{ scaleY: smoothProgress }}
              className="w-full h-full origin-top bg-gradient-to-b from-sky-400 to-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-2 pt-1">
            {SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  title={`${sec.num} // ${sec.label}`}
                  className="group relative flex items-center justify-center p-1"
                >
                  <span
                    className={`pointer-events-none absolute right-7 rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? "opacity-100 translate-x-0 bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30"
                        : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-slate-900 text-white"
                    }`}
                  >
                    {sec.num} {sec.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-2.5 w-2.5 bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                        : "h-1.5 w-1.5 bg-slate-400/50 dark:bg-slate-600 group-hover:bg-sky-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
