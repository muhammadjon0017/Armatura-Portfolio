import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PRODUCTS } from '../data/products';
import { formatNumber } from '../lib/format';
import { SectionHeading } from './ui/SectionHeading';
import { useOrder } from '../context/OrderContext';

export const PriceTable: React.FC = () => {
  const { t } = useLang();
  const { openOrder } = useOrder();

  return (
    <section id="prices" className="section-pad relative bg-ink-900/40 border-y border-white/5">
      <div className="container-px mx-auto">
        <SectionHeading
          label="Prices"
          title={t.priceTable.title}
          subtitle={t.priceTable.subtitle}
        />

        <div className="card-dark overflow-hidden">
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-ink-900/60">
                  <th className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-widest2 text-gold-400">
                    {t.priceTable.diameter}
                  </th>
                  <th className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                    {t.priceTable.weight1m}
                  </th>
                  <th className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                    {t.priceTable.price}
                  </th>
                  <th className="px-6 py-4 font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                    {t.priceTable.availability}
                  </th>
                  <th className="px-6 py-4 text-right font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                    {t.priceTable.order}
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="border-b border-white/5 transition-colors hover:bg-gold-500/5"
                  >
                    <td className="px-6 py-4 font-display text-lg font-bold text-white">
                      Ø{p.diameter} mm
                    </td>
                    <td className="px-6 py-4 text-steel-300">
                      {p.weightPerMeter.toFixed(3)} kg
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{formatNumber(p.priceKg)} so'm/kg</div>
                      <div className="text-xs text-gold-400">{formatNumber(p.priceKg * 1000)} so'm/t</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          p.available
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            p.available ? 'bg-emerald-400' : 'bg-amber-400'
                          }`}
                        />
                        {p.available ? t.priceTable.available : t.products.onOrder}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() =>
                          openOrder({ product: `Ø${p.diameter} mm`, diameter: p.diameter })
                        }
                        className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wider text-gold-400 transition-colors hover:text-gold-300"
                      >
                        {t.priceTable.order} <ArrowRight size={14} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-white/5">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-bold text-white">Ø{p.diameter} mm</div>
                  <div className="text-xs text-steel-400">{p.weightPerMeter.toFixed(3)} kg/m</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gold-400">
                    {formatNumber(p.priceKg * 1000)} so'm/t
                  </div>
                  <div className="text-[10px] text-steel-400">
                    {p.available ? t.priceTable.available : t.products.onOrder}
                  </div>
                </div>
                <button
                  onClick={() => openOrder({ product: `Ø${p.diameter} mm`, diameter: p.diameter })}
                  className="btn-ghost !px-3 !py-1.5 text-[10px] shrink-0"
                >
                  {t.priceTable.order}
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-steel-500">{t.priceTable.note}</p>
      </div>
    </section>
  );
};
