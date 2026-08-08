import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calculator, ChevronDown } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { QuickOrderCard } from './QuickOrderCard';
import { useOrder } from '../context/OrderContext';

const Particles: React.FC = () => {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const particles = Array.from({ length: 26 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((_, i) => {
        const left = (i * 37) % 100;
        const delay = (i % 10) * 0.8;
        const duration = 6 + (i % 5);
        const size = 2 + (i % 3);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold-400/40"
            style={{ left: `${left}%`, width: size, height: size }}
            animate={{ y: [0, -120, 0], opacity: [0, 0.7, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}
    </div>
  );
};

const HeroBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Cinematic factory imagery via layered gradients + texture */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 30%, rgba(212,169,46,0.12), transparent 45%), ' +
            'radial-gradient(circle at 20% 80%, rgba(120,60,20,0.25), transparent 50%), ' +
            'linear-gradient(180deg, #050607 0%, #0a0c0e 60%, #050607 100%)',
        }}
      />
      {/* Steel texture overlay */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,0.02) 0 2px, transparent 2px 40px)',
        }}
      />
      {/* Glowing hot steel glow */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 h-96 w-[80%] rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="absolute inset-0 bg-steel-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
    </div>
  );
};

export const Hero: React.FC = () => {
  const { t } = useLang();
  const { openOrder } = useOrder();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <HeroBackground />
      <Particles />

      <div className="container-px mx-auto relative z-10 grid lg:grid-cols-[1.25fr_0.75fr] gap-12 items-center pt-28 pb-20 w-full">
        {/* Left content */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span className="font-display text-xs font-semibold uppercase tracking-widest2 text-gold-300">
              {t.hero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            {t.hero.headline1}
            <br />
            <span className="text-steel-300">{t.hero.headline2}</span>
            <br />
            <span className="text-gold-400">{t.hero.headline3}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base sm:text-lg text-steel-300 leading-relaxed">
            {t.hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col sm:flex-row gap-4">
            <button onClick={() => scrollTo('products')} className="btn-gold">
              {t.hero.ctaPrimary} <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollTo('calculator')} className="btn-ghost">
              <Calculator size={16} /> {t.hero.ctaSecondary}
            </button>
          </motion.div>

          {/* Trust line */}
          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-steel-400">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-400" /> 10 000+ tonna/yil
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-400" /> 500+ mijoz
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-gold-400" /> 12 yil tajriba
            </span>
          </motion.div>
        </motion.div>

        {/* Quick order card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block"
        >
          <QuickOrderCard />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('metrics')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-steel-400 hover:text-gold-400 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label={t.hero.scroll}
      >
        <span className="font-display text-[10px] uppercase tracking-widest2">{t.hero.scroll}</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
};
