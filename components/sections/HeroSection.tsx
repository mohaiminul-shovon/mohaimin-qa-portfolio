"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, GitFork, Link2, Mail, MessageCircle, ChevronRight } from "lucide-react";
import { personalInfo } from "@/lib/data";

const TAGLINES = personalInfo.taglines;

function TypedText() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = TAGLINES[index];
    if (!deleting && displayed.length < current.length) {
      timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % TAGLINES.length);
    }
    return () => { if (timeout.current) clearTimeout(timeout.current); };
  }, [displayed, deleting, index]);

  return (
    <span className="gradient-text-2">
      {displayed}
      <span style={{ animation: "blink 0.8s step-end infinite", color: "#06b6d4" }}>|</span>
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: "easeOut" as const },
  }),
};

export default function HeroSection() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern"
    >
      {/* Background orbs */}
      <div className="glow-orb-1" style={{ top: "-10%", left: "-10%" }} />
      <div className="glow-orb-2" style={{ bottom: "-5%", right: "-5%" }} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(6,182,212,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-6">
            <motion.div
              custom={0} variants={fadeUp} initial="hidden" animate="show"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium"
              style={{ borderColor: "rgba(6,182,212,0.3)", background: "rgba(6,182,212,0.08)", color: "#06b6d4" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
              </span>
              Available for new opportunities
            </motion.div>

            <motion.div custom={1} variants={fadeUp} initial="hidden" animate="show">
              <p className="text-sm font-mono mb-2" style={{ color: "#06b6d4" }}>
                👋 Hello, I&apos;m
              </p>
              <h1
                className="font-extrabold leading-tight"
                style={{
                  fontSize: "clamp(2.4rem, 6vw, 4rem)",
                  letterSpacing: "-0.03em",
                  color: "var(--text-primary)",
                }}
              >
                {personalInfo.name}
              </h1>
            </motion.div>

            <motion.div custom={2} variants={fadeUp} initial="hidden" animate="show">
              <p
                className="font-semibold mb-3"
                style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "var(--text-secondary)" }}
              >
                {personalInfo.title}
              </p>
              <div
                className="font-medium"
                style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)", minHeight: "1.8rem" }}
              >
                <TypedText />
              </div>
            </motion.div>

            <motion.p
              custom={3} variants={fadeUp} initial="hidden" animate="show"
              className="leading-relaxed max-w-lg"
              style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate="show"
              className="flex flex-wrap gap-3"
            >
              <button className="btn-primary" onClick={() => handleScroll("projects")}>
                View Projects <ChevronRight size={16} />
              </button>
              <button className="btn-outline" onClick={() => handleScroll("contact")}>
                Contact Me <Mail size={16} />
              </button>
            </motion.div>

            <motion.div
              custom={5} variants={fadeUp} initial="hidden" animate="show"
              className="flex items-center gap-4 pt-2"
            >
              {[
                { icon: GitFork, href: personalInfo.github, label: "GitHub" },
                { icon: Link2, href: personalInfo.linkedin, label: "LinkedIn" },
                { icon: MessageCircle, href: `https://wa.me/${personalInfo.whatsapp.replace(/\D/g, "")}`, label: "WhatsApp" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg transition-all duration-200 hover:scale-110 hover:-translate-y-1"
                  style={{
                    color: "var(--text-muted)",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                📍 {personalInfo.location}
              </span>
            </motion.div>
          </div>

          {/* Right: Avatar + stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar */}
            <div className="relative float-animation">
              {/* Pulse rings */}
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-full border"
                  style={{
                    borderColor: `rgba(6,182,212,${0.15 / i})`,
                    transform: `scale(${1 + i * 0.15})`,
                    animation: `pulse-ring ${2 + i * 0.5}s ease-out infinite ${i * 0.4}s`,
                  }}
                />
              ))}

              <div
                className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden animated-border"
                style={{ padding: "3px" }}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, var(--bg-card) 0%, var(--bg-secondary) 100%)",
                    fontSize: "6rem",
                  }}
                >
                  👨‍💻
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring", bounce: 0.5 }}
                className="absolute -bottom-2 -right-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: "linear-gradient(135deg, #06b6d4, #3b82f6)", color: "white" }}
              >
                4+ Years Exp
              </motion.div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
              {[
                { label: "Test Cases", value: "2K+", icon: "🧪" },
                { label: "Projects", value: "15+", icon: "🚀" },
                { label: "Bugs Found", value: "500+", icon: "🐛" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="glass-card rounded-xl p-3 text-center"
                >
                  <div className="text-xl mb-1">{stat.icon}</div>
                  <div className="font-bold text-lg gradient-text">{stat.value}</div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => handleScroll("experience")}
      >
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>Scroll down</span>
        <ArrowDown size={16} style={{ color: "#06b6d4" }} />
      </motion.div>
    </section>
  );
}
