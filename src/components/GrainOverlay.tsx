"use client";

import React from "react";

/**
 * GrainOverlay provides a subtle tactile noise filter across the entire website.
 * This is a common design pattern in high-fidelity Framer templates to provide
 * texture and depth to flat backgrounds.
 */
export default function GrainOverlay() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        pointerEvents: "none",
        opacity: 0.02, // Reverted to extremely subtle 2% to avoid looking like 'noise'
      }}
    >
      <svg width="100%" height="100%">
        <filter id="grainy">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85" // Much finer grain frequency
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainy)" />
      </svg>
    </div>
  );
}
