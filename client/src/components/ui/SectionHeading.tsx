import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = 'center',
}) => {
  const alignCls = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex flex-col ${alignCls} mb-12 sm:mb-16`}>
      <span className="section-label">
        <span className="h-px w-8 bg-gold-500" />
        {label}
        {align === 'center' && <span className="h-px w-8 bg-gold-500" />}
      </span>
      <h2 className="section-title max-w-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-steel-300 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
