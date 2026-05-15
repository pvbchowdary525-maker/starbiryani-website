"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";

interface WelcomeGateProps {
  isOpen: boolean;
  onEnter: () => void;
}

export default function WelcomeGate({ isOpen, onEnter }: WelcomeGateProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "var(--maroon-deep)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "var(--cream)",
              maxWidth: "480px",
              padding: "40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
              style={{
                fontSize: "48px",
                color: "var(--saffron-glow)",
                lineHeight: 1,
                marginBottom: "24px",
              }}
            >
              ★
            </motion.div>
            
            <div
              style={{
                fontFamily: "var(--font-caps)",
                fontSize: "11px",
                letterSpacing: "0.4em",
                color: "var(--gold)",
                marginBottom: "24px",
              }}
            >
              EST. STAR BIRYANI
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "42px",
                fontWeight: 300,
                lineHeight: 1.1,
                marginBottom: "20px",
                margin: "0 0 20px 0",
              }}
            >
              HYDERABADI HEART, <br />
              <em style={{ color: "var(--saffron-glow)", fontStyle: "italic" }}>
                ANDHRA SOUL.
              </em>
            </h2>

            <p
              style={{
                fontFamily: "var(--font-body)",
                textTransform: "none",
                fontSize: "13px",
                color: "rgba(245,237,220,0.7)",
                marginBottom: "32px",
                lineHeight: 1.6,
              }}
            >
              A craft kitchen serving three biryanis. Nothing more.
            </p>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              <button className="cta-pill" onClick={onEnter}>
                ENTER
              </button>
              <button
                style={{
                  background: "transparent",
                  border: "1px solid var(--gold)",
                  color: "var(--cream)",
                  padding: "12px 28px",
                  fontFamily: "var(--font-caps)",
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  borderRadius: "100px",
                  cursor: "pointer",
                }}
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "https://google.com";
                  }
                }}
              >
                LEAVE
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
