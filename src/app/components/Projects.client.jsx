"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "./hooks/useInView";
import ProjectCard from "./ProjectCard.client";

const PROJECTS = [
  {
    id: "sevis",
    tag: "EV Battery Systems",
    period: "Oct 2025 – Present",
    title: "SEVIS — Real-Time Predictive EV Battery Thermal Supervisor",
    preview:
      "Designed a real-time supervisory controller that anticipates EV battery thermal rise using temperature trend, SOC and load demand instead of reactive thresholds. Validated under aggressive drive cycles and injected faults, reducing peak thermal overshoot by 4.2 °C while maintaining stable protection behavior.",
    metrics: [
      { value: "4.2 °C", label: "Thermal overshoot reduction" },
      { value: "100 ms", label: "ECU-rate loop" },
      { value: "<0.5 ms", label: "P99 control latency" },
      { value: "Fault-stable", label: "Sensor · Comm · Actuator" },
    ],
    expanded: [
      "SEVIS is a hybrid model-based supervisory control system for EV battery thermal management. Instead of reacting to surface temperature thresholds, the controller estimates the future thermal trajectory using temperature trends, pack load demand, state-of-charge, and ambient context.",
      "The system runs in a deterministic 100 ms ECU-rate loop, coordinating cooling effort and torque limits to intervene early and smoothly before critical temperature regions are reached. A layered architecture combines a physical thermal model with bounded learning and a deterministic safety supervisor that enforces guardrails such as plausibility checks, derating logic, and fallback limits.",
      "The controller was validated through structured stress testing including hill-climb load conditions, high-ambient scenarios, and injected sensor, communication, and actuator faults to ensure stable behavior under realistic disturbances.",
    ],
  },
  {
    id: "bwrs",
    tag: "Fleet Battery Reliability",
    period: "Nov 2025 – Jan 2026",
    title:
      "Battery Warranty Risk Scoring (BWRS V6.8) — Physics-Grounded Fleet Battery Risk Intelligence System",
    preview:
      "A physics-informed battery risk assessment system that converts noisy BMS telemetry into reliable early fault detection using calibrated ML and temporal state stabilization. Validated against a large-scale digital-twin fleet with adversarial telemetry distortion to ensure zero-miss safety decisions in real time.",
    metrics: [
      { value: "0", label: "Critical safety misses (20,000+ scenarios)" },
      { value: "0.994", label: "AUC failure classification" },
      { value: "<25 ms", label: "End-to-end decision latency" },
      { value: "1,000", label: "Vehicle digital-twin fleet" },
    ],
    expanded: [
      "BWRS V6.8 is an end-to-end battery predictive-maintenance and safety inference stack designed to detect latent degradation and abnormal ageing in EV batteries from imperfect field telemetry. The system integrates physics-derived degradation features, calibrated LightGBM failure inference, and a temporal state engine that confirms faults across cycles while suppressing transient anomalies.",
      "A deterministic 1,000-vehicle digital twin with adversarial telemetry injection (sensor bias, quantization, packet loss, thermal and electrical stressors) was developed to generate causally consistent degradation trajectories and rigorously validate detection robustness. Hybrid safety logic fuses electrochemical constraints with probabilistic risk prediction, while temporal debouncing (multi-cycle confirmation, cooldown, auto-healing) produces stable fleet decisions suitable for production BMS workflows.",
      "The platform additionally supports warranty abuse detection and second-life grading from inferred degradation states.",
    ],
  },
  {
    id: "hvac",
    tag: "Control Systems",
    period: "2025",
    title:
      "Physics-Constrained Cognitive Supervisory Control for Fault-Tolerant Smart HVAC Systems",
    preview:
      "A safety-critical cognitive HVAC controller combining deterministic state-machine protection with physics-based modeling and optional ML risk modulation to optimize energy and equipment health under unstable grid conditions. Validated against conventional PID and hysteresis baselines under realistic disturbances including load shedding, voltage faults, and actuator degradation.",
    metrics: [
      { value: "40–60%", label: "Energy reduction vs PID" },
      { value: "50–80%", label: "Compressor cycling reduction" },
      { value: "72 h", label: "Continuous stress simulation" },
      { value: "2–5%", label: "ML incremental gain" },
    ],
    expanded: [
      "This project develops and validates a multi-layer cognitive supervisory control architecture for HVAC systems operating in unreliable electrical environments. The controller integrates a physics-constrained thermal model, actuator dynamics, deterministic safety state machine (NORMAL, DERATED, FAULT/TRIPPED, RECOVERY), and optional ML-assisted decision modulation to achieve energy optimization without compromising equipment protection.",
      "The system enforces voltage-aware protection, controlled derating, restart authority via manual reset, and recovery stabilization logic, ensuring that unsafe conditions (deep undervoltage, brownouts, overvoltage spikes) lead to deterministic protective behavior rather than uncontrolled operation. A realistic simulation environment was built using stochastic sensor noise (Ornstein-Uhlenbeck process), actuator efficiency degradation, generator capacity limits, seasonal ambient variation (≈16–44 °C), and compound disturbance scenarios such as load shedding with generator transition, sensor drift (±3 °C), actuator wear (~30% efficiency loss), and grid transients.",
      "The architecture supports both ML-enabled and non-ML operation, where ML acts only as an adaptive aggressiveness modifier while the deterministic supervisor guarantees safety. This separation ensures field deployability even if ML components are disabled or unavailable.",
      "Validation was conducted through 24-hour and 72-hour continuous stress simulations comparing the Cognitive Supervisor against multiple baseline controllers (PID, hysteresis, energy-biased control). Results confirmed significant improvements in energy efficiency, compressor cycling reduction, and protective reliability, particularly under electrical disturbances where conventional controllers continued unsafe operation.",
    ],
  },
];

export default function Projects() {
  const [openId, setOpenId] = useState(null);
  const [ref, inView] = useInView(0.08);

  const handleToggle = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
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
            Selected Work
          </p>
          <div className="divider" />
          <h2 id="projects-heading" className="section-heading">
            Projects
          </h2>
          <p
            style={{
              color: "#8B949E",
              marginTop: "1rem",
              maxWidth: 520,
              fontSize: "0.92rem",
              fontWeight: 300,
            }}
          >
            Click any card to expand the full description, architecture, and
            validation results. Press{" "}
            <kbd
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "0.68rem",
                backgroundColor: "rgba(230,237,243,0.08)",
                border: "1px solid rgba(230,237,243,0.15)",
                padding: "0.1rem 0.4rem",
                borderRadius: "2px",
              }}
            >
              Esc
            </kbd>{" "}
            to collapse.
          </p>
        </motion.div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1px",
            backgroundColor: "rgba(230,237,243,0.07)",
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isOpen={openId === project.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
