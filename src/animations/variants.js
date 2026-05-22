// Cinematic Spring Configurations
export const springs = {
  bouncy: { type: 'spring', stiffness: 400, damping: 25 },
  fluid: { type: 'spring', stiffness: 300, damping: 30, mass: 0.8 },
  snappy: { type: 'spring', stiffness: 500, damping: 30 },
  slow: { type: 'spring', stiffness: 100, damping: 20 },
};

// Custom easings
export const easings = {
  cinematic: [0.16, 1, 0.3, 1], // Very snappy start, smooth tail
};

export const pageTransition = {
  initial: { opacity: 0, y: 20, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -20, filter: 'blur(10px)' },
  transition: { duration: 0.6, ease: easings.cinematic },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5, ease: easings.cinematic },
};

export const fadeInUp = {
  initial: { opacity: 0, y: 40, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.6, ease: easings.cinematic },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -40, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.6, ease: easings.cinematic },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.85 },
  animate: { opacity: 1, scale: 1 },
  transition: springs.fluid,
};

export const slideInLeft = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition: springs.fluid,
};

export const slideInRight = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition: springs.fluid,
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: springs.fluid,
};

export const sidebarVariants = {
  expanded: { width: 260 },
  collapsed: { width: 72 },
  transition: springs.fluid,
};

export const modalOverlay = {
  initial: { opacity: 0, backdropFilter: 'blur(0px)' },
  animate: { opacity: 1, backdropFilter: 'blur(8px)' },
  exit: { opacity: 0, backdropFilter: 'blur(0px)' },
  transition: { duration: 0.3, ease: 'easeOut' },
};

export const modalContent = {
  initial: { opacity: 0, scale: 0.9, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9, y: 20 },
  transition: springs.fluid,
};

export const hoverScale = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.96 },
  transition: springs.bouncy,
};

export const cardHover = {
  whileHover: {
    y: -4,
    scale: 1.01,
    boxShadow: '0 10px 40px rgba(34, 197, 94, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  transition: springs.fluid,
};
