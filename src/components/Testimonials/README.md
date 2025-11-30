# Testimonials Component

## Overview

The Testimonials component displays client and colleague testimonials in an interactive carousel format with smooth animations and multiple navigation options.

## Features

### TestimonialCard Component

- **Glassmorphism Styling**: Modern card design with backdrop blur and transparency
- **Quote Icon**: Decorative quotation mark for visual interest
- **Rating Display**: Optional 5-star rating system with filled/unfilled stars
- **Avatar Support**: Displays user avatar or generates initial-based fallback
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Proper ARIA labels for ratings and images

### Testimonials Carousel Component

- **Auto-rotation**: Automatically cycles through testimonials every 6 seconds
- **Pause on Hover**: Auto-rotation pauses when user hovers over the carousel
- **Navigation Arrows**: Left/right buttons for manual navigation
- **Pagination Dots**: Visual indicators showing current position and total count
- **Swipe Gestures**: Touch-friendly swipe support for mobile devices
- **Smooth Transitions**: Framer Motion animations for slide transitions
- **Scroll Animation**: Fade-in effect when scrolling into view
- **Keyboard Accessible**: Navigation buttons are keyboard-focusable

## Usage

```tsx
import { Testimonials } from './components/Testimonials';

function App() {
  return (
    <div>
      <Testimonials />
    </div>
  );
}
```

## Data Structure

Testimonials are defined in `src/data/testimonials.ts`:

```typescript
interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number; // 0-5
}
```

## Customization

### Auto-rotation Interval

Modify the `autoPlayInterval` constant in `Testimonials.tsx` (default: 6000ms).

### Swipe Sensitivity

Adjust the `minSwipeDistance` constant (default: 50px).

### Animation Duration

Modify the transition duration in the AnimatePresence component (default: 0.5s).

## Accessibility

- ARIA labels for navigation buttons
- ARIA current state for active pagination dot
- Keyboard navigation support
- Screen reader-friendly rating display
- Proper focus indicators

## Requirements Satisfied

- ✅ 14.1: Carousel with at least 3 testimonial cards
- ✅ 14.2: Auto-rotation every 5-7 seconds
- ✅ 14.3: Pause auto-rotation on hover
- ✅ 14.4: Navigation arrows for manual control
- ✅ 14.5: Smooth slide transitions using Framer Motion
- ✅ 14.6: Display name, role, company, and optional rating
- ✅ 14.7: Support swipe gestures on mobile devices
- ✅ 8.1: Scroll-triggered fade-in animation
