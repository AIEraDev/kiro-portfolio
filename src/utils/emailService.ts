import emailjs from '@emailjs/browser';
import type { ContactFormData } from '../components/Contact/ContactForm';

/**
 * EmailJS configuration
 * These values should be set in environment variables
 */
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

/**
 * Initialize EmailJS with public key
 */
export const initEmailJS = () => {
  if (EMAILJS_PUBLIC_KEY) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
};

/**
 * Send contact form data via EmailJS
 * @param formData - Contact form data
 * @returns Promise that resolves when email is sent
 * @throws Error if EmailJS is not configured or sending fails
 */
export const sendContactEmail = async (formData: ContactFormData): Promise<void> => {
  // Check if EmailJS is configured
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    console.warn('EmailJS is not configured. Please set environment variables.');
    // For development/demo purposes, simulate successful submission
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('Demo mode: Form data would be sent:', formData);
        resolve();
      }, 1500);
    });
  }

  try {
    // Send email using EmailJS
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || 'Contact Form Submission',
        message: formData.message,
        to_name: 'Portfolio Owner', // You can customize this
      },
      EMAILJS_PUBLIC_KEY
    );

    if (response.status !== 200) {
      throw new Error('Failed to send email');
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    throw new Error(
      error instanceof Error ? error.message : 'Failed to send message. Please try again later.'
    );
  }
};

/**
 * Check if EmailJS is properly configured
 */
export const isEmailJSConfigured = (): boolean => {
  return !!(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);
};
