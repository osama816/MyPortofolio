import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("portfolio_intro_seen");
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!show) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const step = prev < 60 ? 7 : prev < 90 ? 5 : 4;
        return Math.min(100, prev + step);
      });
    }, 26);

    const finishTimeout = setTimeout(() => {
      sessionStorage.setItem("portfolio_intro_seen", "true");
      setShow(false);
    }, 1150);

    return () => {
      clearInterval(timer);
      clearTimeout(finishTimeout);
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#05060B] px-[6%] py-10 text-white"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em] text-slate-400 uppercase">
            <span>Osama Elgendy</span>
            <span>Portfolio // 2026</span>
          </div>

          <div className="flex flex-col items-start gap-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
            >
              Engineering{" "}
              <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Digital Craft.
              </span>
            </motion.div>
            <div className="h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
              .NET • Laravel • React • 3D WebGL
            </span>
            <span className="font-display text-5xl sm:text-7xl font-extrabold tabular-nums text-white/90">
              {String(progress).padStart(2, "0")}
              <span className="text-sky-400 text-3xl sm:text-4xl">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
