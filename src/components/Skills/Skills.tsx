import { motion } from 'framer-motion';
import { SkillCircle } from './SkillCircle';
import { skills, skillCategories } from '../../data/skills';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const categoryIcons: Record<string, string> = {
  Frontend: '💻',
  Backend: '⚙️',
  Tools: '🛠️',
  Languages: '📝',
};

export const Skills: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: true });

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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent"
          >
            Skills & Expertise
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4 sm:px-0">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills by Category */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="space-y-10 sm:space-y-12 md:space-y-16"
        >
          {skillCategories.map((category, categoryIndex) => {
            const categorySkills = skills.filter(skill => skill.category === category);

            if (categorySkills.length === 0) return null;

            return (
              <motion.div key={category} variants={categoryVariants} className="relative">
                {/* Category Header */}
                <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-7 md:mb-8">
                  <span className="text-2xl sm:text-3xl">{categoryIcons[category] || '📌'}</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
                    {category}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-indigo-500/50 to-transparent" />
                </div>

                {/* Skills Grid - Responsive columns */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                  {categorySkills.map((skill, skillIndex) => (
                    <SkillCircle
                      key={skill.name}
                      skill={skill}
                      delay={categoryIndex * 0.2 + skillIndex * 0.1}
                    />
                  ))}
                </div>

                {/* Visual Divider (except for last category) */}
                {categoryIndex < skillCategories.length - 1 && (
                  <div className="mt-8 sm:mt-10 md:mt-12 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent" />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
