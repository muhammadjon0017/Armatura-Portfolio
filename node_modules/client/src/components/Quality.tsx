import React from 'react';
import { motion } from 'framer-motion';
import { Award, FlaskConical, ShieldCheck, FileText } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { CERTIFICATES } from '../data/certificates';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [Award, ShieldCheck, FlaskConical, FileText];

export const Quality: React.FC = () => {
  const { t } = useLang();

  return (
    <section id="quality" className="section-pad relative bg-ink-900/40 border-y border-white/5">
      <div className="container-px mx-auto">
        <SectionHeading label="Quality" title={t.quality.title} subtitle={t.quality.subtitle} />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTIFICATES.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group card-dark p-5 sm:p-6 text-center hover:border-gold-500/40 transition-colors"
              >
                <div className="mb-4 mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-gold-500/30 bg-gold-500/5 text-gold-400 transition-colors group-hover:bg-gold-500/15">
                  <Icon size={24} />
                </div>
                <div className="font-display text-sm font-bold text-white">{c.title}</div>
                <div className="mt-1 text-xs text-steel-400">{c.type}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
