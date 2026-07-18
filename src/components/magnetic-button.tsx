"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
  className = "",
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setMousePosition({
      x: x * 0.2,
      y: y * 0.2,
    });
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-cyan-400 text-dark-900 shadow-glow-cyan hover:shadow-glow-cyan",
    secondary:
      "bg-gradient-to-r from-violet-600 to-violet-500 text-white shadow-glow-violet hover:shadow-glow-violet",
    outline:
      "border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-glow-cyan",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const baseStyles =
    "relative inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-sm";

  const element = (
    <motion.div
      animate={{
        x: isHovering ? mousePosition.x : 0,
        y: isHovering ? mousePosition.y : 0,
      }}
      transition={{
        type: "spring",
        mass: 0.5,
        stiffness: 150,
        damping: 12,
      }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setMousePosition({ x: 0, y: 0 });
      }}
    >
      {/* Glow background effect */}
      <motion.div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
        animate={
          isHovering
            ? {
                boxShadow: [
                  "0 0 0 0 rgba(6, 217, 255, 0.3)",
                  "0 0 20px 10px rgba(6, 217, 255, 0.1)",
                ],
              }
            : {}
        }
        transition={{ duration: 0.6, repeat: Infinity }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.div>
  );

  if (href) {
    return (
      <a ref={buttonRef as React.Ref<HTMLAnchorElement>} href={href}>
        {element}
      </a>
    );
  }

  return (
    <button ref={buttonRef as React.Ref<HTMLButtonElement>} onClick={onClick}>
      {element}
    </button>
  );
};

interface GlowingBadgeProps {
  children: React.ReactNode;
  color?: "cyan" | "violet" | "emerald";
}

export const GlowingBadge: React.FC<GlowingBadgeProps> = ({
  children,
  color = "cyan",
}) => {
  const colorMap = {
    cyan: "border-cyan-400 text-cyan-400 shadow-glow-cyan",
    violet: "border-violet-400 text-violet-400 shadow-glow-violet",
    emerald: "border-emerald-400 text-emerald-400 shadow-glow-emerald",
  };

  return (
    <motion.div
      className={`inline-flex items-center px-3 py-1 rounded-full border ${colorMap[color]} text-sm font-medium backdrop-blur-sm`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      {children}
    </motion.div>
  );
};
