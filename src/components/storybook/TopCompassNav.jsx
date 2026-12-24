import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Compass, Volume2, VolumeX, X } from "lucide-react";
import heroStudio from "../../assets/studio/hero-studio.jpg";
import { PROFILE } from "../../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "systems-intro", label: "Systems" },
  { id: "certificates", label: "Certificates" },
  { id: "about", label: "About me" },
  { id: "resume", label: "Resume", external: true },
];

export function TopCompassNav({
  activeView = "home",
  soundPlaying,
  onToggleSound,
  onReturnHome,
  onNavigateView,
}) {
  const [open, setOpen] = useState(false);

  const labelMap = {
    home: "Studio",
    "systems-intro": "Systems",
    "systems-flow": "Systems",
    "all-works": "All Works",
    certificates: "Certificates",
    about: "About me",
    contact: "Contact",
  };

  const handleLink = (item, e) => {
    setOpen(false);
    if (item.external) {
      window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.id === "home") {
      onReturnHome?.(e);
      return;
    }
    onNavigateView?.(item.id, e);
  };

  const isLightSurface = activeView === "systems-flow";
  const isInsideRoom = activeView !== "home";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[70] flex items-center justify-between gap-2 px-4 sm:px-7 py-4 pointer-events-none">
        {/* Top-left Pill: Studio back button when inside a room + Engineer Identity Pill */}
        <div className="pointer-events-auto flex items-center gap-2 min-w-0">
          {isInsideRoom && (
            <button
              type="button"
              onClick={(e) => handleLink({ id: "home" }, e)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-bold backdrop-blur-md transition-all duration-300 shadow-md shrink-0 ${
                isLightSurface
                  ? "bg-[#141B2D] text-amber-300 hover:bg-[#1D3557] hover:text-white"
                  : "bg-white/95 text-[#141B2D] hover:bg-amber-300"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Studio</span>
            </button>
          )}

          <button
            type="button"
            onClick={(e) => handleLink({ id: "home" }, e)}
            className={`${
              isInsideRoom ? "hidden sm:inline-flex" : "inline-flex"
            } max-w-[66vw] sm:max-w-none truncate items-center rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold backdrop-blur-md transition-all duration-300 shadow-sm ${
              isLightSurface
                ? "bg-[#141B2D]/90 text-white hover:bg-[#1D3557]"
                : "bg-[#0F172A]/55 text-white border border-white/25 hover:bg-[#0F172A]/75"
            }`}
          >
            <span className="font-bold">{PROFILE.name}</span>
            <span className="mx-2 opacity-55 hidden sm:inline">|</span>
            <span className="font-medium opacity-90 hidden sm:inline">
              {PROFILE.headerTagline}
            </span>
          </button>
        </div>

        {/* Top-right Compass Pill */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold backdrop-blur-md transition-all duration-300 shadow-sm shrink-0 ${
            isLightSurface
              ? "bg-white/95 text-[#141B2D] border border-black/10 hover:border-[#1D3557]"
              : "bg-[#0F172A]/50 text-white border border-white/30 hover:bg-white/25"
          }`}
        >
          <Compass className="h-4 w-4" />
          <span>{labelMap[activeView] || "Studio"}</span>
        </button>
      </header>

      {/* Studio Compass Popover Modal (Accessible from anywhere!) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] flex items-start justify-end bg-black/35 p-4 sm:p-6 pt-16 sm:pt-20 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="grid grid-cols-1 xs:grid-cols-[175px_240px] sm:grid-cols-[200px_275px] gap-3 w-full max-w-[490px] max-h-[calc(100svh-88px)] overflow-y-auto no-scrollbar"
            >
              {/* Left Column: Mini Studio Preview + Thank You Cat Card */}
              <div className="hidden xs:flex flex-col gap-3">
                <button
                  type="button"
                  onClick={(e) => handleLink({ id: "home" }, e)}
                  className="overflow-hidden rounded-2xl border-[3px] border-white shadow-xl bg-white"
                >
                  <img
                    src={heroStudio}
                    alt="Studio desk preview"
                    className="h-32 w-full object-cover object-right hover:scale-105 transition-transform duration-500"
                  />
                </button>

                <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#FCF9F2] p-4 shadow-xl border border-black/5 flex flex-col justify-between min-h-[175px]">
                  <p className="font-hand text-2xl sm:text-[26px] leading-tight text-[#4A4136] text-center mt-2">
                    Thank you so
                    <br />
                    much for
                    <br />
                    stopping by!
                  </p>

                  {/* Cute hand-drawn cat peeking from bottom-right */}
                  <div className="flex justify-end -mb-3 -mr-2">
                    <svg viewBox="0 0 80 72" className="w-16 h-14">
                      <path
                        d="M14 68 L18 28 L30 12 L38 26 L48 26 L56 12 L68 28 L72 68 Z"
                        fill="#C4C7CE"
                        stroke="#1E2430"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path d="M22 26 L28 17 L33 26 Z" fill="#E6A4A4" />
                      <path d="M51 26 L56 17 L62 26 Z" fill="#E6A4A4" />
                      <circle cx="33" cy="40" r="3.2" fill="#1E2430" />
                      <circle cx="51" cy="40" r="3.2" fill="#1E2430" />
                      <path
                        d="M39 46 L42 49 L45 46"
                        fill="none"
                        stroke="#1E2430"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="26" cy="46" r="3" fill="#F29B9B" opacity="0.6" />
                      <circle cx="58" cy="46" r="3" fill="#F29B9B" opacity="0.6" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Column: Compass Navigation Card + Deep Studio Cobalt Contact CTA */}
              <div className="flex flex-col gap-3">
                <div className="rounded-2xl bg-[#FCF9F2] p-5 shadow-xl border border-black/5 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A746B]">
                      Compass
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="text-[#4A4136] hover:text-[#1D3557] transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <nav className="flex flex-col gap-1.5">
                    {NAV_ITEMS.map((item) => {
                      const active =
                        !item.external &&
                        (activeView === item.id ||
                          (item.id === "systems-intro" &&
                            (activeView === "systems-flow" ||
                              activeView === "all-works")));
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={(e) => handleLink(item, e)}
                          className={`flex items-center gap-2 text-left font-rounded text-2xl font-medium transition-all ${
                            active
                              ? "text-[#1D3557]"
                              : "text-[#3B3936] hover:text-[#D97706] hover:translate-x-1"
                          }`}
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                          )}
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>

                  {/* Social Links */}
                  <div className="flex flex-col gap-1.5 pt-2 border-t border-black/10 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A746B]">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#141B2D] transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#141B2D] transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#141B2D] transition-colors"
                    >
                      WhatsApp
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-[#141B2D] transition-colors"
                    >
                      Email
                    </a>
                  </div>

                  {/* Studio Lofi Sound Toggle */}
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className="flex items-center justify-between pt-2 border-t border-black/10 text-xs font-medium text-[#4A4136] hover:text-[#1D3557] transition-colors"
                  >
                    <span>Studio lofi</span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                        soundPlaying
                          ? "bg-[#1D3557] text-white"
                          : "bg-[#EAE4D7] text-[#4A4136]"
                      }`}
                    >
                      {soundPlaying ? (
                        <Volume2 className="h-3.5 w-3.5" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                </div>

                {/* Deep Studio Cobalt Contact CTA */}
                <button
                  type="button"
                  onClick={(e) => handleLink({ id: "contact" }, e)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#1D3557] px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-xl transition-transform hover:scale-[1.02] hover:bg-[#142640]"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
