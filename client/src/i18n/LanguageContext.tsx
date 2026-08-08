import React, { createContext, useContext, useMemo, useState } from 'react';
import { translations, type Lang, type Translation } from './translations';

interface LanguageCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageCtx>({
  lang: 'uz',
  setLang: () => {},
  t: translations.uz as unknown as Translation,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<Lang>('uz');

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang] as unknown as Translation,
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);

export const formatNumber = (n: number): string =>
  n.toLocaleString('ru-RU').replace(/,/g, ' ');
