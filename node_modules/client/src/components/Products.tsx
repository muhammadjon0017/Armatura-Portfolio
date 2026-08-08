import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PRODUCTS } from '../data/products';
import { formatNumber } from '../lib/format';
import { SectionHeading } from './ui/SectionHeading';
import { useOrder } from '../context/OrderContext';

const diameters = [8, 10, 12, 14, 16, 18, 20];

export const Products: React.FC = () => {
  const { t } = useLang();
  const { openOrder } = useOrder();
  const [dFilter, setDFilter] = useState<number | null>(null);
  const [stockFilter, setStockFilter] = useState<'all' | 'stock'>('all');

  const filtered = PRODUCTS.filter(
    (p) =>
      (!dFilter || p.diameter === dFilter) &&
      (stockFilter === 'all' || p.available),
  );

  return (
    <section id="products" className="section-pad relative">
      <div className="container-px mx-auto">
        <SectionHeading
          label="Products"
          title={t.products.title}
          subtitle={t.products.subtitle}
        />

        {/* Filters */}
        <div className="mb-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-sm border border-white/10 bg-ink-900 p-1.5">
            <button
              onClick={() => setDFilter(null)}
              className={`px-3 py-1.5 font-display text-xs font-semibold uppercase transition-colors ${
                dFilter === null ? 'bg-gold-500 text-ink-950' : 'text-steel-300 hover:text-white'
              }`}
            >
              {t.products.all}
            </button>
            {diameters.map((d) => (
              <button
                key={d}
                onClick={() => setDFilter((cur) => (cur === d ? null : d))}
                className={`px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                  dFilter === d ? 'bg-gold-500 text-ink-950' : 'text-steel-300 hover:text-white'
                }`}
              >
                Ø{d}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 rounded-sm border border-white/10 bg-ink-900 p-1.5">
            <button
              onClick={() => setStockFilter('all')}
              className={`px-3 py-1.5 font-display text-xs font-semibold uppercase transition-colors ${
                stockFilter === 'all' ? 'bg-gold-500 text-ink-950' : 'text-steel-300 hover:text-white'
              }`}
            >
              {t.products.all}
            </button>
            <button
              onClick={() => setStockFilter('stock')}
              className={`px-3 py-1.5 font-display text-xs font-semibold uppercase transition-colors ${
                stockFilter === 'stock' ? 'bg-gold-500 text-ink-950' : 'text-steel-300 hover:text-white'
              }`}
            >
              {t.products.inStock}
            </button>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group card-dark relative overflow-hidden p-5 sm:p-6 flex flex-col"
            >
              {/* Product visual */}
              <div className="relative mb-4 flex h-28 items-center justify-center overflow-hidden rounded-sm bg-gradient-to-b from-ink-700 to-ink-900 border border-white/5">
                {/* rebar stack visual */}
                <div className="flex items-end gap-1.5">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className={`w-3 rounded-full bg-gradient-to-b ${
                        n % 2 === 0
                          ? 'from-steel-300 to-steel-500'
                          : 'from-gold-400 to-gold-600'
                      }`}
                      style={{ height: 40 + n * 8, opacity: 0.9 - n * 0.12 }}
                    />
                  ))}
                </div>
                <div className="absolute bottom-1 left-2 font-display text-2xl font-bold text-white/90">
                  Ø{p.diameter}
                </div>
                <div className="absolute top-2 right-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                  {p.available ? t.products.available : t.products.onOrder}
                </div>
              </div>

              <div className="flex-1">
                <h3 className="font-display text-2xl font-bold text-white">
                  Ø{p.diameter} mm
                </h3>
                <p className="mt-1 text-xs text-steel-400">
                  {t.products.weight}:{' '}
                  <span className="text-white">{p.weightPerMeter.toFixed(3)} kg</span>
                </p>
                <div className="mt-3 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-steel-400">1 kg</span>
                    <span className="font-medium text-white">{formatNumber(p.priceKg)} so'm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-steel-400">1 tonna</span>
                    <span className="font-semibold text-gold-400">{formatNumber(p.priceKg * 1000)} so'm</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  openOrder({ product: `Ø${p.diameter} mm`, diameter: p.diameter })
                }
                className="mt-4 btn-ghost w-full !py-2.5 text-xs group-hover:border-gold-500 group-hover:text-gold-400"
              >
                {t.products.order} <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
