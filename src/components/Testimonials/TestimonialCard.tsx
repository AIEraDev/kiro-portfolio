import { motion } from 'framer-motion';
import { OptimizedImage } from '../UI';
import type { Testimonial } from '../../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  const { content, name, role, company, avatar, rating } = testimonial;

  return (
    <motion.div
      className="relative p-8 rounded-2xl backdrop-blur-lg bg-white/10 dark:bg-slate-800/30 border border-white/20 dark:border-slate-700/50 shadow-xl"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      {/* Quote Icon */}
      <div className="absolute top-6 left-6 text-6xl text-indigo-400/20 dark:text-indigo-500/20 font-serif">
        "
      </div>

      {/* Content */}
      <div className="relative z-10 mb-6">
        <p className="text-slate-700 dark:text-slate-300 text-lg leading-relaxed italic">
          {content}
        </p>
      </div>

      {/* Rating */}
      {rating !== undefined && (
        <div className="flex gap-1 mb-4" aria-label={`Rating: ${rating} out of 5 stars`}>
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              className={`w-5 h-5 ${
                index < rating
                  ? 'text-yellow-400 fill-current'
                  : 'text-slate-300 dark:text-slate-600'
              }`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
      )}

      {/* Author Info */}
      <div className="flex items-center gap-4">
        {avatar ? (
          <OptimizedImage
            src={avatar}
            alt={`${name}'s avatar`}
            className="w-14 h-14 rounded-full object-cover border-2 border-indigo-400/50"
            loading="lazy"
            width={56}
            height={56}
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-white text-lg">{name}</h4>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            {role} at {company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
