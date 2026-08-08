import React from 'react';
import { Send, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { Logo } from './ui/Logo';

export const Footer: React.FC = () => {
  const { t } = useLang();

  const navLinks = [
    { key: 'home', href: '#home' },
    { key: 'products', href: '#products' },
    { key: 'prices', href: '#prices' },
    { key: 'calculator', href: '#calculator' },
    { key: 'about', href: '#about' },
    { key: 'contact', href: '#contact' },
  ];

  const scrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-px mx-auto py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 text-sm text-steel-400 max-w-xs">{t.footer.tagline}</p>
            <div className="mt-5 flex gap-3">
<a href="https://t.me/SENIOR_oo17" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-steel-300 transition-colors hover:border-gold-500 hover:text-gold-400">
                <Send size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-steel-300 transition-colors hover:border-gold-500 hover:text-gold-400">
                <Instagram size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-steel-300 transition-colors hover:border-gold-500 hover:text-gold-400">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest2 text-gold-400">
              {t.footer.nav}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.key}>
                  <a
                    href={l.href}
                    onClick={(e) => scrollTo(e, l.href)}
                    className="text-sm text-steel-300 transition-colors hover:text-gold-400"
                  >
                    {t.nav[l.key as keyof typeof t.nav]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest2 text-gold-400">
              {t.footer.products}
            </h4>
            <ul className="space-y-2.5">
              {['8', '10', '12', '14', '16', '18', '20'].map((d) => (
                <li key={d}>
                  <a
                    href="#products"
                    onClick={(e) => scrollTo(e, '#products')}
                    className="text-sm text-steel-300 transition-colors hover:text-gold-400"
                  >
                    Ø{d} mm
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-display text-xs font-semibold uppercase tracking-widest2 text-gold-400">
              {t.contact.title}
            </h4>
            <ul className="space-y-3 text-sm text-steel-300">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-0.5 text-gold-400 shrink-0" />
                Namangan, O\'zbekiston
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-gold-400 shrink-0" />
                <a href={`tel:${t.common.phone.replace(/\s/g, '')}`} className="hover:text-gold-400">
                  {t.common.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-gold-400 shrink-0" />
                info@namangansteel.uz
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6">
          <div className="text-xs text-steel-500">
            © {new Date().getFullYear()} NAMANGAN STEEL. {t.footer.rights}
          </div>
          <div className="flex items-center gap-4 text-xs text-steel-500">
            <span>UZ / RU / EN</span>
            <span className="h-1 w-1 rounded-full bg-gold-500" />
            <span>Namangan, O\'zbekiston</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
