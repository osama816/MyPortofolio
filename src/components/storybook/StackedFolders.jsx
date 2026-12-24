import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import { ALL_WORKS, FLAGSHIP_FOLDERS } from "../../data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";

// Responsive side-by-side folder tab lanes:
// - Mobile & Tablet (< 1024px): clean percentage lanes so all 4 tabs fit side-by-side on one row
// - Desktop (lg+ >= 1024px): fixed px lanes anchored neatly across left-center
const TAB_LAYOUT_CLASS = [
  "ml-0 w-[28%] lg:ml-0 lg:w-[196px] xl:w-[216px]",
  "ml-[24.5%] w-[28%] lg:ml-[178px] xl:ml-[198px] lg:w-[234px] xl:w-[254px]",
  "ml-[49.5%] w-[28%] lg:ml-[394px] xl:ml-[434px] lg:w-[190px] xl:w-[210px]",
];

const SHORT_TAB_NAMES = ["01 Bosla", "02 Noor", "03 Atamn"];

export function StackedFolders({ onOpenAllWorks }) {
  const [activeStudy, setActiveStudy] = useState(null);
  const stackListRef = useRef(null);
  const cardRefs = useRef([]);

  const getStickyTop = () => (window.innerWidth >= 1024 ? 68 : 62);

  const scrollToFolderCard = (idx) => {
    const listEl = stackListRef.current;
    if (!listEl) return;
    const listTop = listEl.getBoundingClientRect().top + window.scrollY;
    const rowGap = parseFloat(window.getComputedStyle(listEl).rowGap) || 0;
    let offset = 0;
    for (let i = 0; i < idx; i++) {
      offset += (cardRefs.current[i]?.offsetHeight || 0) + rowGap;
    }
    window.scrollTo({
      top: Math.max(0, listTop + offset - getStickyTop()),
      behavior: "smooth",
    });
  };

  // Responsive tab offsets guarantee each tab aligns strictly beside the others without overlap
  return (
    <section
      id="work"
      className="relative scroll-mt-0 bg-[#F6F3EC] px-2.5 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-10 sm:pb-14"
    >
      <div className="relative mx-auto max-w-[1380px]">
        {/* Persistent Matching "All Works" Manila Tab Docked Fixed Right Next to the 3 Project Tabs (ALL screen sizes!) */}
        <div className="flex sticky top-[62px] lg:top-[68px] z-30 h-0 justify-start pointer-events-none">
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onOpenAllWorks?.({
                x: e.clientX || rect.left + rect.width / 2,
                y: e.clientY || rect.top + rect.height / 2,
              });
            }}
            className="pointer-events-auto ml-[73%] w-[27%] lg:ml-[566px] xl:ml-[626px] lg:w-[194px] xl:w-[214px] folder-tab-edge h-[38px] lg:h-[42px] inline-flex items-center justify-start gap-1 sm:gap-1.5 bg-[#141B2D] text-white pl-2.5 pr-4 sm:pl-4 sm:pr-7 lg:pl-5 lg:pr-8 font-display text-[10px] sm:text-xs lg:text-sm font-bold tracking-wide shadow-sm transition-all duration-300 hover:bg-[#1E293B] hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="md:hidden whitespace-nowrap">All ({ALL_WORKS.length})</span>
            <span className="hidden md:inline whitespace-nowrap">All Works ({ALL_WORKS.length})</span>
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-300 shrink-0" />
          </button>
        </div>

        {/* Vertically Scroll-Stacked Manila Folders:
            Every screen size keeps ONE project card docked cleanly on screen while scrolling, covering the previous one! */}
        <div ref={stackListRef} className="flex flex-col gap-12 sm:gap-14 lg:gap-16">
          {FLAGSHIP_FOLDERS.map((folder, idx) => (
            <motion.div
              key={folder.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: 10 + idx }}
              className="sticky top-[62px] lg:top-[68px]"
            >
              {/* Transparent Horizontal Track Holding Only This Folder's Angled Tab at Its Own X Offset */}
              <div className="flex items-end pointer-events-none">
                <button
                  type="button"
                  onClick={() => scrollToFolderCard(idx)}
                  style={{
                    backgroundColor: folder.themeBg,
                    color: folder.themeText,
                  }}
                  className={`pointer-events-auto folder-tab-edge h-[38px] lg:h-[42px] inline-flex items-center pl-2.5 pr-4 sm:pl-4 sm:pr-7 lg:pl-5 lg:pr-8 font-display text-[10px] sm:text-xs lg:text-sm font-bold tracking-wide shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    TAB_LAYOUT_CLASS[idx] || ""
                  }`}
                >
                  <span className="md:hidden whitespace-nowrap truncate">
                    {SHORT_TAB_NAMES[idx] || folder.tabLabel}
                  </span>
                  <span className="hidden md:inline whitespace-nowrap truncate">
                    {folder.tabLabel}
                  </span>
                </button>
              </div>

              {/* Main Folder Body Card (viewport-sized on mobile so ONLY 1 folder stays open at a time!) */}
              <article
                className={`folder-card-deck flex flex-col justify-between px-4 py-5 sm:px-8 sm:py-7 lg:px-11 lg:py-9 shadow-[0_-6px_22px_rgba(20,27,45,0.12),0_24px_60px_rgba(30,28,22,0.18)] ${
                  idx === 0
                    ? "rounded-b-3xl rounded-tr-3xl"
                    : "rounded-b-3xl rounded-tr-3xl rounded-tl-2xl"
                }`}
                style={{
                  backgroundColor: folder.themeBg,
                  color: folder.themeText,
                }}
              >
                {/* Title + Subtitle Header */}
                <div
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 pb-3.5 sm:pb-5"
                  style={{ borderBottom: `1px solid ${folder.divider}` }}
                >
                  <div>
                    <h3 className="font-display text-[1.75rem] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-none">
                      {folder.title}
                    </h3>
                    <p
                      className="mt-1.5 sm:mt-2 text-xs sm:text-base font-medium leading-snug"
                      style={{ color: folder.themeMuted }}
                    >
                      {folder.subtitle}
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] shrink-0"
                    style={{ color: folder.themeMuted }}
                  >
                    <Terminal className="h-3 w-3 sm:h-3.5 sm:w-3.5 opacity-80" />
                    <span>
                      {folder.year} • {folder.role.split("—")[0].trim()}
                    </span>
                  </span>
                </div>

                {/* Content Split */}
                <div className="mt-3.5 sm:mt-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 lg:gap-9 items-center">
                  <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
                    <p
                      className="text-[11px] sm:text-[13px] font-bold uppercase leading-snug sm:leading-relaxed tracking-[0.03em] sm:tracking-[0.04em] line-clamp-3 sm:line-clamp-none"
                      style={{ color: folder.themeText }}
                    >
                      {folder.eyebrow}
                    </p>

                    {/* Detailed Engineering Bullets shown on sm+ tablets/desktop (tap Details on narrow phones for full list) */}
                    <ul
                      className="hidden sm:block space-y-2 text-xs sm:text-sm leading-relaxed"
                      style={{ color: folder.themeMuted }}
                    >
                      {folder.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: folder.themeText }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Engineering Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {folder.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider bg-black/15"
                          style={{ color: folder.themeText }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 sm:gap-5 pt-1 sm:pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveStudy(folder)}
                        className="group inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] border-b border-current pb-1 transition-opacity hover:opacity-75"
                      >
                        <span>Architecture &amp; Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      {folder.previewLink && (
                        <a
                          href={folder.previewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-1.5 sm:py-2 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider bg-black/15 hover:bg-black/25 transition-colors"
                        >
                          <span>Live Deploy</span>
                          <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Browser-Framed Screenshot (uncropped 21:10 ratio) */}
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => setActiveStudy(folder)}
                      className="group block w-full overflow-hidden rounded-2xl bg-[#0F172A] shadow-[0_18px_40px_rgba(0,0,0,0.28)] border border-white/15 text-left"
                    >
                      <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 sm:py-2 bg-[#0B101D] border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400 truncate max-w-[145px] xs:max-w-[220px] sm:max-w-xs">
                          {folder.previewLink}
                        </span>
                        <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-emerald-400">
                          Live
                        </span>
                      </div>

                      <div className="aspect-[21/10] w-full bg-[#0F172A] flex items-center justify-center overflow-hidden">
                        <img
                          src={folder.imageUrl}
                          alt={`${folder.title} live website screenshot`}
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <CaseStudyModal
        project={activeStudy}
        onClose={() => setActiveStudy(null)}
      />
    </section>
  );
}
