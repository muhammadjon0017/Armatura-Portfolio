import React from 'react';
import { motion } from 'framer-motion';
import { Building2, HardHat, Home as HomeIcon, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [Building2, HardHat, Building2, HardHat, HomeIcon, ArrowUpRight];

export const Customers: React.FC = () => {
  const { t } = useLang();

  return (
    <section id="customers" className="section-pad relative">
      <div className="container-px mx-auto">
        <SectionHeading label="Customers" title={t.customers.title} subtitle={t.customers.subtitle} />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {t.customers.cards.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group card-dark flex flex-col items-center justify-center p-5 text-center hover:border-gold-500/40 transition-colors"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-md border border-white/10 bg-ink-900 text-steel-300 transition-colors group-hover:border-gold-500/40 group-hover:text-gold-400">
                  <Icon size={22} />
                </div>
                <div className="font-display text-xs font-semibold uppercase tracking-wide text-steel-100 leading-snug">
                  {c}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
