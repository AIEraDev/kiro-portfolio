import { useEffect, useRef } from 'react';
import { optimizeForAnimation, isLowPerformanceDevice } from '../utils/performance';

interface UseOptimizedAnimationOptions {
  properties?: string[];
  duration?: number;
  disabled?: boolean;
}

/**
 * Hook to optimize elements for animation by adding will-change temporarily
 * Automatically removes it after animation completes to avoid performance issues
 */
export const useOptimizedAnimation = ({
  properties = ['transform', 'opacity'],
  duration = 500,
  disabled = false,
}: UseOptimizedAnimationOptions = {}) => {
  const elementRef = useRef<HTMLElement>(null);
  const isLowPerf = isLowPerformanceDevice();

  useEffect(() => {
    if (disabled || isLowPerf || !elementRef.current) {
      return;
    }

    const element = elementRef.current;

    // Add will-change before animation
    optimizeForAnimation(element, properties, duration);

    return () => {
      // Cleanup: ensure will-change is removed
      if (element) {
        element.style.willChange = 'auto';
      }
    };
  }, [properties, duration, disabled, isLowPerf]);

  return { ref: elementRef, isLowPerformance: isLowPerf };
};
