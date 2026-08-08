import React from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from '../i18n/LanguageContext';

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ value, suffix = '', duration = 1.8 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  const formatted =
    value >= 1000
      ? `${Math.round(display).toLocaleString('ru-RU').replace(/,/g, ' ')}`
      : `${Math.round(display)}`;

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const METRICS = [
  { value: 10000, suffix: '+', labelKey: 'tonCapacity' },
  { value: 500, suffix: '+', labelKey: 'clients' },
  { value: 12, suffix: '+', labelKey: 'years' },
  { value: 100, suffix: '%', labelKey: 'quality' },
] as const;

export const TrustMetrics: React.FC = () => {
  const { t } = useLang();
  return (
    <section id="metrics" className="relative border-y border-white/10 bg-ink-900">
      <div className="container-px mx-auto py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.labelKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-gold-400 tracking-tight">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-2 h-px w-10 bg-gold-500/40" />
              <div className="mt-2 font-display text-xs sm:text-sm font-medium uppercase tracking-widest2 text-steel-300">
                {t.metrics[m.labelKey]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
