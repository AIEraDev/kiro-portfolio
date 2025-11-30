# Skills Component

## Overview

The Skills section displays technical skills organized by category with animated circular progress indicators. Each skill shows a percentage level with smooth animations triggered on scroll.

## Components

### Skills

Main container component that organizes skills by category.

**Features:**

- Category grouping with visual headers and icons
- Responsive grid layout (2 columns mobile, 3-4 desktop)
- Scroll-triggered animations with stagger effect
- Visual dividers between categories
- Maintains animation state (no reset on scroll)

**Props:** None (uses data from `src/data/skills.ts`)

### SkillCircle

Individual skill display with SVG circular progress indicator.

**Props:**

- `skill: Skill` - Skill object with name, level, category, and icon
- `delay?: number` - Animation delay for stagger effect

**Features:**

- SVG circular progress from 0% to target percentage
- Animated stroke-dashoffset calculation
- Gradient stroke color
- Icon display with rotation on hover
- Glow effect on hover
- Percentage display in center

## Data Structure

Skills are defined in `src/data/skills.ts`:

```typescript
interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
  icon?: string;
}
```

## Animations

- **Fade in**: Section header fades in on scroll
- **Stagger**: Categories and skills animate with staggered delays
- **Progress**: Circular progress animates from 0% to target over 1.5s
- **Hover**: Scale up, icon rotation, and glow effect
- **Trigger once**: Animations maintain final state without resetting

## Styling

- Uses Tailwind CSS for responsive layout
- Gradient backgrounds and text
- Dark mode support
- Glassmorphism-inspired visual effects

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Color contrast compliant
- Keyboard accessible (hover effects work with focus)

## Performance

- Uses Intersection Observer for efficient scroll detection
- Framer Motion for GPU-accelerated animations
- Minimal re-renders with proper memoization
