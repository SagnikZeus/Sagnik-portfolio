"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * ProjectModal — accessible, focus-trapped, closes on ESC and backdrop click.
 * Used as an optional overlay mode on small screens. Triggered from Projects.client.jsx.
 */
export default function ProjectModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const dialogRef = useRef(null);
  const firstFocusRef = useRef(null);

  // ESC to close
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    const prev = document.activeElement;
    setTimeout(() => firstFocusRef.current?.focus(), 60);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, []);

  // Focus trap keydown
  const handleKeyDown = (e) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => {
          if (e.target === overlayRef.current) onClose();
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          backgroundColor: "rgba(11,15,20,0.88)",
          backdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem",
          overflowY: "auto",
        }}
      >
        <motion.div
          ref={dialogRef}
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backgroundColor: "#111820",
            border: "1px solid rgba(59,130,246,0.3)",
            maxWidth: 680,
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
            position: "relative",
          }}
        >
          {/* Accent top bar */}
          <div
            style={{ height: 3, backgroundColor: "#3B82F6", width: "100%" }}
          />

          <div style={{ padding: "2rem 2.25rem" }}>
            {/* Header row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "1.5rem",
                gap: "1rem",
              }}
            >
              <div>
                <p className="label-mono" style={{ marginBottom: "0.6rem" }}>
                  {project.tag} · {project.period}
                </p>
                <h2
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
                    fontWeight: 700,
                    color: "#E6EDF3",
                    lineHeight: 1.2,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={firstFocusRef}
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
                  border: "1px solid rgba(230,237,243,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8B949E",
                  fontSize: "1.1rem",
                  transition: "border-color 0.2s, color 0.2s",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)";
                  e.currentTarget.style.color = "#E6EDF3";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(230,237,243,0.15)";
                  e.currentTarget.style.color = "#8B949E";
                }}
              >
                ×
              </button>
            </div>

            {/* Metrics */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))",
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
                    padding: "0.9rem 1.1rem",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: "#3B82F6",
                      lineHeight: 1.1,
                      marginBottom: "0.25rem",
                    }}
                  >
                    {m.value}
                  </p>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "0.57rem",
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
                  marginBottom:
                    i < project.expanded.length - 1 ? "1rem" : 0,
                  fontWeight: 300,
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
