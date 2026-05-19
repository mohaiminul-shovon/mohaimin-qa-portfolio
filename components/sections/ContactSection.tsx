"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Link2,
  MessageCircle,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
} from "lucide-react";
import { personalInfo, mapVisits } from "@/lib/data";
import SectionWrapper, { SectionTitle } from "@/components/ui/SectionWrapper";

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Invalid email address";
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters";
  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus("loading");
    // Simulate sending (replace with EmailJS integration)
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "#06b6d4",
    },
    {
      icon: Link2,
      label: "LinkedIn",
      value: "arif-rahman-qa",
      href: personalInfo.linkedin,
      color: "#3b82f6",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: personalInfo.whatsapp,
      href: `https://wa.me/${personalInfo.whatsapp.replace(/\D/g, "")}`,
      color: "#10b981",
    },
  ];

  return (
    <SectionWrapper id="contact" className="relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 80%, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
      />

      <SectionTitle
        accent="// get in touch"
        title="Contact Me"
        subtitle="Have a project in mind or want to discuss QA strategy? Let's talk."
      />

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Left: Info + Map */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h3
              className="font-bold text-lg mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Let&apos;s Build Quality Together
            </h3>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              I&apos;m open to full-time roles, consulting engagements, and
              exciting collaboration opportunities in QA automation and quality
              engineering.
            </p>

            <div className="space-y-3">
              {contactMethods.map(
                ({ icon: Icon, label, value, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl transition-all hover:scale-[1.01]"
                    style={{
                      background: `${color}08`,
                      border: `1px solid ${color}20`,
                    }}
                  >
                    <div
                      className="p-2 rounded-lg"
                      style={{ background: `${color}15` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p
                        className="text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {label}
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {value}
                      </p>
                    </div>
                  </a>
                ),
              )}
            </div>
          </div>

          {/* World Map */}
          <WorldMap />
        </div>

        {/* Right: Form */}
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <h3
            className="font-bold text-lg mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "var(--bg-secondary)",
                  border: `1px solid ${errors.name ? "#ef4444" : "var(--border)"}`,
                  color: "var(--text-primary)",
                }}
              />
              {errors.name && (
                <p className="text-xs mt-1.5" style={{ color: "#ef4444" }}>
                  ⚠ {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: "var(--bg-secondary)",
                  border: `1px solid ${errors.email ? "#ef4444" : "var(--border)"}`,
                  color: "var(--text-primary)",
                }}
              />
              {errors.email && (
                <p className="text-xs mt-1.5" style={{ color: "#ef4444" }}>
                  ⚠ {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                style={{
                  background: "var(--bg-secondary)",
                  border: `1px solid ${errors.message ? "#ef4444" : "var(--border)"}`,
                  color: "var(--text-primary)",
                }}
              />
              {errors.message && (
                <p className="text-xs mt-1.5" style={{ color: "#ef4444" }}>
                  ⚠ {errors.message}
                </p>
              )}
            </div>

            <motion.button
              type="submit"
              disabled={status === "loading" || status === "success"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              style={{
                background:
                  status === "success"
                    ? "linear-gradient(135deg, #10b981, #059669)"
                    : status === "error"
                      ? "#ef4444"
                      : "linear-gradient(135deg, #06b6d4, #3b82f6)",
                color: "white",
                boxShadow: "0 4px 15px rgba(6,182,212,0.3)",
                opacity: status === "loading" ? 0.8 : 1,
              }}
            >
              {status === "loading" ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Sending...
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle size={16} /> Message Sent!
                </>
              ) : status === "error" ? (
                <>
                  <AlertCircle size={16} /> Failed – Try Again
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>

            <p
              className="text-xs text-center"
              style={{ color: "var(--text-muted)" }}
            >
              I typically respond within 24 hours.
            </p>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}

function WorldMap() {
  const total = mapVisits.reduce((sum, v) => sum + v.visits, 0);
  const DOT_DELAYS = [0.1, 0.2, 0.0, 0.3, 0.15, 0.25, 0.05, 0.2, 0.1, 0.3];
  const DOT_DURATIONS = [2.0, 2.2, 2.5, 2.3, 2.8, 2.1, 2.4, 2.6, 2.0, 2.2];

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin size={16} style={{ color: "#06b6d4" }} />
          <h3
            className="font-semibold text-sm"
            style={{ color: "var(--text-primary)" }}
          >
            Portfolio Visitors
          </h3>
        </div>
        <span className="text-xs font-mono" style={{ color: "#06b6d4" }}>
          {total.toLocaleString()} total
        </span>
      </div>

      {/* SVG World Map (simplified) */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
        }}
      >
        <svg viewBox="0 0 200 100" className="w-full" style={{ opacity: 0.5 }}>
          {/* Simplified continents */}
          <path
            d="M20,25 Q30,20 45,22 Q55,20 60,28 Q65,35 58,42 Q50,48 40,45 Q28,42 20,35 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
          <path
            d="M65,18 Q75,14 90,16 Q100,18 105,25 Q108,32 100,38 Q90,43 78,40 Q68,35 65,28 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
          <path
            d="M95,28 Q110,22 125,25 Q135,28 138,36 Q140,44 130,48 Q115,52 105,48 Q95,42 92,35 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
          <path
            d="M140,25 Q155,20 170,24 Q178,28 176,36 Q172,44 158,46 Q145,44 140,36 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
          <path
            d="M155,60 Q165,55 175,60 Q178,68 170,72 Q162,74 155,70 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
          <path
            d="M75,40 Q85,38 88,45 Q86,52 78,53 Q70,52 68,47 Z"
            fill="rgba(6,182,212,0.15)"
            stroke="rgba(6,182,212,0.2)"
            strokeWidth="0.5"
          />
        </svg>

        {/* Visit dots */}
        {mapVisits.map((visit, i) => (
          <motion.div
            key={visit.city}
            className="absolute"
            style={{
              left: `${visit.x}%`,
              top: `${visit.y}%`,
              transform: "translate(-50%,-50%)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: DOT_DELAYS[i % DOT_DELAYS.length],
              duration: 0.4,
            }}
          >
            <div className="relative group">
              <div
                className="w-2 h-2 rounded-full cursor-pointer"
                style={{
                  background: "#06b6d4",
                  boxShadow: "0 0 6px rgba(6,182,212,0.8)",
                  animationName: "pulse-ring",
                  animationDuration: `${DOT_DURATIONS[i % DOT_DURATIONS.length]}s`,
                  animationTimingFunction: "ease-out",
                  animationIterationCount: "infinite",
                }}
              />
              {/* Tooltip */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden group-hover:block px-2 py-1 rounded text-xs whitespace-nowrap z-10"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                }}
              >
                {visit.city}: {visit.visits}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Top countries */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {mapVisits.slice(0, 4).map((v) => (
          <div
            key={v.city}
            className="flex items-center justify-between px-2 py-1 rounded-lg"
            style={{ background: "var(--bg-secondary)" }}
          >
            <span
              className="text-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              {v.city}
            </span>
            <span className="text-xs font-mono" style={{ color: "#06b6d4" }}>
              {v.visits}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
