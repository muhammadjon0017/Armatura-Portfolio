import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { REVIEWS } from '../data/reviews';
import { SectionHeading } from './ui/SectionHeading';

export const Reviews: React.FC = () => {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => setIndex((i) => (i + 1) % (REVIEWS.length - 1));
  const prev = () => setIndex((i) => (i - 1 + (REVIEWS.length - 1)) % (REVIEWS.length - 1));

  useEffect(() => {
    timer.current = setInterval(next, 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const visible = REVIEWS.slice(index, index + 2);

  return (
    <section id="reviews" className="section-pad relative overflow-hidden">
      <div className="container-px mx-auto">
        <SectionHeading label="Reviews" title={t.reviews.title} subtitle={t.reviews.subtitle} />

        <div className="relative">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {visible.map((r, i) => (
              <motion.div
                key={`${r.id}-${index}`}
                initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="card-dark relative p-6 sm:p-8"
              >
                <Quote size={40} className="absolute top-6 right-6 text-gold-500/20" />
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} size={15} className="fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-steel-200 leading-relaxed">"{r.text}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 font-display text-sm font-bold text-gold-400">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-white">{r.name}</div>
                    <div className="text-xs text-steel-400">
                      {r.company} · {r.region}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-steel-300 transition-colors hover:border-gold-500 hover:text-gold-400"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {REVIEWS.slice(0, REVIEWS.length - 1).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/20'
                  }`}
                  aria-label={`review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-steel-300 transition-colors hover:border-gold-500 hover:text-gold-400"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
