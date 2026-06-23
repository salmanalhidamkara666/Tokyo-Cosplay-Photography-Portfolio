import { useState, useEffect } from 'react';
import { Camera, Instagram, Twitter, Menu, X, Globe, MessageSquare } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onBookNowClick: () => void;
}

export default function Header({ language, setLanguage, onBookNowClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: { en: 'Portfolio', jp: 'ポートフォリオ' }, href: '#portfolio' },
    { label: { en: 'Gallery', jp: 'ギャラリー' }, href: '#gallery' },
    { label: { en: 'Studio Coop', jp: '提携スタジオ' }, href: '#studios' },
    { label: { en: 'Pricing', jp: '料金システム' }, href: '#pricing' },
    { label: { en: 'Booking', jp: 'ご予約' }, href: '#booking' },
    { label: { en: 'Story', jp: '哲学' }, href: '#about' },
    { label: { en: 'FAQ', jp: 'よくある質問' }, href: '#faq' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 font-display ${
        isScrolled
          ? 'bg-[#090909]/90 backdrop-blur-md border-b border-[#262626]/60 py-3'
          : 'bg-gradient-to-b from-[#090909]/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple to-neon-blue opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
            <Camera className="w-5 h-5 text-neon-blue group-hover:text-neon-purple transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-neon-blue"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-widest text-[#F5F5F5] uppercase">
              GHOST // TOKYO
            </span>
            <span className="text-[9px] text-[#8B8B8B] tracking-wider uppercase font-mono">
              Retina Cosplay Photography
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs tracking-wider text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors relative py-2 uppercase group font-mono"
            >
              {item.label[language]}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-neon-blue transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Buttons & Socials */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language Selector */}
          <div className="flex items-center gap-1 border border-neutral-850 bg-neutral-950/60 p-1 rounded-md text-xs font-mono select-none">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded cursor-pointer transition-all ${
                language === 'en'
                  ? 'bg-neon-blue/20 text-neon-blue font-bold'
                  : 'text-[#8B8B8B] hover:text-white'
              }`}
            >
              EN
            </button>
            <span className="text-neutral-800">|</span>
            <button
              onClick={() => setLanguage('jp')}
              className={`px-2 py-0.5 rounded cursor-pointer transition-all ${
                language === 'jp'
                  ? 'bg-neon-purple/20 text-neon-purple font-bold'
                  : 'text-[#8B8B8B] hover:text-white'
              }`}
            >
              JP
            </button>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-md transition-all border border-transparent hover:border-neutral-800"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-md transition-all border border-transparent hover:border-neutral-800"
              title="X (Twitter)"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          {/* CTA Book Now */}
          <button
            onClick={onBookNowClick}
            className="px-5 py-2.5 rounded text-xs uppercase font-semibold text-[#F5F5F5] bg-gradient-to-r from-neon-blue to-neon-purple leading-none relative group overflow-hidden cursor-pointer active:scale-95 transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] border border-white/10"
          >
            <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
            <span className="relative flex items-center gap-1.5 font-mono">
              <MessageSquare className="w-3.5 h-3.5" />
              {language === 'en' ? 'Book a Session' : '撮影を予約する'}
            </span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Mobile Language Selector */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'jp' : 'en')}
            className="p-2 rounded border border-neutral-800 bg-neutral-950/40 text-xs font-mono flex items-center gap-1 text-neon-blue"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5" />
            {language.toUpperCase()}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 bg-neutral-900 border border-neutral-800 text-[#F5F5F5] rounded-md focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#090909]/95 backdrop-blur-lg border-b border-[#262626] font-display">
          <div className="px-4 py-6 space-y-3 flex flex-col items-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center text-sm py-2 tracking-widest text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors border-b border-neutral-950 uppercase font-mono"
              >
                {item.label[language]}
              </a>
            ))}

            <div className="flex gap-4 pt-4 justify-center w-full">
              <a href="https://instagram.com" className="p-3 bg-neutral-900 rounded-md text-[#A0A0A0]">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" className="p-3 bg-neutral-900 rounded-md text-[#A0A0A0]">
                <Twitter className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBookNowClick();
              }}
              className="w-full py-3.5 rounded text-xs uppercase font-semibold text-center text-white bg-gradient-to-r from-neon-blue to-neon-purple font-mono cursor-pointer"
            >
              {language === 'en' ? 'Book a Session' : '撮影を予約する'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
