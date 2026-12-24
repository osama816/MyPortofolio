import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bookmark, ChevronLeft, ChevronRight, X } from "lucide-react";
import aboutDesk from "../../assets/studio/about-desk.jpg";
import osamaAvatar from "../../assets/studio/osama-studio-avatar.jpg";
import osamaStudioCard from "../../assets/studio/osama-studio-card.jpg";
import skyTwilight from "../../assets/studio/sky-twilight.jpg";
import boslaImage from "../../assets/bosla.jpg";
import noorImage from "../../assets/noor-almamlaka.jpg";
import atamnImage from "../../assets/atamn.jpg";
import {
  CERTIFICATES,
  PROFILE,
  TOOLBOX_STICKERS,
  WORK_JOURNEY,
} from "../../data/portfolioData";
import { TechIcon } from "../ui/TechIcons";
import { meadowAudio } from "../../utils/meadowAudio";

const SPREAD_TABS = ["Intro", "Builds", "Journey", "Toolbox", "Next"];
const TOTAL_SPREADS = 5;
const TOTAL_SINGLE_PAGES = 10;

export function AboutMeadowJournal({
  onGoToContact,
  externalOpen = false,
  onExternalOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [coverHovered, setCoverHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  // Global logical page index 0..9 (Desktop displays pairs [0,1], [2,3], ...; Mobile displays 1 single page!)
  const [pageIdx, setPageIdx] = useState(0);
  // Active physical page turn snapshot: { key, from, to, dir, mobile }
  const [flipState, setFlipState] = useState(null);
  const [activeNote, setActiveNote] = useState(null);
  const flipTimerRef = useRef(null);
  const swipeStartX = useRef(null);

  const bookOpen = externalOpen || internalOpen;
  const setBookOpen = (val) => {
    setInternalOpen(val);
    onExternalOpenChange?.(val);
    if (!val) {
      clearTimeout(flipTimerRef.current);
      setFlipState(null);
      setActiveNote(null);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      const mobile = mq.matches;
      setIsMobile(mobile);
      setFlipState(null);
      if (!mobile) {
        // Snap odd mobile page index back to even spread start on desktop
        setPageIdx((p) => (p % 2 === 0 ? p : p - 1));
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      clearTimeout(flipTimerRef.current);
    };
  }, []);

  const stepSize = isMobile ? 1 : 2;
  const currentStepIndex = isMobile ? pageIdx : Math.floor(pageIdx / 2);
  const totalSteps = isMobile ? TOTAL_SINGLE_PAGES : TOTAL_SPREADS;
  const activeSpreadGroup = Math.floor(pageIdx / 2);

  const triggerTurnToPage = (targetPage) => {
    const maxPage = isMobile ? TOTAL_SINGLE_PAGES - 1 : TOTAL_SINGLE_PAGES - 2;
    const clamped = Math.max(0, Math.min(maxPage, targetPage));
    const aligned = isMobile ? clamped : Math.floor(clamped / 2) * 2;
    if (aligned === pageIdx) return;

    clearTimeout(flipTimerRef.current);
    const dir = aligned > pageIdx ? 1 : -1;
    setFlipState({
      key: `${Date.now()}-${pageIdx}-${aligned}`,
      from: pageIdx,
      to: aligned,
      dir,
      mobile: isMobile,
    });
    meadowAudio.playPageFlip();
    setPageIdx(aligned);
    setActiveNote(null);

    flipTimerRef.current = setTimeout(() => {
      setFlipState(null);
    }, 620);
  };

  const nextStep = () => triggerTurnToPage(pageIdx + stepSize);
  const prevStep = () => triggerTurnToPage(pageIdx - stepSize);

  const openBook = (startSpread = 0) => {
    clearTimeout(flipTimerRef.current);
    setFlipState(null);
    setPageIdx(startSpread * 2);
    setBookOpen(true);
    meadowAudio.playPageFlip();
  };

  const closeBook = () => {
    clearTimeout(flipTimerRef.current);
    setFlipState(null);
    meadowAudio.playPageFlip();
    setBookOpen(false);
  };

  useEffect(() => {
    if (!bookOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeBook();
      if (e.key === "ArrowRight") nextStep();
      if (e.key === "ArrowLeft") prevStep();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bookOpen, pageIdx, isMobile]);

  const handleBookPointerDown = (e) => {
    swipeStartX.current = e.clientX;
  };

  const handleBookPointerUp = (e) => {
    if (!isMobile || swipeStartX.current === null) return;
    const delta = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) > 52) {
      if (delta < 0) nextStep();
      else prevStep();
    }
  };

  /** Single unified page renderer for pages 0..9 — supports instant crisp rendering inside 3D turning leaves */
  const renderPage = (idx, isSnapshot = false) => {
    switch (idx) {
      case 0:
        return (
          <div className="journal-paper relative h-full p-5 sm:p-7 flex flex-col justify-between items-center text-center gap-3">
            <motion.div
              drag={!isSnapshot}
              dragSnapToOrigin
              initial={isSnapshot ? false : { opacity: 0, y: 12, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              whileHover={isSnapshot ? undefined : { scale: 1.04, rotate: 0 }}
              className="cursor-grab active:cursor-grabbing relative w-44 sm:w-56 bg-white p-2 pb-4 shadow-xl border border-black/5 my-auto"
            >
              <div className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-14 rotate-[2deg]" />
              <img
                src={osamaStudioCard}
                alt="Osama Elgendy illustrated character"
                className="h-40 sm:h-48 w-full object-cover"
              />
              <p className="mt-1.5 font-hand text-lg sm:text-xl text-[#4D4437]">
                Osama Elgendy
              </p>
            </motion.div>

            <div className="w-full rounded-xl bg-white/90 p-3 text-left shadow-sm border border-black/5">
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#1D3557]">
                Engineer Badge
              </p>
              <p className="font-display text-xs sm:text-sm font-bold text-[#1E221B]">
                {PROFILE.name} — {PROFILE.role}
              </p>
              <p className="font-mono text-[10px] text-[#6B6254]">
                {PROFILE.location}
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="journal-paper-warm relative h-full p-4 sm:p-7 flex flex-col justify-between gap-2.5 sm:gap-3 overflow-y-auto md:overflow-hidden">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5D5346]">
                Who is Osama?
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#433C32]">
                I&apos;m a Full-Stack Software Engineer who turns complex
                business logic into calm, reliable, and well-architected
                web software. My stack centers on{" "}
                <span className="font-semibold text-[#1D3557]">.NET Core &amp; C#</span>{" "}
                and{" "}
                <span className="font-semibold text-[#1D3557]">Laravel / PHP</span> on the
                backend, paired with{" "}
                <span className="font-semibold text-[#1D3557]">React &amp; Angular</span>{" "}
                interfaces on the frontend.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveNote(activeNote === "iti" ? null : "iti")
                }
                className="text-left rounded-xl bg-[#E3EDD6] p-3 shadow-sm rotate-[-1.5deg] hover:rotate-0 transition-transform"
              >
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#1D3557]">
                  Education Track (click)
                </p>
                <p className="mt-1 text-xs font-bold text-[#1E221B]">
                  ITI — Full-Stack Web &amp; GenAI (.NET)
                </p>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveNote(activeNote === "aws" ? null : "aws")
                }
                className="text-left rounded-xl bg-[#DCEEFB] p-3 shadow-sm rotate-[1.5deg] hover:rotate-0 transition-transform"
              >
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#1B5382]">
                  Cloud Credential (click)
                </p>
                <p className="mt-1 text-xs font-bold text-[#1E221B]">
                  AWS Certified Cloud Practitioner
                </p>
              </button>
            </div>

            <AnimatePresence>
              {activeNote && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden rounded-xl bg-[#FFFDF8] border border-black/10 p-3 text-xs text-[#3F3A32] shadow-md"
                >
                  {activeNote === "iti"
                    ? "Graduated from ITI's Full-Stack Web & GenAI (.NET Track), architecting Bosla with .NET Core REST APIs, bilingual React UI, and GenAI workflows."
                    : "AWS Certified Cloud Practitioner covering cloud architecture, IAM security, compute, storage, and deployment fundamentals."}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-end justify-between pt-1">
              <motion.div
                drag
                dragSnapToOrigin
                className="cursor-grab rounded-lg bg-[#FCEEA6] px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-md rotate-[-1.5deg] font-hand text-base sm:text-xl text-[#4D4437]"
              >
                currently shipping .NET &amp; freelance apps!
              </motion.div>
              <span className="font-mono text-[10px] text-[#6B6254]">
                v2026.1
              </span>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="journal-paper relative h-full p-5 sm:p-7 flex flex-col justify-center">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5D5346] mb-3">
              Systems I Love Building
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <motion.div drag dragSnapToOrigin whileHover={{ scale: 1.05, rotate: 0 }} className="cursor-grab bg-white p-1.5 pb-3 shadow-md rotate-[-3deg]">
                <img src={boslaImage} alt="Bosla" className="h-20 sm:h-24 w-full object-cover" />
                <p className="mt-1 font-hand text-base text-center text-[#3D372E]">Bosla (.NET)</p>
              </motion.div>
              <motion.div drag dragSnapToOrigin whileHover={{ scale: 1.05, rotate: 0 }} className="cursor-grab bg-white p-1.5 pb-3 shadow-md rotate-[3deg]">
                <img src={noorImage} alt="Noor Al-Mamlaka" className="h-20 sm:h-24 w-full object-cover" />
                <p className="mt-1 font-hand text-base text-center text-[#3D372E]">Noor Al-Mamlaka</p>
              </motion.div>
              <motion.div drag dragSnapToOrigin whileHover={{ scale: 1.05, rotate: 0 }} className="cursor-grab bg-white p-1.5 pb-3 shadow-md rotate-[2deg]">
                <img src={atamnImage} alt="Atamn QR" className="h-20 sm:h-24 w-full object-cover" />
                <p className="mt-1 font-hand text-base text-center text-[#3D372E]">Atamn QR</p>
              </motion.div>
              <motion.div drag dragSnapToOrigin whileHover={{ scale: 1.05, rotate: 0 }} className="cursor-grab bg-white p-1.5 pb-3 shadow-md rotate-[-2deg]">
                <img src={skyTwilight} alt="Twilight sky" className="h-20 sm:h-24 w-full object-cover" />
                <p className="mt-1 font-hand text-base text-center text-[#3D372E]">clean deploys</p>
              </motion.div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="journal-paper-warm relative h-full p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5D5346] mb-3">
                Engineering Notes
              </h3>
              <ul className="space-y-2.5 text-[#433C32] font-mono text-xs leading-relaxed">
                <li>• Designing resilient .NET Core &amp; Laravel REST APIs.</li>
                <li>• Building bilingual RTL/LTR production web platforms.</li>
                <li>• Normalized SQL Server &amp; MySQL schemas that scale cleanly.</li>
                <li>• Exploring GenAI workflows &amp; AWS cloud deployments.</li>
              </ul>
            </div>

            <motion.div
              drag
              dragSnapToOrigin
              className="cursor-grab rounded-2xl bg-white/90 p-4 shadow-md border border-black/5 rotate-[1.2deg]"
            >
              <p className="font-hand text-2xl sm:text-3xl text-[#1D3557]">
                “clean code ages better than clever hacks.”
              </p>
            </motion.div>
          </div>
        );

      case 4:
        return (
          <div className="journal-paper relative h-full p-5 sm:p-7 flex flex-col items-center justify-center gap-3">
            <motion.div
              drag
              dragSnapToOrigin
              whileHover={{ scale: 1.04, rotate: 0 }}
              className="cursor-grab bg-white p-2 pb-4 shadow-xl rotate-[-3deg] w-48 sm:w-56"
            >
              <img
                src={osamaAvatar}
                alt="Osama Elgendy illustrated portrait"
                className="h-44 sm:h-52 w-full object-cover object-top"
              />
              <p className="mt-1.5 font-hand text-lg sm:text-xl text-center text-[#4D4437]">
                Osama • Software Engineer
              </p>
            </motion.div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#6B6254]">
              {PROFILE.location}
            </p>
          </div>
        );

      case 5:
        return (
          <div className="journal-paper-warm relative h-full p-5 sm:p-7 flex items-center overflow-y-auto md:overflow-hidden">
            <div className="rounded-xl bg-[#FFFDF8] p-4 sm:p-5 shadow-md border border-black/10 w-full">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E221B] tracking-tight">
                MY ENGINEERING JOURNEY
              </h3>
              <div className="mt-3 space-y-2.5">
                {WORK_JOURNEY.map((item) => (
                  <div
                    key={item.year + item.role}
                    className="flex gap-3 border-b border-black/5 pb-2 last:border-none"
                  >
                    <span className="font-mono text-[10px] font-semibold text-[#1D3557] shrink-0 w-14">
                      {item.year}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-[#1E221B]">
                        {item.role}
                      </p>
                      <p className="text-[11px] text-[#6B6254]">
                        {item.place}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="journal-paper relative h-full p-5 sm:p-6 flex flex-col gap-3 overflow-hidden">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5D5346]">
              Verified Learning Path
            </h3>
            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              {CERTIFICATES.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center gap-3 rounded-xl bg-white/90 p-2 shadow-sm border border-black/5"
                >
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="h-9 w-14 rounded-md object-cover shrink-0 border border-black/10"
                  />
                  <div>
                    <p className="text-[11px] sm:text-xs font-bold text-[#1E221B] leading-snug">
                      {cert.name}
                    </p>
                    <p className="font-mono text-[9px] text-[#6B6254]">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 7:
        return (
          <div className="journal-paper-warm relative h-full p-5 sm:p-6 flex flex-col justify-between gap-3 overflow-y-auto md:overflow-hidden">
            <div className="inline-block self-start bg-[#1E221B] text-white px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] -rotate-1 shadow-sm">
              My Toolbox
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 sm:gap-2">
              {TOOLBOX_STICKERS.map((tool) => (
                <motion.div
                  key={tool.name}
                  drag
                  dragSnapToOrigin
                  whileHover={{ scale: 1.09, rotate: -3 }}
                  style={{ backgroundColor: tool.bg }}
                  className="cursor-grab flex flex-col items-center justify-center gap-1 rounded-xl p-2 shadow-sm border border-black/5"
                >
                  <TechIcon
                    iconKey={tool.iconKey}
                    iconUrl={tool.iconUrl}
                    title={tool.name}
                    className="h-6 w-6"
                  />
                  <span className="font-mono text-[8px] sm:text-[9px] font-semibold text-[#1E221B] text-center leading-tight">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="rounded-xl bg-[#EEF1E8] p-3 shadow-sm border border-black/5 text-[10px] text-[#3F3A32] grid grid-cols-2 gap-1 font-mono">
              <span>• .NET Web API</span>
              <span>• React / Angular</span>
              <span>• Laravel / Livewire</span>
              <span>• SQL Server &amp; MySQL</span>
              <span>• AWS Cloud</span>
              <span>• GenAI Workflows</span>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="journal-paper relative h-full p-6 sm:p-10 flex flex-col justify-center gap-5">
            <h3 className="font-hand text-4xl sm:text-6xl font-bold text-[#2E2A23]">
              to be continued...
            </h3>
            <p className="text-xs sm:text-base leading-relaxed text-[#5D5346]">
              The next sprint is open, and I&apos;m ready to ship{" "}
              <motion.span
                initial={{ backgroundSize: "0% 100%" }}
                animate={{ backgroundSize: "100% 100%" }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="bg-[#E5F0C8] px-1.5 py-0.5 font-semibold text-[#1D3557]"
              >
                production web software
              </motion.span>{" "}
              with engineering teams and ambitious founders.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setBookOpen(false);
                  onGoToContact();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1E221B] bg-white px-5 py-2 text-xs font-semibold text-[#1E221B] hover:bg-[#1D3557] hover:text-white hover:border-[#1D3557] transition-colors"
              >
                <span>Let&apos;s talk →</span>
              </button>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1E221B] bg-white px-5 py-2 text-xs font-semibold text-[#1E221B] hover:bg-[#141B2D] hover:text-white hover:border-[#141B2D] transition-colors"
              >
                <span>My resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        );

      case 9:
      default:
        return (
          <div className="journal-paper-warm relative h-full p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-4">
            <p className="font-hand text-3xl sm:text-4xl text-[#5D5346]">
              thanks for reading
              <br />
              my dev journal
            </p>
            <div className="rounded-xl bg-[#1E221B] px-5 py-2.5 font-mono text-xs text-[#A6E3A1] shadow-md">
              $ git commit -m &quot;let&apos;s build together&quot;
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="about"
      className="relative min-viewport-lock w-full overflow-hidden flex items-center bg-[#3C2819] pt-24 pb-20 lg:py-16"
    >
      {/* Top-down Warm Walnut Architect Desk with Steaming Coffee & Lamp */}
      <img
        src={aboutDesk}
        alt="Warm wooden software engineer desk with steaming coffee mug and lamp"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A1008]/55 via-transparent to-[#1A1008]/20" />

      {/* Two-Column Safe Stage: ABOUT ME left, Physical Leather Journal right-center */}
      <div className="relative z-20 mx-auto w-full max-w-[1380px] px-5 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Title Block */}
        <div className="lg:col-span-5 select-none space-y-3">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#1E140B]/55 px-3.5 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FDE68A] backdrop-blur-sm border border-white/15">
            // engineer.journal
          </p>
          <h2 className="hero-display-shadow font-display font-black uppercase leading-[0.89] tracking-[-0.03em] text-[#FFFDF8] text-[clamp(3rem,6.8vw,6.4rem)]">
            ABOUT
            <br />
            <span className="text-[#FDE68A]">ME</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#FFFDF8]/85">
            Inside my engineering notebook — architecture notes, ITI &amp; AWS
            milestones, and the tools I ship production systems with.
          </p>
          <button
            type="button"
            onClick={() => openBook(0)}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#FFFDF8] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#2A1D12] shadow-lg transition-transform hover:scale-105"
          >
            <span>Open Notebook</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#1D3557]" />
          </button>
        </div>

        {/* Right: Realistic 3D Leather Field Journal Resting on the Wooden Desk */}
        <div className="lg:col-span-7 flex items-center justify-center">
          <motion.button
            type="button"
            onClick={() => openBook(0)}
            onMouseEnter={() => setCoverHovered(true)}
            onMouseLeave={() => setCoverHovered(false)}
            initial={{ rotate: -3 }}
            whileHover={{ scale: 1.03, rotate: -1 }}
            whileTap={{ scale: 0.98 }}
            style={{ perspective: 1400 }}
            className="relative w-full max-w-[440px] sm:max-w-[500px] aspect-[4/3] cursor-pointer text-left focus:outline-none"
            aria-label="Click to open interactive About Me journal"
          >
            {/* Book Back Cover + Thick Layered Paper Block */}
            <div className="relative h-full w-full rounded-r-2xl rounded-l-md bg-[#462B19] p-2 sm:p-2.5 shadow-[0_32px_70px_rgba(12,6,2,0.68)]">
              {/* Revealed First Inner Page Underneath the Front Cover */}
              <div className="relative h-full w-full rounded-r-xl rounded-l-sm journal-paper p-5 sm:p-7 flex flex-col justify-between overflow-hidden book-paper-edges-right">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#1D3557]">
                      Page 01 // Profile
                    </span>
                    <h3 className="mt-1 font-hand text-3xl sm:text-4xl font-bold text-[#1D3557]">
                      Who is Osama?
                    </h3>
                  </div>

                  {/* Peeking Studio Polaroid */}
                  <div className="w-20 sm:w-24 rotate-[6deg] bg-white p-1 pb-3 shadow-md border border-black/10 shrink-0">
                    <img
                      src={osamaAvatar}
                      alt="Osama Elgendy"
                      className="h-20 sm:h-24 w-full object-cover object-top"
                    />
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[#52483C] max-w-[85%]">
                  Full-Stack Software Engineer based in Egypt — shipping clean{" "}
                  <span className="font-semibold text-[#1D3557]">.NET Core</span>,{" "}
                  <span className="font-semibold text-[#1D3557]">Laravel</span>,{" "}
                  <span className="font-semibold text-[#1D3557]">React</span> &amp;{" "}
                  <span className="font-semibold text-[#1D3557]">Angular</span>{" "}
                  applications.
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D3557] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    click to flip open →
                  </span>
                  <span className="font-hand text-xl text-[#8A7D6B]">10 pages</span>
                </div>
              </div>

              {/* 3D Hinged Leather Front Cover */}
              <motion.div
                animate={{
                  rotateY: coverHovered ? -142 : -14,
                  boxShadow: coverHovered
                    ? "18px 20px 40px rgba(0,0,0,0.45)"
                    : "6px 8px 20px rgba(0,0,0,0.3)",
                }}
                transition={{ type: "spring", stiffness: 170, damping: 20 }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="pointer-events-none absolute inset-y-2 left-2 right-2 rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#5D3922] via-[#4A2C19] to-[#361E10] border border-[#7C5033]/50 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div className="absolute inset-y-0 left-0 w-7 sm:w-9 rounded-l-md bg-[#2E1A0E]/80 border-r border-[#8D5F3F]/35" />
                <span className="absolute right-2.5 top-2.5 h-4 w-4 border-t-2 border-r-2 border-[#D4A43C]/70" />
                <span className="absolute right-2.5 bottom-2.5 h-4 w-4 border-b-2 border-r-2 border-[#D4A43C]/70" />

                <div className="pl-7 sm:pl-9 flex items-center justify-between text-[#E8CFA0]/80 font-mono text-[10px] uppercase tracking-[0.24em]">
                  <span>FIELD NOTES // 2026</span>
                  <Bookmark className="h-4 w-4 text-[#D4A43C]" />
                </div>

                <div className="pl-7 sm:pl-9 my-auto">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#D4A43C]">
                    Software Engineer
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#FFF8EA]">
                    OSAMA&apos;S
                    <br />
                    JOURNAL
                  </h3>
                  <div className="mt-3 h-[2px] w-16 bg-[#D4A43C]/70" />
                </div>

                <div className="pl-7 sm:pl-9 flex items-center justify-between font-mono text-[10px] text-[#E8CFA0]/75">
                  <span>.NET · LARAVEL · REACT</span>
                  <span className="text-[#FDE68A]">HOVER / CLICK →</span>
                </div>

                <div className="absolute -bottom-4 right-10 h-7 w-4 bg-[#8B1D36] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />
              </motion.div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* ================= FULL-SCREEN REALISTIC 3D FLIPBOOK MODAL ================= */}
      <AnimatePresence>
        {bookOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBook}
            className="fixed inset-0 z-[110] flex flex-col items-center justify-center p-2.5 sm:p-4 bg-[#140E09]/78 backdrop-blur-lg overflow-hidden"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-2 flex w-full max-w-[1020px] items-center justify-between text-white/95 px-1 shrink-0"
            >
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <span className="hidden sm:inline font-mono text-[11px] text-white/80">
                  click corner or arrows to flip · drag stickers ·
                </span>
                <div className="flex items-center gap-1">
                  {SPREAD_TABS.map((tab, i) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => triggerTurnToPage(i * 2)}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        activeSpreadGroup === i
                          ? "bg-[#F59E0B] text-[#141B2D] font-bold"
                          : "bg-white/10 text-white/75 hover:bg-white/25"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={closeBook}
                aria-label="Close journal"
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/15 hover:bg-[#F59E0B] hover:text-[#141B2D] transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hardcover Open Book:
                - Desktop (md+): 2-page spread side-by-side (`spread X of 5`)
                - Mobile (< md): 1 single crisp full page at a time (`page X of 10`) with left spine binding & swipe! */}
            <motion.div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handleBookPointerDown}
              onPointerUp={handleBookPointerUp}
              initial={{ scale: 0.72, rotateX: 18, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.72, rotateX: 18, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              className="book-page-perspective relative w-full max-w-[440px] md:max-w-[1020px] rounded-r-2xl rounded-l-lg md:rounded-2xl bg-[#4F311D] p-2 sm:p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.65)] border border-[#7C5033]/40 touch-pan-y"
            >
              {/* Bookmark Ribbon */}
              <div className="pointer-events-none absolute -top-1 right-10 md:right-12 z-40 h-7 w-4 bg-[#8B1D36] shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />

              <div className="book-open-canvas book-page-perspective relative w-full rounded-r-xl rounded-l-md md:rounded-xl overflow-visible bg-[#FBF7EE] md:book-paper-edges-left book-paper-edges-right">
                {/* Clipped Inner Paper Surface (keeps curled paper stack crisp while letting 3D turning leaves rise above the book!) */}
                <div className="relative h-full w-full rounded-r-xl rounded-l-md md:rounded-xl overflow-hidden bg-[#FBF7EE]">
                  {/* Mobile Left Spine Hinge Crease */}
                  <div className="pointer-events-none md:hidden absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#2D1C10]/25 to-transparent z-20" />

                  {/* Desktop Center Book Spine Shadow */}
                  <div className="pointer-events-none book-spine-shadow absolute inset-y-0 left-1/2 hidden md:block w-14 -translate-x-1/2 z-20" />

                  {/* Base Spread / Single Page Lying Flat on the Book Deck */}
                  {isMobile ? (
                    <div className="relative h-full w-full overflow-hidden">
                      {flipState && flipState.mobile
                        ? renderPage(
                            flipState.dir > 0 ? flipState.to : flipState.from,
                            true
                          )
                        : renderPage(pageIdx, false)}

                      {/* Realistic Under-Leaf Cast Shadow across Revealed Mobile Page */}
                      {flipState && flipState.mobile && (
                        <motion.div
                          key={`mshad-${flipState.key}`}
                          initial={{ opacity: flipState.dir > 0 ? 0.45 : 0 }}
                          animate={{ opacity: flipState.dir > 0 ? 0 : 0.45 }}
                          transition={{ duration: 0.56, ease: [0.42, 0, 0.25, 1] }}
                          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#221409]/55 via-[#221409]/15 to-transparent"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 h-full w-full overflow-hidden">
                      {/* Left Page Deck */}
                      <div className="relative h-full w-full overflow-hidden">
                        {flipState && !flipState.mobile
                          ? renderPage(
                              flipState.dir > 0 ? flipState.from : flipState.to,
                              true
                            )
                          : renderPage(pageIdx, false)}
                        <div className="pointer-events-none book-gutter-left absolute inset-y-0 right-0 w-8 z-10" />

                        {/* Cast shadow landing gently on Left half */}
                        {flipState && !flipState.mobile && (
                          <motion.div
                            key={`lshad-${flipState.key}`}
                            initial={{ opacity: flipState.dir > 0 ? 0 : 0.36 }}
                            animate={{ opacity: flipState.dir > 0 ? 0.36 : 0 }}
                            transition={{ duration: 0.58, ease: [0.45, 0.05, 0.25, 1] }}
                            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-[#1D1209]/55 via-[#1D1209]/10 to-transparent"
                          />
                        )}
                      </div>

                      {/* Right Page Deck */}
                      <div className="relative h-full w-full overflow-hidden">
                        {flipState && !flipState.mobile
                          ? renderPage(
                              flipState.dir > 0
                                ? flipState.to + 1
                                : flipState.from + 1,
                              true
                            )
                          : renderPage(pageIdx + 1, false)}
                        <div className="pointer-events-none book-gutter-right absolute inset-y-0 left-0 w-8 z-10" />

                        {/* Cast shadow lifting off Right half */}
                        {flipState && !flipState.mobile && (
                          <motion.div
                            key={`rshad-${flipState.key}`}
                            initial={{ opacity: flipState.dir > 0 ? 0.36 : 0 }}
                            animate={{ opacity: flipState.dir > 0 ? 0 : 0.36 }}
                            transition={{ duration: 0.58, ease: [0.45, 0.05, 0.25, 1] }}
                            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#1D1209]/55 via-[#1D1209]/10 to-transparent"
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {/* Clickable Curled Bottom-Left & Bottom-Right Page Corners (Just like a real physical book!) */}
                  {currentStepIndex > 0 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      title="Turn to previous page"
                      aria-label="Turn to previous page"
                      className="page-curl-corner-left hidden sm:block absolute bottom-0 left-0 z-20 h-10 w-10 rounded-tr-xl transition-all duration-300 hover:h-14 hover:w-14 cursor-pointer focus:outline-none"
                    />
                  )}
                  {currentStepIndex < totalSteps - 1 && (
                    <button
                      type="button"
                      onClick={nextStep}
                      title="Click corner to turn page"
                      aria-label="Turn to next page"
                      className="page-curl-corner absolute bottom-0 right-0 z-20 h-10 w-10 sm:h-11 sm:w-11 rounded-tl-xl transition-all duration-300 hover:h-14 hover:w-14 cursor-pointer focus:outline-none"
                    />
                  )}
                </div>

                {/* === REAL DOUBLE-SIDED 3D TURNING PAPER SHEET ABOVE DECK === */}
                {flipState && !flipState.mobile && (
                  <motion.div
                    key={flipState.key}
                    initial={{ rotateY: flipState.dir > 0 ? 0 : -180 }}
                    animate={{ rotateY: flipState.dir > 0 ? -180 : 0 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.44, 0.04, 0.22, 1],
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="book-sheet-3d pointer-events-none absolute inset-y-0 left-1/2 w-1/2 z-40"
                  >
                    {/* FRONT FACE OF TURNING SHEET (visible 0deg -> -90deg on right half) */}
                    <div className="book-face absolute inset-0 overflow-hidden rounded-r-xl shadow-[8px_0_24px_rgba(32,20,8,0.18)] border-l border-[#C9BC9E]">
                      {renderPage(
                        flipState.dir > 0
                          ? flipState.from + 1
                          : flipState.to + 1,
                        true
                      )}
                      <div className="pointer-events-none book-gutter-right absolute inset-y-0 left-0 w-9" />
                      {/* Shading across paper bend near center hinge */}
                      <motion.div
                        initial={{ opacity: flipState.dir > 0 ? 0 : 0.26 }}
                        animate={{ opacity: flipState.dir > 0 ? 0.26 : 0 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D1C10]/35 via-transparent to-white/25"
                      />
                    </div>

                    {/* BACK FACE OF TURNING SHEET (visible -90deg -> -180deg landing cleanly on left half) */}
                    <div
                      style={{ transform: "rotateY(180deg)" }}
                      className="book-face absolute inset-0 overflow-hidden rounded-l-xl shadow-[-8px_0_24px_rgba(32,20,8,0.18)] border-r border-[#C9BC9E]"
                    >
                      {renderPage(
                        flipState.dir > 0 ? flipState.to : flipState.from,
                        true
                      )}
                      <div className="pointer-events-none book-gutter-left absolute inset-y-0 right-0 w-9" />
                      <motion.div
                        initial={{ opacity: flipState.dir > 0 ? 0.26 : 0 }}
                        animate={{ opacity: flipState.dir > 0 ? 0 : 0.26 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#2D1C10]/35 via-transparent to-white/25"
                      />
                    </div>
                  </motion.div>
                )}

                {/* === MOBILE SINGLE-PAGE 3D HINGED LEAF TURN === */}
                {flipState && flipState.mobile && (
                  <motion.div
                    key={flipState.key}
                    initial={{
                      rotateY: flipState.dir > 0 ? 0 : -118,
                      opacity: flipState.dir > 0 ? 1 : 0.2,
                    }}
                    animate={{
                      rotateY: flipState.dir > 0 ? -118 : 0,
                      opacity: flipState.dir > 0 ? [1, 1, 0.95, 0] : [0.2, 0.95, 1, 1],
                    }}
                    transition={{
                      duration: 0.56,
                      times: [0, 0.38, 0.78, 1],
                      ease: [0.44, 0.04, 0.22, 1],
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="book-sheet-3d pointer-events-none absolute inset-0 z-40"
                  >
                    {/* Front page surface swinging around the left stitched binding */}
                    <div className="book-face absolute inset-0 overflow-hidden rounded-r-xl rounded-l-md shadow-[10px_4px_28px_rgba(24,14,6,0.34)] border-r border-[#C9BC9E]">
                      {renderPage(
                        flipState.dir > 0 ? flipState.from : flipState.to,
                        true
                      )}
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#2D1C10]/25 to-transparent" />
                      <motion.div
                        initial={{ opacity: flipState.dir > 0 ? 0 : 0.3 }}
                        animate={{ opacity: flipState.dir > 0 ? 0.3 : 0 }}
                        transition={{ duration: 0.56 }}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D1C10]/30 via-transparent to-black/10"
                      />
                    </div>

                    {/* Ruled warm cream paper back shown briefly as the sheet passes 90deg */}
                    <div
                      style={{ transform: "rotateY(180deg)" }}
                      className="book-face journal-paper-warm absolute inset-0 overflow-hidden rounded-l-xl shadow-[-10px_4px_26px_rgba(24,14,6,0.28)] border-r border-[#C9BC9E]"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Bottom Flip Controls (`page X of 10` on mobile, `spread X of 5` on desktop) */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-2.5 flex items-center gap-4 shrink-0"
            >
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStepIndex === 0}
                aria-label={isMobile ? "Previous page" : "Previous spread"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E221B] shadow-md disabled:opacity-35 hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="rounded-full bg-white/20 px-4 py-1 font-mono text-xs text-white backdrop-blur-md">
                {isMobile
                  ? `page ${currentStepIndex + 1} of ${totalSteps}`
                  : `spread ${currentStepIndex + 1} of ${totalSteps}`}
              </span>

              <button
                type="button"
                onClick={nextStep}
                disabled={currentStepIndex === totalSteps - 1}
                aria-label={isMobile ? "Next page" : "Next spread"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1E221B] shadow-md disabled:opacity-35 hover:bg-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
