// Design pattern utilities for consistent styling across components

export const designPatterns = {
  // Card variants
  cards: {
    glass:
      'glass backdrop-blur-lg bg-white/10 dark:bg-slate-800/50 border border-white/20 dark:border-white/10',
    glassStrong:
      'glass-strong backdrop-blur-xl bg-white/15 dark:bg-slate-800/70 border border-white/30 dark:border-white/15',
    elevated: 'card-elevated bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl',
    neumorphic: 'neumorphic bg-slate-50 dark:bg-slate-900',
    frosted: 'frosted backdrop-blur-3xl bg-white/5 dark:bg-black/20 border border-white/10',
  },

  // Button variants
  buttons: {
    primary:
      'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1',
    secondary:
      'glass backdrop-blur-lg border border-white/20 hover:border-white/40 text-slate-900 dark:text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-1',
    gradient:
      'gradient-animated text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300',
    glow: 'bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl glow-primary hover-glow transition-all duration-300',
    magnetic:
      'magnetic bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-200',
  },

  // Text variants
  text: {
    gradient: 'gradient-text font-bold',
    gradientAnimated: 'gradient-text-animated font-bold',
    glow: 'text-indigo-500 dark:text-indigo-400 drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]',
    primary: 'text-slate-900 dark:text-white',
    secondary: 'text-slate-600 dark:text-slate-300',
    muted: 'text-slate-500 dark:text-slate-400',
  },

  // Background variants
  backgrounds: {
    mesh: 'mesh-gradient',
    gradientPrimary: 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500',
    gradientSecondary: 'bg-gradient-to-br from-orange-400 via-red-500 to-pink-500',
    gradientCool: 'bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600',
    gradientWarm: 'bg-gradient-to-br from-orange-400 via-amber-500 to-yellow-400',
    holographic: 'holographic',
    animated: 'gradient-animated',
  },

  // Border variants
  borders: {
    gradient: 'border-gradient',
    glow: 'border-2 border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.3)]',
    subtle: 'border border-slate-200 dark:border-slate-700',
    none: 'border-0',
  },

  // Shadow variants
  shadows: {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl',
    glow: 'shadow-[0_0_30px_rgba(99,102,241,0.5)]',
    glowStrong: 'shadow-[0_0_50px_rgba(99,102,241,0.8)]',
    colored: 'shadow-[0_10px_40px_rgba(99,102,241,0.3)]',
  },

  // Animation variants
  animations: {
    float: 'animate-float',
    pulseGlow: 'animate-pulse-glow',
    shimmer: 'animate-shimmer',
    fadeIn: 'animate-fade-in',
    slideUp: 'animate-slide-up',
    scaleIn: 'animate-scale-in',
  },

  // Interactive effects
  interactions: {
    hover3d: 'transform-3d rotate-y-hover',
    spotlight: 'spotlight',
    ripple: 'ripple',
    magnetic: 'magnetic',
    hoverLift: 'transition-transform duration-300 hover:-translate-y-2',
    hoverScale: 'transition-transform duration-300 hover:scale-105',
    hoverGlow: 'hover-glow',
  },

  // Layout utilities
  layouts: {
    container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
    section: 'py-16 md:py-24 lg:py-32',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8',
    flex: 'flex items-center justify-center',
    flexBetween: 'flex items-center justify-between',
  },
};

// Helper function to combine design patterns
export const combinePatterns = (...patterns: string[]): string => {
  return patterns.filter(Boolean).join(' ');
};

// Helper function to get responsive pattern
export const getResponsivePattern = (mobile: string, tablet?: string, desktop?: string): string => {
  const patterns = [mobile];
  if (tablet) patterns.push(`md:${tablet}`);
  if (desktop) patterns.push(`lg:${desktop}`);
  return patterns.join(' ');
};

// Preset combinations for common use cases
export const presets = {
  heroCard: combinePatterns(
    designPatterns.cards.glassStrong,
    designPatterns.shadows.colored,
    designPatterns.interactions.hoverLift,
    'rounded-2xl p-8'
  ),

  projectCard: combinePatterns(
    designPatterns.cards.elevated,
    designPatterns.interactions.hover3d,
    designPatterns.interactions.spotlight,
    'rounded-xl overflow-hidden'
  ),

  skillCard: combinePatterns(
    designPatterns.cards.neumorphic,
    designPatterns.interactions.hoverScale,
    'rounded-2xl p-6'
  ),

  ctaButton: combinePatterns(
    designPatterns.buttons.glow,
    designPatterns.interactions.ripple,
    'transform active:scale-95'
  ),

  sectionTitle: combinePatterns(
    designPatterns.text.gradientAnimated,
    'text-4xl md:text-5xl lg:text-6xl font-bold mb-4'
  ),

  backgroundSection: combinePatterns(designPatterns.backgrounds.mesh, 'relative overflow-hidden'),
};
