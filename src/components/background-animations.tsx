"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export const AnimatedGridBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Main grid background */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800">
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(6, 217, 255, 0.05)"
              strokeWidth="0.5"
            />
          </pattern>
          <linearGradient id="fadeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(167, 139, 250, 0.1)" />
            <stop offset="50%" stopColor="rgba(6, 217, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(52, 211, 153, 0.1)" />
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#grid)" />
        <rect width="1200" height="800" fill="url(#fadeGradient)" />
      </svg>

      {/* Animated floating particles */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Animated particles */}
          <motion.circle
            cx="150"
            cy="120"
            r="4"
            fill="rgba(6, 217, 255, 0.8)"
            filter="url(#glow)"
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.circle
            cx="1050"
            cy="680"
            r="3"
            fill="rgba(167, 139, 250, 0.8)"
            filter="url(#glow)"
            animate={{
              y: [0, 15, 0],
              opacity: [0.3, 0.9, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          <motion.circle
            cx="600"
            cy="400"
            r="5"
            fill="rgba(52, 211, 153, 0.6)"
            filter="url(#glow)"
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
        </svg>
      </motion.div>
    </div>
  );
};

export const TopologyNetwork: React.FC = () => {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Optional: Add more complex topology animations here
    // For now, we'll use SVG-based approach below
  }, []);

  return (
    <div
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800">
        <defs>
          <radialGradient id="nodeGradient" cx="30%" cy="30%">
            <stop offset="0%" stopColor="rgba(6, 217, 255, 0.8)" />
            <stop offset="100%" stopColor="rgba(6, 217, 255, 0.2)" />
          </radialGradient>
          <filter id="softGlow">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
          </filter>
        </defs>

        {/* Connection lines */}
        <motion.line
          x1="200"
          y1="150"
          x2="600"
          y2="400"
          stroke="rgba(6, 217, 255, 0.2)"
          strokeWidth="1"
          animate={{ strokeOpacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.line
          x1="600"
          y1="400"
          x2="1000"
          y2="200"
          stroke="rgba(167, 139, 250, 0.2)"
          strokeWidth="1"
          animate={{ strokeOpacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        />
        <motion.line
          x1="200"
          y1="150"
          x2="1000"
          y2="600"
          stroke="rgba(52, 211, 153, 0.15)"
          strokeWidth="1"
          animate={{ strokeOpacity: [0.05, 0.25, 0.05] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />

        {/* Network nodes */}
        <motion.g
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <circle
            cx="200"
            cy="150"
            r="6"
            fill="url(#nodeGradient)"
            filter="url(#softGlow)"
          />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        >
          <circle
            cx="600"
            cy="400"
            r="8"
            fill="url(#nodeGradient)"
            filter="url(#softGlow)"
          />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        >
          <circle
            cx="1000"
            cy="200"
            r="6"
            fill="url(#nodeGradient)"
            filter="url(#softGlow)"
          />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1.5 }}
        >
          <circle
            cx="1000"
            cy="600"
            r="7"
            fill="url(#nodeGradient)"
            filter="url(#softGlow)"
          />
        </motion.g>
      </svg>
    </div>
  );
};

export const GradientOrb: React.FC<{
  color?: "cyan" | "violet" | "emerald";
  size?: string;
  position?: { top?: string; bottom?: string; left?: string; right?: string };
  opacity?: number;
}> = ({
  color = "cyan",
  size = "w-96 h-96",
  position = { top: "-10%", right: "-5%" },
  opacity = 0.1,
}) => {
  const colorMap = {
    cyan: "from-cyan-400 to-cyan-500",
    violet: "from-violet-500 to-violet-600",
    emerald: "from-emerald-400 to-emerald-500",
  };

  return (
    <motion.div
      className={`absolute ${size} ${colorMap[color]} rounded-full blur-3xl pointer-events-none`}
      style={{
        ...position,
        opacity,
        background: `radial-gradient(circle, var(--tw-gradient-stops))`,
      }}
      animate={{
        y: [0, 30, 0],
        x: [0, 20, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

interface GlitchEffectProps {
  children: React.ReactNode;
  className?: string;
}

export const GlitchText: React.FC<GlitchEffectProps> = ({
  children,
  className,
}) => {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        animate={{
          clipPath: [
            "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            "polygon(0% 20%, 100% 0%, 100% 80%, 0% 100%)",
            "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ],
        }}
        transition={{
          duration: 0.3,
          repeat: Infinity,
          repeatType: "reverse",
          times: [0, 0.7, 0.8, 1],
        }}
        className="absolute inset-0 text-cyan-400"
        style={{ textShadow: "2px 2px 0 rgba(6, 217, 255, 0.5)" }}
      >
        {children}
      </motion.div>
      <div className="text-white">{children}</div>
    </div>
  );
};
