"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";

interface WatchFilmProps {
  posterImage?: string;
}

export default function WatchFilm({ posterImage = "/images/media__1778812104015.jpg" }: WatchFilmProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="stack-card-incoming" style={{ '--stack-index': 5 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          style={{
            position: "relative",
            isolation: "isolate",
            height: "80vh",
            boxSizing: "border-box",
            overflow: "hidden",
            backgroundColor: "var(--maroon-deep)",
          }}
        >
      <Image
        src={posterImage}
        fill
        sizes="100vw"
        style={{ objectFit: "cover", opacity: 0.5 }}
        priority={false}
        alt=""
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(46,8,8,0.6) 0%, rgba(46,8,8,0.85) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          padding: "0 24px",
        }}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05, backgroundColor: "var(--saffron-glow)" }}
          style={{
            width: "96px",
            height: "96px",
            borderRadius: "50%",
            backgroundColor: "var(--saffron)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            border: "none",
            outline: "none",
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="var(--maroon-deep)"
            style={{ transform: "translateX(2px)" }}
          >
            <path d="M5 3l14 9-14 9V3z" />
          </svg>
        </motion.button>

        <div
          style={{
            fontFamily: "var(--font-caps)",
            fontSize: "10px",
            letterSpacing: "0.32em",
            color: "var(--saffron)",
          }}
        >
          WATCH THE FILM
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(40px,6vw,72px)",
            color: "var(--cream)",
            maxWidth: "600px",
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          From raw rice to royal plate.
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            color: "rgba(245,237,220,0.7)",
            textTransform: "none",
            maxWidth: "480px",
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          Two minutes inside the kitchen that&apos;s been getting it right for years.
        </p>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 999,
              backgroundColor: "rgba(46,8,8,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
            }}
          >
            <button
              onClick={() => setIsOpen(false)}
              style={{
                position: "absolute",
                top: "32px",
                right: "32px",
                background: "transparent",
                border: "none",
                color: "var(--cream)",
                cursor: "pointer",
                padding: "8px",
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div
              style={{
                width: "100%",
                maxWidth: "1100px",
                aspectRatio: "16/9",
                backgroundColor: "#000",
                position: "relative",
              }}
            >
              <video
                controls
                autoPlay
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              >
                {/* TODO: Add source URL here */}
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
