/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HelpOption } from './data/corporateData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SolutionsSection } from './components/SolutionsSection';
import { AboutSection } from './components/AboutSection';
import { GlobalOperationsSection } from './components/GlobalOperationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedHelpOption, setSelectedHelpOption] =
    useState<HelpOption>('B2B Growth');

  const scrollToContact = (option?: HelpOption) => {
    if (option) {
      setSelectedHelpOption(option);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      const firstInput = contactEl.querySelector<HTMLInputElement>('input');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 400);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1E36]">
      <Header onPartnerClick={() => scrollToContact()} />

      <main className="flex-1">
        <HeroSection />
        <SolutionsSection
          onSelectSolution={(option) => scrollToContact(option)}
        />
        <AboutSection />
        <GlobalOperationsSection />
        <ContactSection selectedHelpOption={selectedHelpOption} />
      </main>

      <Footer />
    </div>
  );
}
