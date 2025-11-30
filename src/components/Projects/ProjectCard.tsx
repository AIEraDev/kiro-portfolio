import { motion } from 'framer-motion';
import { OptimizedImage } from '../UI';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-xl bg-surface border border-border cursor-pointer touch-feedback"
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(project);
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      {/* Image Container - Responsive height */}
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
        <OptimizedImage
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-active:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay that fades in on hover/touch */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />

        {/* Content that slides up on hover - Hidden on mobile, shown on hover/desktop */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-300 hidden sm:flex">
          <h3 className="text-lg sm:text-xl font-bold text-text mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-textSecondary mb-3 sm:mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
            {project.technologies.slice(0, 3).map(tech => (
              <span
                key={tech}
                className="px-2.5 sm:px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2.5 sm:px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer - Always Visible, responsive padding */}
      <div className="p-4 sm:p-5 md:p-6">
        <h3 className="text-base sm:text-lg font-semibold text-text mb-2 group-hover:text-primary group-active:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-textSecondary line-clamp-2">{project.description}</p>

        {/* Tech tags visible on mobile */}
        <div className="flex flex-wrap gap-2 mt-3 sm:hidden">
          {project.technologies.slice(0, 3).map(tech => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Enhanced shadow on hover */}
      <div className="absolute inset-0 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:shadow-2xl group-hover:shadow-primary/20" />
    </motion.article>
  );
};
