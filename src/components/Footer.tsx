"use client";

import { ProfitLogoIcon } from "./icons";
import { FadeUp, StaggerContainer, staggerItem } from "./FadeUp";
import { motion } from "framer-motion";

const NAV_LINKS = ["Overview", "Investments", "Strategies", "Our team", "Initiatives"];
const INFO_LINKS = ["FAQ", "Contact", "Privacy policy", "404 Error", "Use template"];
const SOCIAL_LINKS = ["Instagram", "Linkedin", "Twitter (X)"];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        {/* Top section */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Left: logo + address + email form */}
          <motion.div variants={staggerItem}>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-white no-underline font-semibold text-lg tracking-tight mb-8"
            >
              <ProfitLogoIcon className="w-5 h-5" />
              Profit
            </a>

            <div className="mb-8">
              <p className="text-[11px] text-[rgb(100,100,100)] tracking-widest uppercase mb-2">
                Address
              </p>
              <p className="text-lg font-normal tracking-tight leading-normal text-white">
                123 High Design Street,<br />
                Manchester, United Kingdom
              </p>
            </div>

            {/* Email form container - fixed spacing and overlap */}
            <p className="text-xs text-[rgb(130,130,130)] mb-3">
              Enter your email*
            </p>
            <div className="flex bg-[rgb(30,30,30)] rounded-full overflow-hidden w-full max-w-[380px] border border-[rgb(50,50,50)] p-1 box-border">
              <input
                type="email"
                placeholder="hello@profit.com"
                className="flex-1 bg-transparent border-none outline-none px-4 py-2.5 text-[13px] text-white min-w-0"
              />
              <button className="bg-white text-[rgb(17,17,17)] border-none rounded-full px-5 py-2.5 text-[13px] font-medium cursor-pointer transition-colors hover:bg-gray-200 shrink-0">
                Join us
              </button>
            </div>
            <p className="text-[11px] text-[rgb(80,80,80)] mt-3 leading-relaxed max-w-[340px]">
              * By subscribing you agree to with our{" "}
              <a href="#" className="text-[rgb(130,130,130)] underline">
                Privacy Policy
              </a>{" "}
              and provide consent to receive updates from our company.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={staggerItem}>
            <p className="text-[11px] text-[rgb(80,80,80)] tracking-widest uppercase mb-5">
              Navigation
            </p>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[rgb(180,180,180)] no-underline text-sm transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Information */}
          <motion.div variants={staggerItem}>
            <p className="text-[11px] text-[rgb(80,80,80)] tracking-widest uppercase mb-5">
              Information
            </p>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {INFO_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[rgb(180,180,180)] no-underline text-sm transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Socials */}
          <motion.div variants={staggerItem}>
            <p className="text-[11px] text-[rgb(80,80,80)] tracking-widest uppercase mb-5">
              Socials
            </p>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              {SOCIAL_LINKS.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[rgb(180,180,180)] no-underline text-sm transition-colors hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </StaggerContainer>

        {/* Bottom bar */}
        <FadeUp delay={0.4}>
          <div className="border-t border-[rgb(30,30,30)] pt-6 flex justify-between items-center flex-wrap gap-4">
            <p className="text-xs text-[rgb(80,80,80)] m-0">
              © Copyright 2026 Profit – All rights reserved.
            </p>
            <p className="text-xs text-[rgb(80,80,80)] m-0">
              Built in Framer
            </p>
          </div>
        </FadeUp>

        {/* Legal text */}
        <FadeUp delay={0.6}>
          <div className="mt-8 flex flex-col gap-4">
            {[
              "Access to information provided by Profit is subject to our Privacy Policy. All data and communications are handled in accordance with applicable data protection laws and enterprise-grade security standards. Profit makes no representations or warranties regarding investment performance, legal compliance, or financial outcomes resulting from the use of any information provided.",
              "All third-party references, analyses, or data are provided \u201cas is,\u201d and Profit assumes no responsibility for their accuracy, completeness, or continued availability. Profit does not provide accounting, tax, or regulatory advice unless explicitly agreed upon through a separate written agreement.",
              "Profit is intended solely for informational purposes and for offering investment opportunities. Any forward-looking statements, projections, or market insights are for guidance only and should not be relied upon as the sole basis for financial decisions.",
            ].map((text, i) => (
              <p key={i} className="text-[11px] text-[rgb(55,55,55)] leading-relaxed m-0">
                {text}
              </p>
            ))}
          </div>
        </FadeUp>
      </div>
    </footer>
  );
}
