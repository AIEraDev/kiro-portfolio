/**
 * Form validation utilities
 * Provides validation functions for contact form fields
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Email validation regex pattern
 * Validates standard email format: user@domain.tld
 */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates name field
 * Requirements: minimum 2 characters
 */
export const validateName = (name: string): ValidationResult => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return {
      isValid: false,
      error: 'Name is required',
    };
  }

  if (trimmedName.length < 2) {
    return {
      isValid: false,
      error: 'Name must be at least 2 characters',
    };
  }

  return { isValid: true };
};

/**
 * Validates email field
 * Requirements: valid email format
 */
export const validateEmail = (email: string): ValidationResult => {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return {
      isValid: false,
      error: 'Email is required',
    };
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return {
      isValid: false,
      error: 'Please enter a valid email address',
    };
  }

  return { isValid: true };
};

/**
 * Validates subject field
 * Requirements: optional but if provided, minimum 2 characters
 */
export const validateSubject = (subject: string): ValidationResult => {
  const trimmedSubject = subject.trim();

  // Subject is optional, so empty is valid
  if (!trimmedSubject) {
    return { isValid: true };
  }

  if (trimmedSubject.length < 2) {
    return {
      isValid: false,
      error: 'Subject must be at least 2 characters',
    };
  }

  return { isValid: true };
};

/**
 * Validates message field
 * Requirements: minimum 10 characters
 */
export const validateMessage = (message: string): ValidationResult => {
  const trimmedMessage = message.trim();

  if (!trimmedMessage) {
    return {
      isValid: false,
      error: 'Message is required',
    };
  }

  if (trimmedMessage.length < 10) {
    return {
      isValid: false,
      error: 'Message must be at least 10 characters',
    };
  }

  return { isValid: true };
};

/**
 * Validates all form fields at once
 */
export const validateContactForm = (data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Record<string, string> => {
  const errors: Record<string, string> = {};

  const nameResult = validateName(data.name);
  if (!nameResult.isValid && nameResult.error) {
    errors.name = nameResult.error;
  }

  const emailResult = validateEmail(data.email);
  if (!emailResult.isValid && emailResult.error) {
    errors.email = emailResult.error;
  }

  const subjectResult = validateSubject(data.subject);
  if (!subjectResult.isValid && subjectResult.error) {
    errors.subject = subjectResult.error;
  }

  const messageResult = validateMessage(data.message);
  if (!messageResult.isValid && messageResult.error) {
    errors.message = messageResult.error;
  }

  return errors;
};
