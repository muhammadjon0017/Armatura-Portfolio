import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PRODUCTS } from '../data/products';
import { REGIONS } from '../data/regions';
import type { OrderDraft } from '../context/OrderContext';

interface Props {
  open: boolean;
  onClose: () => void;
  initialDraft: OrderDraft | null;
}

export const OrderModal: React.FC<Props> = ({ open, onClose, initialDraft }) => {
  const { t, lang } = useLang();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    region: '',
    product: '',
    qty: '',
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setSent(false);
      setForm({
        name: '',
        phone: '',
        region: initialDraft?.region ?? '',
        product: initialDraft?.product ?? '',
        qty: initialDraft?.quantity ? String(initialDraft.quantity) : '',
      });
    }
  }, [open, initialDraft]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [open]);

  const regionName = (id: string) => {
    const r = REGIONS.find((x) => x.id === id);
    if (!r) return '';
    return lang === 'uz' ? r.nameUz : lang === 'ru' ? r.nameRu : r.nameEn;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(onClose, 2500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-lg rounded-t-2xl sm:rounded-2xl card-dark overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h3 className="font-display text-lg font-bold text-white">{t.orderModal.title}</h3>
              <button onClick={onClose} aria-label={t.orderModal.close} className="rounded-md p-1.5 text-steel-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h4 className="font-display text-lg font-bold text-white">{t.orderModal.success}</h4>
                <p className="mt-2 text-sm text-steel-300">{t.orderModal.successText}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="p-6 space-y-4">
                <div>
                  <label className="mb-1 block text-xs text-steel-400">{t.orderModal.name}</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Ism" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-steel-400">{t.orderModal.phone}</label>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" placeholder="+998" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-steel-400">{t.orderModal.region}</label>
                  <select value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} className="input-field">
                    <option value="">—</option>
                    {REGIONS.map((r) => (
                      <option key={r.id} value={r.id}>{regionName(r.id)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-steel-400">{t.orderModal.product}</label>
                  <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="input-field">
                    <option value="">—</option>
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={`Ø${p.diameter} mm`}>Ø{p.diameter} mm</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-steel-400">{t.orderModal.qty}</label>
                  <input required type="number" min="0" step="0.1" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} className="input-field" placeholder="10" />
                </div>
                <button type="submit" className="btn-gold w-full">
                  <Send size={16} /> {t.orderModal.submit}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
