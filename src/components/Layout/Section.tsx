import React from 'react';

export interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  background?: 'default' | 'surface' | 'gradient';
}

const Section: React.FC<SectionProps> = ({
  id,
  children,
  className = '',
  background = 'default',
}) => {
  const backgroundStyles = {
    default: 'bg-background',
    surface: 'bg-surface',
    gradient: 'bg-gradient-to-br from-background to-surface',
  };

  return (
    <section
      id={id}
      className={`py-16 md:py-24 lg:py-32 ${backgroundStyles[background]} ${className}`}
    >
      {children}
    </section>
  );
};

export default Section;
