import React from "react";
import Link from "next/link";

export default function Footer() {
  const shopLinks = ["Dum", "Fry", "Mix", "Reserve Table", "Gift Cards"];
  const infoLinks = ["Story", "FAQ", "Privacy", "Terms"];
  const socialLinks = ["Instagram", "WhatsApp", "YouTube"];

  return (
    <footer
      style={{
        backgroundColor: "var(--maroon-deep)",
        color: "var(--cream)",
        padding: "clamp(64px,8vw,100px) clamp(24px,6vw,96px) 32px",
      }}
    >
      <div
        className="footer-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr 1fr",
          gap: "80px",
          marginBottom: "64px",
        }}
      >
        <style>{`
          @media (max-width: 768px) {
            .footer-grid {
              grid-template-columns: 1fr !important;
              gap: 48px !important;
            }
          }
        `}</style>
        
        {/* COL 1 — Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 30% 30%, var(--saffron-glow), var(--saffron) 60%, var(--maroon) 100%)",
                boxShadow: "0 4px 18px rgba(232,154,43,0.4), inset 0 -4px 8px rgba(46,8,8,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--cream)",
                fontSize: "20px",
                lineHeight: 1,
              }}
            >
              ★
            </div>
            <div
              style={{
                fontFamily: "var(--font-caps)",
                fontSize: "16px",
                letterSpacing: "0.22em",
                color: "var(--cream)",
              }}
            >
              STAR BIRYANI
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-caps)",
              fontSize: "9px",
              letterSpacing: "0.28em",
              color: "rgba(245,237,220,0.5)",
              marginTop: "16px",
            }}
          >
            CRAFTED WITH FIRE AND PATIENCE.
          </div>
        </div>

        {/* COL 2 — Shop */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-caps)",
              fontSize: "9px",
              letterSpacing: "0.32em",
              color: "var(--saffron)",
              marginBottom: "20px",
            }}
          >
            SHOP
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {shopLinks.map((link) => (
              <Link
                key={link}
                href="#"
                className="hover:text-[var(--cream)] transition-colors"
                style={{
                  fontFamily: "var(--font-caps)",
                  fontSize: "10px",
                  letterSpacing: "0.22em",
                  color: "rgba(245,237,220,0.5)",
                  textDecoration: "none",
                }}
              >
                {link.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        {/* COL 3 — Info / Social */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-caps)",
              fontSize: "9px",
              letterSpacing: "0.32em",
              color: "var(--saffron)",
              marginBottom: "20px",
            }}
          >
            INFO
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {infoLinks.map((link) => (
              <Link
                key={link}
                href="#"
                className="hover:text-[var(--cream)] transition-colors"
                style={{
                  fontFamily: "var(--font-caps)",
                  fontSize: "10px",
                  letterSpacing: "0.22em",
                  color: "rgba(245,237,220,0.5)",
                  textDecoration: "none",
                }}
              >
                {link.toUpperCase()}
              </Link>
            ))}
          </div>

          <div
            style={{
              fontFamily: "var(--font-caps)",
              fontSize: "9px",
              letterSpacing: "0.32em",
              color: "var(--saffron)",
              marginBottom: "20px",
              marginTop: "32px",
            }}
          >
            FOLLOW
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {socialLinks.map((link) => (
              <Link
                key={link}
                href="#"
                className="hover:text-[var(--cream)] transition-colors"
                style={{
                  fontFamily: "var(--font-caps)",
                  fontSize: "10px",
                  letterSpacing: "0.22em",
                  color: "rgba(245,237,220,0.5)",
                  textDecoration: "none",
                }}
              >
                {link.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          paddingTop: "24px",
          borderTop: "1px solid rgba(245,237,220,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-caps)",
            fontSize: "8px",
            letterSpacing: "0.25em",
            color: "rgba(245,237,220,0.3)",
          }}
        >
          © 2026 STAR BIRYANI. ALL RIGHTS RESERVED.
        </div>
        <div
          style={{
            fontFamily: "var(--font-caps)",
            fontSize: "8px",
            letterSpacing: "0.25em",
            color: "var(--saffron)",
          }}
        >
          EAT GENEROUSLY.
        </div>
      </div>
    </footer>
  );
}
