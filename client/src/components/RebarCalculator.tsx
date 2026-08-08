import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, RotateCcw, ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { Translation } from '../i18n/translations';
import { PRODUCTS, pricePerKg, weightPerMeter } from '../data/products';
import { formatNumber } from '../lib/format';
import { SectionHeading } from './ui/SectionHeading';
import { useOrder } from '../context/OrderContext';

type Unit = 'kg' | 'tonna' | 'metr' | 'dona';

const UNIT_VALUES: Unit[] = ['kg', 'tonna', 'metr', 'dona'];

const unitLabelKey: Record<Unit, keyof Translation['calculator']> = {
  kg: 'kg',
  tonna: 'tonne',
  metr: 'metre',
  dona: 'piece',
};

export const RebarCalculator: React.FC = () => {
  const { t } = useLang();
  const { openOrder } = useOrder();
  const [diameter, setDiameter] = useState(12);
  const [qty, setQty] = useState(5);
  const [unit, setUnit] = useState<Unit>('tonna');

  const result = useMemo(() => {
    const wpm = weightPerMeter(diameter);
    const pricePerKgV = pricePerKg(diameter);
    let totalKg = 0;
    let totalMeters = 0;
    let totalPieces = 0;

    switch (unit) {
      case 'kg':
        totalKg = qty;
        totalMeters = totalKg / wpm;
        break;
      case 'tonna':
        totalKg = qty * 1000;
        totalMeters = totalKg / wpm;
        break;
      case 'metr':
        totalMeters = qty;
        totalKg = totalMeters * wpm;
        break;
      case 'dona':
        totalMeters = qty * 6; // standard 6m rebar
        totalKg = totalMeters * wpm;
        totalPieces = qty;
        break;
    }

    const totalPrice = totalKg * pricePerKgV;
    const pricePerUnit =
      unit === 'kg'
        ? pricePerKgV
        : unit === 'tonna'
        ? pricePerKgV * 1000
        : unit === 'metr'
        ? pricePerKgV * wpm
        : pricePerKgV * wpm * 6;

    return {
      totalKg,
      totalMeters,
      totalPieces,
      totalPrice,
      pricePerUnit,
      wpm,
    };
  }, [diameter, qty, unit]);

  const reset = () => {
    setDiameter(12);
    setQty(5);
    setUnit('tonna');
  };

  return (
    <section id="calculator" className="section-pad relative">
      <div className="container-px mx-auto">
        <SectionHeading
          label="Calculator"
          title={t.calculator.title}
          subtitle={t.calculator.subtitle}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Inputs */}
          <div className="card-dark p-6 sm:p-8">
            <div className="mb-6">
              <label className="mb-2 block font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                {t.calculator.diameter}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {PRODUCTS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setDiameter(p.diameter)}
                    className={`rounded-sm border py-3 font-display text-sm font-semibold transition-all ${
                      diameter === p.diameter
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                        : 'border-white/10 bg-ink-900 text-steel-300 hover:border-white/20'
                    }`}
                  >
                    Ø{p.diameter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="mb-2 block font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                {t.calculator.quantity}
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={qty}
                onChange={(e) => setQty(parseFloat(e.target.value) || 0)}
                className="input-field font-display text-xl font-semibold"
              />
            </div>

            <div className="mb-8">
              <label className="mb-2 block font-display text-xs font-semibold uppercase tracking-widest2 text-steel-300">
                {t.calculator.unit}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {UNIT_VALUES.map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`rounded-sm border py-2.5 font-display text-xs font-semibold uppercase transition-all ${
                      unit === u
                        ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                        : 'border-white/10 bg-ink-900 text-steel-300 hover:border-white/20'
                    }`}
                  >
{t.calculator[unitLabelKey[u]]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() =>
                  openOrder({
                    product: `Ø${diameter} mm`,
                    diameter,
                    quantity: qty,
                    unit,
                    price: result.totalPrice,
                  })
                }
                className="btn-gold flex-1"
              >
                {t.calculator.order} <ArrowRight size={16} />
              </button>
              <button onClick={reset} className="btn-ghost flex-1">
                <RotateCcw size={16} /> {t.calculator.reset}
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="relative card-dark p-6 sm:p-8 overflow-hidden">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-2">
                <Calculator size={18} className="text-gold-400" />
                <span className="font-display text-xs font-semibold uppercase tracking-widest2 text-gold-400">
                  {t.calculator.result}
                </span>
              </div>

              <div className="mb-6 flex items-end justify-between rounded-sm bg-ink-900 p-4 border border-white/5">
                <div>
                  <div className="text-xs text-steel-400">{t.calculator.totalWeight}</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${result.totalKg}-${unit}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="font-display text-3xl sm:text-4xl font-bold text-white"
                    >
                      {formatNumber(result.totalKg)} kg
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="text-right">
                  <div className="text-xs text-steel-400">{t.calculator.estPrice}</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${result.totalPrice}-${unit}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="font-display text-2xl sm:text-3xl font-bold text-gold-400"
                    >
                      {formatNumber(result.totalPrice)} so'm
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <ResultBox
                  label={t.calculator.estQty}
                  value={
                    unit === 'dona' && result.totalPieces
                      ? `${formatNumber(result.totalPieces)} dona`
                      : `${formatNumber(result.totalMeters)} m`
                  }
                />
                <ResultBox
                  label="1 m"
                  value={`${result.wpm.toFixed(3)} kg`}
                />
                <ResultBox
                  label={t.calculator.pricePerUnit}
                  value={`${formatNumber(result.pricePerUnit)} so'm`}
                />
              </div>

              <p className="mt-6 text-xs text-steel-500">
                * {t.priceTable.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ResultBox: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-sm bg-ink-900/60 border border-white/5 p-3">
    <div className="text-[10px] uppercase tracking-wider text-steel-400">{label}</div>
    <div className="mt-1 font-display text-sm sm:text-base font-bold text-white">{value}</div>
  </div>
);
