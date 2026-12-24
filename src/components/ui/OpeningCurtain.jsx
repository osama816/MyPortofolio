import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function OpeningCurtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !sessionStorage.getItem("oe_noir_intro_seen");
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + (prev < 70 ? 8 : 5));
      });
    }, 22);

    const timer = setTimeout(() => {
      sessionStorage.setItem("oe_noir_intro_seen", "true");
      setVisible(false);
    }, 1050);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="curtain"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#0A0A09] px-6 sm:px-10 py-8 text-[#F4F0E8]"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8A80]">
            <span>OSAMA ELGENDY®</span>
            <span>FOLIO — ED. 2026</span>
          </div>

          <div className="flex flex-col gap-5">
            <p className="font-serif italic text-3xl sm:text-5xl text-[#F4F0E8]/85">
              Architecture &amp; Digital Craft
            </p>
            <div className="h-[1px] w-full bg-[#F4F0E8]/15 relative overflow-hidden">
              <div
                className="h-full bg-[#FF4D00] transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8E8A80]">
              .NET • LARAVEL • REACT • WEBGL
            </span>
            <span className="font-mono text-6xl sm:text-8xl font-medium tabular-nums leading-none tracking-tighter text-[#F4F0E8]">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
