import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Factory, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { REGIONS, REGION_VIEWBOX } from '../data/regions';
import { SectionHeading } from './ui/SectionHeading';
import { useOrder } from '../context/OrderContext';

export const SalesMap: React.FC = () => {
  const { t, lang } = useLang();
  const { openOrder } = useOrder();
  const [selected, setSelected] = useState<string | null>(null);

  const regionName = (id: string) => {
    const r = REGIONS.find((x) => x.id === id);
    if (!r) return id;
    return lang === 'uz' ? r.nameUz : lang === 'ru' ? r.nameRu : r.nameEn;
  };

  const selectedRegion = REGIONS.find((r) => r.id === selected);

  return (
    <section id="map" className="section-pad relative bg-ink-900/40 border-y border-white/5">
      <div className="container-px mx-auto">
        <SectionHeading
          label="Regions"
          title={t.map.title}
          subtitle={t.map.subtitle}
        />

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
          {/* Map */}
          <div className="card-dark relative p-4 sm:p-8 overflow-hidden">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gold-500/5 blur-3xl" />
            <div className="relative">
              <svg
                viewBox={`0 0 ${REGION_VIEWBOX.width} ${REGION_VIEWBOX.height}`}
                className="w-full h-auto"
                role="img"
                aria-label="Uzbekistan map"
              >
                {/* Country outline (stylized) */}
                <path
                  d="M8 30 L20 8 L40 4 L62 10 L78 14 L90 22 L92 34 L96 44 L88 54 L78 60 L70 66 L58 68 L48 60 L40 54 L30 48 L20 52 L12 44 L6 40 Z"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="0.5"
                />
                {REGIONS.map((r) => (
                  <g key={r.id} className="cursor-pointer">
                    <circle
                      cx={r.x}
                      cy={r.y}
                      r={r.isFactory ? 3.2 : 2.4}
                      fill={r.isFactory ? '#d4a92e' : 'rgba(255,255,255,0.25)'}
                      stroke={selected === r.id ? '#d4a92e' : 'rgba(255,255,255,0.4)'}
                      strokeWidth="0.4"
                      onClick={() => setSelected(r.id)}
                      className="transition-all"
                    />
                    {r.isFactory && (
                      <circle cx={r.x} cy={r.y} r="5" fill="rgba(212,169,46,0.15)" className="animate-ping" />
                    )}
                    <text
                      x={r.x + 3.5}
                      y={r.y + 1}
                      fontSize="2.6"
                      fill={r.isFactory ? '#d4a92e' : 'rgba(255,255,255,0.6)'}
                      className="pointer-events-none select-none"
                    >
                      {lang === 'uz' ? r.nameUz : lang === 'ru' ? r.nameRu : r.nameEn}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Region panel */}
          <div className="card-dark p-6 sm:p-8">
            <h3 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest2 text-steel-400">
              {t.map.regions.length} {t.map.title.toLowerCase()}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r.id)}
                  className={`flex items-center gap-1.5 rounded-sm border px-2 py-2 text-[11px] font-medium transition-all ${
                    r.isFactory
                      ? 'border-gold-500/40 bg-gold-500/10 text-gold-300'
                      : selected === r.id
                      ? 'border-gold-500/40 bg-gold-500/10 text-white'
                      : 'border-white/10 bg-ink-900 text-steel-300 hover:border-white/25'
                  }`}
                >
                  {r.isFactory && <Factory size={11} className="shrink-0" />}
                  {regionName(r.id)}
                </button>
              ))}
            </div>

            <AnimatePresence>
              {selectedRegion && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  className="mt-6 rounded-md border border-gold-500/30 bg-gold-500/5 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-gold-400 shrink-0" />
                      <div>
                        <div className="font-display text-sm font-bold text-white">
                          {regionName(selectedRegion.id)}
                        </div>
                        {selectedRegion.isFactory && (
                          <div className="text-[10px] uppercase tracking-wider text-gold-400">
                            {t.map.factory}
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelected(null)}
                      className="text-steel-400 hover:text-white"
                      aria-label="Close"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-steel-200">{t.map.available}</p>
                  <button
                    onClick={() => openOrder({ region: regionName(selectedRegion.id) })}
                    className="mt-3 btn-gold w-full !py-2.5 text-xs"
                  >
                    {t.map.order}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
