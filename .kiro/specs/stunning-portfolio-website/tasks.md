# Implementation Plan

- [x] 1. Initialize project structure and configuration
  - Create React + TypeScript + Vite project with proper configuration
  - Install and configure Tailwind CSS with custom theme colors
  - Set up ESLint, Prettier, and TypeScript strict mode
  - Create folder structure for components, hooks, utils, types, and data
  - Configure Vite for optimal build performance and code splitting
  - _Requirements: 16.1, 16.7_

- [x] 2. Create type definitions and data models
  - Define TypeScript interfaces for Project, Skill, Testimonial, Achievement, and Theme types in types/index.ts
  - Create data files with sample content for projects, skills, and testimonials
  - Define animation variant types and configuration interfaces
  - _Requirements: 16.2, 16.3_

- [x] 3. Implement theme system and context
  - [x] 3.1 Create ThemeContext with provider component
    - Implement Context API for theme state management (light/dark)
    - Add localStorage persistence for theme preference
    - Detect system theme preference on initial load using matchMedia
    - _Requirements: 6.1, 6.4, 6.5_

  - [x] 3.2 Create useTheme custom hook
    - Implement hook to access theme context and provide toggle function
    - Return theme state, toggleTheme function, and isDark boolean
    - _Requirements: 6.2_

  - [x] 3.3 Implement CSS custom properties for theming
    - Define CSS variables for colors in globals.css and themes.css
    - Create data-theme attribute system for light/dark mode switching
    - Add smooth transitions for theme changes (300-500ms)
    - _Requirements: 6.3, 6.7, 7.1_

- [x] 4. Build reusable UI components and utilities
  - [x] 4.1 Create Button component with variants
    - Implement button with primary, secondary, and outline variants
    - Add hover effects with scale and glow animations
    - Include loading state with spinner
    - Ensure accessibility with proper ARIA attributes
    - _Requirements: 7.5, 11.3_

  - [x] 4.2 Create ThemeToggle component
    - Implement toggle button with sun/moon icons
    - Add smooth icon transition animation with rotation
    - Connect to useTheme hook for theme switching
    - _Requirements: 6.2, 6.6_

  - [x] 4.3 Create Section and Container layout components
    - Implement Section wrapper with consistent padding and spacing
    - Create Container component with max-width and responsive padding
    - Add semantic HTML5 section elements
    - _Requirements: 7.4, 11.1_

- [x] 5. Implement custom hooks for animations and interactions
  - [x] 5.1 Create useIntersectionObserver hook
    - Implement Intersection Observer API wrapper with TypeScript
    - Support threshold, rootMargin, and freezeOnceVisible options
    - Return isIntersecting state and ref for target element
    - _Requirements: 8.5, 10.4_

  - [x] 5.2 Create useScrollAnimation hook
    - Build on useIntersectionObserver for scroll-triggered animations
    - Add triggerOnce option to prevent re-animation on scroll up
    - Return ref, isVisible, and hasAnimated states
    - _Requirements: 8.1, 8.2, 8.6_

  - [x] 5.3 Create useMediaQuery hook
    - Implement matchMedia wrapper for responsive behavior
    - Support dynamic breakpoint queries
    - Return boolean state for media query match
    - _Requirements: 9.1, 9.2, 9.3, 9.8_

- [x] 6. Create animation utilities and variants
  - Define Framer Motion animation variants in utils/animations.ts
  - Implement fadeIn, slideIn (left/right/up/down), and stagger variants
  - Create reduced motion variants for accessibility
  - Add utility functions for animation delays and durations
  - _Requirements: 8.1, 8.2, 8.6, 8.7_

- [x] 7. Build Navigation components
  - [x] 7.1 Create Navbar component with scroll behavior
    - Implement fixed/sticky navigation bar with logo and links
    - Add scroll detection to change navbar style after hero section
    - Implement active section highlighting using Intersection Observer
    - Add smooth scroll behavior on link clicks
    - Include ThemeToggle component in navbar
    - _Requirements: 13.1, 13.2, 13.3, 13.5_

  - [x] 7.2 Create MobileMenu component
    - Implement hamburger menu button with animated icon (hamburger to X)
    - Create full-screen or slide-in menu overlay
    - Add backdrop blur effect when menu is open
    - Implement staggered animation for menu items
    - Add close on link click and outside click functionality
    - Ensure touch-friendly tap targets (min 44x44px)
    - _Requirements: 9.5, 13.6_

  - [x] 7.3 Implement keyboard navigation and accessibility
    - Ensure all nav links are keyboard accessible with visible focus indicators
    - Add ARIA labels for navigation and menu button
    - Implement Escape key to close mobile menu
    - Trap focus within mobile menu when open
    - _Requirements: 11.3, 11.4_

