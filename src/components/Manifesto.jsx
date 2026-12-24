import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

const MANIFESTO_WORDS = [
  { text: "I", italic: false },
  { text: "architect", italic: false },
  { text: "resilient", italic: true, accent: true },
  { text: "digital", italic: false },
  { text: "systems", italic: false },
  { text: "where", italic: false },
  { text: ".NET", italic: false },
  { text: "&", italic: true },
  { text: "Laravel", italic: false },
  { text: "engineering", italic: false },
  { text: "meet", italic: false },
  { text: "unforgettable", italic: true, accent: true },
  { text: "interactive", italic: false },
  { text: "craft.", italic: false },
];

function RevealWord({ word, index, total, progress }) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] ${
        word.italic ? "font-serif italic font-normal" : "font-display font-semibold"
      } ${word.accent ? "text-[#FF4D00]" : "text-[#0A0A09] dark:text-[#F4F0E8]"}`}
    >
      {word.text}
    </motion.span>
  );
}

const DOSSIER_TABS = [
  {
    id: "profile",
    label: "Profile",
    heading: "Full-Stack Discipline from Schema to Interaction",
    body: "Based in Egypt, I engineer end-to-end web products that stay fast, maintainable, and visually unmistakable. My core strength bridges backend clarity (.NET Core, C#, Laravel, PHP, SQL Server, MySQL) with sharp front-end execution (React, Angular, TypeScript, Tailwind, GSAP, Three.js).",
  },
  {
    id: "education",
    label: "ITI Track",
    heading: "Information Technology Institute — .NET & GenAI",
    body: "Graduate of the intensive ITI Full-Stack Web & GenAI (.NET Track). Led the architecture and delivery of Bosla, a bilingual real-time consulting marketplace connecting specialists and clients via video, chat, and messaging.",
  },
  {
    id: "freelance",
    label: "Commissions",
    heading: "Shipped Production Platforms Across Egypt & KSA",
    body: "Delivered live freelance platforms including Noor Al-Mamlaka (national media, cultural & tourism showcase on an Arabic IDN domain) and Atamn QR (smart emergency medical QR wristband & ID card platform).",
  },
];

export function Manifesto() {
  const textRef = useRef(null);
  const [activeTab, setActiveTab] = useState("profile");
  const { scrollToSection } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 85%", "end 45%"],
  });

  const currentTab = DOSSIER_TABS.find((t) => t.id === activeTab);

  const stats = [
    { value: "03+", label: "Years Building" },
    { value: "11+", label: "Shipped Platforms" },
    { value: "07", label: "Verified Certs" },
    { value: "ITI", label: ".NET & GenAI" },
  ];

  return (
    <section
      id="manifesto"
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] px-5 sm:px-8 lg:px-12 py-24 sm:py-36 hairline-t"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-[#6F6A60] dark:text-[#8E8A80]">
          <span className="text-[#FF4D00]">02 // Manifesto &amp; Profile</span>
          <span>{PROFILE.location}</span>
        </div>

        {/* Scroll-Scrubbed Word-by-Word Reveal Statement */}
        <div ref={textRef} className="max-w-5xl">
          <h2 className="text-[clamp(2.1rem,5.2vw,4.7rem)] leading-[1.06] tracking-[-0.03em]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <RevealWord
                key={`${word.text}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={scrollYProgress}
              />
            ))}
          </h2>
        </div>

        {/* Razor-Sharp 4-Column Architectural Stat Strip */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 hairline-t hairline-b">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-8 sm:py-10 px-4 sm:px-6 ${
                i % 2 !== 0 ? "hairline-l" : ""
              } ${i >= 2 ? "hairline-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:hairline-l" : ""
              }`}
            >
              <div className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#0A0A09] dark:text-[#F4F0E8]">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6F6A60] dark:text-[#8E8A80]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Clean 2-Column Dossier Switcher */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 flex flex-col">
            {DOSSIER_TABS.map((tab, idx) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between py-4 hairline-b text-left transition-colors ${
                    active
                      ? "text-[#FF4D00] border-b-[#FF4D00]"
                      : "text-[#6F6A60] dark:text-[#8E8A80] hover:text-[#0A0A09] dark:hover:text-[#F4F0E8]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px]">0{idx + 1}</span>
                    <span className="font-display text-lg font-semibold uppercase tracking-tight">
                      {tab.label}
                    </span>
                  </div>
                  <span className={`h-1.5 w-1.5 ${active ? "bg-[#FF4D00]" : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <h3 className="font-serif italic text-3xl sm:text-4xl text-[#0A0A09] dark:text-[#F4F0E8]">
              {currentTab?.heading}
            </h3>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#6F6A60] dark:text-[#8E8A80]">
              {currentTab?.body}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("work")}
                className="inline-flex items-center gap-2 border-b border-[#FF4D00] pb-1 font-mono text-xs uppercase tracking-[0.2em] text-[#0A0A09] dark:text-[#F4F0E8] hover:text-[#FF4D00] transition-colors"
              >
                <span>See Flagship Work</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#FF4D00]" />
              </button>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border-b border-current pb-1 font-mono text-xs uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80] hover:text-[#FF4D00] transition-colors"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
