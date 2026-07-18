"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Github, FileText } from "lucide-react";
import {
  AnimatedGridBackground,
  TopologyNetwork,
  GradientOrb,
} from "./background-animations";
import { GlowingBadge } from "./magnetic-button";
import { FloatingElement } from "./motion-wrappers";

export function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <AnimatedGridBackground />
      <TopologyNetwork />

      {/* Gradient Orbs */}
      <GradientOrb
        color="cyan"
        size="w-96 h-96"
        position={{ top: "-5%", right: "-10%" }}
        opacity={0.15}
      />
      <GradientOrb
        color="violet"
        size="w-72 h-72"
        position={{ bottom: "10%", left: "-5%" }}
        opacity={0.1}
      />
      <GradientOrb
        color="emerald"
        size="w-80 h-80"
        position={{ top: "30%", left: "5%" }}
        opacity={0.08}
      />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto z-10 relative w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left Content */}
          <div className="space-y-8">
            {/* Status Badge */}
            <motion.div variants={item}>
              <div className="flex justify-start">
                <GlowingBadge color="cyan">
                  <span className="inline-block w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse" />
                  Available for opportunities
                </GlowingBadge>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={item}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
                <motion.span
                  className="block mb-2 overflow-hidden"
                  variants={{
                    hidden: { opacity: 0, y: 100 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                      },
                    },
                  }}
                >
                  Netinti
                </motion.span>
                <motion.span
                  className="block mb-2 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent overflow-hidden"
                  variants={{
                    hidden: { opacity: 0, y: 100 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                        delay: 0.1,
                      },
                    },
                  }}
                >
                  Hemanth
                </motion.span>
                <motion.span
                  className="block text-gray-400 text-3xl md:text-4xl lg:text-5xl overflow-hidden"
                  variants={{
                    hidden: { opacity: 0, y: 100 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                        delay: 0.2,
                      },
                    },
                  }}
                >
                  Backend Developer
                </motion.span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={item}
              className="text-base md:text-lg text-gray-400 max-w-lg leading-relaxed"
            >
              Building scalable backend systems, event-driven architectures, and
              modern web applications. Passionate about system design, APIs, and
              engineering excellence.
            </motion.p>

            {/* Tech Pills */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              {[
                "Node.js",
                "Spring Boot",
                "PostgreSQL",
                "Docker",
                "Redis",
                "React",
              ].map((tech, i) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.3 }}
                >
                  <span className="px-3 py-1.5 rounded-full border border-emerald-500/30 text-emerald-400 text-xs font-medium bg-emerald-500/5 backdrop-blur-sm hover:border-emerald-500/60 transition-colors">
                    {tech}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-dark-900 font-semibold text-sm hover:shadow-glow-emerald transition-all duration-300"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="https://github.com/hemanthnethinti"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-cyan-400/40 text-cyan-400 font-semibold text-sm hover:border-cyan-400/80 hover:bg-cyan-400/10 transition-all duration-300"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href="/resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-violet-400/40 text-violet-400 font-semibold text-sm hover:border-violet-400/80 hover:bg-violet-400/10 transition-all duration-300"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-800"
            >
              {[
                { label: "Projects", value: "15+" },
                { label: "Problems Solved", value: "117+" },
                { label: "LeetCode", value: "1.4K" },
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Side - Character Image */}
          <motion.div
            variants={item}
            className="relative h-96 md:h-full md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center"
          >
            {/* Glowing background blur */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 80px rgba(52, 211, 153, 0.3), 0 0 120px rgba(45, 212, 191, 0.2)",
                  "0 0 100px rgba(52, 211, 153, 0.4), 0 0 150px rgba(45, 212, 191, 0.3)",
                  "0 0 80px rgba(52, 211, 153, 0.3), 0 0 120px rgba(45, 212, 191, 0.2)",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-3xl blur-3xl opacity-40 pointer-events-none"
            />

            {/* Character Image Container */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full h-full flex items-end justify-center"
            >
              <div className="relative w-64 h-80 md:w-72 md:h-96">
                {/* Character Image - Replace this URL with your anime character */}
                <motion.img
                  src="https://images.unsplash.com/photo-1579954614171-828a0250f56d?w=500&h=600&fit=crop"
                  alt="Character"
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                  whileHover={{
                    scale: 1.05,
                    rotate: 2,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-dark-900 via-transparent to-transparent pointer-events-none" />

                {/* Decorative corner elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-2 -left-2 w-16 h-16 border-2 border-emerald-400/30 rounded-lg pointer-events-none"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -bottom-2 -right-2 w-16 h-16 border-2 border-cyan-400/30 rounded-lg pointer-events-none"
                />
              </div>
            </motion.div>

            {/* Floating accent elements */}
            <motion.div
              animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-20 -right-12 w-24 h-24 rounded-full border border-emerald-400/20 pointer-events-none"
            />
            <motion.div
              animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-32 -left-8 w-20 h-20 rounded-lg border border-cyan-400/20 pointer-events-none"
            />
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 text-sm"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="w-5 h-5 mt-2 animate-pulse" />
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <FloatingElement duration={6} delay={0}>
        <div className="absolute top-32 right-20 w-16 h-16 rounded-full border border-cyan-400/20 pointer-events-none hidden lg:block" />
      </FloatingElement>
      <FloatingElement duration={8} delay={1}>
        <div className="absolute bottom-32 left-20 w-20 h-20 rounded-lg border border-violet-400/20 pointer-events-none hidden lg:block" />
      </FloatingElement>
    </section>
  );
}
