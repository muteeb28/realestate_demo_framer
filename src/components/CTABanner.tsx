"use client";

import Image from "next/image";
import { FadeUp, BlurWordsScroll } from "./FadeUp";

export default function CTABanner() {
  return (
    <section className="relative w-full min-h-[560px] flex items-center justify-center overflow-hidden bg-[rgb(238,237,234)]">
      {/* Background image */}
      <Image
        src="/images/cta-villa.png"
        alt="Premium villa investment"
        fill
        priority
        loading="eager"
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <BlurWordsScroll
          text="Ready to invest in premium real estate?"
          className="text-[clamp(36px,5vw,72px)] font-normal leading-[1.05] tracking-tighter text-white mb-10"
        />
        <FadeUp delay={0.4}>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href="#overview" className="btn-lime no-underline px-10 py-4 rounded-full text-sm font-medium">
              Invest now
            </a>
            <a
              href="#team"
              className="bg-white/15 backdrop-blur-md text-white rounded-full px-8 py-4 text-[13px] font-medium no-underline border border-white/30 inline-flex items-center transition-all hover:bg-white/25"
            >
              Talk to an expert
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
