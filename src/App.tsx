import { useEffect, lazy, Suspense } from 'react';
import { Navbar } from './components/Navigation';
import { Hero } from './components/Hero';
import { LoadingSpinner, PageLoader, ScrollToTop } from './components/UI';
import { usePageLoad } from './hooks';
import { initEmailJS } from './utils/emailService';

// Lazy load heavy components for better initial load performance
const About = lazy(() => import('./components/About').then(module => ({ default: module.About })));
const Projects = lazy(() =>
  import('./components/Projects').then(module => ({ default: module.Projects }))
);
const Skills = lazy(() =>
  import('./components/Skills').then(module => ({ default: module.Skills }))
);
const Contact = lazy(() =>
  import('./components/Contact').then(module => ({ default: module.Contact }))
);
const Testimonials = lazy(() => import('./components/Testimonials/Testimonials'));
const Achievements = lazy(() =>
  import('./components/Achievements').then(module => ({ default: module.Achievements }))
);

function App() {
  // Initialize EmailJS on app mount
  useEffect(() => {
    initEmailJS();
  }, []);

  // Page loading state
  const { isLoading } = usePageLoad({
    minLoadTime: 800,
  });

  return (
    <>
      {/* Page Loader */}
      <PageLoader isLoading={isLoading} />

      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <div
        className="min-h-screen"
        style={{ backgroundColor: 'var(--color-background)', color: 'var(--color-text)' }}
      >
        {/* Navigation Header */}
        <Navbar />

        {/* Main Content */}
        <main id="main-content">
          {/* Hero Section */}
          <Hero
            name="John Doe"
            title="I'm a"
            subtitle="Crafting beautiful digital experiences with modern web technologies. Passionate about creating intuitive, performant, and accessible applications."
            ctaText="View My Work"
            ctaLink="#projects"
            typingStrings={['Full Stack Developer', 'UI/UX Designer', 'Creative Problem Solver']}
            enableCustomCursor={false}
          />

          {/* About Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <About />
          </Suspense>

          {/* Projects Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Projects />
          </Suspense>

          {/* Skills Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Skills />
          </Suspense>

          {/* Achievements Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Achievements />
          </Suspense>

          {/* Testimonials Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Testimonials />
          </Suspense>

          {/* Contact Section */}
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <LoadingSpinner size="lg" />
              </div>
            }
          >
            <Contact />
          </Suspense>
        </main>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-border bg-surface">
          <div className="container mx-auto text-center">
            <p className="text-text-secondary text-sm">
              © {new Date().getFullYear()} John Doe. All rights reserved.
            </p>
          </div>
        </footer>

        {/* Scroll to Top Button */}
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
