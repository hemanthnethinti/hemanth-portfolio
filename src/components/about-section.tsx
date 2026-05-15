"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { experiencePoints } from "@/data/skills";

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          badge="About Me"
          title="Engineering Background"
          subtitle="Building systems, learning deeply, and shipping products that matter"
        />

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left column - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4 text-slate-300">
              <p>
                I'm a B.Tech IT student (2027) from Aditya University, deeply
                invested in backend systems and modern full-stack development.
                My engineering journey has been shaped by hands-on experience
                building payment gateways, multi-tenant SaaS platforms, and
                event-driven microservices.
              </p>
              <p>
                Beyond code, I'm fascinated by how systems scale, how data flows
                through architectures, and how good design choices compound over
                time. I've spent time exploring Linux administration (RHCSA
                certified), database design, and the principles that make
                systems reliable.
              </p>
              <p>
                Currently, I'm focused on deepening my understanding of backend
                architecture, product engineering workflows, and how to ship
                intentional, well-architected systems. I use AI-assisted
                development as a learning tool to accelerate my growth while
                maintaining a strong foundation of underlying concepts.
              </p>
            </div>
          </motion.div>

          {/* Right column - Experience highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {experiencePoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4 rounded-lg border border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 hover:border-purple-500/50 transition-all"
              >
                <div className="text-2xl mb-2">{point.icon}</div>
                <h3 className="font-semibold text-white mb-2">{point.title}</h3>
                <p className="text-slate-400 text-sm">{point.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-slate-700"
        >
          {[
            { label: "Projects Built", value: "15+" },
            { label: "Problems Solved", value: "117+" },
            { label: "LeetCode Rating", value: "1,492" },
            { label: "Certifications", value: "RHCSA" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
