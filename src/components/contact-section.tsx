"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeading } from "./section-heading";
import { RevealOnScroll } from "./motion-wrappers";
import { contactInfo } from "@/data/contact";
import {
  Mail,
  Github,
  Linkedin,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: Phone,
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      color: "from-teal-400 to-teal-600",
    },
    {
      icon: MapPin,
      label: "Location",
      value: contactInfo.location,
      href: "#",
      color: "from-cyan-400 to-cyan-600",
      disabled: true,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      handle: "hemanthnethinti",
      url: contactInfo.github,
      color: "from-emerald-400/20 to-emerald-400/10",
      borderColor: "border-emerald-400/30",
      iconColor: "text-emerald-400",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      handle: "hemanth-netinti",
      url: contactInfo.linkedin,
      color: "from-teal-400/20 to-teal-400/10",
      borderColor: "border-teal-400/30",
      iconColor: "text-teal-400",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-1/2 h-64 bg-emerald-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-80 bg-teal-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/2 w-96 h-64 bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <RevealOnScroll direction="up">
          <SectionHeading
            badge="Let's Connect"
            title="Collaboration & Opportunities"
            subtitle="I'm always interested in hearing about new projects, opportunities, and engineering discussions"
            badgeColor="emerald"
          />
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Info Cards */}
          <RevealOnScroll direction="left" delay={0.2}>
            <div className="space-y-4">
              <p className="text-gray-400 mb-8">
                Reach out through any of these channels. I'm most responsive via
                email, but I value all forms of contact.
              </p>

              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={!method.disabled ? { x: 10 } : {}}
                  >
                    {method.disabled ? (
                      <div className="p-5 rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm">
                        <div className="flex items-start gap-4">
                          <div
                            className={`p-3 rounded-lg bg-gradient-to-br ${method.color}/10 border border-emerald-400/30`}
                          >
                            <Icon className="w-5 h-5 text-emerald-400" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                              {method.label}
                            </p>
                            <p className="text-white font-semibold mt-1">
                              {method.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link href={method.href}>
                        <div className="p-5 rounded-2xl border border-emerald-400/20 bg-dark-800/40 backdrop-blur-sm hover:border-emerald-400/50 hover:bg-dark-800/60 transition-all cursor-pointer group">
                          <div className="flex items-start gap-4">
                            <div
                              className={`p-3 rounded-lg bg-gradient-to-br ${method.color}/10 border border-emerald-400/30 group-hover:border-emerald-400/60 transition-colors`}
                            >
                              <Icon className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                {method.label}
                              </p>
                              <p className="text-white font-semibold mt-1 group-hover:text-emerald-400 transition-colors">
                                {method.value}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 transition-colors" />
                          </div>
                        </div>
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Social Links & CTA */}
          <RevealOnScroll direction="right" delay={0.2}>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">
                  Connect on Social
                </h3>
                <div className="space-y-3">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ x: 5 }}
                      >
                        <Link
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-4 p-4 rounded-2xl border ${social.borderColor} bg-gradient-to-r ${social.color} backdrop-blur-sm hover:border-emerald-400/50 transition-all group`}
                        >
                          <Icon
                            className={`w-6 h-6 ${social.iconColor} group-hover:scale-110 transition-transform`}
                          />
                          <div>
                            <p className="text-xs font-semibold text-gray-500 uppercase">
                              {social.label}
                            </p>
                            <p className="text-white font-semibold group-hover:text-emerald-300">
                              {social.handle}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Primary CTA */}
              <motion.div
                className="pt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <motion.a
                  href={`mailto:${contactInfo.email}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full block text-center px-6 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-dark-900 font-semibold hover:shadow-glow-emerald transition-all"
                >
                  Send an Email
                </motion.a>
              </motion.div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom CTA Section */}
        <RevealOnScroll direction="up" delay={0.4}>
          <motion.div
            className="p-8 md:p-12 rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-dark-800/40 via-dark-800/30 to-dark-800/40 backdrop-blur-md relative overflow-hidden"
            whileHover={{ borderColor: "rgba(52, 211, 153, 0.4)" }}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 via-teal-600/5 to-cyan-600/5 pointer-events-none rounded-2xl" />

            <div className="relative z-10 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to build something amazing?
              </h3>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                Whether you're looking for a full-stack engineer, system
                architect, or technical collaborator, I'm ready to bring your
                vision to life with scalable, modern solutions.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <motion.a
                  href={`mailto:${contactInfo.email}?subject=Let's%20work%20together!`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-dark-900 font-semibold hover:shadow-glow-emerald transition-all"
                >
                  Start a Conversation
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
