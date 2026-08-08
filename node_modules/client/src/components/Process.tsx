import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = ['▲', '🔥', '⚙', '❄', '✓', '▣'];

export const Process: React.FC = () => {
  const { t } = useLang();
  const steps = t.process.steps;

  return (
    <section id="process" className="section-pad relative bg-ink-900/40 border-y border-white/5">
      <div className="container-px mx-auto">
        <SectionHeading label="Process" title={t.process.title} subtitle={t.process.subtitle} />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group card-dark relative p-5 text-center"
            >
              <div className="mb-4 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-md border border-gold-500/30 bg-gold-500/5 font-display text-xl text-gold-400 transition-colors group-hover:bg-gold-500/15">
                  {ICONS[i % ICONS.length]}
                </span>
              </div>
              <div className="font-display text-2xl font-bold text-white/10 absolute top-3 right-3">
                0{i + 1}
              </div>
              <div className="font-display text-sm font-semibold uppercase tracking-wider text-white">
                {step}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 h-px w-6 bg-gold-500/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
