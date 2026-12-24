import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../../data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";

const MENU_ITEMS = [
  { id: "home", num: "01", label: "Intro", sub: "Hero Stage" },
  { id: "manifesto", num: "02", label: "Profile", sub: "Manifesto & Experience" },
  { id: "capabilities", num: "03", label: "Capabilities", sub: "Stack & Architecture" },
  { id: "work", num: "04", label: "Work", sub: "Bosla • Noor • Atamn" },
  { id: "archive", num: "05", label: "Archive", sub: "Selected Index" },
  { id: "credentials", num: "06", label: "Credentials", sub: "ITI • AWS • IBM" },
  { id: "contact", num: "07", label: "Contact", sub: "Commission & Inquiry" },
];

export function CornerNav({ isDarkMode, onToggleTheme, onOpenCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("");
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const tick = () => {
      try {
        setClock(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Africa/Cairo",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setClock("EET");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const jump = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      {/* Minimal Corner-Pinned Swiss Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-5 pointer-events-none">
        {/* Top-Left Wordmark + Live Cairo Clock */}
        <button
          type="button"
          onClick={() => jump("home")}
          className="pointer-events-auto group flex items-center gap-4 text-left"
        >
          <span className="font-display text-sm sm:text-base font-bold uppercase tracking-[-0.02em] text-[#0A0A09] dark:text-[#F4F0E8] mix-blend-normal">
            OSAMA ELGENDY<sup className="text-[#FF4D00] ml-0.5 text-[10px]">®</sup>
          </span>
          <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
            CAI {clock}
          </span>
        </button>

        {/* Top-Right Minimal Controls */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Command palette"
            className="hidden sm:inline-flex items-center gap-1.5 hairline-all bg-[#F4F0E8]/70 dark:bg-[#0A0A09]/65 backdrop-blur-md px-2.5 py-2 font-mono text-[10px] uppercase tracking-widest text-[#0A0A09] dark:text-[#F4F0E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center hairline-all bg-[#F4F0E8]/70 dark:bg-[#0A0A09]/65 backdrop-blur-md text-[#0A0A09] dark:text-[#F4F0E8] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            {isDarkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex items-center gap-2 bg-[#0A0A09] text-[#F4F0E8] dark:bg-[#F4F0E8] dark:text-[#0A0A09] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:bg-[#FF4D00] hover:text-[#F4F0E8] dark:hover:bg-[#FF4D00] dark:hover:text-[#F4F0E8]"
          >
            <span>Menu</span>
            <span className="h-1.5 w-1.5 bg-[#FF4D00]" />
          </button>
        </div>
      </header>

      {/* Full-Screen Architectural Curtain Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0A0A09] text-[#F4F0E8] px-6 sm:px-10 py-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-6 border-b border-[#F4F0E8]/15">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8E8A80]">
                Navigation // Index
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 border border-[#F4F0E8]/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <nav className="my-auto py-8 flex flex-col">
              {MENU_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.04, duration: 0.45 }}
                  onClick={() => jump(item.id)}
                  className="group flex items-baseline justify-between gap-4 border-b border-[#F4F0E8]/10 py-4 sm:py-5 text-left transition-colors hover:border-[#FF4D00]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span className="font-mono text-xs text-[#FF4D00]">
                      {item.num}
                    </span>
                    <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight transition-all duration-300 group-hover:italic group-hover:font-serif group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </div>
                  <div className="hidden sm:flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-[#8E8A80] group-hover:text-[#F4F0E8]">
                    <span>{item.sub}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF4D00]" />
                  </div>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 font-mono text-[11px] uppercase tracking-widest text-[#8E8A80]">
              <span>{PROFILE.email}</span>
              <div className="flex items-center gap-5">
                {PROFILE.socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#FF4D00] transition-colors"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
