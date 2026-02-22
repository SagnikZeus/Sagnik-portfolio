"use client";

import { motion } from "framer-motion";
import { useInView } from "./hooks/useInView";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { value: "9.13", label: "CGPA / 10" },
  { value: "Top 5", label: "Cohort rank" },
  { value: "1", label: "Publication" },
  { value: "2027", label: "Expected grad." },
];

export default function About() {
  const [ref, inView] = useInView(0.12);

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="section-padding"
      style={{ backgroundColor: "#0B0F14", borderTop: "1px solid rgba(230,237,243,0.07)" }}
    >
      <div className="container-max">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
          }}
          className="about-inner"
        >
          {/* Left */}
          <div>
            <motion.p
              className="label-mono"
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              style={{ marginBottom: "0.75rem" }}
            >
              About
            </motion.p>
            <div className="divider" />

            <motion.h2
              id="about-heading"
              className="section-heading"
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              style={{ marginBottom: "1.75rem" }}
            >
              Builds validated supervisory &amp; predictive decision logic from
              physical-system understanding.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              style={{
                color: "#8B949E",
                lineHeight: 1.85,
                marginBottom: "1.25rem",
                maxWidth: 680,
              }}
            >
              Mechanical Engineering undergraduate focused on EV battery systems,
              thermal control and reliability. Rapidly masters new tools and delivers
              solutions via disciplined experimentation and iterative testing.
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              style={{
                color: "#8B949E",
                lineHeight: 1.85,
                maxWidth: 680,
              }}
            >
              Published researcher (IEMPOWER Conference, 2025). Independent competitor
              in national data challenges. Professional Chair of the SAE Collegiate Club,
              coordinating technical activities across the campus automotive engineering
              society.
            </motion.p>
          </div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1px",
              backgroundColor: "rgba(230,237,243,0.07)",
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                style={{
                  backgroundColor: "#111820",
                  padding: "1.75rem 2rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "#3B82F6",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                  }}
                >
                  {s.value}
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#4A5568",
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @media (min-width: 900px) {
          .about-inner {
            grid-template-columns: 3fr 2fr !important;
            align-items: start;
          }
        }
        @media (min-width: 640px) {
          .about-inner > div:last-child {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
