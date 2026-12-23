import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Copy, Check, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import profileImage from "../assets/profile.png";
import { PROFILE } from "../data/portfolioData";
import { Hero3DScene } from "./three/Hero3DScene";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { Tilt3DCard } from "./ui/Tilt3DCard";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

const ROLE_ROTATION = [
  "Full-Stack Software Engineer",
  ".NET Core & Laravel Architect",
  "React & Angular UI Crafter",
  "GenAI-Integrated Web Builder",
];

function Home({ isDarkMode = true }) {
  const { scrollToSection } = useSmoothScroll();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState("");

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_ROTATION.length);
    }, 2800);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Cairo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setCairoTime(formatted);
      } catch {
        setCairoTime("GMT+2");
      }
    };
    updateClock();
    const t = setInterval(updateClock, 30000);
    return () => clearInterval(t);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const headlineLines = ["ARCHITECTING", "NEXT-GEN WEB", "EXPERIENCES."];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 flex items-center"
    >
      <div className="maxWidth w-full px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
            {/* Live Telemetry Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-panel inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-700 dark:text-slate-200">
                Available for Work
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="font-mono text-[11px] text-sky-600 dark:text-sky-400">
                Cairo, EG {cairoTime && `(${cairoTime})`}
              </span>
            </motion.div>

            {/* Masked Display Headline */}
            <div className="space-y-1">
              {headlineLines.map((line, idx) => (
                <div key={line} className="overflow-hidden">
                  <motion.h1
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`font-display text-4xl xs:text-5xl sm:text-6xl xl:text-[68px] font-extrabold leading-[0.98] tracking-[-0.03em] ${
                      idx === 1
                        ? "text-gradient-editorial"
                        : "text-slate-950 dark:text-white"
                    }`}
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>

            {/* Dynamic Role Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                // Osama Elgendy —
              </span>
              <div className="relative h-7 min-w-[260px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLE_ROTATION[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0 flex items-center font-mono text-sm font-semibold text-sky-600 dark:text-sky-400"
                  >
                    {ROLE_ROTATION[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.55 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Magnetic Action Suite */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.55 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticWrapper strength={0.25}>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="border-beam-glow group relative inline-flex items-center gap-2.5 rounded-2xl bg-slate-950 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-sky-500/15 transition-transform active:scale-95 dark:bg-[#0D111C]"
                >
                  <Sparkles className="h-4 w-4 text-sky-400 transition-transform group-hover:rotate-12" />
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.22}>
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="glass-panel inline-flex items-center gap-2 rounded-2xl px-6 py-4 text-sm font-bold text-slate-800 transition-all hover:border-sky-400/60 hover:text-sky-600 dark:text-white dark:hover:text-sky-300"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.2}>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
                >
                  <FileText className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Social Links & Quick Email Copy */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.72, duration: 0.6 }}
              className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-6 dark:border-white/10 w-full max-w-xl"
            >
              <div className="flex items-center gap-2.5">
                {PROFILE.socialLinks.map((social) => (
                  <MagneticWrapper key={social.name} strength={0.3}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-400"
                    >
                      <i className={`${social.icon} text-base`} />
                    </a>
                  </MagneticWrapper>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-panel ml-auto inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs text-slate-600 transition-colors hover:border-sky-400/50 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? "Copied!" : PROFILE.email}</span>
              </button>
            </motion.div>
          </div>

          {/* Right 3D WebGL + Tilt Portrait Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px]">
            {/* Interactive Three.js 3D Backdrop */}
            <div className="absolute -inset-8 sm:-inset-12 z-0">
              <Hero3DScene isDark={isDarkMode} />
            </div>

            {/* 3D Tilt Holographic Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[330px] sm:max-w-[360px]"
            >
              <Tilt3DCard
                maxTilt={11}
                className="glass-panel border-beam-glow rounded-[2rem] p-3 shadow-2xl shadow-sky-500/15"
              >
                <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-slate-900/20 to-slate-950/60">
                  <img
                    src={profileImage}
                    alt={PROFILE.name}
                    className="h-[360px] sm:h-[400px] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />

                  {/* Subtle HUD Gradient Footer inside Portrait */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05060B]/95 via-[#05060B]/60 to-transparent p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-400">
                          ITI .NET & GenAI
                        </p>
                        <p className="font-display text-lg font-bold">
                          {PROFILE.name}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 text-right backdrop-blur-md">
                        <p className="font-display text-sm font-extrabold text-sky-300">
                          {PROFILE.experienceYears}
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-slate-300">
                          Years Exp
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>

              {/* Floating Micro Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="glass-panel absolute -left-4 sm:-left-8 top-8 z-20 rounded-2xl px-3.5 py-2 shadow-xl"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Shipped
                </p>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  11+ Live Apps
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="glass-panel absolute -right-3 sm:-right-6 bottom-24 z-20 rounded-2xl px-3.5 py-2 shadow-xl"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
                  AWS Certified
                </p>
                <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  Cloud Practitioner
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 hidden md:flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
            {PROFILE.coordinates} // {PROFILE.location}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400"
          >
            <span>Scroll to explore</span>
            <span className="relative h-5 w-3 rounded-full border border-current p-0.5">
              <motion.span
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="block h-1.5 w-1.5 rounded-full bg-sky-500"
              />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