- [x] 8. Implement Hero section with particle effects
  - [x] 8.1 Create ParticleBackground component with Canvas
    - Implement Canvas-based particle system with Particle class
    - Add particle properties: position, velocity, radius, color
    - Implement particle movement with requestAnimationFrame
    - Add particle connection lines when within connectDistance
    - Implement mouse interaction to attract/repel particles
    - Optimize for performance with object pooling
    - Reduce particle count on mobile devices using useMediaQuery
    - _Requirements: 1.2, 12.1, 12.2, 12.3, 12.5, 12.6_

  - [x] 8.2 Create TypingAnimation component
    - Implement character-by-character text reveal animation
    - Add blinking cursor effect
    - Support multiple strings with rotation and pause between changes
    - Use requestAnimationFrame or setInterval for timing
    - _Requirements: 1.3_

  - [x] 8.3 Create CustomCursor component (optional)
    - Implement custom cursor with trail or glow effect
    - Track mouse position and render custom cursor element
    - Hide default cursor with CSS
    - Disable on touch devices
    - _Requirements: 1.5_

  - [x] 8.4 Create Hero component and integrate sub-components
    - Implement full-screen hero section (100vh)
    - Integrate ParticleBackground, TypingAnimation, and CustomCursor
    - Display name, title, subtitle, and CTA button
    - Add scroll indicator with animated arrow
    - Implement responsive layout for mobile devices
    - Ensure 60fps performance for all animations
    - _Requirements: 1.1, 1.4, 1.6, 9.1, 9.8_

- [x] 9. Build About section with animated text
  - [x] 9.1 Create AnimatedText component
    - Implement text reveal animation using Framer Motion
    - Support fade-in and slide-in animation variants
    - Add staggered animation for multiple text elements
    - Use useScrollAnimation hook to trigger on scroll
    - _Requirements: 2.1, 2.4_

  - [x] 9.2 Create About component
    - Implement about section with profile image and text content
    - Add hover effects to profile image (scale, border glow)
    - Integrate AnimatedText for introduction text (200-300 words)
    - Ensure semantic HTML with proper heading hierarchy
    - Add ARIA labels for screen reader accessibility
    - Implement responsive layout (stack on mobile)
    - _Requirements: 2.2, 2.3, 2.5, 9.1, 11.1, 11.8_

- [x] 10. Create Projects gallery with filtering
  - [x] 10.1 Create ProjectCard component
    - Implement project card with image, title, description, and tech tags
    - Add hover effects: image scale (1.1), overlay fade-in, content slide-up
    - Increase shadow on hover for depth effect
    - Implement lazy loading for project images with loading="lazy"
    - Add click handler to open project modal
    - Ensure touch-friendly interactions on mobile
    - _Requirements: 3.2, 3.3, 3.5, 9.6, 10.2_

  - [x] 10.2 Create ProjectModal component
    - Implement modal with backdrop blur and dim effect
    - Display project details: images, long description, tech stack, links
    - Add close button with animation and Escape key support
    - Implement focus trap within modal
    - Add smooth open/close transitions using Framer Motion
    - Support swipe gestures on mobile for image carousel
    - Return focus to trigger element on close
    - _Requirements: 3.4, 9.6, 11.3, 11.4_

  - [x] 10.3 Create ProjectFilter component
    - Implement horizontal pill buttons for category filtering
    - Add "All" option to show all projects
    - Style active filter with different background and border
    - Connect to parent component for filter state management
    - _Requirements: 3.6_

  - [x] 10.4 Create Projects component and integrate filtering
    - Implement CSS Grid layout with responsive columns (1/2/3)
    - Integrate ProjectFilter, ProjectCard, and ProjectModal components
    - Implement filter logic to show/hide projects by category
    - Add animated transitions when filtering (fade out, rearrange, fade in)
    - Use Framer Motion AnimatePresence for smooth layout animations
    - Display at least 6 sample projects with realistic content
    - Implement scroll-triggered fade-in for project cards
    - _Requirements: 3.1, 3.6, 3.7, 3.8, 8.1, 9.2, 9.3_

