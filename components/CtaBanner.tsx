"use client";

import React from "react";
import Image from "next/image";

interface CtaBannerProps {
  bannerImage?: string;
}

export default function CtaBanner({ bannerImage = "/images/media__1778812117531.jpg" }: CtaBannerProps) {
  return (
    <div className="stack-card-incoming" style={{ '--stack-index': 6 } as React.CSSProperties}>
      <div className="stack-card-inner" data-stack-inner>
        <section
          id="cta"
          style={{
            position: "relative",
            isolation: "isolate",
            minHeight: "100vh",
            boxSizing: "border-box",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
      <Image
        src={bannerImage}
        fill
        sizes="100vw"
        style={{ objectFit: "cover" }}
        alt=""
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(46,8,8,0.85) 0%, rgba(46,8,8,0.55) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "clamp(80px,12vw,140px) clamp(24px,6vw,96px)",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-caps)",
            fontSize: "10px",
            letterSpacing: "0.32em",
            color: "var(--saffron)",
            marginBottom: "24px",
          }}
        >
          ORDER
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 300,
            fontSize: "clamp(40px,6vw,80px)",
            lineHeight: 1.0,
            color: "var(--cream)",
            marginBottom: "32px",
            margin: "0 0 32px 0",
          }}
        >
          Order the three.<br />
          <em style={{ color: "var(--saffron-glow)", fontStyle: "italic" }}>
            Taste the obsession.
          </em>
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.9,
            color: "rgba(245,237,220,0.75)",
            textTransform: "none",
            maxWidth: "480px",
            marginBottom: "40px",
          }}
        >
          All three biryanis, plated together. The only way to settle the argument is to taste it for yourself.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button
            className="cta-pill"
            onClick={() => {
              if (typeof window !== "undefined") window.location.href = "#order";
            }}
          >
            ORDER NOW
          </button>
          <button
            style={{
              background: "transparent",
              border: "1px solid var(--cream)",
              color: "var(--cream)",
              padding: "12px 28px",
              fontFamily: "var(--font-caps)",
              fontSize: "11px",
              letterSpacing: "0.22em",
              borderRadius: "100px",
              cursor: "pointer",
            }}
          >
            RESERVE A TABLE
          </button>
        </div>
      </div>
        </section>
      </div>
    </div>
  );
}
