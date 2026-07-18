// Motion configuration presets
export const motion = {
  // Container animations
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  },

  // Item animations for staggered reveals
  item: {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },

  // Parallax scroll effect
  parallax: (y: number) => ({
    y,
    transition: {
      type: "spring",
      mass: 3,
      stiffness: 400,
      damping: 50,
    },
  }),

  // Magnetic button hover
  magnetic: {
    whileHover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 },
    },
    whileTap: { scale: 0.98 },
  },

  // Card hover effects
  card: {
    rest: { y: 0, boxShadow: "0 10px 40px rgba(0,0,0,0.1)" },
    hover: {
      y: -5,
      boxShadow: "0 20px 80px rgba(6, 217, 255, 0.2)",
      transition: { duration: 0.3, type: "spring", stiffness: 300 },
    },
  },

  // Glow animation
  glow: {
    initial: { opacity: 0.5 },
    animate: {
      opacity: 1,
      transition: { duration: 2, repeat: Infinity, repeatType: "reverse" },
    },
  },

  // Scale animations
  scaleIn: {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  },

  // Float animation
  float: {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  },
};

// Responsive breakpoints for Framer Motion
export const breakpoints = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1440,
};

// Easing presets
export const easing = {
  smooth: [0.25, 0.46, 0.45, 0.94],
  bounce: [0.68, -0.55, 0.265, 1.55],
  snappy: [0.175, 0.885, 0.32, 1.275],
};
