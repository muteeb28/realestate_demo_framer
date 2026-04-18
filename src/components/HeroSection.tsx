"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AsteriskIcon } from "./icons";
import { BlurWords } from "./FadeUp";
import SpinningCircle from "./SpinningCircle";

const ease = [0.25, 0.1, 0.25, 1] as const;

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background image — Ken Burns scale-in on load (scale 1.05 → 1) */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ position: "absolute", inset: 0 }}
      >
        <Image
          src="/images/hero-bg.png"
          alt="Premium real estate hero"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </motion.div>

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.25)",
        }}
      />

      {/* Ambient Spinning Circle */}
      <SpinningCircle
        size={900}
        color="rgba(234, 252, 83, 0.3)"
        style={{ top: "-10%", left: "-10%", opacity: 0.5 }}
      />
      <SpinningCircle
        size={600}
        color="rgba(255, 255, 255, 0.1)"
        duration={20}
        style={{ bottom: "10%", right: "10%", opacity: 0.3 }}
      />

      {/* Content */}
      <div
        className="relative z-[2] text-center px-6 md:px-12 w-full max-w-[900px]"
      >
        {/* h1 — per-word blur+fade on load */}
        <h1
          style={{
            fontSize: "clamp(36px, 8vw, 80px)",
            fontWeight: 400,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: "white",
            margin: "0 0 24px",
          }}
        >
          <BlurWords text="Elevate your portfolio" />
          <BlurWords text="with real estate" />
        </h1>

        {/* Paragraph — per-word blur+fade, same as original (each word animated separately) */}
        <p
          className="text-sm md:text-base text-[rgba(255,255,255,0.85)] leading-relaxed max-w-[480px] mx-auto mb-10"
        >
          <BlurWords text="Invest in cutting-edge, premium real estate developments that combine modern design with lasting value." />
        </p>

        {/* CTAs — group fade-up on load */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <a
            href="#overview"
            className="w-full sm:w-auto bg-[rgb(234,252,83)] text-black rounded-full px-8 py-4 text-[13px] font-medium transition-opacity hover:opacity-90 inline-flex items-center justify-center no-underline"
          >
            Invest now
          </a>
          <a
            href="#team"
            className="w-full sm:w-auto bg-[rgba(255,255,255,0.15)] backdrop-blur-md text-white rounded-full px-8 py-4 text-[13px] font-medium border border-[rgba(255,255,255,0.25)] transition-colors hover:bg-[rgba(255,255,255,0.25)] inline-flex items-center justify-center no-underline"
          >
            Talk to an expert
          </a>
        </motion.div>
      </div>

      {/* Spinning asterisk button - fixed right */}
      <div
        style={{
          position: "fixed",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 50,
        }}
      >
        <a
          href="#overview"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "44px",
            height: "44px",
            background: "rgb(50,50,50)",
            borderRadius: "8px 0 0 8px",
            textDecoration: "none",
          }}
        >
          <div style={{ animation: "spin-slow 8s linear infinite" }}>
            <AsteriskIcon
              style={{ width: 22, height: 22, color: "rgb(234, 252, 83)" }}
            />
          </div>
        </a>
      </div>
    </section>
  );
}
