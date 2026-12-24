import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import { ALL_WORKS, FLAGSHIP_FOLDERS } from "../../data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";

// Deterministic horizontal tab slots on lg+ so all 3 projects + All Works form ONE cohesive row of folder tabs
const TAB_LAYOUT_CLASS = [
  "lg:ml-0 lg:w-[196px] xl:w-[216px]",
  "lg:ml-[178px] xl:ml-[198px] lg:w-[234px] xl:w-[254px]",
  "lg:ml-[394px] xl:ml-[434px] lg:w-[190px] xl:w-[210px]",
];

export function StackedFolders({ onOpenAllWorks }) {
  const [activeStudy, setActiveStudy] = useState(null);
  const stackListRef = useRef(null);
  const cardRefs = useRef([]);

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
      top: Math.max(0, listTop + offset - 68),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="work"
      className="relative scroll-mt-0 bg-[#F6F3EC] px-3 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-10 sm:pb-14"
    >
      <div className="relative mx-auto max-w-[1380px]">
        {/* Persistent Matching "All Works" Manila Tab Docked Fixed Right Next to the 3 Project Tabs (Desktop lg+) */}
        <div className="hidden lg:flex sticky top-[68px] z-30 h-0 justify-start pointer-events-none">
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onOpenAllWorks?.({
                x: e.clientX || rect.left + rect.width / 2,
                y: e.clientY || rect.top + rect.height / 2,
              });
            }}
            className="pointer-events-auto lg:ml-[566px] xl:ml-[626px] lg:w-[194px] xl:w-[214px] folder-tab-edge h-[42px] inline-flex items-center gap-1.5 bg-[#141B2D] text-white pl-5 pr-8 font-display text-xs sm:text-sm font-bold tracking-wide shadow-sm transition-all duration-300 hover:bg-[#1E293B] hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="whitespace-nowrap">All Works ({ALL_WORKS.length})</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-amber-300 shrink-0" />
          </button>
        </div>

        {/* Mobile/Tablet Quick Header + Matching Folder Tab Shortcut (< 1024px) */}
        <div className="lg:hidden mb-6 flex items-end justify-between gap-3 px-1">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5346] pb-1.5">
            <Terminal className="h-3.5 w-3.5 text-[#1D3557]" />
            // Flagship Builds
          </span>
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              onOpenAllWorks?.({
                x: e.clientX || rect.left + rect.width / 2,
                y: e.clientY || rect.top + rect.height / 2,
              });
            }}
            className="folder-tab-edge inline-flex items-center gap-1.5 bg-[#141B2D] text-white pl-4 pr-8 py-2 font-display text-xs font-bold tracking-wide shadow"
          >
            <span>All Works ({ALL_WORKS.length})</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-amber-300" />
          </button>
        </div>

        {/* Vertically Scroll-Stacked Manila Folders whose Tabs Dock Side-by-Side Across the Top */}
        <div ref={stackListRef} className="flex flex-col gap-10 sm:gap-12 lg:gap-16">
          {FLAGSHIP_FOLDERS.map((folder, idx) => (
            <motion.div
              key={folder.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              initial={{ opacity: 0.9, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                top: "68px",
                zIndex: 10 + idx,
              }}
              className="lg:sticky"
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
                  className={`pointer-events-auto folder-tab-edge h-[42px] inline-flex items-center pl-5 pr-8 font-display text-xs sm:text-sm font-bold tracking-wide shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    TAB_LAYOUT_CLASS[idx] || ""
                  }`}
                >
                  <span className="whitespace-nowrap">{folder.tabLabel}</span>
                </button>
              </div>

              {/* Main Folder Body Card */}
              <article
                className={`px-5 py-6 sm:px-9 sm:py-8 lg:px-11 lg:py-9 shadow-[0_-6px_22px_rgba(20,27,45,0.12),0_24px_60px_rgba(30,28,22,0.18)] ${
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
                  className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5"
                  style={{ borderBottom: `1px solid ${folder.divider}` }}
                >
                  <div>
                    <h3 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-none">
                      {folder.title}
                    </h3>
                    <p
                      className="mt-2 text-sm sm:text-base font-medium"
                      style={{ color: folder.themeMuted }}
                    >
                      {folder.subtitle}
                    </p>
                  </div>

                  <span
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] shrink-0"
                    style={{ color: folder.themeMuted }}
                  >
                    <Terminal className="h-3.5 w-3.5 opacity-80" />
                    <span>
                      {folder.year} • {folder.role.split("—")[0].trim()}
                    </span>
                  </span>
                </div>

                {/* Content Split */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <p
                      className="text-xs sm:text-[13px] font-bold uppercase leading-relaxed tracking-[0.04em]"
                      style={{ color: folder.themeText }}
                    >
                      {folder.eyebrow}
                    </p>

                    <ul
                      className="space-y-2 text-xs sm:text-sm leading-relaxed"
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
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {folder.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider bg-black/15"
                          style={{ color: folder.themeText }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveStudy(folder)}
                        className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] border-b border-current pb-1 transition-opacity hover:opacity-75"
                      >
                        <span>Architecture &amp; Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      {folder.previewLink && (
                        <a
                          href={folder.previewLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider bg-black/15 hover:bg-black/25 transition-colors"
                        >
                          <span>Live Deploy</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Browser-Framed Screenshot (uncropped 21:10 ratio) */}
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => setActiveStudy(folder)}
                      className="group block w-full overflow-hidden rounded-2xl bg-[#0F172A] shadow-[0_22px_50px_rgba(0,0,0,0.28)] border border-white/15 text-left"
                    >
                      <div className="flex items-center justify-between px-4 py-2 bg-[#0B101D] border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="font-mono text-[10px] text-slate-400 truncate max-w-[160px] xs:max-w-[240px] sm:max-w-xs">
                          {folder.previewLink}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400">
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
