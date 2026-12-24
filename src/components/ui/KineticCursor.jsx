import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function KineticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const dotX = useSpring(rawX, { stiffness: 1200, damping: 55, mass: 0.15 });
  const dotY = useSpring(rawY, { stiffness: 1200, damping: 55, mass: 0.15 });

  const ringX = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.45 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const el = e.target;
      if (!(el instanceof Element)) return;

      const trigger = el.closest("[data-cursor]");
      if (trigger) {
        setMode(trigger.getAttribute("data-cursor") || "pill");
        setLabel(trigger.getAttribute("data-cursor-label") || "VIEW");
        return;
      }

      if (el.closest("a, button, [role='button'], input, textarea")) {
        setMode("pointer");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isPill = mode === "pill";
  const isPointer = mode === "pointer";
  const isHidden = mode === "hidden";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9995] overflow-hidden"
      aria-hidden="true"
    >
      {/* Inverted / Ember Lens Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible && !isHidden ? 1 : 0,
          width: isPill ? 84 : isPointer ? 44 : 26,
          height: isPill ? 84 : isPointer ? 44 : 26,
          marginLeft: isPill ? -42 : isPointer ? -22 : -13,
          marginTop: isPill ? -42 : isPointer ? -22 : -13,
          scale: pressed ? 0.82 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        className={`fixed flex items-center justify-center rounded-full transition-colors duration-200 ${
          isPill
            ? "bg-[#FF4D00] text-[#F4F0E8]"
            : isPointer
            ? "border border-[#FF4D00] bg-[#FF4D00]/12"
            : "border border-[#F4F0E8]/45 mix-blend-difference"
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]">
            {label}
          </span>
        )}
      </motion.div>

      {/* Precision center crosshair dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isPill && !isHidden ? 1 : 0,
          scale: pressed ? 0.6 : 1,
        }}
        className="fixed -left-[2.5px] -top-[2.5px] h-[5px] w-[5px] rounded-full bg-[#FF4D00]"
      />
    </div>
  );
}
