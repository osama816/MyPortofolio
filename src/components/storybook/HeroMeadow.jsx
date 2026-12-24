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

const MUG_DEV_LINES = [
  "espresso brewed · deploy ready ☕",
  "turning coffee into clean .NET APIs ☕",
  "dark roast · zero runtime exceptions ☕",
  "fresh cup · architecture flowing ☕",
];

const LAMP_DUST = [
  { left: "78%", top: "34%", dur: "5.2s", delay: "0s" },
  { left: "83%", top: "42%", dur: "6.1s", delay: "1.1s" },
  { left: "88%", top: "38%", dur: "6.6s", delay: "2.3s" },
  { left: "80%", top: "50%", dur: "5.8s", delay: "0.7s" },
  { left: "86%", top: "54%", dur: "7.0s", delay: "1.8s" },
  { left: "75%", top: "44%", dur: "6.4s", delay: "2.9s" },
  { left: "90%", top: "47%", dur: "5.5s", delay: "0.4s" },
];

const WINDOW_CLOUDS = [
  {
    id: "sunset-high",
    top: "8%",
    widthClass: "w-[46%]",
    dur: "22s",
    delay: "-4s",
    opacity: "opacity-65",
    fill: "#FDE2C8",
    highlight: "#FFF7ED",
  },
  {
    id: "rose-mid",
    top: "26%",
    widthClass: "w-[54%]",
    dur: "29s",
    delay: "-16s",
    opacity: "opacity-55",
    fill: "#FDBA8C",
    highlight: "#FDE8D7",
  },
  {
    id: "lavender-top",
    top: "4%",
    widthClass: "w-[36%]",
    dur: "18s",
    delay: "-11s",
    opacity: "opacity-45",
    fill: "#DDD6FE",
    highlight: "#F5F3FF",
  },
  {
    id: "horizon-gold",
    top: "41%",
    widthClass: "w-[48%]",
    dur: "25s",
    delay: "-22s",
    opacity: "opacity-50",
    fill: "#FDE68A",
    highlight: "#FFFBEB",
  },
];

const HALO_FILTER =
  "drop-shadow(0 0 7px rgba(255,255,255,0.96)) drop-shadow(0 0 16px rgba(255,253,240,0.9)) drop-shadow(0 0 26px rgba(255,253,240,0.65))";

