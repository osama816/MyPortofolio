import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [cursorMode, setCursorMode] = useState("default");
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const cursorTrigger = target.closest("[data-cursor]");
      if (cursorTrigger) {
        const mode = cursorTrigger.getAttribute("data-cursor") || "default";
        const label = cursorTrigger.getAttribute("data-cursor-label") || "";
        setCursorMode(mode);
        setCursorLabel(label);
        return;
      }

      const interactive = target.closest("a, button, [role='button'], input, textarea");
      if (interactive) {
        setCursorMode("pointer");
        setCursorLabel("");
        return;
      }

      setCursorMode("default");
      setCursorLabel("");
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isPill = cursorMode === "pill" && cursorLabel;
  const isPointer = cursorMode === "pointer";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient cursor spotlight */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        className="fixed -left-[220px] -top-[220px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08)_0%,rgba(99,102,241,0.035)_40%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.11)_0%,rgba(99,102,241,0.05)_40%,transparent_70%)]"
      />

      {/* Outer morphing ring / badge */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isPill ? 108 : isPointer ? 48 : 34,
          height: isPill ? 36 : isPointer ? 48 : 34,
          marginLeft: isPill ? -54 : isPointer ? -24 : -17,
          marginTop: isPill ? -18 : isPointer ? -24 : -17,
          scale: isPressed ? 0.86 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 26 }}
        className={`fixed flex items-center justify-center rounded-full border transition-colors duration-200 ${
          isPill
            ? "border-sky-400/70 bg-slate-950/90 text-white shadow-[0_0_24px_rgba(56,189,248,0.35)] backdrop-blur-md"
            : isPointer
            ? "border-sky-400/80 bg-sky-400/10 backdrop-blur-[1px]"
            : "border-slate-500/45 dark:border-white/35"
        }`}
      >
        {isPill && (
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-sky-300 whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Precision center dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: isPressed ? 0.6 : isPointer ? 1.35 : 1,
        }}
        className="fixed -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] rounded-full bg-sky-500 dark:bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
      />
    </div>
  );
}
