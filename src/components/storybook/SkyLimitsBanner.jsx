import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUp } from "lucide-react";

export function SkyLimitsBanner({ onBackToFolders, onReturnHome }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pillScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.92, 1.04, 0.96]);

  return (
    <section
      id="sky-transition"
      ref={ref}
      className="relative h-[58vh] sm:h-[70vh] min-h-[360px] sm:min-h-[450px] w-full flex flex-col items-center justify-center gap-5 bg-transparent px-4"
    >
      {/* Center Frosted Glass Statement Capsule Floating Over the Continuous Twilight Sky */}
      <motion.button
        type="button"
        onClick={onBackToFolders}
        style={{ scale: pillScale }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.97 }}
        className="relative z-10 flex flex-col items-center gap-2 rounded-full border border-white/55 bg-white/[0.16] px-7 xs:px-12 sm:px-20 py-5 sm:py-9 text-white shadow-[0_18px_50px_rgba(10,18,38,0.4)] backdrop-blur-md transition-colors hover:bg-white/[0.25] max-w-[92vw] text-center"
      >
        <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.38em]">
          CODE HAS NO LIMITS.
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-amber-200/90">
          <ArrowUp className="h-3 w-3" />
          <span>back to flagship folders · open All Works tab</span>
        </span>
      </motion.button>

      {onReturnHome && (
        <button
          type="button"
          onClick={onReturnHome}
          className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#0F172A]/45 px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/95 backdrop-blur-md transition-all hover:bg-white hover:text-[#141B2D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Studio Desk</span>
        </button>
      )}
    </section>
  );
}
