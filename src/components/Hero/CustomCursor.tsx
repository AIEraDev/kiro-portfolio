import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { rafThrottle } from '../../utils/performance';

interface CustomCursorProps {
  color?: string;
  size?: number;
  trailLength?: number;
}

export const CustomCursor = ({
  color = '#6366f1',
  size = 20,
  trailLength = 5,
}: CustomCursorProps) => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');

  useEffect(() => {
    // Disable on touch devices
    if (isTouchDevice) return;

    // Use RAF throttling for optimal performance
    const handleMouseMove = rafThrottle((e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Update trail
      trailRef.current.unshift({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > trailLength) {
        trailRef.current.pop();
      }
    });

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.style.cursor = 'auto';
    };
  }, [isTouchDevice, trailLength]);

  // Don't render on touch devices
  if (isTouchDevice) return null;

  return (
    <>
      {/* Main cursor - Using transform for GPU acceleration */}
      <div
        className="fixed pointer-events-none z-50 transition-opacity duration-200 gpu-accelerated"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {/* Outer glow */}
        <div
          className="absolute rounded-full"
          style={{
            width: size * 2,
            height: size * 2,
            backgroundColor: color,
            opacity: 0.2,
            filter: 'blur(8px)',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Inner dot */}
        <div
          className="absolute rounded-full"
          style={{
            width: size / 2,
            height: size / 2,
            backgroundColor: color,
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>

      {/* Trail effect - Using transform for GPU acceleration */}
      {trailRef.current.map((point, index) => (
        <div
          key={index}
          className="fixed pointer-events-none z-40 rounded-full transition-opacity duration-100 gpu-accelerated"
          style={{
            width: size / 3,
            height: size / 3,
            backgroundColor: color,
            opacity: isVisible ? (1 - index / trailLength) * 0.5 : 0,
            transform: `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`,
          }}
        />
      ))}
    </>
  );
};
