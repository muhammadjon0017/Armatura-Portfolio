import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, ShieldCheck } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PRODUCTS } from '../data/products';
import { REGIONS } from '../data/regions';

export const QuickOrderCard: React.FC = () => {
  const { t, lang } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    region: '',
    product: '',
    qty: '',
  });

  const regionName = (id: string) => {
    const r = REGIONS.find((x) => x.id === id);
    if (!r) return id;
    return lang === 'uz' ? r.nameUz : lang === 'ru' ? r.nameRu : r.nameEn;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', phone: '', region: '', product: '', qty: '' });
    }, 4000);
  };

  return (
    <div className="relative card-dark p-6 sm:p-8 shadow-card">
      {/* top accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-display text-lg font-bold tracking-wider text-white">
          {t.quickOrder.title}
        </h3>
        <span className="flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
          <ShieldCheck size={12} /> 24/7
        </span>
      </div>

      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-10 text-center"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 border border-gold-500/40">
            <Send size={22} className="text-gold-400" />
          </div>
          <p className="font-display text-sm font-semibold text-white">✓</p>
          <p className="mt-2 text-sm text-steel-300">{t.quickOrder.success}</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="mb-1 block text-xs text-steel-400">{t.quickOrder.name}</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
              placeholder="Ism"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-steel-400">{t.quickOrder.phone}</label>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field"
              placeholder="+998"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs text-steel-400">{t.quickOrder.region}</label>
              <select
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="input-field"
              >
                <option value="">—</option>
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {lang === 'uz' ? r.nameUz : lang === 'ru' ? r.nameRu : r.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-steel-400">{t.quickOrder.product}</label>
              <select
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                className="input-field"
              >
                <option value="">Ø</option>
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.diameter}>
                    Ø{p.diameter} mm
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-steel-400">{t.quickOrder.qty}</label>
            <input
              required
              type="number"
              min="0"
              step="0.1"
              value={form.qty}
              onChange={(e) => setForm({ ...form, qty: e.target.value })}
              className="input-field"
              placeholder="10"
            />
          </div>
          <button type="submit" className="btn-gold w-full">
            {t.quickOrder.submit}
          </button>
          <p className="text-center text-[10px] text-steel-500">
            {regionName(form.region) || 'Namangan, O\'zbekiston'}
          </p>
        </form>
      )}
    </div>
  );
};
