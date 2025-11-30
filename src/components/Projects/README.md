# Projects Component

A comprehensive projects gallery with filtering, animations, and modal details view.

## Components

### Projects (Main Component)

The main container component that orchestrates the projects gallery.

**Features:**

- Responsive CSS Grid layout (1/2/3 columns)
- Category filtering with smooth transitions
- Scroll-triggered fade-in animations
- Staggered animation for project cards
- Empty state handling
- Integration with all sub-components

**Props:** None (uses data from `src/data/projects.ts`)

### ProjectCard

Individual project card with hover effects and interactions.

**Features:**

- Image with lazy loading (`loading="lazy"`)
- Hover effects: image scale (1.1x), overlay fade-in, content slide-up
- Enhanced shadow on hover for depth
- Tech tags display (shows first 3, with +N indicator)
- Keyboard accessible (Enter/Space to open)
- Touch-friendly interactions
- ARIA labels for accessibility

**Props:**

- `project: Project` - Project data object
- `onClick: (project: Project) => void` - Handler for card click

### ProjectModal

Full-featured modal for displaying project details.

**Features:**

- Backdrop blur and dim effect
- Smooth open/close animations with Framer Motion
- Image carousel with navigation (ready for multiple images)
- Swipe gestures on mobile for image navigation
- Escape key to close
- Focus trap within modal
- Returns focus to trigger element on close
- Close button with animation
- Project details: title, description, tech stack, links
- Demo and GitHub links (when available)
- Fully keyboard accessible

**Props:**

- `project: Project | null` - Project to display (null when closed)
- `isOpen: boolean` - Modal open state
- `onClose: () => void` - Handler for closing modal

### ProjectFilter

Category filter with animated pill buttons.

**Features:**

- Horizontal pill button layout
- "All" option to show all projects
- Active state with different styling
- Animated background transition (layoutId)
- Hover and tap animations
- Keyboard accessible with ARIA attributes

**Props:**

- `categories: string[]` - Array of category names
- `activeCategory: string` - Currently active category
- `onFilterChange: (category: string) => void` - Handler for filter changes

## Data Structure

Projects are defined in `src/data/projects.ts`:

```typescript
interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
```

## Sample Projects

The implementation includes 8 sample projects across different categories:

- Web Development (5 projects)
- Mobile (2 projects)
- Design (2 projects)

## Animations

### Scroll Animations

- Section fades in when scrolled into view
- Staggered animation for project cards (0.1s delay between each)
- Uses `useScrollAnimation` hook with Intersection Observer

### Filter Animations

- Smooth fade out/in when filtering
- Layout animations for rearranging cards
- AnimatePresence with "popLayout" mode for smooth transitions

### Hover Effects

- Card lifts up (-8px) on hover
- Image scales to 1.1x
- Overlay fades in with gradient
- Content slides up from bottom
- Shadow increases for depth effect
- Tech tags animate in with stagger

### Modal Animations

- Backdrop fades in (300ms)
- Modal scales up and fades in (0.95 → 1.0)
- Image carousel with fade transitions
- Smooth close animation

## Accessibility

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Tab order follows logical flow
- Enter/Space activates project cards
- Escape closes modal
- Focus trap within modal
- Visible focus indicators

### ARIA Attributes

- `role="button"` on project cards
- `aria-label` for descriptive labels
- `aria-pressed` for filter buttons
- `role="dialog"` and `aria-modal` for modal
- `aria-labelledby` for modal title

### Screen Readers

- Descriptive alt text for images
- Semantic HTML structure
- Proper heading hierarchy

## Responsive Design

### Breakpoints

- Mobile (< 768px): 1 column
- Tablet (768px - 1024px): 2 columns
- Desktop (> 1024px): 3 columns

### Mobile Optimizations

- Touch-friendly tap targets (min 44x44px)
- Swipe gestures for image carousel
- Larger spacing for better touch interaction
- Responsive padding and margins

## Performance

### Optimizations

- Lazy loading for images (`loading="lazy"`)
- Memoized filtered projects with `useMemo`
- Efficient re-renders with React.memo potential
- GPU-accelerated animations (transform, opacity)
- Intersection Observer for scroll animations

### Bundle Size

- No heavy dependencies beyond Framer Motion
- Efficient component structure
- Tree-shakeable exports

## Usage Example

```tsx
import { Projects } from './components/Projects';

function App() {
  return (
    <div>
      <Projects />
    </div>
  );
}
```

## Customization

### Adding Projects

Edit `src/data/projects.ts` to add more projects:

```typescript
export const projects: Project[] = [
  {
    id: 'unique-id',
    title: 'Project Title',
    description: 'Short description',
    longDescription: 'Detailed description for modal',
    image: 'https://example.com/image.jpg',
    technologies: ['React', 'TypeScript'],
    category: 'Web Development',
    demoUrl: 'https://demo.com',
    githubUrl: 'https://github.com/user/repo',
    featured: true,
  },
  // ... more projects
];
```

### Adding Categories

Update `projectCategories` in `src/data/projects.ts`:

```typescript
export const projectCategories = [
  'All',
  'Web Development',
  'Mobile',
  'Design',
  'Your New Category',
];
```

### Styling

The components use Tailwind CSS with CSS custom properties for theming:

- `--color-background`
- `--color-surface`
- `--color-text`
- `--color-text-secondary`
- `--color-primary`
- `--color-border`

## Requirements Satisfied

✅ 3.1 - Grid/masonry layout for projects
✅ 3.2 - Hover effects (scale, overlay, reveal)
✅ 3.3 - Project details on hover
✅ 3.4 - Modal for project details
✅ 3.5 - Lazy loading for images
✅ 3.6 - Category filtering
✅ 3.7 - Animated transitions when filtering
✅ 3.8 - Display 6+ sample projects
✅ 8.1 - Scroll-triggered animations
✅ 9.2 - Responsive columns (1/2/3)
✅ 9.3 - Responsive layouts
✅ 9.6 - Touch-friendly interactions and swipe gestures
✅ 10.2 - Lazy loading implementation
✅ 11.3 - Keyboard navigation
✅ 11.4 - Focus management and Escape key support
