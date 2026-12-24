import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "emailjs-com";
import { toast } from "sonner";
import { Check, Copy, Loader2, Send, X } from "lucide-react";
import contactSkyline from "../../assets/studio/contact-skyline.jpg";
import osamaAvatar from "../../assets/studio/osama-studio-avatar.jpg";
import { PROFILE } from "../../data/portfolioData";

export function ContactSky() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    toast.success("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        "service_gs59twz",
        "template_f30vl12",
        formData,
        "Sx4GTNhvPdROttttk"
      );
      toast.success("Message sent! I will reply soon.");
      setFormData({ email: "", subject: "", message: "" });
      setFormOpen(false);
    } catch {
      toast.error("Could not send right now. Try WhatsApp or direct email!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative min-viewport-lock w-full overflow-hidden flex items-center justify-center px-4 pt-24 pb-16 sm:py-24 bg-[#0F172A]"
    >
      {/* Starry Twilight Sky & City Skyline Backdrop */}
      <img
        src={contactSkyline}
        alt="Starry twilight clouds above city skyline"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Animated Drifting Clouds */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%] overflow-hidden z-[4]">
        <svg
          viewBox="0 0 260 90"
          style={{ animationDelay: "-10s" }}
          className="cloud-pass-slow absolute top-[16%] left-0 w-[260px] opacity-35"
        >
          <path
            d="M28 72 H225 C242 72 252 60 245 45 C239 32 222 29 211 33 C205 14 185 4 166 11 C156 14 149 21 145 29 C136 18 118 14 103 22 C93 27 88 36 86 44 C70 38 50 44 43 57 C32 56 22 63 28 72 Z"
            fill="#FFFFFF"
          />
        </svg>
        <svg
          viewBox="0 0 200 70"
          style={{ animationDelay: "-26s" }}
          className="cloud-pass-med absolute top-[40%] left-0 w-[200px] opacity-30"
        >
          <path
            d="M20 56 H176 C190 56 196 46 188 36 C181 28 168 28 161 32 C155 16 138 10 124 17 C114 22 109 28 107 34 C95 24 78 25 69 35 C58 30 43 36 39 45 C28 45 16 49 20 56 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Frosted Glass Contact Panel — always visible with gentle entrance */}
      <motion.div
        initial={{ opacity: 0.92, scale: 0.96, y: 14 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[780px] rounded-[2rem] border border-white/40 bg-white/[0.14] px-6 sm:px-12 py-12 sm:py-16 text-center text-white shadow-[0_30px_90px_rgba(15,58,86,0.28)] backdrop-blur-xl"
      >
        {/* Custom Illustrated Ghibli Avatar inside Glowing Ring */}
        <div className="relative mx-auto w-36 h-36 sm:w-44 sm:h-44">
          <div className="absolute -inset-2.5 rounded-full border border-white/55 animate-pulse" />
          <div className="h-full w-full overflow-hidden rounded-full border-[4px] border-white/90 shadow-2xl bg-[#DCEEFB]">
            <img
              src={osamaAvatar}
              alt={PROFILE.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <span
            title="Available for work"
            className="absolute bottom-2.5 right-3 h-4 w-4 rounded-full bg-[#4ADE80] border-2 border-white shadow-md"
          />
        </div>

        <p className="mt-5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/85">
          // status: open_to_engineering_roles
        </p>

        {/* Heading */}
        <h2 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold tracking-tight drop-shadow-sm">
          Let&apos;s talk
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/90">
          {PROFILE.contactLine}
        </p>

        {/* Pill CTA Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="rounded-full bg-[#FCF9F2] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#1E221B] shadow-md transition-transform hover:scale-105"
          >
            Email me
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/50 bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            LinkedIn
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/50 bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            GitHub
          </a>

          <a
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/50 bg-white/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            WhatsApp
          </a>
        </div>

        {/* Copyable Email */}
        <div className="mt-7 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/95 hover:text-[#F3E5B5] transition-colors"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{PROFILE.email}</span>
          </button>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
            {PROFILE.phone} • {PROFILE.location}
          </p>
        </div>

        <p className="mt-8 font-mono text-[10px] text-white/70">
          © {new Date().getFullYear()} {PROFILE.name} — Engineered with React, Framer Motion &amp; Tailwind
        </p>
      </motion.div>

      {/* Expandable EmailJS Message Modal */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFormOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
          >
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[92svh] overflow-y-auto rounded-3xl bg-[#FCF9F2] p-5 sm:p-8 text-[#1E221B] shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2E6B1E]">
                    Say Hello
                  </span>
                  <h3 className="font-display text-2xl font-bold">
                    Send a message
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  aria-label="Close form"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-black/10 hover:bg-[#6D0F24] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B6254] mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#2E6B1E]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B6254] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, subject: e.target.value }))
                  }
                  placeholder="Project or opportunity"
                  className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#2E6B1E]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#6B6254] mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Tell me about what you're building..."
                  className="w-full resize-none rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#2E6B1E]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1D3557] py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#142640] disabled:opacity-60 transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
