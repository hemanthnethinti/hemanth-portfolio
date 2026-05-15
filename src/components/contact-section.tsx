"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeading } from "./section-heading";
import { contactInfo } from "@/data/contact";
import { Mail, Github, Linkedin, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          badge="Get in Touch"
          title="Let's Work Together"
          subtitle="I'm always interested in hearing about new projects and opportunities"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <p className="text-slate-400 mb-6">
                Whether you have a project in mind, want to collaborate, or just
                want to say hi — feel free to reach out. I'm most responsive via
                email or LinkedIn.
              </p>
            </div>

            {/* Email */}
            <Link
              href={`mailto:${contactInfo.email}`}
              className="flex items-start gap-4 p-4 rounded-lg border border-slate-700 hover:border-purple-500 hover:bg-slate-900/50 transition-all group"
            >
              <Mail
                className="text-purple-400 group-hover:scale-110 transition-transform mt-1"
                size={20}
              />
              <div>
                <p className="text-slate-500 text-sm">Email</p>
                <p className="text-white font-semibold hover:text-purple-400 transition-colors">
                  {contactInfo.email}
                </p>
              </div>
            </Link>

            {/* Phone */}
            <Link
              href={`tel:${contactInfo.phone}`}
              className="flex items-start gap-4 p-4 rounded-lg border border-slate-700 hover:border-purple-500 hover:bg-slate-900/50 transition-all group"
            >
              <Phone
                className="text-cyan-400 group-hover:scale-110 transition-transform mt-1"
                size={20}
              />
              <div>
                <p className="text-slate-500 text-sm">Phone</p>
                <p className="text-white font-semibold hover:text-cyan-400 transition-colors">
                  {contactInfo.phone}
                </p>
              </div>
            </Link>

            {/* Location */}
            <div className="flex items-start gap-4 p-4 rounded-lg border border-slate-700">
              <MapPin className="text-pink-400 mt-1" size={20} />
              <div>
                <p className="text-slate-500 text-sm">Location</p>
                <p className="text-white font-semibold">
                  {contactInfo.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-4"
          >
            <div>
              <p className="text-slate-400 mb-6">
                Connect with me on social platforms:
              </p>
            </div>

            <Link
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg border border-slate-700 hover:border-purple-500 hover:bg-slate-900/50 transition-all group"
            >
              <Github
                className="text-slate-400 group-hover:text-purple-400 transition-colors"
                size={24}
              />
              <div>
                <p className="text-slate-500 text-sm">GitHub</p>
                <p className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                  hemanthnethinti
                </p>
              </div>
            </Link>

            <Link
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg border border-slate-700 hover:border-cyan-500 hover:bg-slate-900/50 transition-all group"
            >
              <Linkedin
                className="text-slate-400 group-hover:text-cyan-400 transition-colors"
                size={24}
              />
              <div>
                <p className="text-slate-500 text-sm">LinkedIn</p>
                <p className="text-white font-semibold group-hover:text-cyan-400 transition-colors">
                  hemanth-netinti
                </p>
              </div>
            </Link>

            <Link
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3 p-4 rounded-lg border border-slate-700 hover:border-pink-500 hover:bg-slate-900/50 transition-all group"
            >
              <Mail
                className="text-slate-400 group-hover:text-pink-400 transition-colors"
                size={24}
              />
              <div>
                <p className="text-slate-500 text-sm">Email</p>
                <p className="text-white font-semibold group-hover:text-pink-400 transition-colors">
                  Get in touch
                </p>
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center p-8 rounded-xl border border-slate-700 bg-gradient-to-r from-purple-500/10 to-cyan-500/10"
        >
          <p className="text-slate-300 mb-4">
            Ready to start a project? Let's create something amazing together.
          </p>
          <Link
            href={`mailto:${contactInfo.email}`}
            className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
          >
            Send me an Email
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
