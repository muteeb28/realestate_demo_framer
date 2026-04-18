"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CrownIcon } from "./icons";
import { FadeUp, SlideInRight, StaggerContainer, staggerItem, BlurWordsScroll } from "./FadeUp";
import SpinningCircle from "./SpinningCircle";

const STATS = [
  { value: "609+", label: "Properties under management" },
  { value: "10%", label: "Average investment growth" },
  { value: "1.0B+", label: "Total portfolio value" },
  { value: "122+", label: "Trusted investors" },
];

export default function MarketLeadersSection() {
  return (
    <section 
      style={{ background: "rgb(250,250,250)", position: "relative", overflow: "hidden" }}
      className="py-12 md:py-20 px-6 md:px-12"
    >
      {/* Background Spinning Circle */}
      <SpinningCircle
        size={800}
        color="rgba(234, 252, 83, 0.25)"
        style={{ top: "-20%", right: "-10%", opacity: 0.6 }}
      />
      
      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* 2-column top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left */}
          <div>
            <FadeUp>
              <span className="section-label">
                <CrownIcon />
                Market leaders
              </span>
            </FadeUp>
            <BlurWordsScroll
              text="Defining stability and performance through premium real estate"
              style={{
                fontSize: "clamp(26px, 3vw, 40px)",
                fontWeight: 400,
                lineHeight: 1.2,
                letterSpacing: "-0.04em",
                color: "rgb(17,17,17)",
                margin: "20px 0 16px",
              }}
            />
            <FadeUp delay={0.2}>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: "rgb(112,112,112)",
                  margin: 0,
                }}
              >
                Our curated, investor-tailored solutions focus on premium real
                estate projects, delivering top security, lasting value, and
                superior returns.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <a href="#products" className="btn-lime" style={{ textDecoration: "none" }}>
                  Invest now
                </a>
                <a href="#team" className="btn-outline" style={{ textDecoration: "none" }}>
                  Talk to an expert
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right: image — slides from right (translateX 100px) */}
          <SlideInRight 
            className="rounded-2xl overflow-hidden relative" 
            style={{ height: "clamp(300px, 40vh, 460px)" }}
          >
            <Image
              src="/images/market-leaders-bedroom.png"
              alt="Premium real estate bedroom interior"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </SlideInRight>
        </div>

        {/* Stats 2×2 grid */}
        <StaggerContainer
          className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgb(229,229,229)] border border-[rgb(229,229,229)] rounded-2xl overflow-hidden"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="bg-[rgb(250,250,250)] p-8 md:px-10 flex items-center gap-10"
            >
              <span
                style={{
                  fontSize: "40px",
                  fontWeight: 400,
                  letterSpacing: "-1.6px",
                  color: "rgb(17,17,17)",
                  whiteSpace: "nowrap",
                }}
              >
                {stat.value}
              </span>
              <span style={{ fontSize: "13px", color: "rgb(130,130,130)", lineHeight: 1.5 }}>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
