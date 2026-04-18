"use client";

import { useEffect, useState } from "react";
import { ProfitLogoIcon } from "./icons";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Investments", href: "#products" },
  { label: "Strategies", href: "#services" },
  { label: "Our team", href: "#team" },
  { label: "Initiatives", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        padding: scrolled ? "10px 20px" : "20px 24px",
        transition: "padding 0.3s ease",
        pointerEvents: "none",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
          background: scrolled ? "rgb(255,255,255)" : "transparent",
          borderRadius: scrolled ? "60px" : "0px",
          padding: scrolled ? "10px 16px 10px 20px" : "0",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
          transition: "background 0.3s ease, border-radius 0.3s ease, padding 0.3s ease, box-shadow 0.3s ease",
          pointerEvents: "auto",
          maxWidth: scrolled ? "820px" : "none",
          width: scrolled ? "auto" : "100%",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
            color: scrolled ? "rgb(17,17,17)" : "white",
            fontWeight: 600,
            fontSize: "16px",
            letterSpacing: "-0.3px",
            flexShrink: 0,
            transition: "color 0.3s ease",
          }}
        >
          <ProfitLogoIcon style={{ width: 20, height: 20 }} />
          Profit
        </a>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px", flex: 1, justifyContent: "center" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{
                textDecoration: "none",
                color: scrolled ? "rgb(60,60,60)" : "rgba(255,255,255,0.9)",
                fontSize: "13px",
                fontWeight: 400,
                letterSpacing: "-0.1px",
                transition: "color 0.2s ease",
                whiteSpace: "nowrap",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA button */}
        <a
          href="#overview"
          style={{
            background: "rgb(234, 252, 83)",
            color: "rgb(17,17,17)",
            borderRadius: "64px",
            padding: scrolled ? "10px 20px" : "12px 24px",
            fontSize: "13px",
            fontWeight: 500,
            textDecoration: "none",
            whiteSpace: "nowrap",
            flexShrink: 0,
            transition: "padding 0.3s ease, opacity 0.2s ease",
            letterSpacing: "-0.1px",
          }}
        >
          Invest now
        </a>
      </nav>
    </header>
  );
}
