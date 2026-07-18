"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/hemanthnethinti",
      label: "GitHub",
      color: "from-cyan-400 to-cyan-600",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/hemanth-netinti",
      label: "LinkedIn",
      color: "from-violet-400 to-violet-600",
    },
    {
      icon: Mail,
      href: "mailto:hemanthnetinti@gmail.com",
      label: "Email",
      color: "from-emerald-400 to-teal-600",
    },
  ];

  return (
    <footer className="bg-dark-900 border-t border-emerald-400/10 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand & Description */}
          <div className="md:col-span-1">
            <motion.div
              className="text-3xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-3"
              whileHover={{ scale: 1.05 }}
            >
              Hemanth
            </motion.div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Backend engineer building scalable systems and modern web
              experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest text-emerald-400">
              Navigation
            </h4>
            <div className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Skills", href: "#skills" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-500 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2 group"
                >
                  <motion.span
                    className="w-0 h-0.5 bg-emerald-400"
                    whileHover={{ width: "8px" }}
                    transition={{ duration: 0.3 }}
                  />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest text-emerald-400">
              Tech Stack
            </h4>
            <div className="space-y-2">
              {["Node.js", "PostgreSQL", "React", "Docker", "AWS"].map(
                (tech) => (
                  <p
                    key={tech}
                    className="text-gray-500 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    {tech}
                  </p>
                ),
              )}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest text-emerald-400">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-2 rounded-lg bg-dark-800/50 border border-emerald-400/20 text-gray-400 hover:text-emerald-400 hover:border-emerald-400/50 transition-all group"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon
                      size={16}
                      className="group-hover:text-emerald-400 transition-colors"
                    />
                    <span className="text-xs font-medium">{social.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="h-0.5 bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="space-y-1">
            <p className="text-gray-500 text-xs">
              © 2026 Netinti Hemanth. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs">
              Built with React + Next.js + Framer Motion + Tailwind CSS
            </p>
          </div>

          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-400 hover:border-emerald-400/60 hover:bg-emerald-500/30 transition-all"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}
