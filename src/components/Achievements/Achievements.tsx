import { motion } from 'framer-motion';
import { Counter } from './Counter';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { Achievement } from '../../types';

const achievements: Achievement[] = [
  {
    id: '1',
    label: 'Projects Completed',
    value: 50,
    suffix: '+',
    icon: '🚀',
  },
  {
    id: '2',
    label: 'Years of Experience',
    value: 5,
    suffix: '+',
    icon: '⏱️',
  },
  {
    id: '3',
    label: 'Happy Clients',
    value: 30,
    suffix: '+',
    icon: '😊',
  },
  {
    id: '4',
    label: 'Code Commits',
    value: 1000,
    suffix: '+',
    icon: '💻',
  },
];

export const Achievements: React.FC = () => {
  const { ref, isVisible, hasAnimated } = useScrollAnimation({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
  };

  return (
    <section
      id="achievements"
      ref={ref}
      className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Achievements
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Milestones and metrics that showcase my journey
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {achievements.map(achievement => (
            <motion.div key={achievement.id} variants={itemVariants} className="relative group">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
                {/* Icon */}
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {achievement.icon}
                </div>

                {/* Counter */}
                <div className="mb-2">
                  {hasAnimated ? (
                    <Counter end={achievement.value} suffix={achievement.suffix} duration={2000} />
                  ) : (
                    <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      0{achievement.suffix}
                    </span>
                  )}
                </div>

                {/* Label */}
                <p className="text-gray-600 dark:text-gray-400 font-medium text-lg">
                  {achievement.label}
                </p>

                {/* Decorative gradient border on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
