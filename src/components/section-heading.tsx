"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlowingBadge } from "./magnetic-button";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: "cyan" | "violet" | "emerald";
}

export function SectionHeading({
  title,
  subtitle,
  badge,
  badgeColor = "cyan",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-16 text-center"
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex justify-center"
        >
          <GlowingBadge color={badgeColor}>{badge}</GlowingBadge>
        </motion.div>
      )}

      {/* Title with staggered reveal */}
      <div className="overflow-hidden mb-6">
        <motion.h2
          className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight"
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 bg-clip-text text-transparent">
            {title}
          </span>
        </motion.h2>
      </div>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
