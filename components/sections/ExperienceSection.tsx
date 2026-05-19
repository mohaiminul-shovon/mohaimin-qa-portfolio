"use client";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronDown, MapPin, Calendar } from "lucide-react";
import { experiences } from "@/lib/data";
import SectionWrapper, { SectionTitle } from "@/components/ui/SectionWrapper";

const colorMap: Record<string, string> = {
  cyan: "#06b6d4",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  green: "#10b981",
};

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <SectionWrapper id="experience">
      <SectionTitle
        accent="// career journey"
        title="Work Experience"
        subtitle="My professional path building quality engineering practices from the ground up."
      />

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-8 top-0 bottom-0 w-0.5 hidden sm:block"
          style={{
            background:
              "linear-gradient(to bottom, #06b6d4, #3b82f6, #8b5cf6, transparent)",
          }}
        />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={i}
              isExpanded={expanded === exp.id}
              onToggle={() => setExpanded(expanded === exp.id ? null : exp.id)}
              color={colorMap[exp.color] || "#06b6d4"}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function ExperienceCard({
  exp,
  index,
  isExpanded,
  onToggle,
  color,
}: {
  exp: (typeof experiences)[0];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  color: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative sm:pl-20"
    >
      {/* Timeline dot */}
      <div
        className="absolute left-5 top-6 w-6 h-6 rounded-full border-2 hidden sm:flex items-center justify-center z-10"
        style={{
          borderColor: color,
          background: "var(--bg-primary)",
          boxShadow: `0 0 12px ${color}40`,
        }}
      >
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
      </div>

      <div
        className="glass-card rounded-2xl overflow-hidden cursor-pointer"
        onClick={onToggle}
        style={{ borderColor: isExpanded ? `${color}30` : "var(--border)" }}
      >
        {/* Header */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className="p-2.5 rounded-xl flex-shrink-0"
                style={{
                  background: `${color}15`,
                  border: `1px solid ${color}25`,
                }}
              >
                <Briefcase size={20} style={{ color }} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3
                    className="font-bold text-base sm:text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {exp.role}
                  </h3>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: `${color}15`,
                      color,
                      border: `1px solid ${color}25`,
                    }}
                  >
                    {exp.type}
                  </span>
                </div>
                <p className="font-semibold" style={{ color }}>
                  {exp.company}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Calendar size={12} /> {exp.duration}
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <MapPin size={12} /> {exp.location}
                  </span>
                </div>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ color: "var(--text-muted)", flexShrink: 0 }}
            >
              <ChevronDown size={20} />
            </motion.div>
          </div>

          {/* Tech badges preview */}
          <div className="mt-4 flex flex-wrap gap-2">
            {exp.technologies.slice(0, 5).map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
            {exp.technologies.length > 5 && (
              <span className="tech-badge">+{exp.technologies.length - 5}</span>
            )}
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div
                className="px-5 sm:px-6 pb-6 pt-2"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <h4
                  className="text-sm font-semibold uppercase tracking-wide mb-3 mt-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  Key Responsibilities
                </h4>
                <ul className="space-y-3">
                  {exp.responsibilities.map((r, ri) => (
                    <motion.li
                      key={ri}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: ri * 0.06 }}
                      className="flex gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: color }}
                      />
                      {r}
                    </motion.li>
                  ))}
                </ul>

                {exp.projects.length > 0 && (
                  <>
                    <h4
                      className="text-sm font-semibold uppercase tracking-wide mb-3 mt-5"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Notable Projects
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {exp.projects.map((proj) => (
                        <div
                          key={proj.name}
                          className="p-3 rounded-xl"
                          style={{
                            background: `${color}08`,
                            border: `1px solid ${color}20`,
                          }}
                        >
                          <p
                            className="text-sm font-semibold mb-1"
                            style={{ color }}
                          >
                            {proj.name}
                          </p>
                          <p
                            className="text-xs leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            {proj.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
