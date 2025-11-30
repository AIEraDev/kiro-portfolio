import { useState, useEffect, useRef } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  priority?: boolean;
}

export const OptimizedImage = ({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
  sizes,
  priority = false,
}: OptimizedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string>('');
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // For priority images, load immediately
    if (priority) {
      setCurrentSrc(src);
      return;
    }

    // For lazy images, use Intersection Observer
    if (!imgRef.current || loading === 'eager') {
      setCurrentSrc(src);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setCurrentSrc(src);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
      }
    );

    observer.observe(imgRef.current);

    return () => {
      observer.disconnect();
    };
  }, [src, loading, priority]);

  // Generate WebP source with fallback
  const getWebPSrc = (originalSrc: string) => {
    // If it's already a WebP or external URL, return as is
    if (originalSrc.endsWith('.webp') || originalSrc.startsWith('http')) {
      return originalSrc;
    }
    // For local images, assume WebP version exists
    return originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  };

  // Generate srcset for responsive images
  const generateSrcSet = (baseSrc: string) => {
    if (!baseSrc || baseSrc.startsWith('http')) {
      // For external URLs, return as is
      return undefined;
    }

    // Generate multiple sizes for responsive images
    const widths = [640, 768, 1024, 1280, 1920];
    const extension = baseSrc.split('.').pop();
    const baseWithoutExt = baseSrc.replace(/\.[^/.]+$/, '');

    return widths.map(w => `${baseWithoutExt}-${w}w.${extension} ${w}w`).join(', ');
  };

  const webpSrc = getWebPSrc(currentSrc);
  const srcSet = generateSrcSet(currentSrc);

  return (
    <picture>
      {/* WebP source with srcset for modern browsers */}
      {currentSrc && webpSrc !== currentSrc && (
        <source type="image/webp" srcSet={srcSet || webpSrc} sizes={sizes} />
      )}

      {/* Fallback image */}
      <img
        ref={imgRef}
        src={
          currentSrc ||
          'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E'
        }
        alt={alt}
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        width={width}
        height={height}
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        srcSet={srcSet}
        sizes={sizes}
      />

      {/* Loading placeholder */}
      {!isLoaded && currentSrc && (
        <div
          className={`absolute inset-0 bg-surface animate-pulse ${className}`}
          aria-hidden="true"
        />
      )}
    </picture>
  );
};
