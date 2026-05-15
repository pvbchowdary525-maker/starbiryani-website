"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DISHES } from "@/data/dishes";

interface BiryaniCompareProps {
  images?: Record<string, string>;
}

export default function BiryaniCompare({ images = {} }: BiryaniCompareProps) {
  // Helper to capitalize first letter
  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="stack-card" style={{ '--stack-index': 4 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          id="compare"
          style={{
            minHeight: "100vh",
            boxSizing: "border-box",
            background: "var(--cream)",
            padding: "clamp(100px,14vw,160px) clamp(24px,6vw,96px)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
        <div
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
            NOT ALL BIRYANIS ARE THE SAME
          </span>
          <div style={{ width: "24px", height: "1px", background: "var(--saffron)" }} />
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            fontSize: "clamp(40px,6vw,80px)",
            color: "var(--ink)",
            margin: "0 0 24px 0",
            lineHeight: 1.1,
          }}
        >
          Three styles.{" "}
          <em style={{ color: "var(--saffron)", fontStyle: "italic" }}>
            One obsession.
          </em>
        </h2>

        <p
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.9,
            color: "var(--muted)",
            textTransform: "none",
          }}
        >
          Same rice. Same bird. Different fire. The method changes everything — choose your craft.
        </p>
      </div>

      <div
        className="compare-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "24px",
        }}
      >
        <style>{`
          @media (max-width: 900px) {
            .compare-grid {
              grid-template-columns: 1fr !important;
              max-width: 480px;
              margin: 0 auto;
            }
          }
        `}</style>
        {DISHES.map((dish, i) => (
          <motion.div
            key={dish.id}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.19, 1, 0.22, 1] }}
            className="card"
            style={{ padding: 0, overflow: "hidden", borderRadius: "4px" }}
          >
            <div style={{ position: "relative", width: "100%", aspectRatio: "4/5" }}>
              <Image
                src={images[`compare${capitalize(dish.id)}`] || "/images/media__1778812375864.jpg"}
                alt={dish.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "32px" }}>
              <div
                style={{
                  fontFamily: "var(--font-caps)",
                  fontSize: "9px",
                  letterSpacing: "0.32em",
                  color: "var(--saffron)",
                  marginBottom: "12px",
                }}
              >
                {dish.tagline}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "32px",
                  fontWeight: 400,
                  color: "var(--ink)",
                  marginBottom: "16px",
                  marginTop: 0,
                }}
              >
                {dish.name}
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  lineHeight: 1.9,
                  color: "var(--muted)",
                  textTransform: "none",
                  marginBottom: "20px",
                }}
              >
                {dish.description}
              </p>
              <div
                style={{
                  borderTop: "1px solid var(--faint)",
                  paddingTop: "16px",
                  fontFamily: "var(--font-caps)",
                  fontSize: "9px",
                  letterSpacing: "0.25em",
                  color: "var(--maroon)",
                }}
              >
                {dish.technique}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
        </section>
      </div>
    </div>
  );
}
