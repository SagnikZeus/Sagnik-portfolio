"use client";

import { motion } from "framer-motion";
import { useInView } from "./hooks/useInView";

const LINKS = [
  {
    label: "Email",
    display: "goswami20042004@gmail.com",
    href: "mailto:goswami20042004@gmail.com",
    desc: "Preferred channel",
  },
  {
    label: "LinkedIn",
    display: "linkedin.com/in/sagnik-goswami",
    href: "https://linkedin.com/in/sagnik-goswami/",
    desc: "Professional profile",
    external: true,
  },
  {
    label: "GitHub",
    display: "github.com/SagnikZeus",
    href: "https://github.com/SagnikZeus",
    desc: "Open source & projects",
    external: true,
  },
  {
    label: "Phone",
    display: "+91 76026 17177",
    href: "tel:+917602617177",
    desc: "Jalpaiguri, West Bengal, India",
  },
];

export default function Contact() {
  const [ref, inView] = useInView(0.12);

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      style={{
        backgroundColor: "#0B0F14",
        borderTop: "1px solid rgba(230,237,243,0.07)",
        paddingTop: "7rem",
      }}
    >
      <div className="container-max">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
            paddingBottom: "7rem",
          }}
          className="contact-inner"
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="label-mono" style={{ marginBottom: "0.75rem" }}>
              Contact
            </p>
            <div className="divider" />
            <h2
              id="contact-heading"
              className="section-heading"
              style={{ marginBottom: "1.25rem" }}
            >
              Open to internship &amp; research opportunities.
            </h2>
            <p
              style={{
                color: "#8B949E",
                lineHeight: 1.8,
                maxWidth: 460,
                fontSize: "0.95rem",
                fontWeight: 300,
              }}
            >
              Particularly interested in EV battery systems, thermal management,
              predictive maintenance, and reliability engineering roles.
            </p>
          </motion.div>

          {/* Right: links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={`${link.label}: ${link.display}`}
                initial={{ opacity: 0, x: 16 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.18 + i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 6 }}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1.35rem 0",
                  borderBottom:
                    i < LINKS.length - 1
                      ? "1px solid rgba(230,237,243,0.07)"
                      : "none",
                  textDecoration: "none",
                  gap: "1rem",
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                <div>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "0.6rem",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      color: "#4A5568",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {link.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.95rem",
                      color: "#E6EDF3",
                      fontWeight: 400,
                    }}
                  >
                    {link.display}
                  </p>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "0.6rem",
                      color: "#4A5568",
                      marginTop: "0.2rem",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {link.desc}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  style={{
                    color: "#3B82F6",
                    fontSize: "1.2rem",
                    flexShrink: 0,
                  }}
                >
                  →
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer
        role="contentinfo"
        style={{
          borderTop: "1px solid rgba(230,237,243,0.07)",
          padding: "1.75rem 0",
          backgroundColor: "#080C10",
        }}
      >
        <div
          className="container-max"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.62rem",
              color: "#4A5568",
              letterSpacing: "0.06em",
            }}
          >
            Sagnik Goswami · Jalpaiguri, West Bengal, India
          </p>
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.62rem",
              color: "#4A5568",
              letterSpacing: "0.04em",
            }}
          >
            B.Tech Mechanical Engineering · IEM Kolkata · Expected 2027
          </p>
        </div>
      </footer>

      <style jsx>{`
        @media (min-width: 820px) {
          .contact-inner {
            grid-template-columns: 1fr 1fr !important;
            align-items: start;
          }
        }
      `}</style>
    </section>
  );
}
