/**
 * Performance optimization utilities
 */

/**
 * Debounce function to limit how often a function can be called
 * Useful for scroll and resize event handlers
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function to ensure a function is called at most once per specified time period
 * Better for continuous events like scroll where you want regular updates
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Request animation frame wrapper for smooth animations
 * Ensures animations run at optimal frame rate
 */
export function rafThrottle<T extends (...args: any[]) => any>(
  func: T
): (...args: Parameters<T>) => void {
  let rafId: number | null = null;

  return function executedFunction(...args: Parameters<T>) {
    if (rafId !== null) {
      return;
    }

    rafId = requestAnimationFrame(() => {
      func(...args);
      rafId = null;
    });
  };
}

/**
 * Add will-change property to element for GPU acceleration
 * Should be used sparingly and removed after animation completes
 */
export function addWillChange(element: HTMLElement, properties: string[]): void {
  element.style.willChange = properties.join(', ');
}

/**
 * Remove will-change property after animation completes
 */
export function removeWillChange(element: HTMLElement): void {
  element.style.willChange = 'auto';
}

/**
 * Optimize element for animation by adding will-change temporarily
 * Automatically removes it after the animation duration
 */
export function optimizeForAnimation(
  element: HTMLElement,
  properties: string[],
  duration: number
): void {
  addWillChange(element, properties);

  setTimeout(() => {
    removeWillChange(element);
  }, duration);
}

/**
 * Check if device has reduced performance capabilities
 * Useful for disabling heavy animations on low-end devices
 */
export function isLowPerformanceDevice(): boolean {
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }

  // Check for low memory (if available)
  if ('deviceMemory' in navigator && (navigator as any).deviceMemory < 4) {
    return true;
  }

  // Check for slow connection
  if ('connection' in navigator) {
    const connection = (navigator as any).connection;
    if (
      connection &&
      (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g')
    ) {
      return true;
    }
  }

  return false;
}

/**
 * Preload an image for better performance
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Preload multiple images
 */
export function preloadImages(sources: string[]): Promise<void[]> {
  return Promise.all(sources.map(src => preloadImage(src)));
}

/**
 * Check if element is in viewport
 * Useful for lazy loading and animation triggers
 */
export function isInViewport(element: HTMLElement, offset = 0): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= -offset &&
    rect.left >= -offset &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) + offset
  );
}
