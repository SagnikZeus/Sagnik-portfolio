"use client";

import { motion } from "framer-motion";
import { useInView } from "./hooks/useInView";

const TIMELINE = [
  {
    type: "Education",
    period: "2023 – 2027 (exp.)",
    title: "B.Tech in Mechanical Engineering",
    org: "Institute of Engineering & Management (IEM), Kolkata",
    detail: "CGPA: 9.13 / 10 (up to 5th semester). Ranked Top 5 in Mechanical Engineering cohort (1st–2nd year).",
  },
  {
    type: "Internship",
    period: "June 2025",
    title: "Summer Intern — Indian Railways",
    org: "Basic Training Centre (BTC), Kharagpur",
    detail:
      "Conducted technical analysis of railway coach air-suspension systems, evaluating load-leveling mechanisms and damping dynamics to document operational reliability and maintenance protocols.",
  },
  {
    type: "Achievement",
    period: "2026",
    title: "Independent Competitor — UIDAI Data Hackathon 2026",
    org: "National Competition",
    detail:
      "Built a district-level risk forecasting pipeline on a multi-million-record Aadhaar dataset using predictive ML and optimization-based decision logic.",
  },
  {
    type: "Publication",
    period: "2025",
    title: "Experimental Investigation on Surface Modification of Mild Steel Welded Joints using MMAW Technique",
    org: "IEMPOWER Conference",
    detail:
      "Goswami, S., Mishra, S., Mandal, S., Bhattacharyya, N., Ray, J. (2025). Co-authored experimental research on surface modification and weld joint performance.",
  },
  {
    type: "Leadership",
    period: "Ongoing",
    title: "Professional Chair — SAE Collegiate Club",
    org: "IEM Kolkata",
    detail:
      "Led technical activities and project coordination within the campus automotive engineering society.",
  },
  {
    type: "Education",
    period: "2022",
    title: "Higher Secondary (Class XII) — ISC",
    org: "Holy Child School, Jalpaiguri",
    detail: "Result: 89.5%",
  },
  {
    type: "Education",
    period: "2020",
    title: "Secondary (Class X) — ICSE",
    org: "Holy Child School, Jalpaiguri",
    detail: "Result: 90.2%",
  },
];

function TimelineItem({ item, index, parentInView }) {
  const [ref, inView] = useInView(0.2);

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "140px 24px 1fr",
        gap: "0 1.75rem",
        position: "relative",
      }}
      className="timeline-row"
    >
      {/* Date / type label */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        style={{ textAlign: "right", paddingTop: "0.1rem" }}
        className="timeline-meta"
      >
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#3B82F6",
            display: "block",
            marginBottom: "0.3rem",
          }}
        >
          {item.type}
        </span>
        <span
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "0.62rem",
            color: "#4A5568",
            letterSpacing: "0.05em",
          }}
        >
          {item.period}
        </span>
      </motion.div>

      {/* Line + dot */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.35, delay: 0.12, ease: "easeOut" }}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            border: "2px solid #3B82F6",
            backgroundColor: inView ? "#3B82F6" : "transparent",
            zIndex: 2,
            marginTop: "0.3rem",
            boxShadow: inView ? "0 0 10px rgba(59,130,246,0.5)" : "none",
            flexShrink: 0,
          }}
        />
        {/* Connecting line (not last) */}
        {index < TIMELINE.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              flex: 1,
              width: 1,
              backgroundColor: "rgba(230,237,243,0.1)",
              transformOrigin: "top",
              minHeight: 60,
            }}
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        style={{ paddingBottom: "3rem" }}
        className="timeline-content"
      >
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1rem",
            fontWeight: 600,
            color: "#E6EDF3",
            lineHeight: 1.3,
            marginBottom: "0.3rem",
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "0.65rem",
            color: "#3B82F6",
            letterSpacing: "0.04em",
            marginBottom: "0.75rem",
          }}
        >
          {item.org}
        </p>
        <p
          style={{
            fontSize: "0.88rem",
            color: "#8B949E",
            lineHeight: 1.75,
            fontWeight: 300,
          }}
        >
          {item.detail}
        </p>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView(0.08);

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className="section-padding"
      style={{
        backgroundColor: "#0B0F14",
        borderTop: "1px solid rgba(230,237,243,0.07)",
      }}
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "4rem" }}
        >
          <p className="label-mono" style={{ marginBottom: "0.75rem" }}>
            Background
          </p>
          <div className="divider" />
          <h2 id="experience-heading" className="section-heading">
            Experience &amp; Achievements
          </h2>
        </motion.div>

        <div>
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={`${item.title}-${i}`}
              item={item}
              index={i}
              parentInView={inView}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 600px) {
          .timeline-row {
            grid-template-columns: 1fr !important;
            gap: 0.6rem 0 !important;
          }
          .timeline-meta {
            text-align: left !important;
            display: flex;
            gap: 0.75rem;
            align-items: center;
          }
          .timeline-content {
            padding-left: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
