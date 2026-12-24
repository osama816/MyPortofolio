import { useState } from "react";
import emailjs from "emailjs-com";
import { toast } from "sonner";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { SculptureScene } from "./three/SculptureScene";

export function ContactStudio({ isDarkMode = true }) {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const copyText = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopied(key);
    toast.success(`${key} copied`);
    setTimeout(() => setCopied(null), 2000);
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
      toast.success("Message delivered — I will reply shortly.");
      setFormData({ email: "", subject: "", message: "" });
    } catch {
      toast.error("Delivery failed. Please email or message via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F4F0E8] dark:bg-[#0A0A09] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 hairline-t overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FF4D00]">
              07 // Commission &amp; Inquiry
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Let&apos;s Build{" "}
              <span className="font-serif italic font-normal normal-case text-[#FF4D00]">
                Something Iconic.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#6F6A60] dark:text-[#8E8A80]">
            Available for full-stack product engineering, freelance commissions, and senior team roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Interactive 3D Obsidian Monolith + Direct Lines */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 hairline-all bg-[#EBE5D9]/45 dark:bg-[#121210] p-6 sm:p-8">
            <div className="relative h-[240px] sm:h-[280px] w-full overflow-hidden">
              <SculptureScene isDark={isDarkMode} />
              <div className="pointer-events-none absolute left-0 top-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                3D MONOLITH // INTERACTIVE
              </div>
            </div>

            <div className="space-y-4 pt-4 hairline-t">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                    Email
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold break-all">
                    {PROFILE.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("Email", PROFILE.email)}
                  aria-label="Copy email"
                  className="flex h-9 w-9 shrink-0 items-center justify-center hairline-all hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                >
                  {copied === "Email" ? (
                    <Check className="h-3.5 w-3.5 text-[#FF4D00]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 hairline-t">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6F6A60] dark:text-[#8E8A80]">
                    Phone / WhatsApp
                  </span>
                  <p className="font-display text-base sm:text-lg font-semibold">
                    {PROFILE.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText("Phone", PROFILE.phone)}
                  aria-label="Copy phone"
                  className="flex h-9 w-9 shrink-0 items-center justify-center hairline-all hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                >
                  {copied === "Phone" ? (
                    <Check className="h-3.5 w-3.5 text-[#FF4D00]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 hairline-t font-mono text-[11px] uppercase tracking-widest">
                {PROFILE.socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FF4D00] transition-colors"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Editorial Underline Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 flex flex-col justify-between gap-8 hairline-all p-6 sm:p-10"
          >
            <div className="space-y-8">
              <div>
                <label
                  htmlFor="inq-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]"
                >
                  01 / Your Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="editorial-input"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-subject"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]"
                >
                  02 / Project Subject
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Web Platform, Consultation, or Role"
                  className="editorial-input"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D00]"
                >
                  03 / Project Brief
                </label>
                <textarea
                  id="inq-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your goals, timeline, and desired stack..."
                  className="editorial-input resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-between bg-[#0A0A09] dark:bg-[#F4F0E8] text-[#F4F0E8] dark:text-[#0A0A09] px-7 py-5 font-mono text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:bg-[#FF4D00] hover:text-[#F4F0E8] dark:hover:bg-[#FF4D00] dark:hover:text-[#F4F0E8] disabled:opacity-60"
            >
              <span>{loading ? "Dispatching Inquiry..." : "Send Inquiry"}</span>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowUpRight className="h-4 w-4" />
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
