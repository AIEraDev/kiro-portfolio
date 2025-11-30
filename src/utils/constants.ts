// Animation timing constants
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

// Easing functions
export const EASING = {
  EASE_OUT: 'cubic-bezier(0.4, 0, 0.2, 1)',
  EASE_IN_OUT: 'cubic-bezier(0.4, 0, 0.6, 1)',
  SPRING: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Particle configuration
export const PARTICLE_CONFIG = {
  COUNT: 100,
  COUNT_MOBILE: 50,
  SIZE: 2,
  SPEED: 0.5,
  CONNECT_DISTANCE: 150,
  MOUSE_RADIUS: 200,
} as const;

// Theme
export const THEME_STORAGE_KEY = 'portfolio-theme';

// Navigation
export const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const NAVBAR_HEIGHT = 80;
export const NAVBAR_SCROLL_THRESHOLD = 100;
