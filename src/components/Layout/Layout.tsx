import React from 'react';

export interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, className = '' }) => {
  return (
    <div className={`min-h-screen bg-background text-text ${className}`}>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
