"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 bg-gradient-to-br from-purple-600 via-transparent to-cyan-600 blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 30, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "loop",
        }}
        className="absolute top-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"
      />

      <div className="max-w-4xl mx-auto z-10 relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          {/* Small intro badge */}
          <motion.div variants={item}>
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
              <span className="text-purple-400 text-sm font-semibold">
                Welcome to my portfolio
              </span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="block mb-2">Hey, I'm</span>
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Hemanth
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-xl md:text-2xl text-slate-400 mb-4 max-w-2xl mx-auto"
          >
            Backend engineer building scalable systems, exploring product
            architecture, and crafting modern web experiences
          </motion.p>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-base md:text-lg text-slate-500 mb-8 max-w-2xl mx-auto"
          >
            B.Tech IT student (2027) passionate about backend systems,
            microservices, and full-stack product development
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="#projects"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-2 group"
            >
              View My Work
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={18}
              />
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 rounded-lg border border-slate-700 text-slate-300 font-semibold hover:border-purple-500 hover:text-purple-400 transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={item}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16 flex justify-center"
        >
          <div className="text-slate-500 text-sm">Scroll to explore</div>
        </motion.div>
      </div>
    </section>
  );
}