- [x] 11. Implement Skills section with circular progress
  - [x] 11.1 Create SkillCircle component
    - Implement SVG circular progress indicator
    - Calculate stroke-dashoffset based on skill level percentage
    - Animate from 0% to target percentage using Framer Motion
    - Display skill name, icon, and percentage in center
    - Add hover effects: rotate icon, add glow effect
    - _Requirements: 4.2, 4.3, 7.5_

  - [x] 11.2 Create Skills component with grouping
    - Implement skills section with category grouping
    - Display at least 8-10 skills across multiple categories
    - Use useScrollAnimation to trigger animations on scroll
    - Add staggered animation delays for visual flow
    - Maintain final animation state without resetting
    - Implement responsive grid (2 columns mobile, 3-4 desktop)
    - Add category headers with icons and visual dividers
    - _Requirements: 4.1, 4.4, 4.5, 4.6, 8.6, 9.1, 9.3_

- [x] 12. Build Contact form with validation
  - [x] 12.1 Create form validation utilities
    - Implement validation functions for name, email, subject, message
    - Create email regex pattern for format validation
    - Define validation rules: name (min 2 chars), email (valid format), message (min 10 chars)
    - Export validation utility functions
    - _Requirements: 5.3, 5.4_

  - [x] 12.2 Create ContactForm component
    - Implement form with fields: name, email, subject, message
    - Add React Hook Form for form state management
    - Implement real-time validation on blur with error messages
    - Style invalid fields with red border and valid fields with green checkmark
    - Add smooth focus animations and micro-interactions
    - Display inline error messages below fields with ARIA live regions
    - _Requirements: 5.1, 5.2, 5.3, 5.7, 5.8, 11.7_

  - [x] 12.3 Implement form submission with EmailJS
    - Integrate EmailJS for form submission (no backend required)
    - Add loading state to submit button during submission
    - Disable form fields during submission
    - Display success message with checkmark animation on successful submission
    - Display error message on submission failure with retry option
    - Reset form after successful submission
    - Auto-hide success message after 5 seconds
    - _Requirements: 5.5, 5.6_

  - [x] 12.4 Create Contact component with layout
    - Implement two-column layout (form + contact info) on desktop
    - Stack vertically on mobile devices
    - Apply glassmorphism styling to form container
    - Add scroll-triggered fade-in animation
    - Ensure form is keyboard accessible with logical tab order
    - _Requirements: 9.1, 11.3, 11.4_

- [x] 13. Create Testimonials carousel (bonus feature)
  - [x] 13.1 Create TestimonialCard component
    - Implement card displaying testimonial content, name, role, company, and avatar
    - Add optional rating display with stars
    - Apply glassmorphism or card styling
    - _Requirements: 14.6_

  - [x] 13.2 Create Testimonials carousel component
    - Implement carousel with at least 3 testimonial cards
    - Add auto-rotation every 5-7 seconds
    - Pause auto-rotation on hover
    - Add navigation arrows for manual control
    - Implement smooth slide or fade transitions using Framer Motion
    - Support swipe gestures on mobile devices
    - Add scroll-triggered fade-in animation
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 14.7, 8.1_

- [x] 14. Implement Achievements counter section (bonus feature)
  - [x] 14.1 Create Counter component
    - Implement animated counter that counts from 0 to target value
    - Use easing function for smooth counting animation
    - Support optional suffix (e.g., "+", "K", "%")
    - Calculate increment based on duration for smooth animation
    - _Requirements: 15.2, 15.4_

  - [x] 14.2 Create Achievements component
    - Display 3-4 achievement metrics with icons and labels
    - Use useScrollAnimation to trigger counters on scroll into view
    - Trigger animation only once per page load
    - Implement responsive grid layout
    - Add icons for each achievement metric
    - _Requirements: 15.1, 15.3, 15.5, 15.6, 9.1, 9.3_

- [x] 15. Implement responsive design and mobile optimizations
  - Add responsive breakpoints to Tailwind config (sm, md, lg, xl, 2xl)
  - Implement mobile-specific layouts for all sections
  - Adjust typography scale for mobile devices
  - Increase touch target sizes to minimum 44x44px
  - Add touch feedback (active states) for interactive elements
  - Optimize particle count and animation complexity on mobile
  - Test and refine layouts across all breakpoint ranges
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.6, 9.8_

