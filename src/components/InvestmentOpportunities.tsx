"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { LayersIcon, CalendarIcon, BuildingIcon, TrendingUpIcon, HomeIcon } from "./icons";
import { BlurWordsScroll, StaggerContainer, staggerItem } from "./FadeUp";

interface Property {
  number: string;
  name: string;
  description: string;
  date: string;
  value: string;
  yieldRange: string;
  type: string;
  image: string;
}

const PROPERTIES: Property[] = [
  {
    number: "01",
    name: "Solmare Villa, California Coast",
    description: "Prime coastal asset delivering strong returns through high-demand premium rentals.",
    date: "20 May, 2023",
    value: "~ $900,000",
    yieldRange: "5.23% - 7.83%",
    type: "Vacation rentals",
    image: "/images/solmare-villa.png",
  },
  {
    number: "02",
    name: "Avenir Residence, Urban Living",
    description: "Modern property for long-term corporate tenants, ensuring stable, high-yield performance.",
    date: "14 August, 2024",
    value: "$1.19M",
    yieldRange: "6.13% – 8.49%",
    type: "Company housing",
    image: "/images/avenir-residence.png",
  },
  {
    number: "03",
    name: "Casa Blanca, Seaside Villa",
    description: "Premium coastal investment offering consistent seasonal returns and asset appreciation.",
    date: "3 February, 2025",
    value: "$4.3M",
    yieldRange: "5.82% – 7.61%",
    type: "Vacation rentals",
    image: "/images/casa-blanca.png",
  },
];

function PropertyCard({ p, index }: { p: Property; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Deeper parallax for the image: moves from -50px to 50px for high-fidelity feel
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <motion.div
      ref={containerRef}
      variants={staggerItem}
      style={{ position: "relative" }} // Inline style to be absolutely sure of non-static position
      className="relative border border-[rgb(229,229,229)] rounded-2xl overflow-hidden bg-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[280px]">
        {/* Left: content */}
        <div className="p-10 md:px-12 flex flex-col justify-between">
          <div>
            <span className="text-[13px] text-[rgb(150,150,150)] border border-[rgb(229,229,229)] rounded-full px-2.5 py-0.5 inline-block mb-5">
              {p.number}
            </span>
            <h3 className="text-2xl font-normal tracking-[-0.6px] leading-[1.25] mb-3 mt-0 text-[rgb(17,17,17)]">
              {p.name}
            </h3>
            <p className="text-[13px] text-[rgb(100,100,100)] leading-relaxed m-0">
              {p.description}
            </p>
          </div>

          {/* Metadata row */}
          <div className="flex gap-6 flex-wrap mt-6">
            {[
              { icon: <CalendarIcon />, text: p.date },
              { icon: <BuildingIcon />, text: p.value },
              { icon: <TrendingUpIcon />, text: p.yieldRange },
              { icon: <HomeIcon />, text: p.type },
            ].map(({ icon, text }) => (
              <span
                key={text}
                className="flex items-center gap-1.5 text-xs text-[rgb(120,120,120)]"
              >
                {icon}
                {text}
              </span>
            ))}
          </div>
        </div>

        {/* Right: image with parallax */}
        <div className="relative overflow-hidden h-[300px] md:h-auto">
          <motion.div style={{ y, height: "120%", top: "-10%", position: "absolute", width: "100%" }}>
            <Image
              src={p.image}
              alt={p.name}
              fill
              priority={index < 2} // Fix LCP warning for both above-the-fold images
              loading={index < 2 ? "eager" : "lazy"}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function InvestmentOpportunities() {
  return (
    <section
      id="products"
      style={{ position: "relative" }}
      className="bg-[rgb(250,250,250)] pt-20 px-6 md:px-12"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">
                <LayersIcon />
                Investment opportunities
              </span>
            </motion.div>
            <BlurWordsScroll
              text="Discover premium real estate investments tailored for growth"
              className="text-[clamp(32px,4vw,40px)] font-normal leading-[1.1] tracking-tight mt-4 text-[rgb(17,17,17)]"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-sm"
          >
            <p className="text-sm text-[rgb(100,100,100)] leading-relaxed mb-6">
              Hand-picked real estate projects offering strong potential returns and clear investment paths.
            </p>
            <a href="#overview" className="btn-lime no-underline px-8 py-3 rounded-full inline-flex">
              Start investing
            </a>
          </motion.div>
        </div>

        {/* Property cards */}
        <StaggerContainer style={{ position: "relative" }} className="flex flex-col gap-4 pb-20">
          {PROPERTIES.map((p, i) => (
            <PropertyCard key={p.number} p={p} index={i} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
