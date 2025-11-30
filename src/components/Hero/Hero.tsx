import { lazy, Suspense } from 'react';
import { TypingAnimation } from './TypingAnimation';
import { CustomCursor } from './CustomCursor';
import Button from '../UI/Button';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Lazy load ParticleBackground for better initial load performance
const ParticleBackground = lazy(() =>
  import('./ParticleBackground').then(module => ({ default: module.ParticleBackground }))
);

interface HeroProps {
  name: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  typingStrings?: string[];
  enableCustomCursor?: boolean;
}

export const Hero = ({
  name,
  title,
  subtitle,
  ctaText,
  ctaLink,
  typingStrings = ['Full Stack Developer', 'UI/UX Designer', 'Creative Thinker'],
  enableCustomCursor = false,
}: HeroProps) => {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const handleCtaClick = () => {
    const element = document.querySelector(ctaLink);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollIndicatorClick = () => {
    const nextSection = document.querySelector('#about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Particle Background - Disable if reduced motion is preferred */}
      {!prefersReducedMotion && (
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      )}

      {/* Custom Cursor (optional) - Disable if reduced motion is preferred */}
      {enableCustomCursor && !prefersReducedMotion && (
        <CustomCursor color={isDark ? '#818cf8' : '#6366f1'} />
      )}

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Name - Responsive typography */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-5 md:mb-6 leading-tight"
            style={{ color: 'var(--color-text)' }}
          >
            {name}
          </h1>

          {/* Title with Typing Animation - Responsive sizing */}
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold mb-6 sm:mb-7 md:mb-8 min-h-[2.5rem] sm:min-h-[3rem] md:min-h-[4rem]">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {title}{' '}
            </span>
            <TypingAnimation
              strings={typingStrings}
              typingSpeed={100}
              deletingSpeed={50}
              pauseDuration={2000}
              className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            />
          </div>

          {/* Subtitle - Responsive sizing and spacing */}
          <p
            className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4 sm:px-0 leading-relaxed"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {subtitle}
          </p>

          {/* CTA Button - Touch-friendly */}
          <Button
            variant="primary"
            size="lg"
            onClick={handleCtaClick}
            className="shadow-lg hover:shadow-xl transition-shadow duration-300 touch-feedback"
          >
            {ctaText}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator - Touch-friendly */}
      <button
        onClick={handleScrollIndicatorClick}
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer animate-bounce touch-target p-2 rounded-full hover:bg-surface/20 transition-colors touch-feedback"
        aria-label="Scroll to next section"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>
    </section>
  );
};
