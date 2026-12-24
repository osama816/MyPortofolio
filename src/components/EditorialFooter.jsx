import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

export function EditorialFooter() {
  const year = new Date().getFullYear();
  const { scrollToSection } = useSmoothScroll();

  const nav = [
    { label: "Intro", id: "home" },
    { label: "Profile", id: "manifesto" },
    { label: "Stack", id: "capabilities" },
    { label: "Work", id: "work" },
    { label: "Archive", id: "archive" },
    { label: "Credentials", id: "credentials" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] px-5 sm:px-8 lg:px-12 pt-16 pb-8 hairline-t overflow-hidden">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 hairline-b">
          <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.18em]">
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-[#6F6A60] dark:text-[#8E8A80] hover:text-[#FF4D00] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 self-start md:self-auto hairline-all px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#FF4D00]" />
          </button>
        </div>

        {/* Monumental Editorial Wordmark */}
        <div className="py-10 sm:py-14 overflow-hidden select-none text-center">
          <p className="font-display text-[11vw] sm:text-[9.2vw] font-bold uppercase leading-none tracking-[-0.05em] text-[#0A0A09] dark:text-[#F4F0E8] whitespace-nowrap">
            OSAMA ELGENDY<span className="text-[#FF4D00]">®</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 hairline-t font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
          <span>
            &copy; {year} {PROFILE.name} — All Rights Reserved
          </span>
          <span>{PROFILE.location} // React • GLSL • GSAP • Lenis</span>
        </div>
      </div>
    </footer>
  );
}
