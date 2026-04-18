"use client";

import Image from "next/image";
import { MapPinIcon } from "./icons";
import { SlideInLeft, SlideInRight } from "./FadeUp";

export default function StrategicApproach() {
  return (
    <section id="content" style={{ padding: "80px 48px", background: "rgb(250,250,250)", position: "relative" }}>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          alignItems: "center",
        }}
      >
        {/* Left: text — slides from left (translateX -100px) */}
        <SlideInLeft>
          <span className="section-label">
            <MapPinIcon />
            Strategic approach
          </span>
          <h2
            style={{
              fontSize: "clamp(26px, 3vw, 40px)",
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: "-0.04em",
              margin: "20px 0 16px",
            }}
          >
            The best locations for securing stronger investment returns
          </h2>
          <p style={{ fontSize: "14px", color: "rgb(100,100,100)", lineHeight: 1.65, marginBottom: "32px" }}>
            Focused on prime locations with strong development outlooks. We select only areas that promise
            sustainable growth and lasting investment value.
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            <a href="#" className="btn-lime" style={{ textDecoration: "none" }}>
              Invest now
            </a>
            <a href="#team" className="btn-outline" style={{ textDecoration: "none" }}>
              Talk to an expert
            </a>
          </div>
        </SlideInLeft>

        {/* Right: image — slides from right (translateX 100px) */}
        <SlideInRight style={{ borderRadius: "16px", overflow: "hidden", position: "relative", height: "480px" }}>
          <Image
            src="/images/cta-villa.png"
            alt="Premium property interior with ocean view"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </SlideInRight>
      </div>
    </section>
  );
}
