import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { toast } from "sonner";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Loader2,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { Tilt3DCard } from "./ui/Tilt3DCard";
import { MagneticWrapper } from "./ui/MagneticWrapper";

const Contact = () => {
  const [formData, setFormData] = useState({
    subject: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    toast.success(`${label} copied to clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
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
      toast.success("Message delivered! I will get back to you soon.");
      setFormData({ subject: "", email: "", message: "" });
    } catch {
      toast.error("Could not send email right now. Please try WhatsApp or direct email.");
    } finally {
      setLoading(false);
    }
  };

  const contactCards = [
    {
      label: "Email",
      value: PROFILE.email,
      icon: Mail,
      copyable: true,
    },
    {
      label: "Phone / WhatsApp",
      value: PROFILE.phone,
      icon: Phone,
      copyable: true,
    },
    {
      label: "Location",
      value: PROFILE.location,
      icon: MapPin,
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="maxWidth px-[5%]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-500">
              06 // Contact Studio
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Let&apos;s Build{" "}
              <span className="text-gradient-editorial">Together.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Looking for a Full-Stack Engineer for your product, freelance build, or engineering team? Drop a message and let&apos;s connect.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const isCopied = copiedField === card.label;
                return (
                  <Tilt3DCard
                    key={card.label}
                    maxTilt={5}
                    className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4 transition-colors hover:border-sky-400/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                          {card.label}
                        </p>
                        <p className="mt-0.5 font-display text-sm sm:text-base font-bold text-slate-900 dark:text-white break-all">
                          {card.value}
                        </p>
                      </div>
                    </div>

                    {card.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(card.label, card.value)}
                        title={`Copy ${card.label}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-300/70 dark:border-white/10 text-slate-500 hover:border-sky-400 hover:text-sky-500 dark:text-slate-300"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </Tilt3DCard>
                );
              })}
            </div>

            {/* Social Channels Box */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                  Direct Channels
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                  <Sparkles className="h-3 w-3" /> Fast Response
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {PROFILE.socialLinks.map((social) => (
                  <MagneticWrapper key={social.name} strength={0.28}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl text-slate-600 transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-400"
                    >
                      <i className={`${social.icon} text-lg`} />
                    </a>
                  </MagneticWrapper>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel border-beam-glow rounded-3xl p-6 sm:p-8 flex flex-col gap-5 h-full"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Project, Role, or Collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400"
                >
                  Project Brief / Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your goals, timeline, and stack..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="h-full min-h-[160px] resize-none rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
                />
              </div>

              <MagneticWrapper strength={0.14} className="w-full">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-sky-500/25 transition-all hover:opacity-95 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
