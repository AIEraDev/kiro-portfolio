import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  validateName,
  validateEmail,
  validateSubject,
  validateMessage,
} from '../../utils/validation';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void>;
}

export const ContactForm = ({ onSubmit }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    reset,
    trigger,
  } = useForm<ContactFormData>({
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const handleFormSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await onSubmit(data);
      setSubmitStatus('success');
      setSubmitMessage('Thank you! Your message has been sent successfully.');
      reset();

      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage(
        error instanceof Error ? error.message : 'Failed to send message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldClassName = (fieldName: keyof ContactFormData) => {
    // Touch-friendly padding and minimum height
    const baseClasses =
      'w-full px-4 py-3 sm:py-3.5 bg-white/5 border rounded-lg text-text text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[44px]';

    if (errors[fieldName]) {
      return `${baseClasses} border-red-500 focus:border-red-500`;
    }

    if (touchedFields[fieldName] && !errors[fieldName]) {
      return `${baseClasses} border-green-500 focus:border-green-500`;
    }

    return `${baseClasses} border-border focus:border-primary`;
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6" noValidate>
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
          Name <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            id="name"
            type="text"
            disabled={isSubmitting}
            className={getFieldClassName('name')}
            placeholder="Your name"
            {...register('name', {
              validate: value => {
                const result = validateName(value);
                return result.isValid || result.error || 'Invalid name';
              },
              onBlur: () => trigger('name'),
            })}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {touchedFields.name && !errors.name && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          )}
        </div>
        {errors.name && (
          <motion.p
            id="name-error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
            role="alert"
            aria-live="polite"
          >
            {errors.name.message}
          </motion.p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            id="email"
            type="email"
            disabled={isSubmitting}
            className={getFieldClassName('email')}
            placeholder="your.email@example.com"
            {...register('email', {
              validate: value => {
                const result = validateEmail(value);
                return result.isValid || result.error || 'Invalid email';
              },
              onBlur: () => trigger('email'),
            })}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {touchedFields.email && !errors.email && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          )}
        </div>
        {errors.email && (
          <motion.p
            id="email-error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
            role="alert"
            aria-live="polite"
          >
            {errors.email.message}
          </motion.p>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">
          Subject
        </label>
        <div className="relative">
          <input
            id="subject"
            type="text"
            disabled={isSubmitting}
            className={getFieldClassName('subject')}
            placeholder="What's this about?"
            {...register('subject', {
              validate: value => {
                const result = validateSubject(value);
                return result.isValid || result.error || 'Invalid subject';
              },
              onBlur: () => trigger('subject'),
            })}
            aria-invalid={errors.subject ? 'true' : 'false'}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
          />
          {touchedFields.subject && !errors.subject && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          )}
        </div>
        {errors.subject && (
          <motion.p
            id="subject-error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
            role="alert"
            aria-live="polite"
          >
            {errors.subject.message}
          </motion.p>
        )}
      </div>

      {/* Message Field */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
          Message <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <textarea
            id="message"
            rows={6}
            disabled={isSubmitting}
            className={getFieldClassName('message')}
            placeholder="Tell me about your project or inquiry..."
            {...register('message', {
              validate: value => {
                const result = validateMessage(value);
                return result.isValid || result.error || 'Invalid message';
              },
              onBlur: () => trigger('message'),
            })}
            aria-invalid={errors.message ? 'true' : 'false'}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {touchedFields.message && !errors.message && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-3 top-3 text-green-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
          )}
        </div>
        {errors.message && (
          <motion.p
            id="message-error"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm text-red-500"
            role="alert"
            aria-live="polite"
          >
            {errors.message.message}
          </motion.p>
        )}
      </div>

      {/* Submit Button - Touch-friendly */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-6 py-3.5 sm:py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-lg
                   hover:shadow-lg hover:shadow-primary/50 transition-all duration-300
                   disabled:opacity-50 disabled:cursor-not-allowed touch-target touch-feedback
                   focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background
                   min-h-[48px] text-base sm:text-lg"
        whileHover={!isSubmitting ? { scale: 1.02 } : {}}
        whileTap={!isSubmitting ? { scale: 0.95 } : {}}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Sending...
          </span>
        ) : (
          'Send Message'
        )}
      </motion.button>

      {/* Success/Error Messages */}
      {submitStatus !== 'idle' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`p-4 rounded-lg ${
            submitStatus === 'success'
              ? 'bg-green-500/10 border border-green-500/20'
              : 'bg-red-500/10 border border-red-500/20'
          }`}
          role="alert"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex items-start gap-3">
            {submitStatus === 'success' ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                className="flex-shrink-0"
              >
                <svg
                  className="w-6 h-6 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </motion.div>
            ) : (
              <svg
                className="w-6 h-6 text-red-500 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  submitStatus === 'success' ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {submitMessage}
              </p>
              {submitStatus === 'error' && (
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="mt-2 text-sm text-red-400 hover:text-red-300 underline focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                >
                  Try again
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </form>
  );
};
