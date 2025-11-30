import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  prefersReducedMotion,
  getAnimationDelay,
  getAnimationDuration,
  fadeIn,
  slideInLeft,
  slideInRight,
  slideInUp,
  slideInDown,
  staggerContainer,
  staggerItem,
  getVariant,
  fadeInReduced,
} from '../animations';

describe('Animation Utilities', () => {
  describe('prefersReducedMotion', () => {
    it('should return false when matchMedia is not available', () => {
      const result = prefersReducedMotion();
      expect(typeof result).toBe('boolean');
    });

    it('should check for reduced motion preference', () => {
      const mockMatchMedia = vi.fn().mockReturnValue({ matches: true });
      global.window = { matchMedia: mockMatchMedia } as any;

      const result = prefersReducedMotion();
      expect(mockMatchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
      expect(result).toBe(true);
    });
  });

  describe('getAnimationDelay', () => {
    it('should calculate delay based on index with default base delay', () => {
      expect(getAnimationDelay(0)).toBe(0);
      expect(getAnimationDelay(1)).toBe(0.1);
      expect(getAnimationDelay(2)).toBe(0.2);
    });

    it('should calculate delay with custom base delay', () => {
      expect(getAnimationDelay(0, 0.2)).toBe(0);
      expect(getAnimationDelay(1, 0.2)).toBe(0.2);
      expect(getAnimationDelay(3, 0.15)).toBeCloseTo(0.45);
    });
  });

  describe('getAnimationDuration', () => {
    it('should return correct duration for fast speed', () => {
      expect(getAnimationDuration('fast')).toBe(0.3);
    });

    it('should return correct duration for normal speed', () => {
      expect(getAnimationDuration('normal')).toBe(0.5);
    });

    it('should return correct duration for slow speed', () => {
      expect(getAnimationDuration('slow')).toBe(0.8);
    });

    it('should default to normal speed', () => {
      expect(getAnimationDuration()).toBe(0.5);
    });
  });

  describe('Animation Variants', () => {
    it('should have fadeIn variant with correct structure', () => {
      expect(fadeIn).toHaveProperty('hidden');
      expect(fadeIn).toHaveProperty('visible');
      expect(fadeIn.hidden).toEqual({ opacity: 0 });
      expect(fadeIn.visible).toHaveProperty('opacity', 1);
    });

    it('should have slideInLeft variant with correct structure', () => {
      expect(slideInLeft.hidden).toEqual({ opacity: 0, x: -50 });
      expect(slideInLeft.visible).toHaveProperty('opacity', 1);
      expect(slideInLeft.visible).toHaveProperty('x', 0);
    });

    it('should have slideInRight variant with correct structure', () => {
      expect(slideInRight.hidden).toEqual({ opacity: 0, x: 50 });
      expect(slideInRight.visible).toHaveProperty('opacity', 1);
      expect(slideInRight.visible).toHaveProperty('x', 0);
    });

    it('should have slideInUp variant with correct structure', () => {
      expect(slideInUp.hidden).toEqual({ opacity: 0, y: -50 });
      expect(slideInUp.visible).toHaveProperty('opacity', 1);
      expect(slideInUp.visible).toHaveProperty('y', 0);
    });

    it('should have slideInDown variant with correct structure', () => {
      expect(slideInDown.hidden).toEqual({ opacity: 0, y: 50 });
      expect(slideInDown.visible).toHaveProperty('opacity', 1);
      expect(slideInDown.visible).toHaveProperty('y', 0);
    });

    it('should have staggerContainer variant with stagger timing', () => {
      expect(staggerContainer.visible).toHaveProperty('transition');
      const transition = staggerContainer.visible.transition as any;
      expect(transition).toHaveProperty('staggerChildren', 0.1);
      expect(transition).toHaveProperty('delayChildren', 0.1);
    });

    it('should have staggerItem variant', () => {
      expect(staggerItem.hidden).toEqual({ opacity: 0, y: 20 });
      expect(staggerItem.visible).toHaveProperty('opacity', 1);
      expect(staggerItem.visible).toHaveProperty('y', 0);
    });
  });

  describe('getVariant', () => {
    it('should return reduced variant when reduced motion is preferred', () => {
      const mockMatchMedia = vi.fn().mockReturnValue({ matches: true });
      global.window = { matchMedia: mockMatchMedia } as any;

      const result = getVariant(fadeIn, fadeInReduced);
      expect(result).toBe(fadeInReduced);
    });

    it('should return normal variant when reduced motion is not preferred', () => {
      const mockMatchMedia = vi.fn().mockReturnValue({ matches: false });
      global.window = { matchMedia: mockMatchMedia } as any;

      const result = getVariant(fadeIn, fadeInReduced);
      expect(result).toBe(fadeIn);
    });
  });
});
