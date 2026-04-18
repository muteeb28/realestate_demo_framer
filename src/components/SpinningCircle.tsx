"use client";

import { motion } from "framer-motion";

interface SpinningCircleProps {
  size?: number;
  color?: string;
  blur?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function SpinningCircle({
  size = 600,
  color = "rgba(234, 252, 83, 0.4)", // Profit lime with transparency
  blur = 100,
  duration = 20, // Slightly slower for more grace
  className,
  style,
}: SpinningCircleProps) {
  return (
    <motion.div
      animate={{
        rotate: [0, 360],
        x: [0, 15, -15, 0], // Subtle 15px drift
        y: [0, -10, 10, 0], 
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut", // Smoother for the drift
      }}
      className={className}
      style={{
        ...style,
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at center, ${color} 0%, rgba(255, 255, 255, 0) 70%)`,
        filter: `blur(${blur}px)`,
        pointerEvents: "none",
        zIndex: 0,
        willChange: "transform",
      }}
    />
  );
}
