"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircleIcon, XIcon, PlusIcon } from "./icons";
import { FadeUp, BlurWordsScroll } from "./FadeUp";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "1",
    question: "How do you select the best locations?",
    answer: "Each location is carefully analyzed for growth potential, stability, and long-term returns, ensuring your investment is both secure and rewarding.",
  },
  {
    id: "2",
    question: "Can you guide first-time investors?",
    answer: "Absolutely. Our team provides step-by-step guidance tailored to first-time investors, ensuring you understand every decision and feel confident throughout.",
  },
  {
    id: "3",
    question: "What makes it suitable for premium investors?",
    answer: "We curate only the highest-quality properties with proven track records, premium locations, and exceptional design that meets the standards of discerning investors.",
  },
  {
    id: "4",
    question: "What is the expected growth potential?",
    answer: "Each investment is analyzed for market trends, asset quality, and strategic positioning, providing a balanced outlook for sustainable, long-term growth.",
  },
  {
    id: "5",
    question: "Why is interior design so important?",
    answer: "Premium interiors attract higher-quality tenants and command better rental yields, directly impacting the profitability and long-term value of your investment.",
  },
  {
    id: "6",
    question: "How do you support investment management?",
    answer: "We provide ongoing portfolio oversight, performance reporting, and strategic advice to ensure your investments continue to meet your financial goals.",
  },
  {
    id: "7",
    question: "How do you maintain premium standards?",
    answer: "Every property in our portfolio undergoes rigorous quality assessments and is managed by experienced professionals committed to maintaining exceptional standards.",
  },
];

export default function FAQSection() {
  const [openIds, setOpenIds] = useState<string[]>(["1", "4"]);

  const toggle = (id: string) =>
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  // Split into 2 columns
  const left = FAQ_ITEMS.filter((_, i) => i % 2 === 0);
  const right = FAQ_ITEMS.filter((_, i) => i % 2 === 1);

  const renderItem = (item: FaqItem) => {
    const isOpen = openIds.includes(item.id);
    return (
      <div
        key={item.id}
        className="border-b border-[rgb(229,229,229)]"
        style={{ paddingBottom: isOpen ? "20px" : "0" }}
      >
        <div
          onClick={() => toggle(item.id)}
          className="flex items-center justify-between py-5 cursor-pointer gap-4"
        >
          <span className="text-[15px] font-normal tracking-[-0.2px] text-[rgb(17,17,17)]">
            {item.question}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); toggle(item.id); }}
            className="w-7 h-7 rounded-full border border-[rgb(200,200,200)] bg-transparent cursor-pointer flex items-center justify-center shrink-0 transition-colors hover:border-[rgb(17,17,17)]"
          >
            {isOpen ? <XIcon className="w-3 h-3" /> : <PlusIcon className="w-3 h-3" />}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ 
                duration: 0.4, 
                ease: [0.25, 1, 0.5, 1] // Smooth spring-like ease
              }}
              className="overflow-hidden"
            >
              <p className="text-[13px] text-[rgb(100,100,100)] leading-relaxed m-0 pb-1">
                {item.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section id="faq" className="py-20 px-6 md:px-12 bg-[rgb(250,250,250)] relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8">
          <div>
            <FadeUp>
              <span className="section-label">
                <HelpCircleIcon />
                FAQ
              </span>
            </FadeUp>
            <BlurWordsScroll
              text="Answers what matter most to premium investors"
              className="text-[clamp(32px,4vw,40px)] font-normal leading-[1.2] tracking-tight mt-4 text-[rgb(17,17,17)] max-w-md"
            />
          </div>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-sm text-[rgb(100,100,100)] leading-relaxed mb-6">
              Discover essential insights on premium investments, from curated interiors to prime locations
              and reliable returns.
            </p>
            <a href="#team" className="btn-lime no-underline px-8 py-3 rounded-full inline-flex">
              Contact us
            </a>
          </FadeUp>
        </div>

        {/* 2-column accordion grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[rgb(229,229,229)]">
          <div>
            {left.map(renderItem)}
          </div>
          <div>
            {right.map(renderItem)}
          </div>
        </div>
      </div>
    </section>
  );
}
