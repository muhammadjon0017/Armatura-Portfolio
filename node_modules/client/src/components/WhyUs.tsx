import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Factory, TrendingDown, Boxes } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = [ShieldCheck, Factory, TrendingDown, Boxes];

export const WhyUs: React.FC = () => {
  const { t } = useLang();

  return (
    <section id="why" className="section-pad relative">
      <div className="container-px mx-auto">
        <SectionHeading label="Why us" title={t.whyUs.title} subtitle={t.whyUs.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {t.whyUs.cards.map((card, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group card-dark relative p-6 sm:p-8 overflow-hidden"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold-500/5 blur-2xl transition-all group-hover:bg-gold-500/15" />
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md border border-gold-500/30 bg-gold-500/5 text-gold-400">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-bold tracking-wide text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-steel-300 leading-relaxed">{card.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
