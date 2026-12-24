import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Copy, FileText, Moon, Search, Sun, X } from "lucide-react";
import { toast } from "sonner";
import { FLAGSHIP_PROJECTS, PROFILE } from "../../data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function CommandPalette({ open, onClose, isDarkMode, onToggleTheme }) {
  const [query, setQuery] = useState("");
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent("open-command-palette"));
      } else if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const commands = [
    { group: "Index", label: "01 // Intro Stage", run: () => scrollToSection("home") },
    { group: "Index", label: "02 // Manifesto & Profile", run: () => scrollToSection("manifesto") },
    { group: "Index", label: "03 // Capabilities & Stack", run: () => scrollToSection("capabilities") },
    { group: "Index", label: "04 // Flagship Work (Horizontal)", run: () => scrollToSection("work") },
    { group: "Index", label: "05 // Selected Archive", run: () => scrollToSection("archive") },
    { group: "Index", label: "06 // Credentials", run: () => scrollToSection("credentials") },
    { group: "Index", label: "07 // Contact Studio", run: () => scrollToSection("contact") },
    ...FLAGSHIP_PROJECTS.map((p) => ({
      group: "Live Production",
      label: `Launch ${p.title} (${p.badge})`,
      icon: ArrowUpRight,
      run: () => window.open(p.previewLink, "_blank", "noopener,noreferrer"),
    })),
    {
      group: "Action",
      label: `Copy Email (${PROFILE.email})`,
      icon: Copy,
      run: () => {
        navigator.clipboard?.writeText(PROFILE.email);
        toast.success("Email copied");
      },
    },
    {
      group: "Action",
      label: "Open Resume / CV",
      icon: FileText,
      run: () => window.open(PROFILE.cvUrl, "_blank", "noopener,noreferrer"),
    },
    {
      group: "Action",
      label: isDarkMode ? "Switch to Gallery Bone Light" : "Switch to Carbon Noir Dark",
      icon: isDarkMode ? Sun : Moon,
      run: () => onToggleTheme(),
    },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#F4F0E8] dark:bg-[#121210] hairline-all text-[#0A0A09] dark:text-[#F4F0E8]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 hairline-b">
              <Search className="h-4 w-4 text-[#FF4D00]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent font-mono text-xs outline-none placeholder:text-[#8E8A80]"
              />
              <button type="button" onClick={onClose} className="hover:text-[#FF4D00]">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto">
              {filtered.map((item, i) => {
                const Icon = item.icon || ArrowUpRight;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                    className="flex w-full items-center justify-between px-4 py-3 text-left hairline-b transition-colors hover:bg-[#FF4D00] hover:text-[#F4F0E8] group"
                  >
                    <div>
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#8E8A80] group-hover:text-[#F4F0E8]/80">
                        {item.group}
                      </div>
                    </div>
                    <Icon className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
