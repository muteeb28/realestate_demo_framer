"use client";

import Image from "next/image";
import { FadeUp } from "./FadeUp";

const LOGOS = [
  { src: "/images/logo-zantic.png", alt: "zantic", width: 96, height: 24 },
  { src: "/images/logo-prelude.png", alt: "PRELUDE", width: 96, height: 24 },
  { src: "/images/logo-logic.png", alt: "Logic", width: 72, height: 24 },
  { src: "/images/logo-univest.png", alt: "Univest", width: 96, height: 24 },
];

export default function LogosStrip() {
  return (
    <section
      id="overview"
      style={{
        padding: "64px 48px",
        background: "rgb(250, 250, 250)",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "48px",
          flexWrap: "wrap",
        }}
      >
        <FadeUp>
          <p
            style={{
              fontSize: "11px",
              fontWeight: 500,
              color: "rgb(130,130,130)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              maxWidth: "200px",
              lineHeight: 1.5,
              flexShrink: 0,
            }}
          >
            Trusted by 100+ investors from leading funds to individuals
          </p>
        </FadeUp>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0",
            flex: 1,
          }}
        >
          {LOGOS.map((logo) => (
            <div
              key={logo.alt}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px 24px",
                borderLeft: "1px solid rgb(229,229,229)",
              }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                style={{ objectFit: "contain", opacity: 0.8 }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
