import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import heroStudio from "../../assets/studio/hero-studio.jpg";
import skyTwilight from "../../assets/studio/sky-twilight.jpg";
import laptopCutout from "../../assets/studio/laptop-cutout.png";
import bookCutout from "../../assets/studio/book-cutout.png";
import headphonesCutout from "../../assets/studio/headphones-cutout.png";
import { meadowAudio } from "../../utils/meadowAudio";

const CAT_DEV_LINES = [
  "mrrp, 0 prod bugs today 🐾",
  "purr... all unit tests green!",
  "git push origin main ♪",
  "tap the laptop to inspect systems →",
];

const LAMP_DUST = [
  { left: "78%", top: "34%", dur: "5.8s", delay: "0s" },
  { left: "83%", top: "42%", dur: "6.9s", delay: "1.1s" },
  { left: "88%", top: "38%", dur: "7.2s", delay: "2.3s" },
  { left: "80%", top: "50%", dur: "6.4s", delay: "0.7s" },
  { left: "86%", top: "54%", dur: "7.8s", delay: "1.8s" },
];

const HALO_FILTER =
  "drop-shadow(0 0 7px rgba(255,255,255,0.96)) drop-shadow(0 0 16px rgba(255,253,240,0.9)) drop-shadow(0 0 26px rgba(255,253,240,0.65))";

