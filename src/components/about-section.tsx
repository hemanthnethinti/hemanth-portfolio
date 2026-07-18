"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { RevealOnScroll, ScaleInView } from "./motion-wrappers";
import { experiencePoints } from "@/data/skills";
import { Code2, Zap, Palette, GitBranch } from "lucide-react";

export function AboutSection() {
  const timelineEvents = [
    {
      year: "2025",
      title: "Full-Stack Development",
      description: "Shipping production applications with modern tech stacks",
      icon: Code2,
    },
    {
      year: "2024",
      title: "Microservices Architecture",
      description: "Building multi-service systems with event-driven patterns",
      icon: Zap,
    },
    {
      year: "2023",
      title: "Backend Foundations",
      description: "Mastering REST APIs, databases, and system design",
      icon: GitBranch,
    },
    {
      year: "2022",
      title: "Learning to Build",
      description: "Started exploring full-stack development and modern web",
      icon: Palette,
    },
  ];

  const stats = [
    { label: "Projects Built", value: "15+" },
    { label: "Problems Solved", value: "117+" },
    { label: "LeetCode Rating", value: "1,492" },
    { label: "Certifications", value: "RHCSA" },
  ];

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-teal-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealOnScroll direction="up">
          <SectionHeading
            badge="About Me"
            title="Engineering Journey"
            subtitle="Building systems, solving problems, shipping products that matter"
            badgeColor="emerald"
          />
        </RevealOnScroll>

        {/* Main bio with two columns */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          {/* Bio text */}
          <RevealOnScroll direction="left" delay={0.2}>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p className="text-lg">
                B.Tech IT student (2027) from Aditya University, passionate
                about backend systems and full-stack development. I've built
                production systems ranging from payment gateways to multi-tenant
                SaaS platforms.
              </p>
              <p>
                My focus is on understanding{" "}
                <span className="text-emerald-400 font-semibold">
                  how systems scale
                </span>
                ,
                <span className="text-teal-400 font-semibold">
                  {" "}
                  how data flows
                </span>{" "}
                through architectures, and
                <span className="text-cyan-400 font-semibold">
                  {" "}
                  how good design compounds
                </span>{" "}
                over time.
              </p>
              <p>
                Linux administration (RHCSA certified), database design, and
                system reliability aren't just skills—they're passion areas. I
                use AI-assisted development as a learning accelerant while
                maintaining deep conceptual understanding of core engineering
                principles.
              </p>
            </div>
          </RevealOnScroll>

          {/* Experience cards */}
          <RevealOnScroll direction="right" delay={0.2}>
            <div className="space-y-4">
              {experiencePoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 20px 60px rgba(52, 211, 153, 0.15)",
                  }}
                  className="p-5 rounded-2xl border border-emerald-400/20 bg-dark-800/30 backdrop-blur-sm hover:border-emerald-400/40 transition-all duration-300 group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-125 transition-transform">
                    {point.icon}
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-sm group-hover:text-emerald-400 transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        {/* Timeline */}
        <RevealOnScroll direction="up" delay={0.4}>
          <div className="mb-24">
            <h3 className="text-2xl font-bold mb-12 text-center text-white">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Engineering Timeline
              </span>
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-400/30 via-teal-400/30 to-cyan-400/30" />

              {/* Timeline items */}
              <div className="space-y-12">
                {timelineEvents.map((event, index) => {
                  const Icon = event.icon;
                  const isEven = index % 2 === 0;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`flex gap-8 ${isEven ? "md:flex-row-reverse" : ""}`}
                    >
                      {/* Content */}
                      <div
                        className={`flex-1 ${isEven ? "md:text-right" : ""}`}
                      >
                        <motion.div
                          className="p-6 rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm hover:border-emerald-400/40 transition-all"
                          whileHover={{ y: -5 }}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-emerald-400 font-bold text-lg">
                              {event.year}
                            </span>
                          </div>
                          <h4 className="text-lg font-semibold text-white mb-1">
                            {event.title}
                          </h4>
                          <p className="text-gray-500 text-sm">
                            {event.description}
                          </p>
                        </motion.div>
                      </div>

                      {/* Timeline dot */}
                      <div className="flex justify-center">
                        <motion.div
                          className="w-12 h-12 rounded-full border-2 border-emerald-400 bg-dark-900 flex items-center justify-center flex-shrink-0 hover:shadow-glow-emerald transition-all"
                          whileInView={{ scale: [0, 1.2, 1] }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-5 h-5 text-emerald-400" />
                        </motion.div>
                      </div>

                      {/* Spacer */}
                      <div className="flex-1" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Stats Grid */}
        <RevealOnScroll direction="up" delay={0.6}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-emerald-400/10">
            {stats.map((stat, index) => (
              <ScaleInView key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center group"
                >
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </motion.div>
              </ScaleInView>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
