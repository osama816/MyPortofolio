import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { CERTIFICATES } from "../../data/portfolioData";
import { meadowAudio } from "../../utils/meadowAudio";

const CERT_FILTERS = [
  { id: "all", label: "All" },
  { id: "institutes", label: "ITI · NTI · IBM" },
  { id: "cloud", label: "AWS Cloud" },
  { id: "backend", label: "Backend & SQL" },
];

function getCertTheme(cert) {
  const txt = `${cert.name} ${cert.issuer}`.toLowerCase();
  if (txt.includes("aws")) {
    return {
      cat: "cloud",
      short: "AWS",
      track: "Cloud Architecture",
      glow: "rgba(245, 158, 11, 0.24)",
      pillBg: "#F59E0B",
      pillText: "#141B2D",
    };
  }
  if (txt.includes("iti")) {
    return {
      cat: "institutes",
      short: "ITI",
      track: "Full-Stack & GenAI (.NET)",
      glow: "rgba(56, 189, 248, 0.24)",
      pillBg: "#38BDF8",
      pillText: "#0F172A",
    };
  }
  if (txt.includes("nti")) {
    return {
      cat: "institutes",
      short: "NTI",
      track: "Full-Stack Engineering",
      glow: "rgba(20, 184, 166, 0.24)",
      pillBg: "#2DD4BF",
      pillText: "#0F172A",
    };
  }
  if (txt.includes("ibm")) {
    return {
      cat: "institutes",
      short: "IBM",
      track: "Technical Specialization",
      glow: "rgba(96, 165, 250, 0.24)",
      pillBg: "#60A5FA",
      pillText: "#0F172A",
    };
  }
  if (txt.includes("database")) {
    return {
      cat: "backend",
      short: "SQL",
      track: "Database Engineering",
      glow: "rgba(167, 139, 250, 0.24)",
      pillBg: "#A78BFA",
      pillText: "#0F172A",
    };
  }
  return {
    cat: "backend",
    short: "PHP",
    track: "Backend Track",
    glow: "rgba(129, 140, 248, 0.24)",
    pillBg: "#818CF8",
    pillText: "#0F172A",
  };
}

