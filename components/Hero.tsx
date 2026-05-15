"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { DISHES } from "@/data/dishes";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroProps {
  selectedDish: string;
  setSelectedDish: (id: string) => void;
  images?: Record<string, string>;
}

export default function Hero({ selectedDish, setSelectedDish, images = {} }: HeroProps) {
  const plateRef = useRef<HTMLImageElement>(null);
  
  const currentDishIndex = DISHES.findIndex((d) => d.id === selectedDish);
  const currentDish = DISHES[currentDishIndex] || DISHES[0];
  
  const nextDish = DISHES[(currentDishIndex + 1) % DISHES.length];
  const prevDish = DISHES[(currentDishIndex - 1 + DISHES.length) % DISHES.length];

  const handlePrev = () => setSelectedDish(prevDish.id);
  const handleNext = () => setSelectedDish(nextDish.id);

  useEffect(() => {
    if (plateRef.current) {
      const st = ScrollTrigger.create({
        trigger: plateRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        animation: gsap.to(plateRef.current, {
          scale: 0.7,
          rotate: 15,
          ease: "none",
        }),
      });
      return () => {
        st.kill();
      };
    }
  }, []);

  // Helper to capitalize first letter
  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="stack-card" style={{ '--stack-index': 1 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          id="hero"
          style={{
            minHeight: "100vh",
            boxSizing: "border-box",
            paddingTop: "clamp(120px, 15vh, 180px)",
            paddingBottom: "clamp(40px, 8vh, 80px)",
            paddingLeft: "clamp(24px, 6vw, 96px)",
            paddingRight: "clamp(24px, 6vw, 96px)",
            position: "relative",
            backgroundColor: "var(--cream)",
            overflow: "hidden",
            transform: "translateZ(0)",
          }}
        >
          {/* Decorative overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `
                radial-gradient(circle at 15% 20%, rgba(232,154,43,0.12), transparent 50%),
                radial-gradient(circle at 85% 80%, rgba(90,20,20,0.06), transparent 50%)
              `,
            }}
          />

          <div
            className="hero-grid"
            style={{
              position: "relative",
              zIndex: 10,
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr 1fr",
              gap: "40px",
              alignItems: "center",
              minHeight: "calc(100vh - 220px)",
            }}
          >
            <style>{`
              @media (max-width: 900px) {
                .hero-grid {
                  grid-template-columns: 1fr !important;
                  gap: 60px !important;
                }
              }
            `}</style>

            {/* LEFT COLUMN */}
            <div style={{ textAlign: "left", alignSelf: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px" }}>
                <div style={{ width: "28px", height: "1px", background: "var(--saffron)" }} />
                <span
                  style={{
                    fontFamily: "var(--font-caps)",
                    fontSize: "10px",
                    letterSpacing: "0.3em",
                    color: "var(--maroon)",
                  }}
                >
                  HYDERABADI HEART · ANDHRA SOUL
                </span>
              </div>

              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 300,
                  lineHeight: 0.9,
                  letterSpacing: "-0.02em",
                  color: "var(--ink)",
                  margin: 0,
                }}
              >
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                  style={{ fontStyle: "normal", fontSize: "clamp(64px,10vw,140px)" }}
                >
                  star
                </motion.div>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: [0.19, 1, 0.22, 1] }}
                  style={{ fontStyle: "italic", color: "var(--maroon)", fontSize: "clamp(64px,10vw,140px)" }}
                >
                  biryani
                </motion.div>
              </h1>

              <p
                style={{
                  marginTop: "32px",
                  maxWidth: "340px",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  lineHeight: 1.9,
                  letterSpacing: "0.05em",
                  color: "var(--muted)",
                  textTransform: "none",
                }}
              >
                Three biryanis. One obsession. Crafted slow, served whole — the way it has been done for generations.
              </p>

              <div style={{ marginTop: "48px", display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "1px", height: "32px", backgroundColor: "var(--muted)", overflow: "hidden" }}>
                  <div className="scroll-dot" style={{ width: "3px", height: "3px", borderRadius: "50%", backgroundColor: "var(--saffron)", transform: "translateX(-1px)" }} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-caps)",
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    color: "var(--faint)",
                  }}
                >
                  SCROLL TO BEGIN
                </span>
              </div>
            </div>

            {/* CENTER COLUMN — HERO PLATE */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div ref={plateRef} style={{ position: "relative", width: "100%", maxWidth: "540px", aspectRatio: "1/1", marginInline: "auto" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedDish}
                    initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.92, rotate: 8 }}
                    transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      filter: "drop-shadow(0 40px 60px rgba(90,20,20,0.25))",
                    }}
                  >
                    <Image
                      src={images[`card${capitalize(currentDish.id)}`] || images.heroPlate || "/images/media__1778812104015.jpg"}
                      alt={currentDish.name}
                      fill
                      priority={true}
                      sizes="(max-width:768px) 100vw, 50vw"
                      style={{ objectFit: "contain" }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
                <button 
                  className="cta-pill" 
                  onClick={() => {
                    if (typeof window !== "undefined") window.location.href = "#cta";
                  }}
                  style={{
                    padding: "16px 40px",
                    backgroundColor: "var(--ink)",
                    color: "var(--cream)",
                    border: "none",
                    fontFamily: "var(--font-caps)",
                    fontSize: "10px",
                    letterSpacing: "0.25em",
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "var(--maroon)")}
                  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "var(--ink)")}
                >
                  ORDER NOW
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  justifyContent: "center",
                  marginTop: "32px",
                }}
              >
                <div
                  onClick={handlePrev}
                  style={{
                    fontFamily: "var(--font-caps)",
                    fontSize: "10px",
                    letterSpacing: "0.22em",
                    color: "var(--muted)",
                    cursor: "pointer",
                  }}
                >
                  &lt; PREV
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--ink)",
                    fontFamily: "var(--font-caps)",
                  }}
                >
                  ₹{currentDish.price}
                </div>
                <div style={{ width: "80px", height: "1px", background: "var(--faint)" }} />
                <div
                  style={{
                    fontSize: "13px",
                    color: "var(--muted)",
                    fontFamily: "var(--font-caps)",
                  }}
                >
                  ₹{nextDish.price}
                </div>
                <div
                  onClick={handleNext}
                  style={{
                    fontFamily: "var(--font-caps)",
                    fontSize: "10px",
                    letterSpacing: "0.22em",
                    color: "var(--muted)",
                    cursor: "pointer",
                  }}
                >
                  NEXT &gt;
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN — CARDS */}
            <div className="dish-cards" style={{ display: "flex", flexDirection: "column", gap: "12px", alignSelf: "center" }}>
              {DISHES.map((d, i) => {
                const active = selectedDish === d.id;
                return (
                  <motion.button
                    key={d.id}
                    onClick={() => setSelectedDish(d.id)}
                    className={active ? "card-active" : "card"}
                    initial={{ x: 40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.19, 1, 0.22, 1] }}
                    style={{
                      padding: "14px 18px",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      textAlign: "left",
                      border: active ? "none" : undefined,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        flexShrink: 0,
                        background: "var(--cream-warm)",
                      }}
                    >
                      <Image
                        src={images[`card${capitalize(d.id)}`] || "/images/media__1778812117531.jpg"}
                        alt={d.name}
                        width={56}
                        height={56}
                        priority={false}
                        loading="lazy"
                        sizes="56px"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-caps)",
                          fontSize: "12px",
                          letterSpacing: "0.18em",
                          color: active ? "var(--maroon-deep)" : "var(--ink)",
                          marginBottom: "4px",
                        }}
                      >
                        {d.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "10px",
                          color: active ? "rgba(46,8,8,0.7)" : "var(--muted)",
                          textTransform: "none",
                        }}
                      >
                        {d.tagline}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
