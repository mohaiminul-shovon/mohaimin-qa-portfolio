"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GitFork, ExternalLink, Star } from "lucide-react";
import { projects } from "@/lib/data";
import SectionWrapper, { SectionTitle } from "@/components/ui/SectionWrapper";

const colorMap: Record<string, string> = {
  cyan: "#06b6d4",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  green: "#10b981",
};

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <SectionWrapper id="projects" className="relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 50% 40% at 60% 30%, rgba(59,130,246,0.05) 0%, transparent 70%)",
        }}
      />

      <SectionTitle
        accent="// portfolio"
        title="Featured Projects"
        subtitle="A selection of my automation frameworks and testing infrastructure projects."
      />

      {/* Featured */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {featured.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} featured />
        ))}
      </div>

      {/* Others */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-5">
        {others.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i + 2} />
        ))}
      </div>
    </SectionWrapper>
  );
}

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: (typeof projects)[0];
  index: number;
  featured?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const color = colorMap[project.color] || "#06b6d4";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-card rounded-2xl overflow-hidden relative"
      style={{ borderColor: "var(--border)" }}
      whileHover={{ y: -4 }}
    >
      {/* Top gradient bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}60)` }}
      />

      <div className="p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="text-2xl w-12 h-12 flex items-center justify-center rounded-xl"
              style={{ background: `${color}10`, border: `1px solid ${color}20` }}
            >
              {project.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className="font-bold text-base"
                  style={{ color: "var(--text-primary)" }}
                >
                  {project.title}
                </h3>
                {featured && (
                  <span
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                  >
                    <Star size={10} /> Featured
                  </span>
                )}
              </div>
            </div>
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-lg transition-all hover:scale-110 opacity-60 hover:opacity-100"
            style={{ color: "var(--text-secondary)", background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            <GitFork size={16} />
          </a>
        </div>

        <p
          className="text-sm leading-relaxed mb-4"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.description}
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-3 mb-4">
          {Object.entries(project.stats).map(([key, value]) => (
            <div
              key={key}
              className="px-3 py-1.5 rounded-lg text-xs"
              style={{ background: `${color}08`, border: `1px solid ${color}15` }}
            >
              <span style={{ color: "var(--text-muted)" }}>{key}: </span>
              <span className="font-semibold" style={{ color }}>{value}</span>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
        </div>

        {/* GitHub link overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 flex items-end justify-end p-4 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${color}08 0%, transparent 50%)`,
          }}
        />
      </div>
    </motion.div>
  );
}
