"use client";

import { motion } from "framer-motion";
import { ReactNode, CSSProperties } from "react";

// Signature quinte easing curve for high-fidelity Framer templates
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface MotionProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  style?: CSSProperties;
  className?: string;
}

// Standard scroll fade-up — translateY(40px)
export function FadeUp({ children, delay = 0, duration = 0.8, style, className }: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, ease, delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Slide from right — used for images in 2-col layouts
export function SlideInRight({ children, delay = 0, duration = 0.8, style, className }: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, ease, delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Slide from left — used for content in reversed 2-col layouts
export function SlideInLeft({ children, delay = 0, duration = 0.8, style, className }: MotionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration, ease, delay }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Page-load BlurWords — fires on mount (hero section)
export function BlurWords({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const words = text.split(" ");
  return (
    <span className={className} style={{ ...style, display: "block" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.07 }}
          style={{ display: "inline-block", marginRight: i < words.length - 1 ? "0.25em" : 0, willChange: "transform, filter" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// Scroll-triggered BlurWords — fires when element enters viewport
export function BlurWordsScroll({ text, className, style }: { text: string; className?: string; style?: CSSProperties }) {
  const words = text.split(" ");
  return (
    <span className={className} style={{ ...style, display: "block" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(6px)", y: 20 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease, delay: i * 0.07 }}
          style={{ display: "inline-block", marginRight: i < words.length - 1 ? "0.25em" : 0, willChange: "transform, filter" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// Stagger container — wraps a list to fire children sequentially on scroll
export function StaggerContainer({ children, style, className }: { children: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Standard stagger item — translateY(40px), matching the original
export const staggerItem = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease }, // Standard duration for cards
  },
};

// Testimonial stagger item — translateX(40px) from right
export const staggerItemSlideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
  },
};
