"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "./hooks/useInView";

const SKILL_CATEGORIES = [
  {
    label: "Programming & Tools",
    skills: ["Python", "MATLAB", "SolidWorks", "ANSYS Fluent", "Minitab", "Git"],
  },
  {
    label: "Machine Learning & Data",
    skills: [
      "PyTorch",
      "LightGBM",
      "Scikit-learn",
      "Predictive Modeling",
      "Time-Series Analysis",
      "Anomaly Detection",
    ],
  },
  {
    label: "Control & Simulation",
    skills: [
      "Control Algorithms",
      "State Machines",
      "Fault Detection",
      "System Simulation & Testing",
    ],
  },
  {
    label: "Engineering & Methods",
    skills: [
      "Battery Systems",
      "Thermal & Combustion Modeling",
      "DOE",
      "ANOVA",
      "Six Sigma (DMAIC)",
    ],
  },
];

const CERTIFICATIONS = [
  { title: "Six Sigma Yellow Belt", issuer: "Kennesaw State Univ. (Coursera)" },
  { title: "Deep Learning Specialization", issuer: "DeepLearning.AI (Coursera)" },
  {
    title: "Exploratory Data Analysis for Machine Learning",
    issuer: "IBM (Coursera)",
  },
  { title: "Programming Foundations: Algorithms", issuer: "LinkedIn Learning" },
];

function SkillTag({ skill, catIndex, skillIndex }) {
  const [hovered, setHovered] = useState(false);
  const delay = catIndex * 0.06 + skillIndex * 0.04;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
      role="listitem"
      style={{
        padding: "0.45rem 0.9rem",
        border: hovered
          ? "1px solid rgba(59,130,246,0.45)"
          : "1px solid rgba(230,237,243,0.08)",
        backgroundColor: hovered
          ? "rgba(59,130,246,0.1)"
          : "rgba(230,237,243,0.03)",
        boxShadow: hovered ? "0 0 14px rgba(59,130,246,0.15)" : "none",
        transition:
          "border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease",
        cursor: "default",
      }}
    >
      <span
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "0.7rem",
          color: hovered ? "#E6EDF3" : "#8B949E",
          letterSpacing: "0.04em",
          transition: "color 0.25s ease",
        }}
      >
        {skill}
      </span>
    </motion.div>
  );
}

function CategoryBlock({ category, catIndex, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: catIndex * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <p
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "0.9rem",
          fontWeight: 600,
          color: "#E6EDF3",
          letterSpacing: "0.02em",
          marginBottom: "1rem",
          paddingBottom: "0.65rem",
          borderBottom: "1px solid rgba(230,237,243,0.07)",
        }}
      >
        {category.label}
      </p>
      <div
        role="list"
        style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
      >
        {category.skills.map((skill, si) => (
          <SkillTag
            key={skill}
            skill={skill}
            catIndex={catIndex}
            skillIndex={si}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className="section-padding"
      style={{
        backgroundColor: "#0D1117",
        borderTop: "1px solid rgba(230,237,243,0.07)",
      }}
    >
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "3.5rem" }}
        >
          <p className="label-mono" style={{ marginBottom: "0.75rem" }}>
            Capabilities
          </p>
          <div className="divider" />
          <h2 id="skills-heading" className="section-heading">
            Skills
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "3rem 4rem",
            marginBottom: "5rem",
          }}
        >
          {SKILL_CATEGORIES.map((cat, ci) => (
            <CategoryBlock
              key={cat.label}
              category={cat}
              catIndex={ci}
              inView={inView}
            />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.63rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#4A5568",
              marginBottom: "1.5rem",
            }}
          >
            Certifications
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1px",
              backgroundColor: "rgba(230,237,243,0.07)",
            }}
          >
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                style={{
                  backgroundColor: "#111820",
                  padding: "1.2rem 1.5rem",
                  transition: "background-color 0.25s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#161E27")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#111820")
                }
              >
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.88rem",
                    color: "#E6EDF3",
                    fontWeight: 400,
                    marginBottom: "0.3rem",
                    lineHeight: 1.4,
                  }}
                >
                  {cert.title}
                </p>
                <p
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: "0.62rem",
                    color: "#3B82F6",
                    letterSpacing: "0.04em",
                  }}
                >
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
