import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { Reveal } from './ui/Reveal';

export const About: React.FC = () => {
  const { t } = useLang();

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="container-px mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Image collage */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-md overflow-hidden aspect-[4/3] border border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-ink-700 to-ink-900" />
            {/* Factory visual */}
            <div className="absolute inset-0 grid place-items-center">
              <div className="w-3/4">
                <div className="flex items-end gap-2 justify-center">
                  {[0,1,2,3,4,5,6,7].map((n) => (
                    <div
                      key={n}
                      className="w-4 rounded-t-sm bg-gradient-to-t from-gold-600 to-gold-400/70"
                      style={{ height: 20 + (n % 4) * 18, opacity: 0.7 + (n%3)*0.1 }}
                    />
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {[0,1,2,3,4,5,6].map((n) => (
                    <div key={n} className="h-2 flex-1 rounded-full bg-steel-400/60" />
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent" />
            <div className="absolute bottom-4 left-4 font-display text-sm font-bold uppercase tracking-widest2 text-gold-400">
              STEEL FACTORY
            </div>
          </motion.div>

          {/* Floating stat card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -bottom-6 -right-4 sm:right-6 card-dark glass p-4 sm:p-5 rounded-md"
          >
            <div className="font-display text-2xl sm:text-3xl font-bold text-gold-400">10 000+</div>
            <div className="text-xs text-steel-300 uppercase tracking-widest2 mt-1">
              {t.metrics.tonCapacity}
            </div>
          </motion.div>
        </div>

        {/* Text */}
        <div>
          <Reveal>
            <span className="section-label">{t.about.label}</span>
            <h2 className="section-title">{t.about.title}</h2>
            <p className="mt-6 text-steel-300 leading-relaxed">{t.about.text}</p>
          </Reveal>

          <div className="mt-8 space-y-3">
            {t.about.points.map((pt, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                    <Check size={12} className="text-gold-400" />
                  </span>
                  <span className="text-steel-200">{pt}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-8">
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold">
              {t.about.cta} <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
