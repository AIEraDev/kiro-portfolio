import { useState, useMemo, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import { ProjectFilter } from './ProjectFilter';
import { projects, projectCategories } from '../../data/projects';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { Project } from '../../types';

// Lazy load ProjectModal for better performance
const ProjectModal = lazy(() =>
  import('./ProjectModal').then(module => ({ default: module.ProjectModal }))
);

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1, triggerOnce: true });

  // Filter projects based on active category
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }
    return projects.filter(project => project.category === activeCategory);
  }, [activeCategory]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Delay clearing the project to allow exit animation
    setTimeout(() => setSelectedProject(null), 300);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-background"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-3 sm:mb-4"
          >
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-textSecondary max-w-2xl mx-auto px-4 sm:px-0">
            Explore my latest work across web development, mobile apps, and design projects
          </p>
        </motion.div>

        {/* Project Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProjectFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onFilterChange={setActiveCategory}
          />
        </motion.div>

        {/* Projects Grid - Responsive columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8"
          role="list"
          aria-label="Project gallery"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.4,
                  layout: { duration: 0.3 },
                }}
                role="listitem"
              >
                <ProjectCard project={project} onClick={handleProjectClick} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 sm:py-16 md:py-20"
          >
            <p className="text-lg sm:text-xl text-textSecondary">
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      <Suspense fallback={null}>
        <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={handleCloseModal} />
      </Suspense>
    </section>
  );
};
