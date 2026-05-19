"use client";
import { motion } from "framer-motion";
import { ArrowUp, Heart, Code2 } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      className="relative py-10 px-4 sm:px-6 text-center border-t"
      style={{ borderColor: "var(--border)", background: "var(--bg-secondary)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #06b6d4, #3b82f6)" }}
            >
              <Code2 size={14} className="text-white" />
            </div>
            <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              {personalInfo.name}
            </span>
          </div>

          <p className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
            Built with <Heart size={12} className="text-red-400" /> using Next.js, Tailwind & Framer Motion
          </p>

          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 p-3 rounded-xl shadow-lg z-40 transition-all"
        style={{
          background: "linear-gradient(135deg, #06b6d4, #3b82f6)",
          color: "white",
          boxShadow: "0 4px 15px rgba(6,182,212,0.4)",
        }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
