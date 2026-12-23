import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, X, ArrowUpRight } from "lucide-react";
import DarkModeToggle from "./DarkMode";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

const NAV_LINKS = [
  { id: "home", title: "Home" },
  { id: "about", title: "About" },
  { id: "skills", title: "Stack" },
  { id: "projects", title: "Work" },
  { id: "certificates", title: "Certs" },
];

function Header({ isDarkMode, onToggleTheme, onOpenCommand }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: "-40% 0px -45% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`flex w-full max-w-4xl items-center justify-between rounded-full px-3 py-2 transition-all duration-300 ${
            scrolled
              ? "glass-panel shadow-[0_12px_40px_-10px_rgba(2,132,199,0.22)]"
              : "glass-panel bg-white/60 dark:bg-[#0D111C]/50"
          }`}
        >
          {/* Brand */}
          <MagneticWrapper strength={0.2}>
            <button
              type="button"
              onClick={() => handleNavClick("home")}
              className="flex items-center gap-2.5 rounded-full pl-2 pr-3 py-1"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 font-display text-xs font-extrabold text-white shadow-md shadow-sky-500/25">
                OE
              </span>
              <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
                Osama<span className="text-sky-500">.</span>
              </span>
            </button>
          </MagneticWrapper>

          {/* Desktop Center Pill Navigation */}
          <ul className="hidden md:flex items-center gap-1 rounded-full bg-slate-200/50 dark:bg-white/[0.04] p-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
                      isActive
                        ? "text-slate-950 dark:text-white"
                        : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm dark:bg-white/10"
                      />
                    )}
                    {link.title}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              title="Open Quick Command Palette (Ctrl+K)"
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-slate-300/70 bg-white/60 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <DarkModeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />

            <MagneticWrapper strength={0.22} className="hidden xs:inline-block">
              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/70 bg-white/70 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#F4F6FA]/95 p-6 backdrop-blur-2xl dark:bg-[#05060B]/95 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Osama<span className="text-sky-500">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleNavClick(link.id)}
                  className="flex items-baseline gap-4 text-left font-display text-3xl font-bold text-slate-900 dark:text-white hover:text-sky-500 transition-colors"
                >
                  <span className="font-mono text-xs text-sky-500">
                    0{idx + 1}
                  </span>
                  <span>{link.title}</span>
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => handleNavClick("contact")}
                className="w-full rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 py-4 font-display text-lg font-bold text-white shadow-lg shadow-sky-500/20"
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
