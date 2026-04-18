"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BarChartIcon, XIcon, PlusIcon } from "./icons";
import { FadeUp } from "./FadeUp";

interface Strategy {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  pillars: string[];
}

const STRATEGIES: Strategy[] = [
  {
    id: "01",
    number: "01",
    title: "Private equity",
    description:
      "Actively managed premium real estate portfolios focused on sustainable long-term growth and lasting value creation.",
    image: "/images/strategy-private-equity.png",
    pillars: ["Capital growth", "Active strategy", "Long-term value", "Premium assets", "Instant access"],
  },
  {
    id: "02",
    number: "02",
    title: "Private debt",
    description:
      "Strategically structured real estate debt solutions delivering stable income, strong protection, and consistent long-term performance.",
    image: "/images/strategy-private-debt.png",
    pillars: ["Income stability", "Risk mitigation", "Secured lending", "Quality borrowers", "Predictable yield"],
  },
  {
    id: "03",
    number: "03",
    title: "Public equity",
    description:
      "Diversified listed real estate strategies offering liquid market access, selective positioning, and sustainable long-term value generation.",
    image: "/images/strategy-public-equity.png",
    pillars: ["Market liquidity", "Global exposure", "Smart split", "Diversification", "Growth potential"],
  },
  {
    id: "04",
    number: "04",
    title: "Indirect solutions",
    description:
      "Curated multi-manager real estate platforms providing broad market access, enhanced diversification, and reliable long-term value creation.",
    image: "/images/strategy-indirect.png",
    pillars: ["Manager selection", "Broad access", "Lean structure", "Portfolio synergy", "Scalable value"],
  },
];

export default function StrategiesSection() {
  const [openIds, setOpenIds] = useState<string[]>(["01"]);

  const toggle = (id: string) =>
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section id="services" style={{ background: "rgb(250,250,250)", padding: "80px 48px", position: "relative" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "48px",
            gap: "32px",
          }}
        >
          <div>
            <span className="section-label">
              <BarChartIcon />
              Investment strategies
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3vw, 40px)",
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: "-0.04em",
                margin: "16px 0 0",
                maxWidth: "480px",
              }}
            >
              Maximising returns with balanced, proven strategies
            </h2>
          </div>
          <div style={{ maxWidth: "340px" }}>
            <p style={{ fontSize: "14px", color: "rgb(100,100,100)", lineHeight: 1.6, margin: 0 }}>
              Four tailored approaches designed to deliver strong performance and lasting stability.
            </p>
            <a href="#" className="btn-lime" style={{ marginTop: "20px", display: "inline-flex" }}>
              Start investing
            </a>
          </div>
        </div>

        {/* Accordion */}
        <div>
          {STRATEGIES.map((s) => {
            const isOpen = openIds.includes(s.id);
            return (
              <div key={s.id} style={{ borderTop: "1px solid rgb(229,229,229)" }}>
                <div
                  onClick={() => toggle(s.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "24px",
                    padding: "28px 0",
                    cursor: "pointer",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      color: "rgb(150,150,150)",
                      width: "32px",
                      height: "32px",
                      border: "1px solid rgb(229,229,229)",
                      borderRadius: "100px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {s.number}
                  </span>
                  <span
                    style={{
                      fontSize: "22px",
                      fontWeight: 400,
                      letterSpacing: "-0.5px",
                      flex: 1,
                      color: isOpen ? "rgb(17,17,17)" : "rgb(80,80,80)",
                    }}
                  >
                    {s.title}
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggle(s.id); }}
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "100px",
                      border: "1px solid rgb(229,229,229)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "none",
                      cursor: "pointer",
                      flexShrink: 0,
                    }}
                  >
                    {isOpen ? <XIcon /> : <PlusIcon />}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                    style={{
                      overflow: "hidden",
                      padding: "0 0 32px 56px",
                      display: "grid",
                      gridTemplateColumns: "1fr auto",
                      gap: "48px",
                      alignItems: "flex-start",
                    }}
                  >
                    <div>
                      <p style={{ fontSize: "13px", color: "rgb(100,100,100)", lineHeight: 1.7, maxWidth: "380px", margin: 0 }}>
                        {s.description}
                      </p>
                      <div style={{ marginTop: "24px" }}>
                        <span style={{ fontSize: "11px", color: "rgb(150,150,150)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                          Strategy pillars
                        </span>
                        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
                          {s.pillars.map((p) => (
                            <span
                              key={p}
                              style={{
                                fontSize: "12px",
                                border: "1px solid rgb(200,200,200)",
                                borderRadius: "100px",
                                padding: "4px 12px",
                                color: "rgb(80,80,80)",
                              }}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "16px" }}>
                      <button
                        onClick={() => toggle(s.id)}
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "100px",
                          border: "1px solid rgb(200,200,200)",
                          background: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <XIcon />
                      </button>
                      <div
                        style={{
                          width: "200px",
                          height: "150px",
                          borderRadius: "12px",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <Image src={s.image} alt={s.title} fill sizes="200px" style={{ objectFit: "cover" }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
            );
          })}
          <div style={{ borderTop: "1px solid rgb(229,229,229)" }} />
        </div>
      </div>
    </section>
  );
}
