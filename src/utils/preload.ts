/**
 * Preload utilities for critical assets
 */

/**
 * Preload a font file
 */
export function preloadFont(fontUrl: string): void {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'font';
  link.type = 'font/woff2';
  link.href = fontUrl;
  link.crossOrigin = 'anonymous';
  document.head.appendChild(link);
}

/**
 * Preload an image
 */
export function preloadImage(imageUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = imageUrl;
  });
}

/**
 * Preload multiple images
 */
export function preloadImages(imageUrls: string[]): Promise<void[]> {
  return Promise.all(imageUrls.map(url => preloadImage(url)));
}

/**
 * Preload a CSS file
 */
export function preloadCSS(cssUrl: string): void {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'style';
  link.href = cssUrl;
  document.head.appendChild(link);
}

/**
 * Preload a JavaScript module
 */
export function preloadScript(scriptUrl: string): void {
  const link = document.createElement('link');
  link.rel = 'modulepreload';
  link.href = scriptUrl;
  document.head.appendChild(link);
}

/**
 * Prefetch a resource for future navigation
 */
export function prefetchResource(url: string): void {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = url;
  document.head.appendChild(link);
}

/**
 * DNS prefetch for external domains
 */
export function dnsPrefetch(domain: string): void {
  const link = document.createElement('link');
  link.rel = 'dns-prefetch';
  link.href = domain;
  document.head.appendChild(link);
}

/**
 * Preconnect to external domains
 */
export function preconnect(domain: string, crossOrigin = false): void {
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = domain;
  if (crossOrigin) {
    link.crossOrigin = 'anonymous';
  }
  document.head.appendChild(link);
}

/**
 * Initialize critical resource preloading
 */
export function initPreloading(): void {
  // Preconnect to external domains used in the app
  preconnect('https://images.unsplash.com');
  preconnect('https://fonts.googleapis.com');
  preconnect('https://fonts.gstatic.com', true);

  // DNS prefetch for other external resources
  dnsPrefetch('https://cdn.emailjs.com');
}
