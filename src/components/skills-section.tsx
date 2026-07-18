"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { RevealOnScroll } from "./motion-wrappers";
import { skillCategories } from "@/data/skills";
import { Award } from "lucide-react";

export function SkillsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const certifications = [
    {
      title: "Red Hat Certified System Administrator (RHCSA)",
      subtitle: "Valid till Oct 2028",
      color: "from-emerald-400 to-teal-600",
      icon: "🏆",
    },
    {
      title: "Red Hat System Administration I & II",
      subtitle: "RH124/134",
      color: "from-cyan-400 to-cyan-600",
      icon: "⚙️",
    },
    {
      title: "IT Specialist – HTML and CSS",
      subtitle: "Certiport / Pearson",
      color: "from-violet-400 to-violet-600",
      icon: "🎨",
    },
    {
      title: "Python & Operating Systems Basics",
      subtitle: "Cisco Academy",
      color: "from-amber-400 to-amber-600",
      icon: "📚",
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-1/3 h-96 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-1/2 h-64 bg-teal-600/5 rounded-full blur-3xl" />
        <div className="absolute top-20 left-0 w-64 h-64 bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealOnScroll direction="up">
          <SectionHeading
            badge="Skills & Technologies"
            title="Technical Arsenal"
            subtitle="Languages, frameworks, and tools I work with daily"
            badgeColor="emerald"
          />
        </RevealOnScroll>

        {/* Skill Categories Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={item}
              whileHover={{ y: -8 }}
              className="group p-6 rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm hover:border-emerald-400/50 hover:bg-dark-800/60 transition-all duration-300 cursor-pointer"
            >
              <motion.h3
                className="text-lg font-bold text-white mb-5 group-hover:text-emerald-400 transition-colors"
                layoutId={`title-${catIndex}`}
              >
                {category.category}
              </motion.h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: skillIdx * 0.05,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-400/10 to-teal-400/10 border border-emerald-400/30 text-emerald-300 text-xs font-semibold group-hover:border-emerald-400/60 group-hover:bg-emerald-400/20 transition-all"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>

              {/* Category indicator */}
              <motion.div
                className="mt-4 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 w-0 group-hover:w-full transition-all duration-300"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications Section */}
        <RevealOnScroll direction="up" delay={0.2}>
          <div className="mb-24">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-emerald-400" />
              <h3 className="text-3xl font-bold text-white">
                <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Certifications & Credentials
                </span>
              </h3>
            </div>

            <motion.div
              className="grid md:grid-cols-2 gap-6"
              variants={container}
              initial="hidden"
              whileInView="show"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  whileHover={{
                    y: -5,
                    boxShadow: "0 20px 60px rgba(52, 211, 153, 0.15)",
                  }}
                  className={`p-6 rounded-2xl border border-emerald-400/20 bg-gradient-to-br ${cert.color}/5 to-dark-800/40 backdrop-blur-sm hover:border-emerald-400/50 transition-all overflow-hidden group relative`}
                >
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${cert.color}/0 group-hover:${cert.color}/5 transition-all pointer-events-none`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-2xl">{cert.icon}</span>
                      <motion.h4
                        className="font-semibold text-white group-hover:text-emerald-300 transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        {cert.title}
                      </motion.h4>
                    </div>
                    <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
                      {cert.subtitle}
                    </p>

                    {/* Progress bar accent */}
                    <motion.div
                      className="mt-4 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full w-0 group-hover:w-full transition-all duration-500"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </RevealOnScroll>

        {/* Skill Distribution Visualization */}
        <RevealOnScroll direction="up" delay={0.4}>
          <div className="p-8 rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm">
            <h4 className="text-lg font-bold text-white mb-8">
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Engineering Focus Areas
              </span>
            </h4>

            <div className="space-y-6">
              {[
                {
                  label: "Backend Systems",
                  value: 95,
                  color: "from-emerald-400 to-emerald-600",
                },
                {
                  label: "Frontend Engineering",
                  value: 85,
                  color: "from-cyan-400 to-cyan-600",
                },
                {
                  label: "DevOps & Infrastructure",
                  value: 80,
                  color: "from-teal-400 to-teal-600",
                },
                {
                  label: "System Design",
                  value: 90,
                  color: "from-violet-400 to-violet-600",
                },
              ].map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-300">
                      {skill.label}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      {skill.value}%
                    </span>
                  </div>
                  <motion.div
                    className="h-2.5 rounded-full bg-dark-700 overflow-hidden border border-gray-700/30"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                  >
                    <motion.div
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-lg`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
