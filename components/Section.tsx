import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, className = "", children }) => {
  return (
    <section id={id} className={`py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24 ${className}`}>
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark uppercase tracking-wide border-l-4 border-brand-red pl-4">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-slate-500 pl-5 text-lg">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
};

export default Section;