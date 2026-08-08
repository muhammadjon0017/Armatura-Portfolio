import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

export const CTA: React.FC = () => {
  const { t } = useLang();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden border-y border-white/10">
      {/* Cinematic background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(212,169,46,0.15), transparent 50%), ' +
            'linear-gradient(180deg, #080a0c 0%, #0e1114 100%)',
        }}
      />
      <div className="absolute inset-0 bg-steel-grid opacity-30" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <div className="container-px mx-auto relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-4xl font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight"
        >
          {t.cta.title}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
        >
          <button onClick={() => scrollTo('products')} className="btn-gold">
            {t.cta.primary} <ArrowRight size={16} />
          </button>
          <button onClick={() => scrollTo('calculator')} className="btn-ghost">
            <Calculator size={16} /> {t.cta.secondary}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
