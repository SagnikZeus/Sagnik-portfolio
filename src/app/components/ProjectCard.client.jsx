"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectCard({ project, isOpen, onToggle, index }) {
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === "Escape") onToggle(null);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onToggle]);

  // Focus close button when opened
  useEffect(() => {
    if (isOpen && closeBtnRef.current) {
      setTimeout(() => closeBtnRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const cardId = `project-card-${project.id}`;
  const panelId = `project-panel-${project.id}`;

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.6, delay: index * 0.1 },
        y: { duration: 0.6, delay: index * 0.1 },
      }}
      style={{
        backgroundColor: "#111820",
        border: isOpen
          ? "1px solid rgba(59,130,246,0.4)"
          : "1px solid rgba(230,237,243,0.07)",
        transition: "border-color 0.3s ease",
        overflow: "hidden",
        position: "relative",
      }}
      whileHover={!isOpen ? { y: -8, scale: 1.02 } : {}}
      whileTap={!isOpen ? { scale: 0.99 } : {}}
    >
      {/* Card header — always visible */}
      <button
        id={cardId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(isOpen ? null : project.id)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "2rem 2.25rem 1.75rem",
          cursor: "pointer",
          display: "block",
          backgroundColor: "transparent",
          border: "none",
          color: "inherit",
        }}
      >
        {/* Tag row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "1rem",
            gap: "1rem",
          }}
        >
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.62rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#3B82F6",
              backgroundColor: "rgba(59,130,246,0.1)",
              padding: "0.25rem 0.7rem",
              border: "1px solid rgba(59,130,246,0.25)",
              flexShrink: 0,
            }}
          >
            {project.tag}
          </span>
          <span
            aria-hidden="true"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.65rem",
              color: "#4A5568",
              letterSpacing: "0.04em",
              flexShrink: 0,
            }}
          >
            {project.period}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(1rem, 2.2vw, 1.25rem)",
            fontWeight: 700,
            color: "#E6EDF3",
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
            marginBottom: "1rem",
          }}
        >
          {project.title}
        </h3>

        {/* 2-line preview */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.92rem",
            color: "#8B949E",
            lineHeight: 1.7,
            fontWeight: 300,
            display: "-webkit-box",
            WebkitLineClamp: isOpen ? "unset" : 3,
            WebkitBoxOrient: "vertical",
            overflow: isOpen ? "visible" : "hidden",
          }}
        >
          {project.preview}
        </p>

        {/* Expand toggle hint */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginTop: "1.25rem",
          }}
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 22,
              height: 22,
              border: "1px solid rgba(59,130,246,0.4)",
              borderRadius: "50%",
              color: "#3B82F6",
              fontSize: "1rem",
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            +
          </motion.span>
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.62rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#4A5568",
            }}
          >
            {isOpen ? "Collapse" : "Full details"}
          </span>
        </div>
      </button>

      {/* Expanded panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={cardId}
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "0 2.25rem 2.25rem",
                borderTop: "1px solid rgba(230,237,243,0.07)",
              }}
            >
              {/* Close button */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  paddingTop: "1.25rem",
                  marginBottom: "1.5rem",
                }}
              >
                <button
                  ref={closeBtnRef}
                  onClick={() => onToggle(null)}
                  aria-label="Close project details"
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: "0.62rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#4A5568",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    transition: "color 0.2s ease",
                    padding: "0.25rem 0.5rem",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#E6EDF3")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#4A5568")
                  }
                >
                  <span style={{ fontSize: "0.9rem" }}>×</span> Close
                </button>
              </div>

              {/* Metrics */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                  gap: "1px",
                  backgroundColor: "rgba(230,237,243,0.07)",
                  marginBottom: "2rem",
                }}
              >
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    style={{
                      backgroundColor: "#0B0F14",
                      padding: "1rem 1.25rem",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: "#3B82F6",
                        lineHeight: 1.1,
                        marginBottom: "0.3rem",
                      }}
                    >
                      {m.value}
                    </p>
                    <p
                      style={{
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "0.58rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#4A5568",
                        lineHeight: 1.4,
                      }}
                    >
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Full description */}
              {project.expanded.map((para, i) => (
                <p
                  key={i}
                  style={{
                    color: "#8B949E",
                    lineHeight: 1.8,
                    fontSize: "0.92rem",
                    marginBottom: i < project.expanded.length - 1 ? "1rem" : 0,
                    fontWeight: 300,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accent left border when open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="border"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 3,
              height: "100%",
              backgroundColor: "#3B82F6",
              transformOrigin: "top",
            }}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
}
