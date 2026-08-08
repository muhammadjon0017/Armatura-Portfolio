import React from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { OrderProvider } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustMetrics } from './components/TrustMetrics';
import { Products } from './components/Products';
import { PriceTable } from './components/PriceTable';
import { RebarCalculator } from './components/RebarCalculator';
import { About } from './components/About';
import { Process } from './components/Process';
import { WhyUs } from './components/WhyUs';
import { SalesMap } from './components/SalesMap';
import { Customers } from './components/Customers';
import { Quality } from './components/Quality';
import { Reviews } from './components/Reviews';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SteelAssistant } from './components/SteelAssistant';
import { Seo } from './components/Seo';

export default function App() {
  return (
    <LanguageProvider>
      <Seo />
      <OrderProvider>
        <div className="min-h-screen bg-ink-950 text-white">
          <Navbar />
          <main>
            <Hero />
            <TrustMetrics />
            <Products />
            <PriceTable />
            <RebarCalculator />
            <About />
            <Process />
            <WhyUs />
            <SalesMap />
            <Customers />
            <Quality />
            <Reviews />
            <CTA />
            <Contact />
          </main>
          <Footer />
          <SteelAssistant />
        </div>
      </OrderProvider>
    </LanguageProvider>
  );
}
