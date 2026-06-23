/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language } from './types';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import GalleryMasonry from './components/GalleryMasonry';
import FeaturedPortfolio from './components/FeaturedPortfolio';
import AboutSection from './components/AboutSection';
import StudioCollaboration from './components/StudioCollaboration';
import RatesAndFaq from './components/RatesAndFaq';
import BookingCalendar from './components/BookingCalendar';
import Footer from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('jp');

  return (
    <div className="min-h-screen bg-[#090909] text-neutral-200 selection:bg-neon-blue selection:text-black">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        onBookNowClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })} 
      />
      
      <main>
        <HeroSection 
          language={language} 
          onBookClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          onPortfolioClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
        />
        
        {/* Gallery / Archive */}
        <section id="work" className="bg-[#090909]">
          <GalleryMasonry 
            language={language} 
            onPhotoClick={(id) => console.log('Photo clicked:', id)}
          />
          <FeaturedPortfolio 
            language={language} 
            onPhotoClick={(id) => console.log('Photo clicked:', id)}
            onExploreMoreClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          />
        </section>

        {/* Philosophy */}
        <AboutSection language={language} />

        {/* Studios */}
        <StudioCollaboration language={language} />

        {/* Calendar and Bookings */}
        <BookingCalendar language={language} />

        {/* FAQ & Pricing details */}
        <RatesAndFaq language={language} />
      </main>

      <Footer language={language} />
    </div>
  );
}