- [x] 16. Implement accessibility features
  - [x] 16.1 Add semantic HTML and ARIA attributes
    - Ensure proper heading hierarchy (h1 → h6) throughout the site
    - Add ARIA labels to navigation, buttons, and interactive elements
    - Implement ARIA live regions for dynamic content (form errors, success messages)
    - Use semantic HTML5 elements (nav, main, section, article, button)
    - _Requirements: 11.1, 11.7, 11.8_

  - [x] 16.2 Implement keyboard navigation
    - Ensure all interactive elements are keyboard accessible
    - Add visible focus indicators with proper styling
    - Implement logical tab order throughout the site
    - Add Escape key support for closing modals and menus
    - Implement Enter/Space key activation for custom buttons
    - Add skip-to-main-content link
    - _Requirements: 11.3, 11.4_

  - [x] 16.3 Implement reduced motion support
    - Add prefers-reduced-motion media query to CSS
    - Create reduced motion animation variants in Framer Motion
    - Use useMediaQuery hook to detect reduced motion preference
    - Provide instant transitions as fallback for reduced motion
    - _Requirements: 8.7, 11.6_

  - [x] 16.4 Ensure color contrast compliance
    - Test all text and UI elements for WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
    - Verify contrast in both light and dark modes
    - Adjust colors if necessary to meet accessibility standards
    - _Requirements: 11.5_

- [x] 17. Optimize performance
  - [x] 17.1 Implement code splitting and lazy loading
    - Use React.lazy() and Suspense for heavy components (ParticleBackground, ProjectModal)
    - Implement route-based code splitting if using React Router
    - Add loading fallbacks with LoadingSpinner component
    - _Requirements: 10.6_

  - [x] 17.2 Optimize images and assets
    - Convert images to WebP format with JPEG/PNG fallbacks
    - Implement responsive images with srcset and sizes attributes
    - Add lazy loading to all images below the fold
    - Compress images to 80-85% quality
    - _Requirements: 9.7, 10.2, 10.5_

  - [x] 17.3 Optimize animations for performance
    - Ensure animations use transform and opacity (GPU-accelerated properties)
    - Avoid animating layout properties (width, height, margin)
    - Use will-change sparingly and only when needed
    - Implement requestAnimationFrame for custom animations
    - Debounce scroll and resize event handlers
    - _Requirements: 10.4_

  - [x] 17.4 Add loading state and preloading
    - Create LoadingSpinner component for initial page load
    - Implement skeleton screens for content loading states
    - Preload critical assets for smooth navigation
    - Add loading state to form submission button
    - _Requirements: 10.1, 10.7_

- [x] 18. Create main App component and integrate all sections
  - Import and compose all section components (Hero, About, Projects, Skills, Contact, Testimonials, Achievements)
  - Wrap app in ThemeProvider for theme context
  - Add Navbar component with smooth scroll navigation
  - Implement proper semantic HTML structure (header, main, footer)
  - Add ScrollToTop button component
  - Ensure proper z-index layering for overlays and modals
  - Test complete user flow from hero to contact
  - _Requirements: 11.1, 13.1, 13.3_

- [x] 19. Write comprehensive README documentation
  - Document project overview and features
  - Add setup instructions (npm install, npm run dev)
  - List all dependencies and their purposes
  - Include build and deployment instructions
  - Add screenshots or demo link
  - Document environment variables for EmailJS
  - Include browser compatibility information
  - Add license and contribution guidelines
  - _Requirements: 16.8_

- [x] 20. Test and refine across browsers and devices
  - Test on Chrome, Firefox, Safari, and Edge (latest versions)
  - Test responsive layouts on mobile (320px-768px), tablet (768px-1024px), and desktop (1024px+)
  - Verify all animations run smoothly at 60fps
  - Test keyboard navigation and screen reader compatibility
  - Run Lighthouse audit and achieve 85+ performance score
  - Test form submission and validation flows
  - Verify theme toggle works correctly and persists
  - Test project filtering and modal interactions
  - Fix any bugs or issues discovered during testing
  - _Requirements: 10.3, 10.4, 16.5_
