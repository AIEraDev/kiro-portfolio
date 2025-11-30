import { useState, useEffect } from 'react';

interface UsePageLoadOptions {
  minLoadTime?: number; // Minimum time to show loader (prevents flash)
  preloadImages?: string[];
}

export const usePageLoad = ({ minLoadTime = 500, preloadImages = [] }: UsePageLoadOptions = {}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const startTime = Date.now();

    const loadResources = async () => {
      try {
        // Wait for DOM to be ready
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            window.addEventListener('load', resolve, { once: true });
          });
        }

        // Preload images if specified
        if (preloadImages.length > 0) {
          await Promise.all(
            preloadImages.map(
              src =>
                new Promise((resolve, reject) => {
                  const img = new Image();
                  img.onload = resolve;
                  img.onerror = reject;
                  img.src = src;
                })
            )
          );
        }

        // Ensure minimum load time to prevent flash
        const elapsedTime = Date.now() - startTime;
        if (elapsedTime < minLoadTime) {
          await new Promise(resolve => setTimeout(resolve, minLoadTime - elapsedTime));
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error loading resources:', error);
        // Still hide loader even if some resources fail
        setIsLoading(false);
      }
    };

    loadResources();
  }, [minLoadTime, preloadImages]);

  return { isLoading };
};
