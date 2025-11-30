# Navigation Components

This directory contains the navigation components for the portfolio website.

## Components

### Navbar.tsx

The main navigation bar component with the following features:

- **Fixed/Sticky positioning** - Stays at the top of the viewport
- **Scroll detection** - Changes style after scrolling past threshold (100px)
- **Active section highlighting** - Uses Intersection Observer to detect which section is in view
- **Smooth scroll behavior** - Animated scrolling to sections on link clicks
- **Theme toggle integration** - Includes the ThemeToggle component
- **Responsive design** - Desktop navigation links + mobile menu button
- **Animated hamburger icon** - Transforms from hamburger to X when menu is open
- **Accessibility** - Full keyboard navigation, ARIA labels, focus indicators

### MobileMenu.tsx

The mobile menu overlay component with the following features:

- **Full-screen overlay** - Slides in from the right
- **Backdrop blur effect** - Blurred background when menu is open
- **Staggered animations** - Menu items animate in with delays
- **Touch-friendly targets** - Minimum 44x44px tap targets
- **Close on link click** - Automatically closes when navigating
- **Outside click detection** - Closes when clicking the backdrop
- **Escape key support** - Closes with Escape key
- **Focus trap** - Keeps keyboard focus within the menu
- **Accessibility** - ARIA labels, keyboard navigation, screen reader support

## Custom Hooks

### useScrollPosition.ts

Tracks the current scroll position of the window.

**Returns:**

- `scrollY: number` - Current vertical scroll position

### useActiveSection.ts

Detects which section is currently in view using Intersection Observer.

**Parameters:**

- `sectionIds: string[]` - Array of section IDs to observe

**Returns:**

- `activeSection: string` - ID of the currently active section

## Usage

```tsx
import { Navbar } from './components/Navigation';

function App() {
  return (
    <>
      <Navbar />

      <section id="hero">Hero Content</section>
      <section id="about">About Content</section>
      <section id="projects">Projects Content</section>
      <section id="skills">Skills Content</section>
      <section id="contact">Contact Content</section>
    </>
  );
}
```

## Configuration

Navigation links are configured in `src/utils/constants.ts`:

```typescript
export const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const NAVBAR_HEIGHT = 80;
export const NAVBAR_SCROLL_THRESHOLD = 100;
```

## Accessibility Features

### Keyboard Navigation

- **Tab** - Navigate through links
- **Shift + Tab** - Navigate backwards
- **Enter/Space** - Activate links
- **Escape** - Close mobile menu

### Screen Reader Support

- Semantic HTML elements (`<nav>`, `<button>`, `<a>`)
- ARIA labels for navigation and buttons
- ARIA attributes for menu state (`aria-expanded`, `aria-controls`)
- Active section marked with `aria-current="page"`

### Focus Management

- Visible focus indicators on all interactive elements
- Focus trap in mobile menu
- Focus returns to trigger button when menu closes
- Logical tab order

### Touch Accessibility

- Minimum 44x44px touch targets
- Touch-friendly spacing
- Swipe-friendly interactions

## Animations

### Navbar

- Slides down from top on page load
- Smooth background/shadow transition on scroll
- Hover effects on links with scale animation
- Active link highlighting with background color

### Mobile Menu

- Backdrop fades in
- Menu panel slides in from right
- Menu items stagger in with delays
- Smooth close animations
- Hamburger icon morphs to X

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires Intersection Observer API support
- Graceful degradation for older browsers

## Performance

- Uses Intersection Observer for efficient scroll detection
- Passive scroll event listeners
- Optimized animations with Framer Motion
- Minimal re-renders with proper React optimization
