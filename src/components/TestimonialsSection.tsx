"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquareIcon, ArrowLeftIcon, ArrowRightIcon, StarFilledIcon } from "./icons";
import { BlurWordsScroll } from "./FadeUp";
import SpinningCircle from "./SpinningCircle";

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Michael Reed",
    role: "Real Estate Investor",
    avatar: "/images/avatar-michael-reed.png",
    quote: "Professional service from start to finish. My portfolio grew faster than planned, and I felt fully supported throughout my journey.",
  },
  {
    name: "Michael Hayes",
    role: "Private Investor",
    avatar: "/images/avatar-michael-hayes.png",
    quote: "Clear guidance at every step. My investments performed steadily, and I always felt confident in the decisions we made together.",
  },
  {
    name: "Laura Williams",
    role: "Equity Partner",
    avatar: "/images/avatar-laura-williams.png",
    quote: "From day one I got clear guidance. My investments grew quickly, and I felt backed by a knowledgeable team.",
  },
  {
    name: "Daniel Rivera",
    role: "Real Estate Investor",
    avatar: "/images/avatar-daniel-rivera.png",
    quote: "Strong support and consistent updates. The strategy delivered solid results, and I always felt my goals were fully understood.",
  },
  {
    name: "Olivia Reed",
    role: "Entrepreneur",
    avatar: "/images/avatar-olivia-reed.png",
    quote: "Reliable, focused, and detail-driven. My allocations grew as expected, and the entire experience felt structured and effortless.",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - itemsToShow);

  const next = () => {
    setActive((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const prev = () => {
    setActive((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  return (
    <section 
      id="testimonials" 
      className="relative overflow-hidden bg-[rgb(250,250,250)] py-16 md:py-24 px-6 md:px-12"
    >
      {/* Ambient Backdrops */}
      <SpinningCircle
        size={700}
        color="rgba(100, 200, 255, 0.2)"
        style={{ top: "10%", left: "-10%", opacity: 0.5 }}
      />
      <SpinningCircle
        size={600}
        color="rgba(100, 255, 150, 0.15)"
        duration={20}
        style={{ bottom: "0%", right: "0%", opacity: 0.4 }}
      />

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <span className="section-label mb-4">
              <MessageSquareIcon />
              Testimonials
            </span>
            <BlurWordsScroll
              text="What are our investors saying?"
              style={{
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 400,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                color: "rgb(17,17,17)",
              }}
            />
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-[rgb(234,252,83)] hover:opacity-80 transition-opacity flex items-center justify-center border-none cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-[rgb(234,252,83)] hover:opacity-80 transition-opacity flex items-center justify-center border-none cursor-pointer"
              aria-label="Next testimonial"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden -mx-3 px-3">
          <motion.div 
            className="flex"
            animate={{ 
              x: `calc(-${active * (100 / itemsToShow)}%)` 
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              mass: 1
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={i}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / itemsToShow}%` }}
              >
                <div className="bg-[#F5F5F5] rounded-[32px] p-8 md:p-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-full overflow-hidden relative flex-shrink-0 bg-gray-200">
                        {t.avatar && (
                          <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-sm m-0 tracking-tight text-black">
                          {t.name}
                        </p>
                        <p className="text-xs text-[rgb(130,130,130)] m-0">
                          {t.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-base md:text-lg leading-relaxed text-[rgb(40,40,40)] mb-8 font-normal">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex gap-1">
                    {[...Array(5)].map((_, si) => (
                      <StarFilledIcon key={si} className="w-4 h-4 text-[rgb(50,205,100)]" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
