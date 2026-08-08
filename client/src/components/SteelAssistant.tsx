import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, ShieldCheck } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { PRODUCTS, pricePerKg } from '../data/products';
import { formatNumber } from '../lib/format';

interface Msg {
  from: 'bot' | 'user';
  text: string;
}

const getBotReply = (input: string, t: any): string => {
  const lower = input.toLowerCase();

  // Diameter / price queries
  const diameterMatch = lower.match(/(\d{1,2})/);
  if (/(narx|price|qancha|сколько|how much|cost)/.test(lower)) {
    if (diameterMatch) {
      const d = parseInt(diameterMatch[1]);
      const found = PRODUCTS.find((p) => p.diameter === d);
      if (found) {
        return `Ø${d} mm armatura: ${formatNumber(found.priceKg)} so'm/kg (${formatNumber(found.priceKg * 1000)} so'm/tonna). ${found.available ? 'Omborda mavjud.' : 'Buyurtma asosida.'} Buyurtma berishni istaysizmi?`;
      }
    }
    return `Hozirgi narxlar: ${PRODUCTS.filter(p=>p.available).map((p) => `Ø${p.diameter} — ${formatNumber(p.priceKg*1000)} so'm/t`).join(', ')}. Aniq narx uchun buyurtma qoldiring.`;
  }

  // Foundation / quantity help
  if (/(poydevor|fundament|foundation|uy|house|home)/.test(lower)) {
    return 'Albatta. Kerakli armatura miqdorini aniqlashga yordam beraman. Poydevor o\'lchamlarini (uzunlik, en) kiriting. Aks holda taxminiy hisob uchun kalkulyatordan foydalaning.';
  }

  if (/(sifat|quality|sertifikat|certificate)/.test(lower)) {
    return 'Bizning armatura GOST/O\'zSt talablariga muvofiq va laboratoriya nazoratidan o\'tgan. Sertifikatlar mavjud.';
  }

  if (/(salam|salom|hello|hi|assalom)/.test(lower)) {
    return 'Assalomu alaykum! Qaysi diametr armatura kerak? Yoki narxlar, miqdor hisobi bo\'yicha yordam bera olaman.';
  }

  if (/(yetkazib|delivery|transport|dostavka)/.test(lower)) {
    return 'O\'zbekiston bo\'ylab yetkazib berish mavjud. Asosiy faoliyat — sotuv, yetkazib berish xariddan keyin qo\'shimcha xizmat sifatida.';
  }

  return 'Tushunishga harakat qilaman. Diametr (masalan Ø12), narx yoki miqdor bo\'yicha so\'rang. Muhandislik hisob-kitoblari mutaxassis tomonidan tasdiqlanishi kerak.';
};

export const SteelAssistant: React.FC = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: t.assistant.greeting }]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    setMsgs((m) => [...m, { from: 'user', text: input }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: getBotReply(input, t) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-ink-950 shadow-glow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t.assistant.name}
      >
        {open ? <X size={24} /> : <Bot size={26} />}
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-ink-950" />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="fixed bottom-24 right-5 z-[90] w-[calc(100vw-2.5rem)] max-w-sm card-dark overflow-hidden rounded-2xl shadow-card"
          >
            {/* Header */}
            <div className="flex items-center gap-3 bg-ink-900 border-b border-white/10 p-4">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 border border-gold-500/40">
                  <Bot size={20} className="text-gold-400" />
                </div>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-ink-900" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">{t.assistant.name}</div>
                <div className="text-xs text-emerald-400">{t.assistant.online}</div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-ink-950/60">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-gold-500 text-ink-950'
                        : 'bg-ink-800 border border-white/10 text-steel-100'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-lg bg-ink-800 border border-white/10 px-3.5 py-2.5">
                    <div className="flex gap-1">
                      {[0,1,2].map((d) => (
                        <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-steel-400" animate={{ opacity: [0.3,1,0.3] }} transition={{ duration: 1, repeat: Infinity, delay: d*0.2 }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Disclaimer */}
            <div className="flex items-start gap-1.5 px-4 py-2 bg-amber-500/5 border-t border-amber-500/10">
              <ShieldCheck size={12} className="text-amber-400 mt-0.5 shrink-0" />
              <p className="text-[10px] text-steel-400 leading-snug">{t.assistant.disclaimer}</p>
            </div>

            {/* Input */}
            <form onSubmit={send} className="flex gap-2 p-3 border-t border-white/10 bg-ink-900">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.assistant.placeholder}
                className="input-field !py-2.5 flex-1"
              />
              <button type="submit" className="btn-gold !px-4 !py-2.5" aria-label={t.assistant.send}>
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
