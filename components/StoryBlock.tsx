"use client";

import React from "react";
import { motion, Variants } from "motion/react";

export default function StoryBlock() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] },
    },
  };

  return (
    <div className="stack-card" style={{ '--stack-index': 2 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          id="story"
          style={{
            minHeight: "100vh",
            boxSizing: "border-box",
            padding: "clamp(100px,14vw,160px) clamp(24px,6vw,96px)",
            background: "var(--cream)",
            textAlign: "center",
          }}
        >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        style={{
          maxWidth: "720px",
          margin: "0 auto",
        }}
      >
        <motion.div
          variants={itemVariants}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div style={{ width: "24px", height: "1px", background: "var(--saffron)" }} />
          <span
            style={{
              fontFamily: "var(--font-caps)",
              fontSize: "10px",
              letterSpacing: "0.32em",
              color: "var(--maroon)",
            }}
          >
            THE STAR BIRYANI PHILOSOPHY
          </span>
          <div style={{ width: "24px", height: "1px", background: "var(--saffron)" }} />
        </motion.div>

        <motion.h2
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            fontSize: "clamp(40px,6vw,80px)",
            lineHeight: 0.95,
            color: "var(--ink)",
            marginBottom: "32px",
            margin: "0 0 32px 0",
          }}
        >
          Hyderabadi heart, <br />
          <em style={{ color: "var(--maroon)", fontStyle: "italic" }}>
            Andhra soul.
          </em>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.9,
            color: "var(--muted)",
            textTransform: "none",
            marginBottom: "20px",
          }}
        >
          Some kitchens cook biryani. We&apos;ve spent two decades arguing about it — about coal vs. flame, about the exact second the seal cracks, about whether basmati from Telangana sings louder than rice from anywhere else.
        </motion.p>

        <motion.p
          variants={itemVariants}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.9,
            color: "var(--muted)",
            textTransform: "none",
            marginBottom: 0,
          }}
        >
          We don&apos;t serve a menu. We serve three biryanis. Each one is the answer to a question we never stopped asking.
        </motion.p>
      </motion.div>
        </section>
      </div>
    </div>
  );
}
