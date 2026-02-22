"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const ThreeBackground = dynamic(() => import("./ThreeBackground.client"), {
  ssr: false,
});

export default function Hero() {
  const [mouseNorm, setMouseNorm] = useState({ x: 0.5, y: 0.5 });
  const [textShift, setTextShift] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      setMouseNorm({ x: nx, y: ny });
      setTextShift({
        x: (nx - 0.5) * -8,
        y: (ny - 0.5) * -5,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      ref={heroRef}
      aria-label="Hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        minHeight: 600,
        display: "flex",
        alignItems: "center",
        backgroundColor: "#0B0F14",
        overflow: "hidden",
      }}
    >
      <ThreeBackground mouseNorm={mouseNorm} />

      {/* Radial gradient fade overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 20%, #0B0F14 100%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Bottom gradient fade to next section */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "200px",
          background: "linear-gradient(to bottom, transparent, #0B0F14)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        className="container-max"
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          transform: `translate(${textShift.x}px, ${textShift.y}px)`,
          transition: "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <motion.p
          className="label-mono"
          {...fadeUp(0.15)}
          style={{ marginBottom: "1.25rem" }}
        >
          Mechanical Engineering · IEM Kolkata · Expected 2027
        </motion.p>

        <motion.h1
          {...fadeUp(0.3)}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(3.2rem, 9vw, 6.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            color: "#E6EDF3",
            marginBottom: "1.75rem",
          }}
        >
          Sagnik
          <br />
          <span style={{ color: "#3B82F6" }}>Goswami</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.48)}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 300,
            fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
            color: "#8B949E",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          EV battery systems · Thermal control & reliability ·
          Supervisory & predictive decision logic
        </motion.p>

        <motion.div
          {...fadeUp(0.62)}
          style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}
        >
          <a
            href="#projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "#3B82F6",
              color: "#fff",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "0.75rem 1.5rem",
              transition: "background-color 0.25s ease, transform 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#1D4ED8";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#3B82F6";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            View Work
          </a>
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              border: "1px solid rgba(230,237,243,0.15)",
              color: "#8B949E",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "0.75rem 1.5rem",
              transition: "border-color 0.25s ease, color 0.25s ease, transform 0.25s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)";
              e.currentTarget.style.color = "#E6EDF3";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(230,237,243,0.15)";
              e.currentTarget.style.color = "#8B949E";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Contact
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "0.58rem",
            letterSpacing: "0.2em",
            color: "#4A5568",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 36,
            backgroundColor: "#3B82F6",
            transformOrigin: "top",
          }}
        />
      </motion.div>
    </section>
  );
}
