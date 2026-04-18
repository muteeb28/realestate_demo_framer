"use client";

import { BlurWordsScroll } from "./FadeUp";

export default function StatementSection() {
  return (
    <section
      style={{
        padding: "100px 48px",
        background: "rgb(250, 250, 250)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
        <p
          style={{
            fontSize: "clamp(28px, 3.5vw, 48px)",
            fontWeight: 400,
            lineHeight: 1.2,
            letterSpacing: "-0.03em",
            color: "rgb(17,17,17)",
            margin: 0,
          }}
        >
          <BlurWordsScroll text="Leading the way in premium real estate, we help you identify top opportunities, make confident decisions, and maximise every investment." />
        </p>
      </div>
    </section>
  );
}
