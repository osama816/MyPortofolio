import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import cutoutPortrait from "../assets/osama-cutout.png";
import { PROFILE } from "../data/portfolioData";
import { LiquidShaderBg } from "./three/LiquidShaderBg";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

export function HeroStage({ isDarkMode = true }) {
  const stageRef = useRef(null);
  const { scrollToSection } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const backTextY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const frontTextY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Subtle mouse-driven editorial depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 24 });
  const smy = useSpring(my, { stiffness: 120, damping: 24 });

  const portraitShiftX = useTransform(smx, [-1, 1], [-18, 18]);
  const portraitShiftY = useTransform(smy, [-1, 1], [-8, 8]);
  const textShiftX = useTransform(smx, [-1, 1], [14, -14]);

  const handleMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mx.set(nx);
    my.set(ny);
  };

  return (
    <section
      id="home"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[680px] max-h-[1120px] w-full overflow-hidden flex flex-col justify-between"
    >
      {/* Live Custom GLSL Liquid-Obsidian Shader Background */}
      <LiquidShaderBg isDark={isDarkMode} />

      {/* Subtle Print Grain Layer */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0 z-[1] opacity-[0.04] dark:opacity-[0.055]"
      />

      {/* Top Spacer for Corner Nav */}
      <div className="relative z-10 h-20" />

      {/* Center Layered Magazine Stage */}
      <motion.div
        style={{ opacity: stageOpacity }}
        className="relative z-10 flex-1 w-full flex items-center justify-center px-4 sm:px-8"
      >
        {/* Back Giant Display Word: OSAMA */}
        <motion.div
          style={{ y: backTextY, x: textShiftX }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[10%] sm:top-[6%] flex justify-center overflow-hidden"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase leading-[0.82] tracking-[-0.055em] text-[#0A0A09] dark:text-[#F4F0E8] text-[clamp(4.8rem,22vw,20rem)] whitespace-nowrap"
          >
            OSAMA
          </motion.span>
        </motion.div>

        {/* Center Studio Cutout Portrait emerging between text planes */}
        <motion.div
          style={{ y: portraitY, x: portraitShiftX }}
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex items-end justify-center h-[80%] sm:h-[88%] max-h-[820px]"
        >
          <motion.img
            src={cutoutPortrait}
            alt="Osama Elgendy"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: portraitShiftY }}
            className="portrait-feather h-full w-auto object-contain select-none contrast-[1.06] brightness-[0.98] drop-shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
          />
        </motion.div>

        {/* Foreground Overlapping Outlined / Serif Typography */}
        <motion.div
          style={{ y: frontTextY }}
          className="pointer-events-none select-none absolute inset-x-0 bottom-[12%] sm:bottom-[14%] z-30 flex flex-col items-center justify-center text-center px-2"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="font-serif italic text-2xl sm:text-4xl lg:text-5xl text-[#FF4D00] tracking-tight mb-1"
          >
            Full-Stack Software Architect
          </motion.p>
          <motion.h1
            initial={{ y: "80%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase leading-[0.84] tracking-[-0.055em] text-[clamp(3.6rem,15.5vw,14rem)] whitespace-nowrap text-stroke-editorial"
          >
            ELGENDY
          </motion.h1>
        </motion.div>

        {/* Left Editorial Pitch Block */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="hidden lg:flex absolute left-8 bottom-[26%] z-40 max-w-[260px] flex-col gap-5"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]">
            01 // ENGINEER &amp; BUILDER
          </span>
          <p className="text-sm leading-relaxed text-[#0A0A09]/80 dark:text-[#F4F0E8]/80">
            Crafting high-performance <span className="font-semibold">.NET</span>,{" "}
            <span className="font-semibold">Laravel</span>,{" "}
            <span className="font-semibold">React</span> &amp;{" "}
            <span className="font-semibold">Angular</span> systems with expressive motion.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("work")}
              className="inline-flex items-center gap-2 bg-[#FF4D00] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4F0E8] transition-transform hover:scale-[1.03]"
            >
              <span>Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border-b border-current pb-1 font-mono text-[11px] uppercase tracking-[0.16em] hover:text-[#FF4D00] transition-colors"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </motion.div>

        {/* Right Side Minimal Coordinates */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="hidden lg:flex absolute right-8 bottom-[26%] z-40 max-w-[230px] flex-col items-end gap-3 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]"
        >
          <span className="text-[#0A0A09] dark:text-[#F4F0E8]">
            {PROFILE.coordinates}
          </span>
          <span>ITI .NET &amp; GENAI TRACK</span>
          <span>AWS CLOUD PRACTITIONER</span>
          <span className="text-[#FF4D00] pt-1">● AVAILABLE FOR COMMISSIONS</span>
        </motion.div>
      </motion.div>

      {/* Bottom Full-Width Hairline Metadata Bar */}
      <div className="relative z-40 flex flex-wrap items-center justify-between gap-4 px-5 sm:px-8 py-4 hairline-t bg-[#F4F0E8]/75 dark:bg-[#0A0A09]/70 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.2em]">
        <div className="flex items-center gap-5 text-[#6F6A60] dark:text-[#8E8A80]">
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline">/</span>
          <span className="hidden sm:inline">BOSLA • NOOR • ATAMN</span>
        </div>

        <div className="flex lg:hidden items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("work")}
            className="text-[#FF4D00] font-semibold"
          >
            EXPLORE ↓
          </button>
          <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer">
            CV ↗
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("manifesto")}
          className="hidden lg:inline-flex items-center gap-2 text-[#0A0A09] dark:text-[#F4F0E8] hover:text-[#FF4D00] transition-colors"
        >
          <span>Scroll to discover</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#FF4D00]" />
        </button>
      </div>
    </section>
  );
}
