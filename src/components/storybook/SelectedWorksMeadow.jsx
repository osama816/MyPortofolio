import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import worksDeskLaptop from "../../assets/studio/works-desk-laptop.jpg";
import skyTwilight from "../../assets/studio/sky-twilight.jpg";
import worksLaptopCutout from "../../assets/studio/works-laptop-cutout.png";
import { meadowAudio } from "../../utils/meadowAudio";

const LAPTOP_HALO =
  "drop-shadow(0 0 8px rgba(255,255,255,0.96)) drop-shadow(0 0 18px rgba(255,253,240,0.9)) drop-shadow(0 0 30px rgba(253,230,138,0.65))";

// Exact optical center of the painted glass monitor in works-desk-laptop.jpg
const SCREEN_ORIGIN = "62.2% 55.9%";

// Pixel-measured polygon matching the perspective bevel of the painted dark IDE screen
const SCREEN_CLIP_POLYGON =
  "polygon(48.5% 41.2%, 73.2% 39.2%, 76.1% 69.5%, 50.8% 73.8%)";

export function SelectedWorksMeadow({ onOpenFolders }) {
  const ref = useRef(null);
  const desktopCanvasRef = useRef(null);
  const mobileCanvasRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [opening, setOpening] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const sceneScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [1, 1.03, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [-14, 34]);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    meadowAudio.playPageFlip();

    const desktopCanvas = desktopCanvasRef.current;
    const mobileCanvas = mobileCanvasRef.current;
    const activeCanvas =
      desktopCanvas && desktopCanvas.offsetParent !== null
        ? desktopCanvas
        : mobileCanvas;
    const rect = activeCanvas?.getBoundingClientRect();

    const screenCenterX = rect
      ? rect.left + rect.width * 0.622
      : window.innerWidth * 0.622;
    const screenCenterY = rect
      ? rect.top + rect.height * 0.559
      : window.innerHeight * 0.559;

    onOpenFolders?.({
      x: screenCenterX,
      y: screenCenterY,
      delayMs: 440,
    });

    setTimeout(() => setOpening(false), 1000);
  };

  const renderLaptopStage = () => (
    <>
      <img
        src={worksDeskLaptop}
        alt="Walnut software engineer desk with open laptop displaying code at twilight"
        className="h-full w-full object-fill"
      />

      {/* Animated Drifting Clouds outside panoramic twilight window */}
      <div
        style={{ left: "0%", top: "4%", width: "78%", height: "48%" }}
        className="pointer-events-none absolute overflow-hidden z-[5]"
      >
        <svg
          viewBox="0 0 260 90"
          style={{ animationDelay: "-14s" }}
          className="cloud-pass-slow absolute top-[18%] left-0 w-[210px] opacity-25"
        >
          <path
            d="M28 72 H225 C242 72 252 60 245 45 C239 32 222 29 211 33 C205 14 185 4 166 11 C156 14 149 21 145 29 C136 18 118 14 103 22 C93 27 88 36 86 44 C70 38 50 44 43 57 C32 56 22 63 28 72 Z"
            fill="#FDE2C8"
          />
        </svg>
        <svg
          viewBox="0 0 220 75"
          style={{ animationDelay: "-28s" }}
          className="cloud-pass-med absolute top-[46%] left-0 w-[160px] opacity-20"
        >
          <path
            d="M20 62 H195 C210 62 216 50 207 39 C199 30 184 30 176 34 C170 16 150 9 134 17 C124 22 119 29 116 36 C103 25 84 26 74 37 C61 32 45 38 40 49 C28 48 16 54 20 62 Z"
            fill="#FFEAD5"
          />
        </svg>
      </div>

      {/* Feathered Outer-Glow Silhouette Cutout over the Painted Laptop */}
      <img
        src={worksLaptopCutout}
        alt=""
        aria-hidden="true"
        style={{
          left: "45.9821%",
          top: "36.9048%",
          width: "47.9911%",
          height: "57.0106%",
          filter: LAPTOP_HALO,
        }}
        className={`pointer-events-none absolute z-20 transition-opacity duration-300 ${
          hovered || opening ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Exact Trapezoid Inside-Monitor Reveal (morphs cleanly into #F6F3EC Studio Folders as lens enters the glass!) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={opening ? { opacity: [0, 0, 0.55, 1] } : { opacity: 0 }}
        transition={{
          duration: 0.62,
          times: [0, 0.38, 0.72, 1],
          ease: "easeInOut",
        }}
        style={{ clipPath: SCREEN_CLIP_POLYGON }}
        className="pointer-events-none absolute inset-0 z-[25] bg-[#F6F3EC]"
      >
        {/* Subtle Bosla folder silhouette inside the glass right before crossing into the workspace */}
        <div
          style={{ left: "50%", top: "45%", width: "23%", height: "23%" }}
          className="absolute flex flex-col justify-between p-2 opacity-80"
        >
          <div className="flex gap-1">
            <div className="h-2.5 w-8 rounded-t bg-[#1D3557]" />
            <div className="h-2.5 w-9 rounded-t bg-[#E3A869]" />
            <div className="h-2.5 w-8 rounded-t bg-[#115E59]" />
          </div>
          <div className="flex-1 rounded-b-lg rounded-tr-lg bg-[#1D3557] shadow-md p-2">
            <div className="h-2 w-12 rounded bg-white/80 mb-1" />
            <div className="h-1 w-20 rounded bg-white/40" />
          </div>
        </div>
      </motion.div>

      {/* Interactive Transparent Hitbox strictly over the Painted Laptop */}
      <button
        type="button"
        onClick={handleOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Open flagship software projects"
        style={{
          left: "46.5%",
          top: "38%",
          width: "45%",
          height: "53%",
        }}
        className="absolute z-30 cursor-pointer bg-transparent focus:outline-none"
      >
        <motion.span
          animate={opening ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.16 }}
          className={`animate-soft-bob pointer-events-none absolute -top-6 sm:-top-7 left-[10%] sm:left-[18%] whitespace-nowrap rounded-full px-2.5 lg:px-4 py-1 lg:py-1.5 font-mono text-[9px] lg:text-[11px] font-semibold shadow-[0_10px_28px_rgba(0,0,0,0.3)] backdrop-blur-md transition-colors duration-300 ${
            hovered
              ? "bg-white text-[#141B2D] scale-105"
              : "bg-white/85 text-[#141B2D]"
          }`}
        >
          {hovered
            ? "open 03 flagship case studies →"
            : "click laptop to explore systems →"}
        </motion.span>
      </button>
    </>
  );

  return (
    <section
      id="work-intro"
      ref={ref}
      className="relative w-full overflow-hidden bg-[#141B2D]"
    >
      {/* ================= DESKTOP STAGE (lg+ >= 1024px) ================= */}
      <div className="hidden lg:block relative h-[100svh] min-h-[580px] w-full overflow-hidden">
        {/* Outer wrapper handles CSS centering (-translate-x-1/2) & gentle scroll parallax without fighting click camera dive */}
        <div
          ref={desktopCanvasRef}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[max(100vw,177.78vh)] h-[max(100vh,56.25vw)]"
        >
          <motion.div
            style={{ scale: sceneScale }}
            className="h-full w-full origin-[62.2%_55.9%]"
          >
            {/* Single Smooth Camera Push Straight Inside the Laptop Display */}
            <motion.div
              animate={
                opening
                  ? { scale: 4.55, rotateZ: -1.6 }
                  : { scale: 1, rotateZ: 0 }
              }
              transition={{ duration: 0.64, ease: [0.72, 0, 0.24, 1] }}
              style={{ transformOrigin: SCREEN_ORIGIN }}
              className="relative h-full w-full"
            >
              {renderLaptopStage()}
            </motion.div>
          </motion.div>
        </div>

        {/* Soft Left Window Scrim fades smoothly away as camera enters laptop */}
        <motion.div
          animate={opening ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.24 }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0F172A]/50 to-transparent z-10"
        />

        {/* Left Display Typography slides aside naturally as lens dives into monitor */}
        <motion.div
          style={{ y: textY }}
          animate={
            opening
              ? { opacity: 0, x: -90, scale: 0.94 }
              : { opacity: 1, x: 0, scale: 1 }
          }
          transition={{ duration: 0.28, ease: "easeIn" }}
          className="pointer-events-none select-none absolute left-8 xl:left-14 top-[14%] z-20 max-w-[44vw]"
        >
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#0F172A]/60 px-3.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FDE68A] backdrop-blur-sm border border-white/20">
            // Architecture &amp; Deployed Builds
          </p>
          <h2 className="hero-display-shadow font-display font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#FFFDF8] text-[clamp(2.4rem,5.8vw,6rem)]">
            <span className="block">SELECTED</span>
            <span className="block text-[#FDE68A]">SYSTEMS</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/90 hero-display-shadow">
            From ITI&apos;s .NET graduation platform to bilingual freelance builds —
            open the laptop to step through each architecture.
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleOpen}
          animate={opening ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 font-mono text-[11px] font-semibold text-[#141B2D] backdrop-blur-md transition-all hover:bg-white hover:scale-105 shadow-lg whitespace-nowrap"
        >
          <span>Click the laptop to open systems</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#1D3557]" />
        </motion.button>
      </div>

      {/* ================= MOBILE & TABLET SEAMLESS FULL-SCREEN LAPTOP STAGE (< 1024px) ================= */}
      <div className="lg:hidden relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#1D2842]">
        {/* Continuous Painted Twilight Sky Filling Upper Frame Seamlessly */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[56%] overflow-hidden">
          <img
            src={skyTwilight}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/55 via-transparent to-[#1D2842]/30" />
        </div>

        {/* Full-Bleed Walnut Studio Desk Floor Under Laptop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-gradient-to-b from-[#5E3A22] via-[#412614] to-[#231309]"
        />

        {/* Edge-to-Edge Illustrated Laptop Scene at Native 16:9 Ratio */}
        <div
          ref={mobileCanvasRef}
          className="absolute inset-x-0 bottom-[52px] sm:bottom-[58px] w-full overflow-visible"
        >
          <motion.div
            animate={opening ? { scale: 4.1, rotateZ: -1.5 } : { scale: 1, rotateZ: 0 }}
            transition={{ duration: 0.62, ease: [0.72, 0, 0.24, 1] }}
            style={{
              transformOrigin: SCREEN_ORIGIN,
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 94%, transparent 100%)",
            }}
            className="relative w-[178%] -left-[78%] aspect-video"
          >
            {renderLaptopStage()}
          </motion.div>
        </div>

        {/* Left-Aligned Header Safely Below Fixed Top Bar */}
        <motion.div
          animate={opening ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.24 }}
          className="pointer-events-none select-none relative z-20 px-4 sm:px-8 pt-[76px] space-y-2 max-w-[92vw]"
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-[#0F172A]/60 px-3 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#FDE68A] backdrop-blur-sm border border-white/20">
            // Architecture &amp; Deployed Builds
          </p>
          <h2 className="hero-display-shadow font-display font-black uppercase leading-[0.88] tracking-[-0.03em] text-[#FFFDF8] text-[clamp(2.4rem,10.5vw,3.9rem)]">
            SELECTED
            <br />
            <span className="text-[#FDE68A]">SYSTEMS</span>
          </h2>
          <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-white/90 hero-display-shadow">
            From ITI&apos;s .NET graduation platform to freelance builds — tap the
            laptop to dive inside.
          </p>
        </motion.div>

        {/* Bottom Floating Pill Matching Desktop */}
        <motion.button
          type="button"
          onClick={handleOpen}
          animate={opening ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold text-[#141B2D] backdrop-blur-md shadow-lg whitespace-nowrap"
        >
          <span>Tap the laptop to open systems</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#1D3557]" />
        </motion.button>
      </div>
    </section>
  );
}
