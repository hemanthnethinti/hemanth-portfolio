"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "./section-heading";
import { RevealOnScroll } from "./motion-wrappers";
import { projects } from "@/data/projects";
import { Github, ExternalLink, X, Code2, Zap } from "lucide-react";

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="projects"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-1/3 h-96 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-1/2 h-64 bg-teal-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-96 h-64 bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealOnScroll direction="up">
          <SectionHeading
            badge="Featured Work"
            title="Engineering Showcase"
            subtitle="Production systems built with scalable architecture and modern tech"
            badgeColor="emerald"
          />
        </RevealOnScroll>

        {/* Bento-Grid Style Projects */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={item}
              layoutId={`project-${project.id}`}
              onClick={() =>
                setExpandedId(expandedId === project.id ? null : project.id)
              }
              className={`group rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm hover:border-emerald-400/50 transition-all duration-300 cursor-pointer overflow-hidden relative h-full ${
                index === 0
                  ? "lg:col-span-2 lg:row-span-1"
                  : index === 1
                    ? "lg:col-span-1 lg:row-span-2"
                    : ""
              }`}
              whileHover={{
                boxShadow: "0 20px 80px rgba(52, 211, 153, 0.15)",
              }}
            >
              {/* Project Image Background */}
              <motion.div
                className="absolute inset-0 overflow-hidden"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-800/50 to-dark-900" />
              </motion.div>

              {/* Content Overlay */}
              <div className="relative h-full p-6 md:p-8 flex flex-col justify-between">
                {/* Header */}
                <div className="mb-6">
                  <motion.div
                    className="flex items-start justify-between mb-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                    </div>
                  </motion.div>

                  <p className="text-sm md:text-base text-gray-400 line-clamp-2 group-hover:text-gray-300 transition-colors">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + idx * 0.05 }}
                        className="px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-400 text-xs font-semibold"
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-300 text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                  className="flex gap-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-400 hover:bg-emerald-500/30 transition-all text-sm font-medium"
                  >
                    <Github size={14} />
                    Code
                  </Link>
                  {project.liveDemo && (
                    <Link
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/30 transition-all text-sm font-medium"
                    >
                      <ExternalLink size={14} />
                      Demo
                    </Link>
                  )}
                </motion.div>

                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-emerald-400/0 group-hover:border-emerald-400/30 transition-all pointer-events-none"
                  whileHover={{
                    boxShadow: "inset 0 0 60px rgba(52, 211, 153, 0.1)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Expanded Project Modal */}
        <AnimatePresence>
          {expandedId !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedId(null)}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 bg-dark-900/80 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />

              {/* Modal */}
              <motion.div
                className="relative max-w-3xl w-full max-h-96 overflow-y-auto rounded-2xl border border-emerald-400/30 bg-dark-800/90 backdrop-blur-xl p-8 md:p-12"
                layoutId={`project-${expandedId}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <motion.button
                  onClick={() => setExpandedId(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-gray-400 hover:text-emerald-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={20} />
                </motion.button>

                {/* Expanded content */}
                {projects.find((p) => p.id === expandedId) && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                  >
                    <div className="mb-6">
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        {projects.find((p) => p.id === expandedId)?.title}
                      </h2>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        {projects.find((p) => p.id === expandedId)?.description}
                      </p>
                    </div>

                    {/* Highlights */}
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-4">
                        <Zap size={20} className="text-emerald-400" />
                        <h3 className="text-lg font-bold text-white">
                          Key Highlights
                        </h3>
                      </div>
                      <ul className="space-y-2">
                        {projects
                          .find((p) => p.id === expandedId)
                          ?.highlights.map((highlight, idx) => (
                            <motion.li
                              key={idx}
                              className="flex items-start gap-3 text-gray-300"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                            >
                              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                              {highlight}
                            </motion.li>
                          ))}
                      </ul>
                    </div>

                    {/* Full Tech Stack */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Code2 size={20} className="text-teal-400" />
                        <h3 className="text-lg font-bold text-white">
                          Full Tech Stack
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {projects
                          .find((p) => p.id === expandedId)
                          ?.technologies.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-400 text-sm font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* More projects CTA */}
        <RevealOnScroll direction="up" delay={0.3}>
          <div className="mt-20 text-center">
            <p className="text-gray-400 mb-6 text-lg">
              Explore more projects and contributions on GitHub
            </p>
            <Link
              href="https://github.com/hemanthnethinti"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-dark-900 font-semibold hover:shadow-glow-emerald transition-all"
            >
              <Github size={18} />
              Visit GitHub Profile
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