export function HeroMeadow({
  soundPlaying,
  onToggleSound,
  onOpenLaptop,
  onOpenNotebook,
  onOpenCertificates,
  onOpenContact,
}) {
  const [elapsed, setElapsed] = useState(0);
  const [hoveredObj, setHoveredObj] = useState(null);
  const [catLineIdx, setCatLineIdx] = useState(-1);
  const [catPop, setCatPop] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState(null);
  const totalSeconds = 180;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 100, damping: 24 });
  const smy = useSpring(my, { stiffness: 100, damping: 24 });
  const titleX = useTransform(smx, [-1, 1], [-10, 10]);
  const titleY = useTransform(smy, [-1, 1], [-6, 6]);

  useEffect(() => {
    if (!soundPlaying) return;
    const t = setInterval(() => {
      setElapsed((prev) => (prev + 1) % totalSeconds);
    }, 1000);
    return () => clearInterval(t);
  }, [soundPlaying]);

  const handleMouseMove = (e) => {
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
    my.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const handleCatClick = () => {
    meadowAudio.playMeow();
    setCatLineIdx((prev) => (prev + 1) % CAT_DEV_LINES.length);
    setCatPop(true);
    setTimeout(() => setCatPop(false), 3200);
  };

  const launchPortal = (callback, e, originCss = "50% 60%") => {
    if (zoomOrigin) return;
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x =
      typeof e?.clientX === "number" && e.clientX > 0
        ? e.clientX
        : rect
        ? rect.left + rect.width / 2
        : window.innerWidth / 2;
    const y =
      typeof e?.clientY === "number" && e.clientY > 0
        ? e.clientY
        : rect
        ? rect.top + rect.height / 2
        : window.innerHeight / 2;

    setZoomOrigin(originCss);
    callback?.({ x, y });
    setTimeout(() => setZoomOrigin(null), 520);
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const renderHotspots = () => (
    <>
      {/* Animated Twilight Clouds drifting OUTSIDE the Panoramic Window */}
      <div
        style={{ left: "10%", top: "4%", width: "34%", height: "52%" }}
        className="pointer-events-none absolute overflow-hidden z-[5]"
      >
        <svg
          viewBox="0 0 260 90"
          style={{ animationDelay: "-8s" }}
          className="cloud-pass-slow absolute top-[18%] left-0 w-[160px] opacity-35"
        >
          <path
            d="M28 72 H225 C242 72 252 60 245 45 C239 32 222 29 211 33 C205 14 185 4 166 11 C156 14 149 21 145 29 C136 18 118 14 103 22 C93 27 88 36 86 44 C70 38 50 44 43 57 C32 56 22 63 28 72 Z"
            fill="#FDE2C8"
          />
        </svg>
        <svg
          viewBox="0 0 220 75"
          style={{ animationDelay: "-22s" }}
          className="cloud-pass-med absolute top-[46%] left-0 w-[135px] opacity-25"
        >
          <path
            d="M20 62 H195 C210 62 216 50 207 39 C199 30 184 30 176 34 C170 16 150 9 134 17 C124 22 119 29 116 36 C103 25 84 26 74 37 C61 32 45 38 40 49 C28 48 16 54 20 62 Z"
            fill="#FFEAD5"
          />
        </svg>
      </div>

      {/* Golden Desk-Lamp Ambient Motes */}
      <div className="pointer-events-none absolute inset-0 z-[6]">
        {LAMP_DUST.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              top: p.top,
              "--dur": p.dur,
              "--delay": p.delay,
            }}
            className="pollen-dot absolute h-1.5 w-1.5 rounded-full bg-[#FDE68A] blur-[0.5px]"
          />
        ))}
      </div>

      {/* === EXACT SILHOUETTE OUTER-GLOW CUTOUT OVERLAYS (zero lines, zero boxes!) === */}
      {/* Laptop Cutout Halo */}
      <img
        src={laptopCutout}
        alt=""
        aria-hidden="true"
        style={{
          left: "64.9554%",
          top: "53.9683%",
          width: "31.9940%",
          height: "33.9947%",
          filter: HALO_FILTER,
        }}
        className={`pointer-events-none absolute z-20 transition-opacity duration-300 ${
          hoveredObj === "laptop" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Open Notebook Cutout Halo */}
      <img
        src={bookCutout}
        alt=""
        aria-hidden="true"
        style={{
          left: "56.9940%",
          top: "76.9841%",
          width: "25.9673%",
          height: "20.8995%",
          filter: HALO_FILTER,
        }}
        className={`pointer-events-none absolute z-20 transition-opacity duration-300 ${
          hoveredObj === "book" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Headphones Cutout Halo */}
      <img
        src={headphonesCutout}
        alt=""
        aria-hidden="true"
        style={{
          left: "41.9643%",
          top: "75.9259%",
          width: "16.9643%",
          height: "21.0317%",
          filter: HALO_FILTER,
        }}
        className={`pointer-events-none absolute z-20 transition-opacity duration-300 ${
          hoveredObj === "headphones" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* === 1. CAT ON WINDOW SILL (NO highlight/outline around cat — only cute meow!) === */}
      <button
        type="button"
        onClick={handleCatClick}
        aria-label="Tap the cat to say hi"
        style={{ left: "14.5%", top: "62%", width: "14.5%", height: "15%" }}
        className="absolute z-30 cursor-pointer bg-transparent focus:outline-none"
      >
        <AnimatePresence>
          {catPop && catLineIdx >= 0 && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              {CAT_DEV_LINES[catLineIdx]}
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* === 1.5 CERTIFICATE CREDENTIALS FRAME ON WINDOW SILL BESIDE PLANT → CERTIFICATES (#certificates) === */}
      <button
        type="button"
        onClick={(e) => launchPortal(onOpenCertificates, e, "39% 65%")}
        onMouseEnter={() => setHoveredObj("cert")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Go to Certificates section"
        style={{ left: "36.5%", top: "61.8%", width: "5.8%", height: "9.0%" }}
        className="group absolute z-[35] cursor-pointer bg-transparent focus:outline-none"
      >
        {/* Warm dusk-shaded miniature oak diploma frame resting directly down on window sill beside potted plant */}
        <svg
          viewBox="0 0 112 96"
          style={{
            filter:
              hoveredObj === "cert"
                ? HALO_FILTER
                : "drop-shadow(0 4px 6px rgba(24,14,8,0.48))",
            transform: "perspective(420px) rotateY(-10deg) rotateZ(-1.5deg)",
          }}
          className={`h-full w-full transition-transform duration-300 ${
            hoveredObj === "cert" ? "-translate-y-1 scale-[1.08]" : ""
          }`}
          fill="none"
        >
          <defs>
            <linearGradient id="sillParchment" x1="18" y1="20" x2="94" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5E4C3" />
              <stop offset="100%" stopColor="#DEC092" />
            </linearGradient>
          </defs>
          {/* Soft contact shadow flush onto wooden window sill */}
          <ellipse cx="56" cy="91" rx="45" ry="4" fill="rgba(22,12,6,0.48)" />
          {/* Warm Cedar Outer Wood Frame (color-matched to window rail) */}
          <rect
            x="10"
            y="14"
            width="92"
            height="75"
            rx="5"
            fill="#6A3F24"
            stroke="#2B190E"
            strokeWidth="2.6"
          />
          {/* Sunlit Top-Left Warm Rim Bevel */}
          <path d="M13 83 V17 H99" stroke="#D19A61" strokeWidth="1.6" strokeOpacity="0.68" />
          {/* Inner Warm Twilight Parchment */}
          <rect
            x="19"
            y="22"
            width="74"
            height="59"
            rx="2.5"
            fill="url(#sillParchment)"
            stroke="#3B2314"
            strokeWidth="1.8"
          />
          {/* Certificate Header & Calligraphy Accent Lines */}
          <line x1="32" y1="33" x2="80" y2="33" stroke="#1D3557" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="27" y1="43" x2="69" y2="43" stroke="#6E5844" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="51" x2="64" y2="51" stroke="#6E5844" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="59" x2="54" y2="59" stroke="#8B725B" strokeWidth="1.8" strokeLinecap="round" />
          {/* Miniature Crimson Ribbon & Warm Gold Wax Seal */}
          <path d="M74 57 L71 75 L78 71 L85 75 L82 57" fill="#B91C1C" stroke="#2B190E" strokeWidth="1.4" />
          <circle cx="78" cy="55" r="8.5" fill="#F59E0B" stroke="#2B190E" strokeWidth="1.8" />
          <circle cx="78" cy="55" r="4.2" fill="#FDE68A" />
        </svg>

        <AnimatePresence>
          {hoveredObj === "cert" && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/95 px-3.5 py-1.5 text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              my credentials · certificates →
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* === 2. HEADPHONES ON DESK → CONTACT (#contact) === */}
      <button
        type="button"
        onClick={(e) => launchPortal(onOpenContact, e, "50% 86%")}
        onMouseEnter={() => setHoveredObj("headphones")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Go to Contact section"
        style={{ left: "43%", top: "78%", width: "14.5%", height: "17%" }}
        className="absolute z-[35] cursor-pointer bg-transparent focus:outline-none"
      >
        <AnimatePresence>
          {hoveredObj === "headphones" && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              let&apos;s talk · contact me →
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* === 3. OPEN NOTEBOOK ON DESK → ABOUT (#about) === */}
      <button
        type="button"
        onClick={(e) => launchPortal(onOpenNotebook, e, "70% 88%")}
        onMouseEnter={() => setHoveredObj("book")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Go to About Me section"
        style={{ left: "58.5%", top: "80%", width: "22.5%", height: "16.5%" }}
        className="absolute z-[35] cursor-pointer bg-transparent focus:outline-none"
      >
        <AnimatePresence>
          {hoveredObj === "book" && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              about me · read journal →
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* === 4. SILVER LAPTOP ON DESK → SYSTEMS (#work-intro) === */}
      <button
        type="button"
        onClick={(e) => launchPortal(onOpenLaptop, e, "81% 69%")}
        onMouseEnter={() => setHoveredObj("laptop")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Go to Selected Systems"
        style={{ left: "67%", top: "56%", width: "28%", height: "28%" }}
        className="absolute z-30 cursor-pointer bg-transparent focus:outline-none"
      >
        <span
          className={`animate-soft-bob pointer-events-none absolute top-[48%] -left-[22%] lg:-left-[34%] whitespace-nowrap rounded-full px-2 lg:px-3.5 py-0.5 lg:py-1.5 text-[9px] lg:text-xs font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-300 ${
            hoveredObj === "laptop"
              ? "bg-white/95 text-[#141B2D] scale-105"
              : "bg-white/75 text-[#141B2D]"
          }`}
        >
          psst, my systems live in there →
        </span>
      </button>
    </>
  );

  const VinylPlayerPill = () => (
    <div className="inline-flex items-center gap-3 sm:gap-4 rounded-full border border-white/45 bg-[#CBD5E1]/60 px-3 py-2 sm:px-4 sm:py-2.5 shadow-[0_14px_40px_rgba(15,23,42,0.35)] backdrop-blur-md pointer-events-auto">
      <div
        className={`relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-full bg-[#111827] shadow-inner border-2 border-[#273244] flex items-center justify-center ${
          soundPlaying ? "vinyl-spinning" : ""
        }`}
      >
        <div className="h-4 w-4 rounded-full bg-[#F59E0B] border border-[#B45309] flex items-center justify-center">
          <div className="h-1.5 w-1.5 rounded-full bg-[#111827]" />
        </div>
        <div className="pointer-events-none absolute inset-1 rounded-full border border-white/10" />
      </div>

      <div className="flex flex-col items-center gap-1 min-w-[125px] sm:min-w-[155px]">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
            Late Night Code
          </span>
          {soundPlaying && (
            <span className="flex items-end gap-[2px] h-3">
              <span className="eq-bar w-[2px] bg-[#1D3557]" style={{ animationDelay: "0s" }} />
              <span className="eq-bar w-[2px] bg-[#1D3557]" style={{ animationDelay: "0.2s" }} />
              <span className="eq-bar w-[2px] bg-[#1D3557]" style={{ animationDelay: "0.4s" }} />
            </span>
          )}
        </div>

        <div className="flex w-full items-center gap-1.5 font-mono text-[9px] text-[#0F172A]/85">
          <span>{formatTime(elapsed)}</span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/65">
            <div
              className="h-full rounded-full bg-[#1D3557] transition-all duration-300"
              style={{ width: `${(elapsed / totalSeconds) * 100}%` }}
            />
          </div>
          <span>3:00</span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundPlaying ? "Pause studio lofi" : "Play studio lofi"}
          className="mt-0.5 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#1D3557] text-white shadow-md transition-transform hover:scale-110 hover:bg-[#142640]"
        >
          {soundPlaying ? (
            <Pause className="h-3 w-3 fill-current" />
          ) : (
            <Play className="h-3 w-3 fill-current ml-0.5" />
          )}
        </button>
      </div>

      <div
        className={`relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-full bg-[#111827] shadow-inner border-2 border-[#273244] flex items-center justify-center ${
          soundPlaying ? "vinyl-spinning" : ""
        }`}
        style={{ animationDirection: "reverse" }}
      >
        <div className="h-4 w-4 rounded-full bg-[#F59E0B] border border-[#B45309] flex items-center justify-center">
          <div className="h-1.5 w-1.5 rounded-full bg-[#111827]" />
        </div>
        <div className="pointer-events-none absolute inset-1 rounded-full border border-white/10" />
      </div>
    </div>
  );

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-hidden select-none bg-[#17223B]"
    >
      {/* ================= DESKTOP STAGE (lg+ >= 1024px) ================= */}
      <div className="hidden lg:block relative h-[100svh] min-h-[560px] w-full overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[max(100vw,177.78vh)] h-[max(100vh,56.25vw)]">
          <motion.div
            animate={
              zoomOrigin
                ? { scale: 1.28, opacity: 0.22 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: zoomOrigin || "50% 50%" }}
            className="relative h-full w-full"
          >
            <img
              src={heroStudio}
              alt="Osama Elgendy relaxing at his software engineering studio desk"
              className="h-full w-full object-fill"
            />
            {renderHotspots()}
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0F172A]/45 to-transparent z-10" />

        <motion.div
          style={{ x: titleX, y: titleY }}
          className="pointer-events-none absolute left-8 xl:left-12 top-[11%] z-20 flex flex-col items-start gap-3 max-w-[44vw]"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#0F172A]/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/95 backdrop-blur-sm border border-white/25">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
              Full-Stack Software Engineer · .NET · Laravel · React
            </p>
            <h1 className="hero-display-shadow font-display font-black uppercase tracking-[-0.03em] leading-[0.89] text-[#FFFDF8] text-[clamp(2.2rem,5vw,5.1rem)]">
              <span className="block">WHERE</span>
              <span className="block">SYSTEMS</span>
              <span className="block text-[#FDE68A]">GROW</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="mt-1"
          >
            <VinylPlayerPill />
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute bottom-4 left-8 xl:left-12 z-30 flex items-center gap-2 rounded-full bg-[#0F172A]/60 px-3.5 py-1.5 font-mono text-[10px] text-white/95 backdrop-blur-md border border-white/20">
          <span>
            Laptop → Systems · Window Plaque → Certificates · Notebook → About · Headphones → Contact
          </span>
        </div>
      </div>

      {/* ================= MOBILE & TABLET SEAMLESS FULL-SCREEN STUDIO STAGE (< 1024px) ================= */}
      <div className="lg:hidden relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#2E1E13]">
        {/* Continuous Painted Twilight Sky Filling Upper Studio Window Seamlessly */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%] overflow-hidden">
          <img
            src={skyTwilight}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/45 via-transparent to-[#2E1E13]/35" />
        </div>

        {/* Full-Bleed Walnut Studio Desk Bottom Extension so Tall 9:20 Screens Have Zero Gaps */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-[#784A2A] via-[#56331B] to-[#321B0D]"
        />

        {/* Exact Desktop Hero Artwork Pinned Full-Width & Seamless (shows Plaque, Headphones, Osama, Notebook & Laptop at native 16:9!) */}
        <div className="absolute inset-x-0 bottom-[38px] sm:bottom-[44px] w-full overflow-visible">
          <motion.div
            animate={
              zoomOrigin
                ? { scale: 1.24, opacity: 0.22 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: zoomOrigin || "50% 60%",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 94%, transparent 100%)",
            }}
            className="relative w-[164%] -left-[58%] aspect-video"
          >
            <img
              src={heroStudio}
              alt="Osama Elgendy relaxing at his software engineering studio desk"
              className="h-full w-full object-fill"
            />
            {renderHotspots()}
          </motion.div>
        </div>

        {/* Top Typography Safely Below Fixed Header Pill (Zero Overlap!) */}
        <div className="pointer-events-none relative z-20 px-4 sm:px-8 pt-[74px] flex flex-col items-start gap-2.5 max-w-[92vw]">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/60 px-2.5 py-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-white/95 backdrop-blur-md border border-white/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] animate-pulse shrink-0" />
            <span>Full-Stack Software Engineer · .NET · Laravel · React</span>
          </p>

          <h1 className="hero-display-shadow font-display font-black uppercase tracking-[-0.03em] leading-[0.88] text-[#FFFDF8] text-[clamp(2.35rem,10.5vw,3.9rem)]">
            <span className="block">WHERE</span>
            <span className="block">SYSTEMS</span>
            <span className="block text-[#FDE68A]">GROW</span>
          </h1>

          <div className="origin-top-left scale-[0.88] xs:scale-95 sm:scale-100">
            <VinylPlayerPill />
          </div>
        </div>

        {/* Sleek Desktop-Matching Bottom Interactive Cue Bar (Every Tag Is Tap-Enabled!) */}
        <div className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-[#0F172A]/75 px-3 py-1.5 font-mono text-[10px] text-white/95 backdrop-blur-md border border-white/20 shadow-lg">
            <button
              type="button"
              onClick={(e) => launchPortal(onOpenLaptop, e, "50% 50%")}
              className="rounded-full px-2 py-0.5 hover:bg-white/15 active:scale-95 transition-all"
            >
              Laptop → Systems
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={(e) => launchPortal(onOpenCertificates, e, "50% 50%")}
              className="rounded-full px-2 py-0.5 hover:bg-white/15 active:scale-95 transition-all"
            >
              Plaque → Certs
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={(e) => launchPortal(onOpenNotebook, e, "50% 50%")}
              className="rounded-full px-2 py-0.5 hover:bg-white/15 active:scale-95 transition-all"
            >
              Book → About
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={(e) => launchPortal(onOpenContact, e, "50% 50%")}
              className="rounded-full px-2 py-0.5 hover:bg-white/15 active:scale-95 transition-all"
            >
              Audio → Contact
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
