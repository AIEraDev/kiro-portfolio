import { motion } from 'framer-motion';

interface ProjectFilterProps {
  categories: string[];
  activeCategory: string;
  onFilterChange: (category: string) => void;
}

export const ProjectFilter = ({
  categories,
  activeCategory,
  onFilterChange,
}: ProjectFilterProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 md:mb-12 px-2">
      {categories.map(category => {
        const isActive = activeCategory === category;

        return (
          <motion.button
            key={category}
            onClick={() => onFilterChange(category)}
            className={`
              relative px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 rounded-full font-medium text-sm sm:text-base 
              transition-all duration-300 min-h-[44px] touch-target touch-feedback
              focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
              ${
                isActive
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-surface text-textSecondary border border-border hover:border-primary hover:text-primary active:border-primary active:text-primary'
              }
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-pressed={isActive}
            aria-label={`Filter by ${category}`}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-primary rounded-full"
                style={{ zIndex: -1 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </motion.button>
        );
      })}
    </div>
  );
};
