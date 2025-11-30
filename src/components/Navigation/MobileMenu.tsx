import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../utils/constants';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, activeSection, onNavigate }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Focus trap and keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    // Focus first link when menu opens
    firstLinkRef.current?.focus();

    // Handle Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Handle Tab key for focus trap
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const focusableElements = menuRef.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleTab);

    // Prevent body scroll when menu is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleTab);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    onNavigate(e, href);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const menuVariants = {
    hidden: {
      x: '100%',
    },
    visible: {
      x: 0,
    },
  };

  const menuTransition = {
    duration: 0.3,
    ease: [0.4, 0, 0.6, 1] as const,
  };

  const linkVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 md:hidden"
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={backdropVariants}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

      {/* Menu Panel */}
      <motion.div
        ref={menuRef}
        id="mobile-menu"
        className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-surface shadow-2xl border-l border-border"
        variants={menuVariants}
        transition={menuTransition}
      >
        <div className="flex flex-col h-full p-6 pt-24">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 rounded-lg bg-background border-2 border-border hover:border-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6 text-text"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.id}
                ref={index === 0 ? firstLinkRef : null}
                href={link.href}
                onClick={e => handleLinkClick(e, link.href)}
                className={`px-6 py-4 rounded-lg font-medium text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 min-h-[44px] flex items-center ${
                  activeSection === link.id
                    ? 'text-primary bg-primary/10 border-l-4 border-primary'
                    : 'text-text-secondary hover:text-primary hover:bg-primary/5 border-l-4 border-transparent'
                }`}
                initial="hidden"
                animate="visible"
                variants={linkVariants}
                transition={{
                  delay: index * 0.1,
                  duration: 0.3,
                }}
                whileHover={{ x: 8 }}
                whileTap={{ scale: 0.98 }}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Footer text */}
          <motion.div
            className="mt-auto pt-6 border-t border-border"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.3 }}
          >
            <p className="text-sm text-text-secondary text-center">
              © 2024 Portfolio. All rights reserved.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MobileMenu;
