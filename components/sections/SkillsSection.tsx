"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Globe, Gauge, Wrench } from "lucide-react";
import { skillCategories } from "@/lib/data";
import SectionWrapper, { SectionTitle } from "@/components/ui/SectionWrapper";

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Globe,
  Gauge,
  Wrench,
};

const colorMap: Record<string, string> = {
  cyan: "#06b6d4",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  green: "#10b981",
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(1);

  const active = skillCategories.find((c) => c.id === activeCategory)!;

  return (
    <SectionWrapper id="skills" className="relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 20% 60%, rgba(6,182,212,0.05) 0%, transparent 70%)",
        }}
      />

      <SectionTitle
        accent="// technical proficiency"
        title="Skills & Expertise"
        subtitle="A comprehensive view of my technical toolkit for building quality at scale."
      />

      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {skillCategories.map((cat) => {
          const Icon = iconMap[cat.icon];
          const color = colorMap[cat.color];
          const isActive = cat.id === activeCategory;
          return (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300"
              style={{
                background: isActive ? `${color}15` : "var(--bg-card)",
                border: `1px solid ${isActive ? color : "var(--border)"}`,
                color: isActive ? color : "var(--text-secondary)",
                boxShadow: isActive ? `0 0 15px ${color}20` : "none",
              }}
            >
              <Icon size={16} />
              {cat.title}
            </motion.button>
          );
        })}
      </div>

      {/* Skill display */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Animated bars */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3
            className="font-bold text-lg mb-6"
            style={{ color: "var(--text-primary)" }}
          >
            {active.title}
          </h3>
          <div className="space-y-6">
            {active.skills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                index={i}
                color={colorMap[active.color]}
              />
            ))}
          </div>
        </motion.div>

        {/* Visual radar / tag cloud */}
        <div className="space-y-4">
          <motion.div
            key={active.id + "-tags"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3
              className="font-bold text-lg mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              All Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillCategories
                .flatMap((cat) =>
                  cat.skills.map((skill) => ({
                    name: skill.name,
                    level: skill.level,
                    color: colorMap[cat.color],
                    catId: cat.id,
                  })),
                )
                .map((skill) => (
                  <motion.span
                    key={skill.name}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="px-3 py-1.5 rounded-full text-xs font-medium cursor-default transition-all"
                    style={{
                      background:
                        skill.catId === activeCategory
                          ? `${skill.color}15`
                          : "var(--bg-card)",
                      border: `1px solid ${skill.catId === activeCategory ? skill.color : "var(--border)"}`,
                      color:
                        skill.catId === activeCategory
                          ? skill.color
                          : "var(--text-muted)",
                      opacity: skill.catId === activeCategory ? 1 : 0.5,
                    }}
                  >
                    {skill.name}
                  </motion.span>
                ))}
            </div>
          </motion.div>

          {/* Proficiency legend */}
          <div className="glass-card rounded-2xl p-5">
            <h3
              className="font-semibold text-sm mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Proficiency Guide
            </h3>
            {[
              { label: "Expert", range: "90-100%", color: "#06b6d4" },
              { label: "Advanced", range: "75-89%", color: "#3b82f6" },
              { label: "Intermediate", range: "60-74%", color: "#8b5cf6" },
              { label: "Learning", range: "< 60%", color: "#64748b" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-1.5"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: item.color }}
                  />
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {item.label}
                  </span>
                </div>
                <span
                  className="text-xs font-mono"
                  style={{ color: "var(--text-muted)" }}
                >
                  {item.range}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function SkillBar({
  skill,
  index,
  color,
}: {
  skill: { name: string; level: number };
  index: number;
  color: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const levelColor =
    skill.level >= 90
      ? "#06b6d4"
      : skill.level >= 75
        ? "#3b82f6"
        : skill.level >= 60
          ? "#8b5cf6"
          : "#64748b";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-sm font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {skill.name}
        </span>
        <span
          className="text-xs font-mono font-semibold"
          style={{ color: levelColor }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{
            delay: index * 0.08 + 0.2,
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            background: `linear-gradient(90deg, ${color}, ${levelColor})`,
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      </div>
    </motion.div>
  );
}
