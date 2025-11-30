# About Section

This directory contains the About section components for the portfolio website.

## Components

### AnimatedText

A reusable component that provides scroll-triggered animations for text content.

**Features:**

- Fade-in and slide-in animation variants
- Staggered animation support for multiple text elements
- Uses `useScrollAnimation` hook to trigger animations on scroll
- Respects user's reduced motion preferences
- Supports custom delay timing

**Props:**

- `children`: React nodes to animate
- `variant`: Animation type ('fade' | 'slide')
- `stagger`: Enable staggered animation for child elements
- `className`: Additional CSS classes
- `delay`: Animation delay in seconds

**Usage:**

```tsx
<AnimatedText variant="slide" stagger delay={0.2}>
  <p>First paragraph</p>
  <p>Second paragraph</p>
</AnimatedText>
```

### About

The main About section component that displays profile information and introduction text.

**Features:**

- Full-screen section with gradient background
- Profile image with hover effects (scale, border glow)
- Animated text content using AnimatedText component
- Responsive layout (stacks on mobile, side-by-side on desktop)
- Semantic HTML with proper heading hierarchy
- ARIA labels for screen reader accessibility
- 200-300 word introduction text

**Accessibility:**

- Uses semantic `<section>` element with `id="about"`
- Proper heading hierarchy with `<h2>` and `id` for ARIA
- ARIA label on profile image container
- Lazy loading for images
- Keyboard accessible
- Respects reduced motion preferences

**Responsive Behavior:**

- Mobile (< 1024px): Single column, centered image
- Desktop (≥ 1024px): Two columns, image on left, text on right

## Requirements Satisfied

- **2.1**: Scroll-triggered animated text reveals with fade-in/slide-in effects
- **2.2**: Brief introduction text (200-300 words)
- **2.3**: Profile image with hover effects
- **2.4**: Staggered animation timing for visual interest
- **2.5**: Screen reader accessibility
- **9.1**: Responsive layout (stack on mobile)
- **11.1**: Semantic HTML
- **11.8**: Proper heading hierarchy

## Styling

The component uses:

- CSS custom properties for theming (light/dark mode support)
- Tailwind CSS utility classes for layout and spacing
- Framer Motion for animations
- CSS transitions for hover effects

## Animation Details

1. **Section Title**: Slides in from top with 0s delay
2. **Profile Image**: Slides in from top with 0.2s delay
3. **Text Content**: Fades in with staggered animation (0.3s delay)
4. **Image Hover**: Scales to 1.05 and increases glow effect

## Future Enhancements

- Add social media links
- Include downloadable resume/CV button
- Add more interactive elements
- Support for multiple profile images (carousel)
