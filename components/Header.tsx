"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface HeaderProps {
  cartCount: number;
}

export default function Header({ cartCount }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on initial load
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "DUM", href: "#compare" },
    { label: "FRY", href: "#compare" },
    { label: "MIX", href: "#compare" },
    { label: "STORY", href: "#story" },
    { label: "ORDER", href: "#cta" },
  ];

  return (
    <div className={`navbar-pill ${scrolled ? "scrolled" : ""}`}>
      {/* LOGO SECTION */}
      <div
        style={{
          borderRight: "1px solid rgba(26,10,10,0.08)",
          padding: "0 20px 0 14px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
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
            fontSize: "14px",
            letterSpacing: "0.22em",
            color: "var(--maroon-deep)",
          }}
        >
          STAR BIRYANI
        </div>
      </div>

      {/* NAV LINKS */}
      <div className="nav-links scrollbar-hide" style={{ display: "flex", height: "100%", alignItems: "center", padding: "0 10px", flex: 1, overflowX: "auto" }}>
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="group relative"
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              height: "100%",
              fontFamily: "var(--font-caps)",
              fontSize: "10px",
              letterSpacing: "0.22em",
              color: "rgba(26,10,10,0.6)",
              textDecoration: "none",
            }}
          >
            <span className="group-hover:text-[#2E0808] transition-colors">{link.label}</span>
            <div className="absolute bottom-3 left-4 h-[1px] bg-[var(--saffron)] w-0 group-hover:w-[calc(100%-32px)] transition-all duration-300 ease-out" />
          </Link>
        ))}
      </div>

      {/* CART ICON */}
      <div style={{ padding: "0 8px", flexShrink: 0 }}>
        <button
          className="group relative"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            border: "1px solid rgba(26,10,10,0.15)",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "background 0.3s ease",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="text-[var(--maroon-deep)] group-hover:text-[var(--cream)] transition-colors"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          
          {cartCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: "-4px",
                right: "-4px",
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                background: "var(--saffron)",
                color: "var(--maroon-deep)",
                fontSize: "10px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {cartCount}
            </div>
          )}
        </button>
      </div>
    </div>
  );
}