function PainterlyCloudSvg({ fill, highlight }) {
  return (
    <svg viewBox="0 0 280 96" className="w-full h-auto drop-shadow-[0_4px_12px_rgba(251,146,60,0.22)]" fill="none">
      <path
        d="M28 74 H238 C258 74 268 60 258 45 C251 34 234 31 222 36 C214 14 191 4 170 12 C158 17 151 25 147 33 C136 20 116 16 100 25 C89 31 84 41 81 49 C64 43 44 49 38 61 C26 60 18 66 28 74 Z"
        fill={fill}
      />
      <path
        d="M84 42 C96 27 122 21 139 32 C152 17 181 10 202 24 C214 31 218 42 224 44 C194 42 152 46 84 42 Z"
        fill={highlight}
        fillOpacity="0.6"
      />
    </svg>
  );
}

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
  const [mugLineIdx, setMugLineIdx] = useState(-1);
  const [mugPop, setMugPop] = useState(false);
  const [mugSteamBoost, setMugSteamBoost] = useState(false);
  const [lampWarmBoost, setLampWarmBoost] = useState(true);
  const [lampPop, setLampPop] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState(null);
  const totalSeconds = 180;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 100, damping: 24 });
  const smy = useSpring(my, { stiffness: 100, damping: 24 });
  const titleX = useTransform(smx, [-1, 1], [-10, 10]);
  const titleY = useTransform(smy, [-1, 1], [-6, 6]);
  const skyShiftX = useTransform(smx, [-1, 1], [6, -6]);
  const skyShiftY = useTransform(smy, [-1, 1], [4, -4]);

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

  const handleMugClick = () => {
    meadowAudio.playMugClink();
    setMugLineIdx((prev) => (prev + 1) % MUG_DEV_LINES.length);
    setMugPop(true);
    setMugSteamBoost(true);
    setTimeout(() => setMugSteamBoost(false), 2000);
    setTimeout(() => setMugPop(false), 3200);
  };

  const handleLampClick = () => {
    meadowAudio.playLampSwitch();
    setLampWarmBoost((prev) => !prev);
    setLampPop(true);
    setTimeout(() => setLampPop(false), 2200);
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
      {/* === 0A. LIVE MOVING TWILIGHT CLOUDS OUTSIDE PANORAMIC WINDOW (Behind Window Wood Frames!) === */}
      {/* Right main panoramic window glass aperture */}
      <motion.div
        style={{
          x: skyShiftX,
          y: skyShiftY,
          left: "10.6%",
          top: "0%",
          width: "32.6%",
          height: "65.5%",
          clipPath: "polygon(0% 0%, 19% 0%, 100% 15.5%, 100% 99%, 0% 100%)",
        }}
        className="pointer-events-none absolute overflow-hidden z-[5]"
      >
        {WINDOW_CLOUDS.map((c) => (
          <div
            key={c.id}
            style={{
              top: c.top,
              "--cloud-dur": c.dur,
              "--cloud-delay": c.delay,
            }}
            className={`window-cloud-track pointer-events-none absolute inset-x-0 ${c.opacity}`}
          >
            <div className={c.widthClass}>
              <PainterlyCloudSvg fill={c.fill} highlight={c.highlight} />
            </div>
          </div>
        ))}

        {/* Soft twinkling sunset horizon glow sparkles */}
        <span
          style={{ left: "26%", top: "14%" }}
          className="absolute h-1 w-1 rounded-full bg-white/80 animate-pulse"
        />
        <span
          style={{ left: "72%", top: "24%", animationDelay: "1.1s" }}
          className="absolute h-1 w-1 rounded-full bg-amber-100/80 animate-pulse"
        />
      </motion.div>

      {/* Far-left panoramic window glass aperture (left of vertical wooden bar) */}
      <motion.div
        style={{
          x: skyShiftX,
          y: skyShiftY,
          left: "0%",
          top: "0%",
          width: "8.6%",
          height: "65%",
        }}
        className="pointer-events-none absolute overflow-hidden z-[5]"
      >
        <div
          style={{
            top: "14%",
            "--cloud-dur": "22s",
            "--cloud-delay": "-12s",
          }}
          className="window-cloud-track pointer-events-none absolute inset-x-0 opacity-45"
        >
          <div className="w-[140%]">
            <PainterlyCloudSvg fill="#FDE2C8" highlight="#FFF7ED" />
          </div>
        </div>
      </motion.div>

      {/* === 0B. SILKY CURLING ANIMATED COFFEE STEAM ABOVE WINDOW SILL MUG === */}
      <div
        style={{ left: "29.3%", top: "45.5%", width: "5.2%", height: "21.5%" }}
        className="pointer-events-none absolute overflow-visible z-[15]"
      >
        {/* Soft warm steam haze glow at mug rim */}
        <div
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-5 w-7 rounded-full blur-md transition-all duration-500 ${
            mugSteamBoost ? "bg-amber-100/65 scale-125" : "bg-amber-100/35"
          }`}
        />

        {/* Ribbon 1: Center silky rising S-curve wisp */}
        <svg
          viewBox="0 0 60 110"
          style={{
            "--steam-dur": mugSteamBoost ? "2.6s" : "4.2s",
            "--steam-delay": "0s",
          }}
          className="coffee-steam-a absolute inset-0 h-full w-full blur-[0.8px]"
          fill="none"
        >
          <path
            d="M30 104 C20 82 40 62 27 40 C17 22 36 8 28 2"
            stroke="#FFFDF7"
            strokeOpacity="0.72"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </svg>

        {/* Ribbon 2: Left curling aroma swirl */}
        <svg
          viewBox="0 0 60 110"
          style={{
            "--steam-dur": mugSteamBoost ? "3.0s" : "4.8s",
            "--steam-delay": "-1.6s",
          }}
          className="coffee-steam-b absolute inset-0 h-full w-full blur-[1px]"
          fill="none"
        >
          <path
            d="M22 104 C34 80 14 58 28 36 C38 20 20 8 26 2"
            stroke="#FDE68A"
            strokeOpacity="0.62"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Ribbon 3: Right delicate rising highlight vapor */}
        <svg
          viewBox="0 0 60 110"
          style={{
            "--steam-dur": mugSteamBoost ? "2.8s" : "5.1s",
            "--steam-delay": "-3.1s",
          }}
          className="coffee-steam-a absolute inset-0 h-full w-full blur-[1.1px]"
          fill="none"
        >
          <path
            d="M38 104 C26 78 44 56 32 34 C22 18 40 6 34 2"
            stroke="#FFFFFF"
            strokeOpacity="0.54"
            strokeWidth="3.0"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* === 0C. VOLUMETRIC DESK LAMP CONE GLOW & GOLDEN AMBIENT DUST MOTES === */}
      <div
        aria-hidden="true"
        style={{
          left: "61%",
          top: "26%",
          width: "36%",
          height: "62%",
          background:
            "radial-gradient(ellipse 68% 78% at 72% 14%, rgba(253,230,138,0.42), rgba(245,158,11,0.16) 45%, transparent 76%)",
        }}
        className={`pointer-events-none absolute z-[6] mix-blend-screen transition-opacity duration-500 ${
          lampWarmBoost ? "lamp-cone-glow opacity-100" : "opacity-15"
        }`}
      />

      {/* Ambient Floating Golden Lamp Dust Motes */}
      <div
        className={`pointer-events-none absolute inset-0 z-[7] transition-opacity duration-500 ${
          lampWarmBoost ? "opacity-100" : "opacity-35"
        }`}
      >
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

      {/* Live Laptop IDE Rim Light Shimmer */}
      <div
        aria-hidden="true"
        style={{
          left: "66%",
          top: "52%",
          width: "26%",
          height: "24%",
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(56,189,248,0.22), rgba(253,230,138,0.1) 50%, transparent 75%)",
        }}
        className="code-screen-glow pointer-events-none absolute z-[7] mix-blend-screen"
      />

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

      {/* === 1. CAT ON WINDOW SILL (NO highlight/outline — tap to hear meow + dev status!) === */}
      <button
        type="button"
        onClick={handleCatClick}
        aria-label="Tap the cat to say hi"
        style={{ left: "16%", top: "61%", width: "13%", height: "16%" }}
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

      {/* === 1.25 STEAMING COFFEE MUG ON WINDOW SILL (Interactive Ceramic Clink + Roast Note!) === */}
      <button
        type="button"
        onClick={handleMugClick}
        onMouseEnter={() => setHoveredObj("mug")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Tap the steaming coffee mug"
        style={{ left: "29.3%", top: "64%", width: "5.2%", height: "11%" }}
        className="absolute z-[34] cursor-pointer bg-transparent focus:outline-none"
      >
        <AnimatePresence>
          {(mugPop || hoveredObj === "mug") && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/95 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              {mugPop && mugLineIdx >= 0
                ? MUG_DEV_LINES[mugLineIdx]
                : "warm studio brew · tap ☕"}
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
        {/* Tiny subtle pulsing beacon so mobile/desktop visitors know the frame opens Certificates */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(253,230,138,0.95)] animate-ping opacity-75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#FDE68A] ring-2 ring-[#2B190E]/60"
        />

        {/* Warm dusk-shaded miniature oak diploma frame resting flush down on window sill */}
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
          <ellipse cx="56" cy="91" rx="45" ry="4" fill="rgba(22,12,6,0.48)" />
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
          <path d="M13 83 V17 H99" stroke="#D19A61" strokeWidth="1.6" strokeOpacity="0.68" />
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
          <line x1="32" y1="33" x2="80" y2="33" stroke="#1D3557" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="27" y1="43" x2="69" y2="43" stroke="#6E5844" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="51" x2="64" y2="51" stroke="#6E5844" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="59" x2="54" y2="59" stroke="#8B725B" strokeWidth="1.8" strokeLinecap="round" />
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

      {/* === 1.75 INTERACTIVE BRASS DESK LAMP (Toggle Cozy Warm Glow vs Midnight Focus!) === */}
      <button
        type="button"
        onClick={handleLampClick}
        onMouseEnter={() => setHoveredObj("lamp")}
        onMouseLeave={() => setHoveredObj(null)}
        aria-label="Toggle studio desk lamp brightness"
        style={{ left: "80.5%", top: "18%", width: "15.5%", height: "21%" }}
        className="absolute z-[35] cursor-pointer bg-transparent focus:outline-none"
      >
        <AnimatePresence>
          {(lampPop || hoveredObj === "lamp") && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="pointer-events-none absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF7]/95 px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-[#141B2D] shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              {lampWarmBoost ? "studio lamp: warm glow ✨" : "midnight focus: dim mode 🌙"}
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
        {/* Subtle micro beacon on headphones */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 left-[48%] h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.95)] opacity-85"
        />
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
        {/* Subtle micro beacon on journal */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-[18%] h-2 w-2 rounded-full bg-[#FDE68A] shadow-[0_0_8px_rgba(253,230,138,0.95)] opacity-85"
        />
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
          className={`animate-soft-bob pointer-events-none absolute top-[46%] -left-[22%] lg:-left-[34%] whitespace-nowrap rounded-full px-2.5 lg:px-3.5 py-1 lg:py-1.5 text-[9px] lg:text-xs font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-300 ${
            hoveredObj === "laptop"
              ? "bg-white/95 text-[#141B2D] scale-105"
              : "bg-white/80 text-[#141B2D]"
          }`}
        >
          psst, my systems live in there →
        </span>
      </button>
    </>
  );

  const VinylPlayerPill = () => (
    <div className="inline-flex items-center gap-3 sm:gap-4 rounded-full border border-white/45 bg-[#CBD5E1]/65 px-3 py-2 sm:px-4 sm:py-2.5 shadow-[0_14px_40px_rgba(15,23,42,0.38)] backdrop-blur-md pointer-events-auto">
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
      className="relative w-full viewport-lock overflow-hidden select-none bg-[#17223B]"
    >
      {/* ================= DESKTOP STAGE (Landscape >= 1024px) ================= */}
      <div className="studio-desktop-only relative viewport-lock w-full overflow-hidden">
        <div className="studio-16-9-cover absolute bottom-0 left-1/2 -translate-x-1/2">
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
          className="hero-landscape-compact pointer-events-none absolute left-6 lg:left-8 xl:left-12 top-[11%] z-20 flex flex-col items-start gap-3 max-w-[44vw]"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#0F172A]/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/95 backdrop-blur-md border border-white/25 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span>Full-Stack Software Engineer · .NET · Laravel · React</span>
            </p>
            <h1 className="hero-display-shadow font-display font-black uppercase tracking-[-0.03em] leading-[0.89] text-[#FFFDF8] text-[clamp(2.2rem,5vw,5.1rem)]">
              <span className="block">WHERE</span>
              <span className="block">SYSTEMS</span>
              <span className="block bg-gradient-to-b from-[#FFFDF2] via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent">
                GROW
              </span>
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
      </div>

      {/* ================= MOBILE & PORTRAIT TABLET FULL-BLEED STUDIO STAGE ================= */}
      <div className="studio-portrait-only relative viewport-lock w-full overflow-hidden bg-[#161F3A]">
        {/* Continuous Painted Twilight Sky Extending Seamless Window Sunset Upward */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[72%] overflow-hidden">
          <img
            src={skyTwilight}
            alt=""
            aria-hidden="true"
            className="cloud-drift h-full w-full object-cover object-center opacity-95"
          />
          {/* Drifting twilight clouds across the upper sky pane on mobile too */}
          <div
            style={{ top: "16%", "--cloud-dur": "22s", "--cloud-delay": "-5s" }}
            className="window-cloud-track pointer-events-none absolute inset-x-0 opacity-50"
          >
            <div className="w-[46%]">
              <PainterlyCloudSvg fill="#FDE2C8" highlight="#FFF7ED" />
            </div>
          </div>
          <div
            style={{ top: "30%", "--cloud-dur": "29s", "--cloud-delay": "-17s" }}
            className="window-cloud-track pointer-events-none absolute inset-x-0 opacity-40"
          >
            <div className="w-[38%]">
              <PainterlyCloudSvg fill="#FDBA8C" highlight="#FDE8D7" />
            </div>
          </div>
          {/* Soft atmospheric sky-to-horizon gradient (zero harsh muddy horizontal seam!) */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/55 via-transparent to-[#2D2A3E]/45" />
        </div>

        {/* Exact Studio Artwork Pinned Flush to Bottom Edge: outer div handles centering so Framer Motion scale never overrides -translate-x! */}
        <div className="absolute inset-x-0 bottom-0 w-full overflow-visible">
          <div className="relative left-1/2 -translate-x-[62%] w-[152%] sm:w-[128%] sm:-translate-x-[58%] aspect-video">
            <motion.div
              animate={
                zoomOrigin
                  ? { scale: 1.24, opacity: 0.22 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: zoomOrigin || "62% 65%",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 27%, black 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, black 27%, black 100%)",
              }}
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
        </div>

        {/* Clean Single-Line Badge + Display Headline + Vinyl Turntable Above the Scene */}
        <div className="pointer-events-none relative z-20 px-4 sm:px-8 pt-[68px] sm:pt-[78px] flex flex-col items-start gap-2.5 max-w-[94vw]">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/65 px-2.5 py-1 font-mono text-[8.5px] xs:text-[9.5px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-white/95 backdrop-blur-md border border-white/25 whitespace-nowrap shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse shrink-0" />
            <span>Full-Stack Engineer · .NET · Laravel · React</span>
          </p>

          <h1 className="hero-display-shadow font-display font-black uppercase tracking-[-0.03em] leading-[0.87] text-[#FFFDF8] text-[clamp(2.2rem,10vw,3.9rem)]">
            <span className="block">WHERE</span>
            <span className="block">SYSTEMS</span>
            <span className="block bg-gradient-to-b from-[#FFFDF2] via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent">
              GROW
            </span>
          </h1>

          <div className="origin-top-left scale-[0.86] xs:scale-95 sm:scale-100 mt-0.5">
            <VinylPlayerPill />
          </div>
        </div>
      </div>
    </section>
  );
}
