"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { education, certifications } from "@/lib/data";
import SectionWrapper, { SectionTitle } from "@/components/ui/SectionWrapper";

const certColors: Record<string, string> = {
  cyan: "#06b6d4",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  green: "#10b981",
};

export default function EducationSection() {
  return (
    <SectionWrapper id="education" className="relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(139,92,246,0.05) 0%, transparent 70%)",
        }}
      />

      <SectionTitle
        accent="// academic & learning"
        title="Education & Certifications"
        subtitle="Continuous learning is the foundation of quality engineering."
      />

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Education */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div
              className="p-2.5 rounded-xl"
              style={{
                background: "rgba(6,182,212,0.1)",
                border: "1px solid rgba(6,182,212,0.2)",
              }}
            >
              <GraduationCap size={20} style={{ color: "#06b6d4" }} />
            </div>
            <h3
              className="font-bold text-xl"
              style={{ color: "var(--text-primary)" }}
            >
              Academic Background
            </h3>
          </div>

          {education.map((edu, i) => (
            <EduCard key={edu.id} edu={edu} index={i} />
          ))}

          {/* Learning philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 p-5 rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.06), rgba(59,130,246,0.06))",
              border: "1px solid rgba(6,182,212,0.15)",
            }}
          >
            <div className="flex gap-3">
              <BookOpen
                size={18}
                style={{ color: "#06b6d4", flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <p
                  className="text-sm font-semibold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  Continuous Learning
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Dedicated to staying at the forefront of QA engineering
                  through active participation in open-source projects,
                  technical blogs, and community contributions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div
              className="p-2.5 rounded-xl"
              style={{
                background: "rgba(139,92,246,0.1)",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
            >
              <Award size={20} style={{ color: "#8b5cf6" }} />
            </div>
            <h3
              className="font-bold text-xl"
              style={{ color: "var(--text-primary)" }}
            >
              Certifications
            </h3>
          </div>

          <div className="space-y-4">
            {certifications.map((cert, i) => (
              <CertCard key={cert.id} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function EduCard({
  edu,
  index,
}: {
  edu: (typeof education)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="glass-card rounded-2xl p-5"
    >
      <div className="flex items-start gap-4">
        <div
          className="text-3xl p-3 rounded-xl"
          style={{
            background: "rgba(6,182,212,0.08)",
            border: "1px solid rgba(6,182,212,0.15)",
          }}
        >
          🎓
        </div>
        <div>
          <h4
            className="font-bold mb-1"
            style={{ color: "var(--text-primary)" }}
          >
            {edu.degree}
          </h4>
          <p className="text-sm font-medium mb-2" style={{ color: "#06b6d4" }}>
            {edu.institution}
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              📅 {edu.duration}
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: "#10b981" }}
            >
              ⭐ {edu.grade}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CertCard({
  cert,
  index,
}: {
  cert: (typeof certifications)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const color = certColors[cert.color] || "#06b6d4";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="glass-card rounded-xl p-4 flex items-center gap-4 hover:scale-[1.01] transition-transform"
    >
      <div
        className="text-2xl w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0"
        style={{ background: `${color}10`, border: `1px solid ${color}20` }}
      >
        {cert.badge}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-semibold truncate"
          style={{ color: "var(--text-primary)" }}
        >
          {cert.name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
          {cert.issuer} · {cert.year}
        </p>
      </div>
      <div
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
    </motion.div>
  );
}
