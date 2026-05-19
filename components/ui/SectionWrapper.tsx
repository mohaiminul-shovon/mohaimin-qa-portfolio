"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionWrapper({
  id,
  children,
  className = "",
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={{
        paddingTop: "5rem",
        paddingBottom: "5rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
    >
      <div
        style={{ maxWidth: "80rem", marginLeft: "auto", marginRight: "auto" }}
      >
        {children}
      </div>
    </motion.section>
  );
}

export function SectionTitle({
  title,
  subtitle,
  accent,
}: {
  title: string;
  subtitle?: string;
  accent?: string;
}) {
  return (
    <div style={{ marginBottom: "3.5rem", textAlign: "center" }}>
      {accent && (
        <span
          style={{
            display: "inline-block",
            fontFamily: "monospace",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
            color: "#06b6d4",
          }}
        >
          {accent}
        </span>
      )}
      <h2
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          marginBottom: "1rem",
          color: "var(--text-primary)",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: "0.9rem",
            maxWidth: "36rem",
            margin: "0 auto",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
      <div
        style={{
          marginTop: "1rem",
          display: "flex",
          justifyContent: "center",
          gap: "4px",
        }}
      >
        <div
          style={{
            height: "4px",
            width: "48px",
            borderRadius: "9999px",
            background: "#06b6d4",
          }}
        />
        <div
          style={{
            height: "4px",
            width: "16px",
            borderRadius: "9999px",
            background: "#3b82f6",
          }}
        />
        <div
          style={{
            height: "4px",
            width: "8px",
            borderRadius: "9999px",
            background: "#8b5cf6",
          }}
        />
      </div>
    </div>
  );
}
