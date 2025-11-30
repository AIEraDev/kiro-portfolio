# Hero Components

This directory contains the Hero section components for the portfolio website.

## Components

### Hero

The main Hero component that integrates all sub-components to create a full-screen hero section with particle effects, typing animation, and optional custom cursor.

**Props:**

- `name` (string): The portfolio owner's name
- `title` (string): The title text before the typing animation
- `subtitle` (string): The subtitle/description text
- `ctaText` (string): Call-to-action button text
- `ctaLink` (string): Anchor link for the CTA button (e.g., "#projects")
- `typingStrings` (string[], optional): Array of strings to cycle through in the typing animation
- `enableCustomCursor` (boolean, optional): Enable/disable custom cursor effect

**Example:**

```tsx
<Hero
  name="John Doe"
  title="I'm a"
  subtitle="Crafting beautiful digital experiences..."
  ctaText="View My Work"
  ctaLink="#projects"
  typingStrings={['Full Stack Developer', 'UI/UX Designer']}
  enableCustomCursor={false}
/>
```

### ParticleBackground

Canvas-based particle system with animated particles and connection lines.

**Features:**

- Particle movement with velocity
- Connection lines between nearby particles
- Mouse interaction (attract/repel)
- Responsive particle count (reduced on mobile)
- Theme-aware colors
- Performance optimized with requestAnimationFrame

**Props:**

- `config` (Partial<ParticleConfig>, optional): Custom particle configuration

### TypingAnimation

Character-by-character text reveal animation with blinking cursor.

**Features:**

- Types and deletes text in a loop
- Blinking cursor effect
- Configurable typing/deleting speeds
- Pause duration between strings

**Props:**

- `strings` (string[]): Array of strings to animate
- `typingSpeed` (number, optional): Milliseconds per character when typing (default: 100)
- `deletingSpeed` (number, optional): Milliseconds per character when deleting (default: 50)
- `pauseDuration` (number, optional): Milliseconds to pause after typing (default: 2000)
- `className` (string, optional): Additional CSS classes

### CustomCursor

Custom cursor with trail and glow effect.

**Features:**

- Custom cursor with glow effect
- Trail effect following cursor movement
- Automatically disabled on touch devices
- Hides default cursor

**Props:**

- `color` (string, optional): Cursor color (default: '#6366f1')
- `size` (number, optional): Cursor size in pixels (default: 20)
- `trailLength` (number, optional): Number of trail particles (default: 5)

## Performance Considerations

- Particle count is automatically reduced on mobile devices
- Custom cursor is disabled on touch devices
- All animations use requestAnimationFrame for optimal performance
- Canvas rendering is GPU-accelerated
- Component cleanup prevents memory leaks

## Accessibility

- Particle canvas has `aria-hidden="true"` to hide from screen readers
- Scroll indicator has proper `aria-label`
- All interactive elements are keyboard accessible
- Semantic HTML structure
