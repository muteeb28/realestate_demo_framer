"use client";

import { useState } from "react";
import Image from "next/image";
import { UsersIcon, ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { FadeUp, StaggerContainer, staggerItem, BlurWordsScroll } from "./FadeUp";
import { motion } from "framer-motion";

const TEAM = [
  { name: "Edward Collins", role: "Global real estate strategy", image: "/images/team-edward-collins.png" },
  { name: "Isabelle Blackwood", role: "Luxury asset selection", image: "/images/team-isabelle-blackwood.png" },
  { name: "Daniel Smith", role: "Risk & portfolio management", image: "/images/team-daniel-smith.png" },
  { name: "Charlotte Bennett", role: "Investor relations expert", image: "/images/team-charlotte-bennett.png" },
];

const VISIBLE = 4;

export default function TeamSection() {
  const [offset, setOffset] = useState(0);

  const prev = () => setOffset((o) => Math.max(0, o - 1));
  const next = () => setOffset((o) => Math.min(TEAM.length - VISIBLE, o + 1));

  const visible = TEAM.slice(offset, offset + VISIBLE);

  return (
    <section
      id="team"
      style={{ padding: "80px 48px", background: "rgb(250, 250, 250)", position: "relative" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "48px", gap: "32px", flexWrap: "wrap" }}>
          <div>
            <FadeUp>
              <span className="section-label" style={{ marginBottom: "16px", display: "inline-flex" }}>
                <UsersIcon />
                Our team
              </span>
            </FadeUp>
            <BlurWordsScroll
              text="Expert guidance from a trusted investment team"
              style={{
                fontSize: "clamp(28px, 3.5vw, 40px)",
                fontWeight: 400,
                letterSpacing: "-0.04em",
                lineHeight: 1.15,
                marginTop: "16px",
                maxWidth: "480px",
                color: "rgb(17,17,17)",
              }}
            />
          </div>
          <FadeUp delay={0.2} style={{ maxWidth: "340px", paddingTop: "8px" }}>
            <p style={{ fontSize: "14px", color: "rgb(100,100,100)", lineHeight: 1.6, marginBottom: "20px" }}>
              Work with experienced professionals who understand the market and build strategies tailored to your goals.
            </p>
            <a href="#" className="btn-lime no-underline px-8 py-3 rounded-full inline-flex">
              Contact us
            </a>
          </FadeUp>
        </div>

        {/* Cards grid */}
        <StaggerContainer
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${VISIBLE}, 1fr)`,
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          {visible.map((member) => (
            <motion.div
              key={member.name}
              variants={staggerItem}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                background: "white",
                border: "1px solid rgb(240,240,240)",
              }}
            >
              <div style={{ position: "relative", aspectRatio: "258/266", width: "100%" }}>
                <Image src={member.image} alt={member.name} fill sizes="(max-width: 768px) 50vw, 25vw" style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "16px 20px 20px" }}>
                <p style={{ fontWeight: 500, fontSize: "15px", letterSpacing: "-0.3px", marginBottom: "4px" }}>
                  {member.name}
                </p>
                <p style={{ fontSize: "12px", color: "rgb(130,130,130)", margin: 0 }}>
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Navigation arrows */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
          <button
            onClick={prev}
            disabled={offset === 0}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "100%",
              background: "rgb(234, 252, 83)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: offset === 0 ? "not-allowed" : "pointer",
              opacity: offset === 0 ? 0.5 : 1,
            }}
          >
            <ArrowLeftIcon style={{ width: 14, height: 14, color: "rgb(17,17,17)" }} />
          </button>
          <button
            onClick={next}
            disabled={offset >= TEAM.length - VISIBLE}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "100%",
              background: "rgb(234, 252, 83)",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: offset >= TEAM.length - VISIBLE ? "not-allowed" : "pointer",
              opacity: offset >= TEAM.length - VISIBLE ? 0.5 : 1,
            }}
          >
            <ArrowRightIcon style={{ width: 14, height: 14, color: "rgb(17,17,17)" }} />
          </button>
        </div>
      </div>
    </section>
  );
}
