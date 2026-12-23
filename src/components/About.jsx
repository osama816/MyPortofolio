import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Cpu, Terminal, ArrowUpRight } from "lucide-react";
import aboutImage from "../assets/image.jpg";
import { PROFILE } from "../data/portfolioData";
import { Tilt3DCard } from "./ui/Tilt3DCard";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

const CONSOLE_TABS = [
  {
    id: "stack",
    label: "stack.ts",
    code: `export const engineer = {
  name: "Osama Elgendy",
  backend: [".NET Core", "C#", "Laravel", "PHP"],
  frontend: ["React", "Angular", "Tailwind", "GSAP"],
  data: ["SQL Server", "MySQL", "Entity Framework"],
  cloud: "AWS Certified Practitioner",
};`,
  },
  {
    id: "education",
    label: "iti-track.json",
    code: `{
  "institute": "ITI — Information Technology Institute",
  "track": "Full-Stack Web & GenAI (.NET Track)",
  "graduationProject": "Bosla Consulting Platform",
  "focus": ["Clean Architecture", "REST APIs", "GenAI"]
}`,
  },
  {
    id: "delivery",
    label: "mindset.md",
    code: `# Engineering Principles
- Ship resilient APIs with clean domain boundaries.
- Craft fluid, accessible UIs that feel effortless.
- Bridge backend precision with high-craft motion.
- Deliver real freelance & production outcomes.`,
  },
];

function About() {
  const { scrollToSection } = useSmoothScroll();
  const [activeTab, setActiveTab] = useState("stack");
  const currentTab = CONSOLE_TABS.find((t) => t.id === activeTab);

  const pillars = [
    {
      icon: Code2,
      title: "Backend Architecture",
      desc: "High-throughput APIs, auth flows, and clean business logic built with .NET Core, C#, and Laravel.",
      accent: "from-sky-500 to-indigo-500",
    },
    {
      icon: Layers,
      title: "Kinetic Frontend UI",
      desc: "Interactive web interfaces crafted with React, Angular, Tailwind CSS, GSAP, and WebGL motion.",
      accent: "from-indigo-500 to-purple-500",
    },
    {
      icon: Cpu,
      title: "GenAI & Cloud Ready",
      desc: "ITI Full-Stack & GenAI graduate + AWS Certified Cloud Practitioner focused on scalable delivery.",
      accent: "from-emerald-500 to-sky-500",
    },
  ];

  const stats = [
    { value: "3+", label: "Years Coding" },
    { value: "11+", label: "Live Projects" },
    { value: "7+", label: "Certifications" },
    { value: "ITI", label: ".NET & GenAI" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="maxWidth px-[5%]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              02 // About & Architecture
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Crafting systems that{" "}
              <span className="text-gradient-editorial">perform & inspire.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Based in {PROFILE.location} — bridging enterprise backend engineering with bold, creative front-end craft.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tile 1: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <Tilt3DCard
              maxTilt={7}
              className="glass-panel rounded-3xl p-3 flex flex-col justify-between h-full"
            >
              <div className="relative overflow-hidden rounded-2xl flex-1 min-h-[320px]">
                <img
                  src={aboutImage}
                  alt="Osama Elgendy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060B]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-sky-300">
                      Full-Stack Engineer
                    </p>
                    <p className="font-display text-lg font-bold">{PROFILE.location}</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1 font-mono text-[10px] uppercase text-emerald-300 backdrop-blur-md">
                    Active
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Tile 2: Editorial Bio + Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-8"
          >
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-500/20 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-300">
                Engineering Philosophy
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                Transforming complex ideas into scalable{" "}
                <span className="text-sky-500">.NET</span>,{" "}
                <span className="text-indigo-500">Laravel</span> &amp;{" "}
                <span className="text-sky-400">React / Angular</span> products.
              </h3>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                I specialize in building full-cycle web applications — from normalized SQL databases and clean API architectures in{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  .NET Core
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Laravel
                </strong>{" "}
                to fluid, responsive interfaces in{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  React
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Angular
                </strong>
                . Recently completed the intensive{" "}
                <strong className="font-semibold text-sky-600 dark:text-sky-300">
                  ITI Full-Stack Web &amp; GenAI (.NET Track)
                </strong>{" "}
                and delivered live freelance platforms across Egypt and Saudi Arabia.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-200/70 dark:border-white/10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/5 p-4"
                >
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient-editorial">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticWrapper strength={0.22}>
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <span>View Selected Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.2}>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="rounded-xl border border-slate-300 dark:border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white hover:border-sky-400 transition-colors"
                >
                  Say Hello
                </button>
              </MagneticWrapper>
            </div>
          </motion.div>

          {/* Tiles 3-5: 3 Engineering Pillars */}
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="lg:col-span-4"
              >
                <Tilt3DCard maxTilt={6} className="glass-panel rounded-3xl p-6 h-full">
                  <div
                    className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${pillar.accent} text-white shadow-lg`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.desc}
                  </p>
                </Tilt3DCard>
              </motion.div>
            );
          })}

          {/* Tile 6: Full-width Interactive Code Telemetry Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-12 glass-panel rounded-3xl overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.03] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-500" />
                  osama-profile
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {CONSOLE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs transition-colors ${
                      activeTab === tab.id
                        ? "bg-sky-500 text-white shadow-sm"
                        : "text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-white/10"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <pre className="overflow-x-auto p-6 font-mono text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-sky-200/90">
              <code>{currentTab?.code}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
