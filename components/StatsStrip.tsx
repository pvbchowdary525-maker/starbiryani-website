"use client";

import React from "react";
import { motion, Variants } from "motion/react";

const STATS = [
  "24-hour hand marination.",
  "Sealed-pot dum, cooked over slow coal.",
  "Aged basmati, sourced only from Telangana.",
  "Only chicken. Only biryani. Nothing else.",
  "Three styles. One obsession.",
];

export default function StatsStrip() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
    },
  };

  return (
    <div className="stack-card" style={{ '--stack-index': 3 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          style={{
            minHeight: "100vh",
            boxSizing: "border-box",
            backgroundColor: "var(--maroon-deep)",
            color: "var(--cream)",
            padding: "clamp(80px,10vw,140px) clamp(24px,6vw,96px)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <div
          style={{
            fontFamily: "var(--font-caps)",
            fontSize: "10px",
            letterSpacing: "0.32em",
            color: "var(--saffron)",
            marginBottom: "16px",
          }}
        >
          THE NUMBERS
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px,5vw,64px)",
            color: "var(--cream)",
            fontStyle: "italic",
            fontWeight: 300,
            margin: 0,
          }}
        >
          Built differently.
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "20px",
              borderBottom: "1px solid rgba(245,237,220,0.12)",
              paddingBottom: "24px",
            }}
          >
            <span
              style={{
                color: "var(--saffron)",
                fontSize: "18px",
                marginRight: "8px",
              }}
            >
              •
            </span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: "clamp(20px,3vw,32px)",
                color: "var(--cream)",
                fontWeight: 300,
                textTransform: "none",
              }}
            >
              {stat}
            </span>
          </motion.div>
        ))}
      </motion.div>
        </section>
      </div>
    </div>
  );
}
