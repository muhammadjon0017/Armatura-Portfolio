import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import { useLang, formatNumber } from '../i18n/LanguageContext';
import { Logo } from './ui/Logo';
import { useOrder } from '../context/OrderContext';

const NAV_KEYS = [
  'home',
  'products',
  'prices',
  'calculator',
  'about',
  'regions',
  'contact',
] as const;

export const Navbar: React.FC = () => {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openOrder } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const sectionIds: Record<string, string> = {
    home: 'home',
    products: 'products',
    prices: 'prices',
    calculator: 'calculator',
    about: 'about',
    regions: 'map',
    contact: 'contact',
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-xl border-b border-white/10 shadow-card'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-px mx-auto flex h-16 sm:h-20 items-center justify-between">
        <button onClick={() => scrollTo('home')} className="shrink-0" aria-label="Home">
          <Logo size="sm" />
        </button>

        {/* Desktop nav */}
        <ul className="hidden xl:flex items-center gap-1">
          {NAV_KEYS.map((key) => (
            <li key={key}>
              <button
                onClick={() => scrollTo(sectionIds[key])}
                className="px-3 py-2 font-display text-[13px] font-medium uppercase tracking-wide text-steel-200 transition-colors hover:text-gold-400"
              >
                {t.nav[key]}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          {/* Phone */}
          <a
            href={`tel:${t.common.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold-400"
          >
            <Phone size={15} className="text-gold-400" />
            <span className="whitespace-nowrap">{t.common.phone}</span>
          </a>

          {/* Language switcher */}
          <div className="flex items-center gap-1 rounded-sm border border-white/10 bg-white/5 p-0.5">
            {(['uz', 'ru', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2.5 py-1 font-display text-xs font-semibold uppercase tracking-wider transition-colors ${
                  lang === l
                    ? 'bg-gold-500 text-ink-950'
                    : 'text-steel-300 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <button onClick={() => openOrder()} className="btn-gold !px-5 !py-2.5 text-xs">
            Buyurtma
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <div className="flex items-center gap-1 rounded-sm border border-white/10 bg-white/5 p-0.5">
            {(['uz', 'ru', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-0.5 font-display text-[10px] font-semibold uppercase transition-colors ${
                  lang === l ? 'bg-gold-500 text-ink-950' : 'text-steel-300'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-sm border border-white/10 p-2 text-white"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-ink-950/95 backdrop-blur-xl border-t border-white/10"
          >
            <ul className="container-px py-4 flex flex-col gap-1">
              {NAV_KEYS.map((key) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(sectionIds[key])}
                    className="w-full py-3 text-left font-display text-base font-medium text-steel-100 transition-colors hover:text-gold-400 border-b border-white/5"
                  >
                    {t.nav[key]}
                  </button>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={`tel:${t.common.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 py-2 text-sm font-semibold text-white"
                >
                  <Phone size={15} className="text-gold-400" /> {t.common.phone}
                </a>
              </li>
              <li className="pb-2">
                <button onClick={() => { setMobileOpen(false); openOrder(); }} className="btn-gold w-full">
                  Buyurtma berish
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
