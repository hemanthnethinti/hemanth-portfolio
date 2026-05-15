"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div>
            <p className="text-slate-300 mb-2">Netinti Hemanth</p>
            <p className="text-slate-500 text-sm">
              Software Engineer • Backend Systems • Product Engineering
            </p>
          </div>

          <div className="flex gap-6">
            <Link
              href="https://github.com/hemanthnethinti"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors"
            >
              <Github size={20} />
            </Link>
            <Link
              href="https://linkedin.com/in/hemanth-netinti"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-purple-400 transition-colors"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href="mailto:hemanthnetinti@gmail.com"
              className="text-slate-400 hover:text-purple-400 transition-colors"
            >
              <Mail size={20} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm"
        >
          <p>© 2026 Netinti Hemanth. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
