import { useEffect, useState } from 'react';
import { rafThrottle } from '../utils/performance';

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Use requestAnimationFrame throttling for optimal performance
    const handleScroll = rafThrottle(() => {
      setScrollY(window.scrollY);
    });

    // Set initial value
    setScrollY(window.scrollY);

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return scrollY;
};
