"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="Skills & Technologies"
          title="Technical Expertise"
          subtitle="Languages, frameworks, and tools I work with daily"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group p-6 rounded-xl border border-slate-700 bg-slate-900/50 hover:bg-slate-900/80 hover:border-purple-500/50 transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm border border-slate-700 hover:border-purple-500/50 hover:text-purple-400 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certification section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 p-8 rounded-xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-cyan-600/10 pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">
              Certifications
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-slate-300">
                  Red Hat Certified System Administrator (RHCSA) — Valid till
                  Oct 2028
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-slate-300">
                  Red Hat System Administration I & II (RH124/134)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-slate-300">
                  IT Specialist – HTML and CSS (Certiport / Pearson)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-slate-300">
                  Python Essentials & Operating Systems Basics (Cisco)
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
