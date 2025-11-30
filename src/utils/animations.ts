import type { Variants } from 'framer-motion';

// Check if user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Utility function to get animation delay
export const getAnimationDelay = (index: number, baseDelay = 0.1): number => {
  return index * baseDelay;
};

// Utility function to get animation duration
export const getAnimationDuration = (speed: 'fast' | 'normal' | 'slow' = 'normal'): number => {
  const durations = {
    fast: 0.3,
    normal: 0.5,
    slow: 0.8,
  };
  return durations[speed];
};

// Fade in animation variant
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Alias for fadeIn (commonly used name)
export const fadeInVariants = fadeIn;

// Fade in with reduced motion
export const fadeInReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Slide in from left with reduced motion
export const slideInLeftReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Slide in from right with reduced motion
export const slideInRightReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Slide in from top
export const slideInUp: Variants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Slide in from top with reduced motion
export const slideInUpReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Slide in from bottom
export const slideInDown: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Slide in from bottom with reduced motion
export const slideInDownReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Stagger container variant
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Stagger container with reduced motion
export const staggerContainerReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.01,
      delayChildren: 0,
    },
  },
};

// Stagger item variant (to be used with staggerContainer)
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: getAnimationDuration('normal'),
      ease: 'easeOut',
    },
  },
};

// Stagger item with reduced motion
export const staggerItemReduced: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.01,
    },
  },
};

// Helper function to get the appropriate variant based on reduced motion preference
export const getVariant = (normalVariant: Variants, reducedVariant: Variants): Variants => {
  return prefersReducedMotion() ? reducedVariant : normalVariant;
};

// Convenience exports that automatically handle reduced motion
export const fadeInAuto = (): Variants => getVariant(fadeIn, fadeInReduced);
export const slideInLeftAuto = (): Variants => getVariant(slideInLeft, slideInLeftReduced);
export const slideInRightAuto = (): Variants => getVariant(slideInRight, slideInRightReduced);
export const slideInUpAuto = (): Variants => getVariant(slideInUp, slideInUpReduced);
export const slideInDownAuto = (): Variants => getVariant(slideInDown, slideInDownReduced);
export const staggerContainerAuto = (): Variants =>
  getVariant(staggerContainer, staggerContainerReduced);
export const staggerItemAuto = (): Variants => getVariant(staggerItem, staggerItemReduced);
