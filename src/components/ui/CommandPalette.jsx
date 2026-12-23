import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Copy,
  FileText,
  Moon,
  Sun,
  Compass,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE, FLAGSHIP_PROJECTS } from "../../data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function CommandPalette({ open, onClose, isDarkMode, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent("open-command-palette"));
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const actions = [
    {
      group: "Navigation",
      label: "Go to Intro / Hero",
      hint: "#home",
      icon: Compass,
      run: () => scrollToSection("home"),
    },
    {
      group: "Navigation",
      label: "Go to About & Architecture",
      hint: "#about",
      icon: Compass,
      run: () => scrollToSection("about"),
    },
    {
      group: "Navigation",
      label: "Go to Tech Stack & Skills",
      hint: "#skills",
      icon: Compass,
      run: () => scrollToSection("skills"),
    },
    {
      group: "Navigation",
      label: "Go to Featured Work",
      hint: "#projects",
      icon: Compass,
      run: () => scrollToSection("projects"),
    },
    {
      group: "Navigation",
      label: "Go to Certificates",
      hint: "#certificates",
      icon: Compass,
      run: () => scrollToSection("certificates"),
    },
    {
      group: "Navigation",
      label: "Go to Contact Studio",
      hint: "#contact",
      icon: Compass,
      run: () => scrollToSection("contact"),
    },
    ...FLAGSHIP_PROJECTS.map((proj) => ({
      group: "Flagship Live Apps",
      label: `Launch ${proj.title} — ${proj.badge}`,
      hint: "External",
      icon: ArrowUpRight,
      run: () => window.open(proj.previewLink, "_blank", "noopener,noreferrer"),
    })),
    {
      group: "Quick Actions",
      label: `Copy Email (${PROFILE.email})`,
      hint: "Clipboard",
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        toast.success("Email copied to clipboard");
      },
    },
    {
      group: "Quick Actions",
      label: "Open Resume / CV",
      hint: "Google Drive",
      icon: FileText,
      run: () => window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer"),
    },
    {
      group: "Quick Actions",
      label: isDarkMode ? "Switch to Light Theme" : "Switch to Obsidian Dark Theme",
      hint: "Theme",
      icon: isDarkMode ? Sun : Moon,
      run: () => onToggleTheme(),
    },
  ];

  const filtered = actions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200/70 dark:border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-sky-500" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a section, project, or action..."
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none border-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/50 dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-400">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-sky-500/10 dark:hover:bg-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-sky-500 dark:text-sky-400" />
                        <div>
                          <div className="font-medium text-slate-800 dark:text-slate-100">
                            {item.label}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
