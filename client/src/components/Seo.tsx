import React from 'react';
import { useLang } from '../i18n/LanguageContext';

export const Seo: React.FC = () => {
  const { lang } = useLang();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'NAMANGAN STEEL',
    description:
      'Namangandan O\'zbekiston bo\'ylab sifatli armatura. Ishlab chiqaruvchidan to\'g\'ridan-to\'g\'ri, ulgurji va chakana savdo.',
    address: { '@type': 'PostalAddress', addressLocality: 'Namangan', addressCountry: 'UZ' },
    telephone: '+998901234567',
    url: 'https://namangansteel.uz',
    sameAs: ['https://t.me/namangansteel'],
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Armatura Ø8 mm' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Armatura Ø12 mm' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Armatura Ø16 mm' } },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
};
