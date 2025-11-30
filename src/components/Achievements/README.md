# Achievements Component

## Overview

The Achievements section displays animated counters showcasing key metrics and milestones. The counters animate from 0 to their target values when the section scrolls into view, using a smooth easing function for visual appeal.

## Components

### Counter

An animated counter component that counts from a start value to an end value with smooth easing.

**Props:**

- `end` (number, required): Target value to count to
- `duration` (number, optional): Animation duration in milliseconds (default: 2000)
- `suffix` (string, optional): Suffix to append to the number (e.g., "+", "K", "%")
- `start` (number, optional): Starting value (default: 0)

**Features:**

- Uses `requestAnimationFrame` for smooth 60fps animation
- Implements easeOutExpo easing function for natural deceleration
- Gradient text styling for visual impact
- Automatically cleans up animation on unmount

**Example:**

```tsx
<Counter end={50} suffix="+" duration={2000} />
```

### Achievements

Main component that displays a grid of achievement metrics with animated counters.

**Features:**

- Displays 3-4 achievement metrics with icons and labels
- Uses `useScrollAnimation` hook to trigger animations on scroll
- Triggers animation only once per page load (triggerOnce: true)
- Responsive grid layout (1 column mobile, 2 columns tablet, 4 columns desktop)
- Staggered animation for visual flow
- Hover effects with shadow and gradient overlay
- Icon animations on hover

**Data Structure:**

```typescript
interface Achievement {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}
```

**Default Achievements:**

1. Projects Completed: 50+
2. Years of Experience: 5+
3. Happy Clients: 30+
4. Code Commits: 1000+

## Styling

- Gradient backgrounds and text
- Glassmorphism-inspired cards with shadows
- Smooth hover transitions
- Dark mode support
- Responsive typography

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Keyboard accessible
- Screen reader friendly labels
- Respects reduced motion preferences (via Framer Motion)

## Usage

```tsx
import { Achievements } from './components/Achievements';

function App() {
  return (
    <main>
      <Achievements />
    </main>
  );
}
```

## Requirements Satisfied

- ✅ 15.1: Trigger counter animations on scroll into view
- ✅ 15.2: Count up from 0 to target with easing
- ✅ 15.3: Display 3-4 metrics with context
- ✅ 15.4: Support optional suffix
- ✅ 15.5: Trigger animation only once per page load
- ✅ 15.6: Include icons for each metric
- ✅ 9.1: Responsive grid layout
- ✅ 9.3: Optimized for all screen sizes
