import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Terminal, X } from "lucide-react";
import { TechIcon } from "../ui/TechIcons";
import { meadowAudio } from "../../utils/meadowAudio";

const STAGE_W = 540;
const STAGE_H = 420;

// Three interlocked brass jump rings hanging on the red heart carabiner
const RINGS = {
  left: { x: 235, y: 118 },
  center: { x: 270, y: 124 },
  right: { x: 304, y: 118 },
};

const STACK_CHARMS = [
  // === LEFT RING CLUSTER ===
  {
    id: "clean-arch",
    ring: "left",
    kind: "cloudBubble",
    label: "Clean Arch",
    text: "Clean\nArch",
    bg: "#B595F7",
    color: "#1B1230",
    cx: 112,
    cy: 146,
    w: 118,
    h: 72,
    rot: -15,
    role: "Architecture Mindset",
    summary: "Modular boundaries across API controllers, services & data access — built for Bosla & CourseWay.",
    snippet: "Controllers -> Services -> Repositories",
  },
  {
    id: "dotnet",
    ring: "left",
    kind: "tile",
    iconKey: "dotnet",
    label: ".NET Core",
    bg: "#1E143B",
    cx: 162,
    cy: 220,
    w: 62,
    h: 62,
    rot: -11,
    role: "Primary Backend Runtime",
    summary: "High-throughput REST APIs, clean auth workflows & consultation pipelines.",
    snippet: "builder.Services.AddAuthentication();",
  },
  {
    id: "aws-sql",
    ring: "left",
    kind: "cloudTopperTile",
    iconKey: "aws",
    label: "AWS & SQL",
    bg: "#0F172A",
    cx: 148,
    cy: 312,
    w: 66,
    h: 78,
    rot: -7,
    role: "Cloud & Databases",
    summary: "AWS Certified Cloud Practitioner paired with normalized SQL Server & MySQL schemas.",
    snippet: "SELECT * FROM Systems WHERE Live = 1;",
  },

  // === CENTER RING CLUSTER ===
  {
    id: "laravel",
    ring: "center",
    kind: "roundBadge",
    iconKey: "laravel",
    label: "Laravel",
    bg: "#FFF4F2",
    cx: 242,
    cy: 204,
    w: 58,
    h: 58,
    rot: 8,
    role: "Full-Stack PHP Track",
    summary: "Eloquent ORM, Livewire real-time updates & payment integration for client apps.",
    snippet: "Route::apiResource('courses', Controller::class);",
  },
  {
    id: "system-design",
    ring: "center",
    kind: "verticalTag",
    label: "System Design",
    text: "system design",
    bg: "#DCEB6A",
    color: "#22290A",
    cx: 228,
    cy: 344,
    w: 42,
    h: 118,
    rot: -5,
    role: "End-to-End Systems",
    summary: "Designing multi-role booking flows, bilingual RTL/LTR sites & 3-sec emergency QR cards.",
    snippet: "Client -> Gateway -> Domain -> SQL",
  },
  {
    id: "code-bolt",
    ring: "center",
    kind: "boltBadge",
    label: "C# & Algorithms",
    cx: 288,
    cy: 312,
    w: 58,
    h: 82,
    rot: 9,
    role: "Problem Solving & C#",
    summary: "Clean asynchronous handlers, LINQ queries & LeetCode-sharpened logic.",
    snippet: "public async Task<Result> ExecuteAsync()",
  },
  {
    id: "react",
    ring: "center",
    kind: "tile",
    iconKey: "react",
    label: "React",
    bg: "#111827",
    cx: 320,
    cy: 224,
    w: 62,
    h: 62,
    rot: 10,
    role: "Interactive Frontend",
    summary: "Responsive single-page apps, animated UIs & stateful client dashboards.",
    snippet: "const [shipped, setShipped] = useState(true);",
  },

  // === RIGHT RING CLUSTER ===
  {
    id: "full-stack",
    ring: "right",
    kind: "pill",
    label: "Full-Stack",
    text: "full-stack",
    bg: "#F8A4C8",
    color: "#3A1226",
    cx: 416,
    cy: 138,
    w: 116,
    h: 40,
    rot: 10,
    role: "Full-Stack Delivery",
    summary: "Owning database schema, backend API, responsive UI & production deployment.",
    snippet: "Backend API + React/Angular + Deploy",
  },
  {
    id: "rest-apis",
    ring: "right",
    kind: "pill",
    label: "REST APIs",
    text: "rest / api",
    bg: "#7CC4FF",
    color: "#0C2947",
    cx: 428,
    cy: 192,
    w: 108,
    h: 40,
    rot: 15,
    role: "API Architecture",
    summary: "Consistent REST endpoints linking web portals, payments & real-time messaging.",
    snippet: "GET /api/v1/specialists -> 200 OK",
  },
  {
    id: "angular",
    ring: "right",
    kind: "tile",
    iconKey: "angular",
    label: "Angular & TS",
    bg: "#26121A",
    cx: 376,
    cy: 294,
    w: 60,
    h: 60,
    rot: -8,
    role: "TypeScript & Angular",
    summary: "Strict TypeScript contracts and modular component architecture from ITI.",
    snippet: "@Component({ selector: 'app-portal' })",
  },
  {
    id: "genai",
    ring: "right",
    kind: "pill",
    label: "GenAI",
    text: "gen ai",
    bg: "#FFC857",
    color: "#382400",
    cx: 454,
    cy: 298,
    w: 94,
    h: 38,
    rot: 22,
    role: "ITI GenAI Specialization",
    summary: "Integrating Generative AI capabilities inside modern .NET web software.",
    snippet: 'track: "ITI Full-Stack Web & GenAI"',
  },
];

