import { useState } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { SKILLS } from "../data/portfolioData";
import { Tilt3DCard } from "./ui/Tilt3DCard";
import { TechIcon } from "./ui/TechIcons";

const CATEGORIES = ["All", "Backend", "Frontend", "Data & Cloud"];

function Skills() {
  const [filter, setFilter] = useState("All");
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const skewX = useTransform(smoothVelocity, [-2000, 2000], [-6, 6]);

  const filteredSkills =
    filter === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === filter);

  const marqueeItems = [...SKILLS, ...SKILLS];

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="maxWidth px-[5%]">
        {/* Header + Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              03 // Technical Arsenal
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Technologies &amp;{" "}
              <span className="text-gradient-editorial">Ecosystems.</span>
            </h2>
          </div>

          {/* Animated Category Switcher */}
          <div className="glass-panel inline-flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5 w-fit">
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 shadow-md shadow-sky-500/25"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive 3D Tilt Skill Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5"
        >
          {filteredSkills.map((tech, idx) => (
            <motion.div
              layout
              key={tech.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
            >
              <Tilt3DCard
                maxTilt={12}
                glareColor={`${tech.accent}33`}
                className="glass-panel group rounded-2xl p-5 flex flex-col items-center justify-between gap-4 text-center h-full transition-colors hover:border-sky-400/40"
              >
                <div
                  className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    boxShadow: `0 0 0 0 ${tech.accent}00`,
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-45"
                    style={{ backgroundColor: tech.accent }}
                  />
                  <TechIcon
                    iconKey={tech.iconKey}
                    iconUrl={tech.iconUrl}
                    title={tech.title}
                    className="relative z-10 h-9 w-9 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {tech.title}
                  </h3>
                  <span className="mt-1 inline-block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {tech.level}
                  </span>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Velocity-Reactive Dual Marquee Strip */}
      <div className="mt-16 space-y-3 overflow-hidden border-y border-slate-200/70 dark:border-white/10 bg-slate-100/50 dark:bg-white/[0.02] py-5">
        <motion.div style={{ skewX }} className="animate-marquee-slow gap-4">
          {marqueeItems.map((item, i) => (
            <div
              key={`row1-${item.id}-${i}`}
              className="glass-panel flex items-center gap-2.5 rounded-full px-4 py-2 whitespace-nowrap"
            >
              <TechIcon
                iconKey={item.iconKey}
                iconUrl={item.iconUrl}
                title={item.title}
                className="h-4 w-4"
              />
              <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                {item.title}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div style={{ skewX }} className="animate-marquee-reverse gap-4">
          {[...marqueeItems].reverse().map((item, i) => (
            <div
              key={`row2-${item.id}-${i}`}
              className="glass-panel flex items-center gap-2.5 rounded-full px-4 py-2 whitespace-nowrap opacity-80"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.accent }}
              />
              <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                {item.category} // {item.title}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
