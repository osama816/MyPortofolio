import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const TRACKED = [
  { id: "home", num: "01", label: "INTRO" },
  { id: "manifesto", num: "02", label: "PROFILE" },
  { id: "capabilities", num: "03", label: "STACK" },
  { id: "work", num: "04", label: "WORK" },
  { id: "archive", num: "05", label: "ARCHIVE" },
  { id: "credentials", num: "06", label: "CERTS" },
  { id: "contact", num: "07", label: "CONTACT" },
];

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [pct, setPct] = useState(0);
  const [current, setCurrent] = useState(TRACKED[0]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => setPct(Math.round(v * 100)));
  }, [scrollYProgress]);

  useEffect(() => {
    const observers = [];
    TRACKED.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setCurrent(sec);
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      {/* Razor-thin Vermilion Top Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-[#FF4D00]"
      />

      {/* Minimal Corner Scroll Telemetry */}
      <div
        aria-hidden="true"
        className="fixed bottom-5 right-6 z-40 hidden lg:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80] pointer-events-none"
      >
        <span className="text-[#FF4D00]">{current.num}</span>
        <span>/</span>
        <span>{current.label}</span>
        <span className="w-8 h-[1px] bg-current opacity-40" />
        <span className="tabular-nums text-[#0A0A09] dark:text-[#F4F0E8]">
          {String(pct).padStart(3, "0")}%
        </span>
      </div>
    </>
  );
}
