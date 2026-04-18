"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { StarIcon } from "./icons";
import { SlideInLeft, SlideInRight, BlurWordsScroll } from "./FadeUp";

export default function CuratedVentures() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={containerRef} style={{ position: "relative" }} className="relative py-20 px-6 md:px-12 bg-[rgb(250,250,250)] overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: image with parallax — slides from left */}
        <SlideInLeft className="relative h-[480px] rounded-2xl overflow-hidden">
          <motion.div style={{ y, height: "120%", top: "-10%", position: "absolute", width: "100%" }}>
            <Image
              src="/images/strategic-approach.jpg"
              alt="Modern interior design"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </SlideInLeft>

        {/* Right: text — slides from right */}
        <SlideInRight>
          <span className="section-label">
            <StarIcon />
            Curated ventures
          </span>
          <BlurWordsScroll
            text="Top quality and interior design for exceptional investment properties"
            className="text-[clamp(32px,4vw,40px)] font-normal leading-[1.2] tracking-tight mt-5 mb-4 text-[rgb(17,17,17)]"
          />
          <p className="text-sm text-[rgb(100,100,100)] leading-relaxed mb-10">
            We focus on premium properties and interiors, carefully selected for discerning clients. Designed
            to deliver lasting value, exceptional comfort, and reliable returns.
          </p>
          <div className="flex gap-4">
            <a href="#overview" className="btn-lime no-underline px-8 py-3 rounded-full">
              Invest now
            </a>
            <a href="#team" className="btn-outline no-underline px-8 py-3 rounded-full">
              Talk to an expert
            </a>
          </div>
        </SlideInRight>
      </div>
    </section>
  );
}
