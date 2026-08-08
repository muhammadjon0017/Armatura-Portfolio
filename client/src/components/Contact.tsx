import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { SectionHeading } from './ui/SectionHeading';

export const Contact: React.FC = () => {
  const { t } = useLang();

const items = [
    { icon: MapPin, label: t.contact.address, value: 'Namangan, O\'zbekiston' },
    { icon: Phone, label: t.contact.phone, value: t.common.phone },
    { icon: Send, label: t.contact.telegram, value: '@SENIOR_oo17' },
    { icon: Clock, label: t.contact.hours, value: t.contact.hoursValue },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-px mx-auto">
        <SectionHeading label="Contact" title={t.contact.title} subtitle={t.contact.subtitle} />

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Info */}
          <div className="card-dark p-6 sm:p-8">
            <div className="space-y-4">
              {items.map((it, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-center gap-4 rounded-md border border-white/5 bg-ink-900 p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-gold-500/30 bg-gold-500/5 text-gold-400">
                    <it.icon size={20} />
                  </span>
                  <div>
                    <div className="text-xs text-steel-400">{it.label}</div>
                    <div className="font-display text-sm font-semibold text-white">{it.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
<a
                href="https://t.me/SENIOR_oo17"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1"
              >
                <Send size={16} /> {t.contact.telegramBtn}
              </a>
              <a href={`tel:${t.common.phone.replace(/\s/g, '')}`} className="btn-ghost flex-1">
                <Phone size={16} /> {t.contact.callBtn}
              </a>
            </div>
          </div>

          {/* Map placeholder (Google Maps compatible) */}
          <div className="card-dark relative overflow-hidden min-h-[320px]">
            <div className="absolute inset-0 bg-gradient-to-br from-ink-700 to-ink-900" />
            <div className="absolute inset-0 bg-steel-grid opacity-30" />
            {/* Stylized map pin */}
            <div className="absolute inset-0 grid place-items-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10">
                  <MapPin size={24} className="text-gold-400" />
                </div>
                <div className="mt-2 font-display text-sm font-semibold text-white">
                  Namangan, O\'zbekiston
                </div>
                <div className="text-xs text-steel-400">Google Maps</div>
              </motion.div>
            </div>
            <div className="absolute bottom-3 left-3 right-3 rounded-md border border-white/10 bg-ink-950/70 p-3 text-center text-xs text-steel-400">
              Namangan shahri · Mo\'ljal: zavod hududi
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
