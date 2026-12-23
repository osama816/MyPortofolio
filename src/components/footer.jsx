import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { MagneticWrapper } from "./ui/MagneticWrapper";
import { useSmoothScroll } from "./ui/SmoothScrollProvider";

function Footer() {
  const currentYear = new Date().getFullYear();
  const { scrollToSection } = useSmoothScroll();

  const footerLinks = [
    { title: "Home", id: "home" },
    { title: "About", id: "about" },
    { title: "Stack", id: "skills" },
    { title: "Work", id: "projects" },
    { title: "Certificates", id: "certificates" },
    { title: "Contact", id: "contact" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-[#030408] pt-20 pb-10">
      <div className="maxWidth px-[5%]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-slate-200/70 dark:border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 font-display text-xs font-extrabold text-white">
                OE
              </span>
              <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {PROFILE.name}
                <span className="text-sky-500">.</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Full-Stack Software Engineer building resilient .NET, Laravel, React, and Angular platforms with high-craft interactive design.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-slate-600 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 transition-colors"
                  >
                    {link.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Back to Top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
                Connect
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {PROFILE.email}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {PROFILE.phone} • {PROFILE.location}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-2.5">
                {PROFILE.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="glass-panel flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-400 transition-colors"
                  >
                    <i className={`${social.icon} text-sm`} />
                  </a>
                ))}
              </div>

              <MagneticWrapper strength={0.3}>
                <button
                  type="button"
                  onClick={() => scrollToSection("home")}
                  aria-label="Back to top"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white hover:bg-sky-600 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400 transition-colors shadow-lg"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </MagneticWrapper>
            </div>
          </div>
        </div>

        {/* Oversized Editorial Watermark */}
        <div className="py-10 text-center overflow-hidden select-none">
          <p className="font-display text-[11vw] md:text-[8.5vw] font-extrabold leading-none tracking-tighter text-slate-900/[0.05] dark:text-white/[0.04] whitespace-nowrap">
            OSAMA ELGENDY
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-slate-500 dark:text-slate-500">
          <span>
            &copy; {currentYear} {PROFILE.name}. All Rights Reserved.
          </span>
          <span>React • Three.js • GSAP • Framer Motion • Lenis</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
