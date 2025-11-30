import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import {
  fadeInAuto,
  slideInDownAuto,
  staggerContainerAuto,
  staggerItemAuto,
} from '../../utils/animations';

interface AnimatedTextProps {
  children: React.ReactNode;
  variant?: 'fade' | 'slide';
  stagger?: boolean;
  className?: string;
  delay?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  children,
  variant = 'fade',
  stagger = false,
  className = '',
  delay = 0,
}) => {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.1,
    triggerOnce: true,
  });

  // Select animation variant based on props
  const getAnimationVariant = () => {
    if (variant === 'slide') {
      return slideInDownAuto();
    }
    return fadeInAuto();
  };

  // If stagger is enabled, wrap children in stagger container
  if (stagger) {
    return (
      <motion.div
        ref={ref as React.RefObject<HTMLDivElement>}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={staggerContainerAuto()}
        className={className}
      >
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <motion.div key={index} variants={staggerItemAuto()}>
              {child}
            </motion.div>
          ))
        ) : (
          <motion.div variants={staggerItemAuto()}>{children}</motion.div>
        )}
      </motion.div>
    );
  }

  // Single element animation
  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={getAnimationVariant()}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