function KeychainCharm({
  charm,
  index,
  isSelected,
  shakeTick,
  onSelect,
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const arcX = useMotionValue(0);
  const arcY = useMotionValue(0);
  const swingDeg = useMotionValue(0);
  const [dragging, setDragging] = useState(false);

  const hub = RINGS[charm.ring];
  const anchorYOffset = charm.kind === "cloudBubble" ? 12 : 6;
  const restEndY = charm.cy - charm.h / 2 + anchorYOffset;
  const rx = charm.cx - hub.x;
  const ry = restEndY - hub.y;
  const chainLen = Math.hypot(rx, ry);
  const baseAngle = Math.atan2(rx, ry);

  const physRef = useRef({ theta: 0, omega: 0 });
  const draggingRef = useRef(false);

  useEffect(() => {
    draggingRef.current = dragging;
  }, [dragging]);

  // Continuous 60fps real pendulum motion around each split ring
  useAnimationFrame((time, delta) => {
    const dt = Math.min(delta, 40) / 1000;
    const speed = 1.55 + (index % 3) * 0.24;
    const phase = index * 0.78;
    const breeze =
      Math.sin(time * 0.001 * speed + phase) * 0.048 +
      Math.cos(time * 0.001 * 0.85 + phase * 1.3) * 0.018;

    if (!draggingRef.current) {
      const stiffness = 24 + (index % 4) * 3;
      const damping = 3.0;
      const acc = -stiffness * physRef.current.theta - damping * physRef.current.omega;
      physRef.current.omega += acc * dt;
      physRef.current.theta += physRef.current.omega * dt;
    } else {
      physRef.current.theta *= 0.85;
      physRef.current.omega = 0;
    }

    const totalSwing = breeze + physRef.current.theta;
    const theta = baseAngle + totalSwing;

    arcX.set(hub.x + chainLen * Math.sin(theta) - charm.cx);
    arcY.set(hub.y + chainLen * Math.cos(theta) - restEndY);
    swingDeg.set(((totalSwing * 180) / Math.PI) * 1.35);
  });

  // Chunky interlocking metallic gold chain path that tracks pendulum + pointer drag seamlessly
  const chainPath = useTransform([mx, my, arcX, arcY], ([dx, dy, ax, ay]) => {
    const ex = charm.cx + ax + dx;
    const ey = restEndY + ay + dy;
    const midX = (hub.x + ex) / 2;
    const midY = (hub.y + ey) / 2;
    const dist = Math.hypot(ex - hub.x, ey - hub.y);
    const sag = Math.max(8, Math.min(26, dist * 0.13));
    const bow = (ex < hub.x ? -5 : 5) + ax * -0.45;
    return `M ${hub.x} ${hub.y} Q ${midX + bow} ${midY + sag} ${ex} ${ey}`;
  });

  const charmRotate = useTransform(
    [mx, swingDeg],
    ([dx, sDeg]) => charm.rot + sDeg + Math.max(-22, Math.min(22, -dx * 0.16))
  );

  useEffect(() => {
    if (shakeTick === 0) return;
    const dir = index % 2 === 0 ? 1 : -1;
    const t = setTimeout(() => {
      physRef.current.omega += dir * (2.6 + (index % 3) * 0.55);
    }, (index % 6) * 40);
    return () => clearTimeout(t);
  }, [shakeTick, index]);

  const nudge = (strength = 1.1) => {
    const dir = charm.cx < hub.x ? -1 : 1;
    physRef.current.omega += dir * strength;
  };

  return (
    <>
      {/* Interlocking Link-by-Link Brass Chain SVG */}
      <svg
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible z-10"
        fill="none"
      >
        {/* Dark brass casing */}
        <motion.path
          d={chainPath}
          stroke="#5C3D0A"
          strokeWidth="8"
          strokeDasharray="9 5"
          strokeLinecap="round"
        />
        {/* Metallic warm gold link */}
        <motion.path
          d={chainPath}
          stroke="#D7A439"
          strokeWidth="5.4"
          strokeDasharray="9 5"
          strokeLinecap="round"
        />
        {/* Specular highlight glint per link */}
        <motion.path
          d={chainPath}
          stroke="#FEF08A"
          strokeWidth="2.1"
          strokeDasharray="3 11"
          strokeDashoffset="-1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Positioned charm wrapper */}
      <div
        style={{
          left: charm.cx - charm.w / 2,
          top: charm.cy - charm.h / 2,
          width: charm.w,
          height: charm.h,
        }}
        className={`absolute ${dragging || isSelected ? "z-40" : "z-20 hover:z-30"}`}
      >
        <motion.div style={{ x: arcX, y: arcY }} className="h-full w-full">
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.28}
            dragTransition={{ bounceStiffness: 340, bounceDamping: 18 }}
            style={{
              x: mx,
              y: my,
              rotate: charmRotate,
              transformOrigin: "top center",
            }}
            onDragStart={() => {
              setDragging(true);
              onSelect(charm);
              meadowAudio.playKeychainChime(index);
            }}
            onDragEnd={(_, info) => {
              setDragging(false);
              physRef.current.omega += Math.max(-3.5, Math.min(3.5, info.velocity.x * 0.0045));
              meadowAudio.playKeychainChime(index + 2);
            }}
            onMouseEnter={() => nudge(0.95)}
            onClick={() => {
              nudge(1.5);
              onSelect(charm);
              meadowAudio.playKeychainChime(index);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="h-full w-full cursor-grab active:cursor-grabbing select-none"
          >
            {/* 1. Scalloped Cloud Word Sticker (like "Design Thinking" in reference!) */}
            {charm.kind === "cloudBubble" && (
              <div className="relative h-full w-full flex items-center justify-center">
                <svg viewBox="0 0 130 82" className="absolute inset-0 h-full w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.18)]" fill="none">
                  <path
                    d="M28 68 C13 68 5 57 9 44 C4 32 13 18 28 20 C35 7 56 4 68 14 C80 4 102 8 107 22 C121 23 127 38 119 49 C123 61 112 70 98 67 C89 77 70 76 62 67 C51 76 34 75 28 68 Z"
                    fill={charm.bg}
                    stroke="#1D1233"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{ color: charm.color }}
                  className="relative z-10 font-rounded font-extrabold text-[15px] leading-[1.05] text-center whitespace-pre-line"
                >
                  {charm.text}
                </span>
              </div>
            )}

            {/* 2. Glossy Dark Enamel App Tile (like Adobe / Figma tiles in reference!) */}
            {charm.kind === "tile" && (
              <div
                style={{ backgroundColor: charm.bg }}
                className={`relative h-full w-full rounded-[16px] border-[2.5px] p-2.5 flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.28)] ${
                  isSelected ? "border-amber-400 ring-2 ring-amber-300/60" : "border-white/80"
                }`}
              >
                <span className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 border-[#A16207] bg-[#FDE68A]" />
                <TechIcon iconKey={charm.iconKey} title={charm.label} className="h-9 w-9 pointer-events-none" />
              </div>
            )}

            {/* 3. Puffy Cloud Topper Seated on Enamel Tile (like Creative Cloud puff on Ae!) */}
            {charm.kind === "cloudTopperTile" && (
              <div className="relative h-full w-full flex flex-col items-center justify-end">
                {/* Puffy Cloud Cap */}
                <svg viewBox="0 0 64 30" className="relative z-10 -mb-2.5 w-11 h-5 drop-shadow-sm" fill="none">
                  <path
                    d="M12 25 H52 C58 25 61 19 57 14 C54 10 49 10 46 12 C44 4 34 2 27 6 C23 9 21 12 20 15 C14 13 8 16 8 21 C8 23 10 25 12 25 Z"
                    fill="#FFFDF9"
                    stroke="#1E293B"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                </svg>
                <div
                  style={{ backgroundColor: charm.bg }}
                  className={`relative h-[58px] w-[62px] rounded-[16px] border-[2.5px] p-2 flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.28)] ${
                    isSelected ? "border-amber-400 ring-2 ring-amber-300/60" : "border-white/85"
                  }`}
                >
                  <TechIcon iconKey={charm.iconKey} title={charm.label} className="h-9 w-9 text-white pointer-events-none" />
                </div>
              </div>
            )}

            {/* 4. Circular Enamel Medallion (like red burst circle in reference!) */}
            {charm.kind === "roundBadge" && (
              <div
                style={{ backgroundColor: charm.bg }}
                className={`relative h-full w-full rounded-full border-[2.5px] p-2.5 flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.22)] ${
                  isSelected ? "border-[#1D3557] ring-2 ring-amber-300" : "border-[#1E221B]"
                }`}
              >
                <span className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 border-[#A16207] bg-[#FDE68A]" />
                <TechIcon iconKey={charm.iconKey} title={charm.label} className="h-8 w-8 pointer-events-none" />
              </div>
            )}

            {/* 5. Vertical Electric Lime Hangtag (like "illustrations" in reference!) */}
            {charm.kind === "verticalTag" && (
              <div
                style={{ backgroundColor: charm.bg, color: charm.color }}
                className={`relative h-full w-full rounded-full border-[2.5px] flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.18)] ${
                  isSelected ? "border-[#1D3557] ring-2 ring-amber-400" : "border-[#1E221B]"
                }`}
              >
                <span className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 border-[#A16207] bg-[#FDE68A]" />
                <span
                  style={{ writingMode: "vertical-rl" }}
                  className="font-rounded font-extrabold text-[13px] tracking-tight rotate-180"
                >
                  {charm.text}
                </span>
              </div>
            )}

            {/* 6. Sculpted Software Engineer Lightning Code Bolt (like purple bolt in reference!) */}
            {charm.kind === "boltBadge" && (
              <div className="relative h-full w-full flex items-center justify-center">
                <svg viewBox="0 0 60 88" className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]" fill="none">
                  <path
                    d="M36 6 L12 46 H29 L21 82 L49 39 H32 L36 6 Z"
                    fill="#8B5CF6"
                    stroke="#1E1B4B"
                    strokeWidth="3.4"
                    strokeLinejoin="round"
                  />
                  <text
                    x="30"
                    y="47"
                    textAnchor="middle"
                    fill="#FEF08A"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="800"
                    fontSize="10"
                  >
                    {"</>"}
                  </text>
                </svg>
              </div>
            )}

            {/* 7. Crisp Rounded Pill Badges (like "branding", "ui/ux", "motion" in reference!) */}
            {charm.kind === "pill" && (
              <div
                style={{ backgroundColor: charm.bg, color: charm.color }}
                className={`relative h-full w-full rounded-full border-[2.5px] px-4 flex items-center justify-center font-rounded font-extrabold text-[15px] shadow-[0_8px_18px_rgba(0,0,0,0.16)] ${
                  isSelected ? "border-[#1D3557] ring-2 ring-amber-400" : "border-[#1E221B]"
                }`}
              >
                <span className="pointer-events-none absolute -top-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 border-[#A16207] bg-[#FDE68A]" />
                <span>{charm.text}</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

export function MindKeychain() {
  const stageOuterRef = useRef(null);
  const [stageScale, setStageScale] = useState(1);
  const [selectedCharm, setSelectedCharm] = useState(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [latchOpen, setLatchOpen] = useState(false);

  useEffect(() => {
    const syncScale = () => {
      if (!stageOuterRef.current) return;
      const avail = stageOuterRef.current.clientWidth;
      setStageScale(Math.min(1, avail / STAGE_W));
    };
    syncScale();
    window.addEventListener("resize", syncScale);
    return () => window.removeEventListener("resize", syncScale);
  }, []);

  const triggerShake = () => {
    setLatchOpen(true);
    setShakeTick((t) => t + 1);
    meadowAudio.playKeychainChime(0);
    setTimeout(() => meadowAudio.playKeychainChime(2), 110);
    setTimeout(() => meadowAudio.playKeychainChime(4), 220);
    setTimeout(() => setLatchOpen(false), 540);
  };

  return (
    <section
      id="mind"
      className="relative scroll-mt-0 bg-transparent px-3 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-12 sm:pb-16 flex flex-col items-center justify-center"
    >
      {/* Tilted Cream Sketchbook Sheet Pinned onto the Continuous Sky Canvas */}
      <div className="relative w-full max-w-[1280px] rounded-[2rem] sm:rounded-[2.6rem] bg-[#FAF7F0] px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-12 sm:pb-16 shadow-[0_32px_90px_rgba(10,16,36,0.45)] md:-rotate-[1deg] overflow-visible">
        {/* Top Masking Tape & Pastel Stickers Matching Reference Sheet */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 left-[8%] sm:left-[10%] z-30 h-6 sm:h-7 w-20 sm:w-28 -rotate-[3deg] rounded-sm bg-rose-300/80 backdrop-blur-sm shadow-sm"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 left-[26%] sm:left-[24%] z-30 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-sky-200/80 font-mono text-[10px] font-bold text-[#1D3557]/60 backdrop-blur-sm shadow-sm"
        >
          {"</>"}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-[6%] sm:right-[8%] z-30 h-5 sm:h-6 w-16 sm:w-24 rotate-[4deg] rounded-sm bg-lime-300/80 backdrop-blur-sm shadow-sm"
        />

        {/* Subtle Watercolor Pastel Corner Washes inside the Paper Sheet */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem] sm:rounded-[2.6rem]">
          <div className="absolute -top-20 left-[8%] h-48 w-64 rounded-full bg-rose-300/35 blur-3xl" />
          <div className="absolute -top-24 right-[20%] h-48 w-64 rounded-full bg-sky-300/35 blur-3xl" />
          <div className="absolute -top-20 right-[4%] h-48 w-56 rounded-full bg-lime-300/35 blur-3xl" />
        </div>

      {/* Crisp Reference-Matched Editorial Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 text-center"
      >
        <p className="mb-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5B6478]">
          // software engineer stack
        </p>
        <h2 className="font-display font-black text-[#1D3557] leading-[0.94] tracking-[-0.04em] text-[clamp(2.5rem,5.4vw,4.6rem)]">
          a sneak peek
          <br />
          at my stack
        </h2>
      </motion.div>

      {/* Main Open 3-Column Canvas: Quiet Left Copy + Living Keychain Centerpiece + Quiet Right Copy */}
      <div className="relative z-20 -mt-3 sm:-mt-5 mx-auto w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-center gap-6 lg:gap-4">
        {/* Left Calm Editorial Paragraph */}
        <div className="lg:col-span-3 flex flex-col gap-3 text-center lg:text-left order-2 lg:order-1 md:px-4 lg:px-0 lg:self-end lg:pb-16">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#7A7467]">
            Software engineer grounded in{" "}
            <span className="font-semibold text-[#1D3557]">
              ITI Full-Stack &amp; GenAI (.NET)
            </span>{" "}
            training, backend architecture, and relational data design, backed by
            hands-on full-stack systems in live production.
          </p>
        </div>

        {/* Center Star: Heart Carabiner Hanging Directly Beneath Heading */}
        <div className="md:col-span-2 lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
          <div
            ref={stageOuterRef}
            style={{ height: Math.round(STAGE_H * stageScale) }}
            className="relative w-full max-w-[540px] mx-auto"
          >
            <div
              style={{
                width: STAGE_W,
                height: STAGE_H,
                transform: `scale(${stageScale})`,
                transformOrigin: "top left",
              }}
              className="relative"
            >
              {/* Clickable Red Heart Carabiner + Silver Gate + 3 Brass Split-Ring Hub */}
              <motion.button
                type="button"
                onClick={triggerShake}
                title="Click heart carabiner to swing keychain!"
                animate={
                  latchOpen
                    ? { rotate: [-7, 8, -4, 2, 0] }
                    : { rotate: [-1.4, 1.4, -1.4] }
                }
                transition={
                  latchOpen
                    ? { duration: 0.55, ease: "easeOut" }
                    : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                }
                style={{ transformOrigin: "50% 10%" }}
                className="group absolute left-[185px] top-0 z-30 h-[142px] w-[170px] cursor-pointer focus:outline-none"
              >
                <svg viewBox="185 0 170 142" className="h-full w-full overflow-visible" fill="none">
                  <defs>
                    <linearGradient id="carabinerCrimson" x1="210" y1="8" x2="330" y2="112" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="50%" stopColor="#D62828" />
                      <stop offset="100%" stopColor="#991B1B" />
                    </linearGradient>
                    <linearGradient id="brassRing" x1="220" y1="100" x2="320" y2="136" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FDE68A" />
                      <stop offset="50%" stopColor="#D97706" />
                      <stop offset="100%" stopColor="#78350F" />
                    </linearGradient>
                  </defs>

                  {/* Soft drop shadow */}
                  <path
                    d="M 270 112 C 270 112 206 76 206 40 C 206 18 227 7 248 16 C 260 21 270 36 270 36 C 270 36 280 21 292 16 C 313 7 334 18 334 40 C 334 76 270 112 270 112 Z"
                    stroke="rgba(20,27,45,0.16)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Anodized Red Heart Body */}
                  <path
                    d="M 270 109 C 270 109 206 73 206 37 C 206 15 227 4 248 13 C 260 18 270 33 270 33 C 270 33 280 18 292 13 C 313 4 334 15 334 37 C 334 73 270 109 270 109 Z"
                    stroke="url(#carabinerCrimson)"
                    strokeWidth="13.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Specular rim gleam */}
                  <path
                    d="M 214 35 C 214 19 229 11 244 15"
                    stroke="#FCA5A5"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />

                  {/* Titanium Silver Spring Gate on right side */}
                  <motion.g
                    animate={{ rotate: latchOpen ? -24 : 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    style={{ transformBox: "fill-box", transformOrigin: "100% 0%" }}
                  >
                    <line x1="322" y1="54" x2="296" y2="85" stroke="#CBD5E1" strokeWidth="7.5" strokeLinecap="round" />
                    <line x1="320" y1="56" x2="298" y2="82" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
                  </motion.g>

                  {/* Three Interlocking Brass Jump Rings anchored to bottom of heart */}
                  <circle cx={RINGS.left.x} cy={RINGS.left.y} r="13" stroke="url(#brassRing)" strokeWidth="5.2" />
                  <circle cx={RINGS.right.x} cy={RINGS.right.y} r="13" stroke="url(#brassRing)" strokeWidth="5.2" />
                  <motion.circle
                    cx={RINGS.center.x}
                    cy={RINGS.center.y}
                    r="16"
                    stroke="url(#brassRing)"
                    strokeWidth="6"
                    animate={{ scale: latchOpen ? 1.09 : 1 }}
                    transition={{ type: "spring", stiffness: 360, damping: 15 }}
                  />
                </svg>
              </motion.button>

              {/* Swinging & Draggable Charms Connected by Realistic Brass Chains */}
              {STACK_CHARMS.map((charm, index) => (
                <KeychainCharm
                  key={charm.id}
                  charm={charm}
                  index={index}
                  isSelected={selectedCharm?.id === charm.id}
                  shakeTick={shakeTick}
                  onSelect={setSelectedCharm}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Calm Editorial Paragraph */}
        <div className="lg:col-span-3 flex flex-col gap-3 items-center lg:items-end text-center lg:text-right order-3 md:px-4 lg:px-0 lg:self-end lg:pb-16">
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#7A7467]">
            From <span className="font-semibold text-[#1D3557]">.NET Core, C# &amp; Laravel</span>{" "}
            APIs to <span className="font-semibold text-[#1D3557]">React &amp; Angular</span>{" "}
            interfaces — pull, swing &amp; click any charm!
          </p>
          <button
            type="button"
            onClick={triggerShake}
            className="rounded-full border border-[#1D3557]/25 bg-white/85 px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#1D3557] shadow-sm transition-all hover:bg-[#1D3557] hover:text-white"
          >
            drag or shake keychain ↗
          </button>
        </div>
      </div>

      {/* Whisper-Quiet Optional Micro Drawer when a Charm is Clicked (keeps main layout 100% pure!) */}
      <AnimatePresence>
        {selectedCharm && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative z-30 mt-6 mx-auto w-full max-w-xl rounded-2xl border border-[#1D3557]/15 bg-white/95 px-4 py-3.5 shadow-[0_14px_34px_rgba(29,53,87,0.12)] backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold text-[#1D3557]">
                  {selectedCharm.label}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-amber-700">
                  · {selectedCharm.role}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#475569] leading-relaxed">
                {selectedCharm.summary}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#141B2D] px-2.5 py-1 font-mono text-[10px] text-amber-300 max-w-full overflow-x-auto no-scrollbar">
                <Terminal className="h-3 w-3 shrink-0 text-sky-400" />
                <code className="whitespace-nowrap">{selectedCharm.snippet}</code>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCharm(null)}
              aria-label="Close detail"
              className="self-end sm:self-center flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1D3557]/10 text-[#1D3557] hover:bg-[#1D3557] hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