/** Smooth circular distance so 3D carousel wraps continuously without hard ends */
function getWrappedOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function CertificatesShowcase() {
  const [filter, setFilter] = useState("all");
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [stageWidth, setStageWidth] = useState(1100);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const dragMoved = useRef(false);

  const visibleCerts =
    filter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => getCertTheme(c).cat === filter);

  const safeIdx = Math.min(activeIdx, Math.max(0, visibleCerts.length - 1));
  const activeCert = visibleCerts[safeIdx] || CERTIFICATES[0];
  const activeTheme = getCertTheme(activeCert);

  // Subtle pointer-reactive 3D micro-tilt on the active centerpiece card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 170, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 170, damping: 24 });
  const tiltY = useTransform(smoothX, [-1, 1], [-4.5, 4.5]);
  const tiltX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);
  const glareX = useTransform(smoothX, [-1, 1], ["-35%", "135%"]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const syncWidth = () => setStageWidth(el.clientWidth || 1100);
    syncWidth();
    const ro = new ResizeObserver(syncWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    setActiveIdx(0);
  }, [filter]);

  useEffect(() => {
    if (!autoPlay || visibleCerts.length <= 1) return;
    const t = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % visibleCerts.length);
    }, 3800);
    return () => clearInterval(t);
  }, [autoPlay, visibleCerts.length]);

  // Keyboard navigation in fullscreen lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    setZoomed(false);
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((p) => (p === null ? 0 : (p + 1) % CERTIFICATES.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((p) =>
          p === null ? 0 : (p - 1 + CERTIFICATES.length) % CERTIFICATES.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const stepStage = (dir) => {
    if (visibleCerts.length <= 1) return;
    setAutoPlay(false);
    setActiveIdx((prev) => (prev + dir + visibleCerts.length) % visibleCerts.length);
    meadowAudio.playPageFlip();
  };

  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
    dragMoved.current = false;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 46) {
      dragMoved.current = true;
      stepStage(delta < 0 ? 1 : -1);
      setTimeout(() => {
        dragMoved.current = false;
      }, 60);
    }
  };

  const openLightbox = (cert) => {
    if (dragMoved.current) return;
    const idx = CERTIFICATES.findIndex((c) => c.id === cert.id);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  // Responsive card dimensions anchored smoothly to stage width
  const isNarrow = stageWidth < 640;
  const centerCardW = isNarrow
    ? Math.min(390, Math.max(245, stageWidth * 0.78))
    : Math.min(540, Math.max(320, stageWidth * 0.48));
  const centerCardH = Math.round(centerCardW * 0.65);
  const spreadStep = isNarrow
    ? Math.max(105, stageWidth * 0.34)
    : Math.min(275, Math.max(145, stageWidth * 0.25));

  const lightboxCert = lightboxIdx !== null ? CERTIFICATES[lightboxIdx] : null;

  return (
    <section
      id="certificates"
      className="relative min-viewport-lock scroll-mt-0 bg-[#0E1525] text-white pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-8 overflow-hidden flex flex-col justify-center"
    >
      {/* Serene Nocturnal Blueprint Grid (low opacity, soothing eye comfort) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(226,232,240,0.85) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Dynamic Ambient Spotlight Aura that smoothly shifts hue per active credential */}
      <motion.div
        aria-hidden="true"
        animate={{ background: `radial-gradient(620px circle at 50% 52%, ${activeTheme.glow}, transparent 70%)` }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Top Clean Header — Guaranteed Clearance Below Fixed Navbar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-amber-300/90">
              <Award className="h-3.5 w-3.5" />
              <span>// credentials.archive</span>
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-[#F8FAFC] leading-tight">
              Verified{" "}
              <span className="text-amber-300">Credentials</span>
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-md">
              Swipe horizontally or click any angled frame to glide it into the center spotlight.
            </p>
          </div>

          {/* Minimal Filter Pills & Showcase Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            {CERT_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id);
                    setAutoPlay(false);
                  }}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider transition-all ${
                    active
                      ? "bg-amber-400 text-[#0E1525] font-bold shadow-[0_6px_18px_rgba(251,191,36,0.28)]"
                      : "bg-white/[0.06] text-slate-300 border border-white/10 hover:bg-white/[0.12] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider border transition-all ${
                autoPlay
                  ? "bg-sky-400/20 border-sky-400/60 text-sky-200"
                  : "bg-white/[0.04] border-white/15 text-slate-300 hover:border-white/30"
              }`}
            >
              {autoPlay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoPlay ? "Pause" : "Auto"}</span>
            </button>
          </div>
        </motion.div>

        {/* === 3D ORBITAL FANNED COVERFLOW STAGE === */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={{
            height: centerCardH + 74,
            perspective: "1600px",
          }}
          className="relative mt-10 w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        >
          {/* Floating Minimal Side Controls */}
          {visibleCerts.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepStage(-1);
                }}
                aria-label="Previous certificate"
                className="hidden sm:flex absolute left-1 lg:left-4 z-50 h-11 w-11 items-center justify-center rounded-full bg-[#162038]/85 border border-white/15 text-slate-200 backdrop-blur-md shadow-xl transition-all hover:scale-110 hover:border-amber-300/60 hover:text-amber-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepStage(1);
                }}
                aria-label="Next certificate"
                className="hidden sm:flex absolute right-1 lg:right-4 z-50 h-11 w-11 items-center justify-center rounded-full bg-[#162038]/85 border border-white/15 text-slate-200 backdrop-blur-md shadow-xl transition-all hover:scale-110 hover:border-amber-300/60 hover:text-amber-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Soft Studio Museum Floor Reflection Ellipse */}
          <div
            aria-hidden="true"
            style={{ width: centerCardW * 1.18 }}
            className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 h-9 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08),transparent_70%)] blur-md"
          />

          {/* 3D Cards in Arc */}
          {visibleCerts.map((cert, idx) => {
            const offset = getWrappedOffset(idx, safeIdx, visibleCerts.length);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visibleInArc = visibleCerts.length <= 5 ? abs <= 2 : abs <= 2;

            const translateX =
              offset === 0
                ? 0
                : Math.sign(offset) * (spreadStep + (abs - 1) * (spreadStep * 0.52));
            const rotateY = offset === 0 ? 0 : -Math.sign(offset) * Math.min(44, 24 + (abs - 1) * 12);
            const translateZ = isCenter ? 60 : -abs * 125;
            const scale = isCenter ? 1 : Math.max(0.58, 0.8 - (abs - 1) * 0.16);
            const opacity = visibleInArc ? (isCenter ? 1 : abs === 1 ? 0.68 : 0.34) : 0;

            return (
              <motion.div
                key={cert.id}
                initial={false}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 26,
                  mass: 0.9,
                }}
                onClick={() => {
                  if (isCenter) {
                    openLightbox(cert);
                  } else {
                    setAutoPlay(false);
                    setActiveIdx(idx);
                    meadowAudio.playPageFlip();
                  }
                }}
                style={{
                  width: centerCardW,
                  height: centerCardH,
                  zIndex: 40 - abs * 10,
                  transformStyle: "preserve-3d",
                  pointerEvents: visibleInArc ? "auto" : "none",
                }}
                className="absolute cursor-pointer"
              >
                {/* Interactive Pointer Tilt Wrapper (Active only for Centerpiece) */}
                <motion.div
                  style={
                    isCenter
                      ? {
                          rotateX: tiltX,
                          rotateY: tiltY,
                          transformStyle: "preserve-3d",
                        }
                      : undefined
                  }
                  className={`group relative h-full w-full overflow-hidden rounded-[20px] p-2.5 sm:p-3.5 transition-shadow duration-500 ${
                    isCenter
                      ? "bg-[#FAF6EC] ring-1 ring-amber-200/70 shadow-[0_30px_70px_rgba(0,0,0,0.55)]"
                      : "bg-[#1A243C]/90 ring-1 ring-white/15 shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:ring-amber-300/40"
                  }`}
                >
                  {/* Soft Museum Glass Glint Across Center Frame */}
                  {isCenter && (
                    <motion.div
                      aria-hidden="true"
                      style={{ left: glareX }}
                      className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent z-20"
                    />
                  )}

                  {/* Uncropped Clean Certificate Display */}
                  <div
                    className={`relative h-full w-full overflow-hidden rounded-xl flex items-center justify-center ${
                      isCenter ? "bg-white border border-[#141B2D]/10" : "bg-[#0F172A]/80"
                    }`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.name}
                      draggable={false}
                      className={`h-full w-full object-contain transition-all duration-500 ${
                        isCenter
                          ? "group-hover:scale-[1.02]"
                          : "brightness-75 contrast-95"
                      }`}
                    />

                    {/* Subtle bottom expand cue only on hover of centered frame */}
                    {isCenter && (
                      <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0E1525]/85 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-md">
                        <Maximize2 className="h-3 w-3" />
                        <span>Expand</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* === REFINED ACTIVE CREDENTIAL PLACARD (Single Clean Block — Zero Clutter) === */}
        <div className="mt-6 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCert.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="flex flex-col items-center max-w-xl"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/90">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>{activeCert.issuer}</span>
                <span className="text-white/30">·</span>
                <span className="text-slate-300">{activeCert.year}</span>
              </div>

              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {activeCert.name}
              </h3>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepStage(-1)}
                  aria-label="Previous"
                  className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openLightbox(activeCert)}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#0E1525] px-5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider shadow-lg transition-all hover:bg-amber-300 hover:scale-[1.03]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Inspect Full Resolution</span>
                </button>

                <button
                  type="button"
                  onClick={() => stepStage(1)}
                  aria-label="Next"
                  className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* === MINIMAL MAGNETIC CHRONOLOGICAL SCRUBBER (1 Clean Line) === */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-md">
            {visibleCerts.map((cert, idx) => {
              const isCurrent = idx === safeIdx;
              const meta = getCertTheme(cert);
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIdx(idx);
                    meadowAudio.playPageFlip();
                  }}
                  title={`${cert.name} (${cert.year})`}
                  className="relative rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors"
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="certTimelineActivePill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      style={{ backgroundColor: meta.pillBg }}
                      className="absolute inset-0 rounded-full"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isCurrent ? "font-bold text-[#0E1525]" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {meta.short} &apos;{String(cert.year).slice(-2)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* === SERENE FULLSCREEN HIGH-RES LIGHTBOX === */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#060913]/90 p-4 sm:p-6 backdrop-blur-lg"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92svh] overflow-y-auto rounded-3xl bg-[#11192E] p-4 sm:p-6 text-white shadow-2xl border border-white/15"
            >
              {/* Lightbox Header Controls */}
              <div className="mb-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">
                    {lightboxCert.issuer} · {lightboxCert.year}
                  </p>
                  <h4 className="font-display text-sm sm:text-lg font-bold text-white truncate">
                    {lightboxCert.name}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-white/20 transition-colors"
                  >
                    {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                    <span>{zoomed ? "1x" : "Zoom"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(null)}
                    aria-label="Close certificate lightbox"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white hover:bg-amber-400 hover:text-[#0E1525] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Clean High-Contrast Viewing Canvas */}
              <div
                onClick={() => setZoomed((z) => !z)}
                className="relative max-h-[58vh] sm:max-h-[68vh] overflow-auto rounded-2xl bg-[#F8FAFC] p-2 sm:p-4 flex items-center justify-center cursor-zoom-in"
              >
                <img
                  src={lightboxCert.image}
                  alt={lightboxCert.name}
                  style={{
                    transform: zoomed ? "scale(1.38)" : "scale(1)",
                    transformOrigin: "center",
                  }}
                  className="max-h-[54vh] sm:max-h-[64vh] w-full object-contain rounded-lg transition-transform duration-300"
                />
              </div>

              {/* Lightbox Pagination */}
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((p) =>
                      p === null ? 0 : (p - 1 + CERTIFICATES.length) % CERTIFICATES.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2 font-mono text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>

                <span className="font-mono text-xs text-slate-400">
                  {String((lightboxIdx ?? 0) + 1).padStart(2, "0")} /{" "}
                  {String(CERTIFICATES.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((p) =>
                      p === null ? 0 : (p + 1) % CERTIFICATES.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-4 py-2 font-mono text-xs font-semibold hover:bg-white/20 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
