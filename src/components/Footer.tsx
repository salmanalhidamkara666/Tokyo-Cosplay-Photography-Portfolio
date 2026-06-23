import { Language } from '../types';
import { Camera, Twitter, Instagram, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-neutral-900 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          
          {/* Logo brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6 select-none">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <Camera className="w-5 h-5 text-black" />
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white">GHOST ARCHIVE</span>
            </div>
            
            <p className="text-xs text-neutral-500 font-mono leading-relaxed mb-6 max-w-xs">
              {language === 'en' 
                ? "Premium editorial cosplay photography based in Tokyo. Cyberpunk, Neon, Trad, and Sci-Fi specialist."
                : "秋葉原・東京を拠点とするサイバーパンク/ネオン特化のコスプレフォトグラファー。"}
            </p>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded bg-[#121212] border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neon-blue hover:border-neon-blue transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-[#121212] border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neon-purple hover:border-neon-purple transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded bg-[#121212] border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neon-crimson hover:border-neon-crimson transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links structure */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs font-mono">
            <div>
              <span className="text-white font-bold uppercase tracking-widest block mb-4">SITEMAP</span>
              <ul className="space-y-3 text-neutral-500">
                <li><a href="#work" className="hover:text-neon-blue transition-colors">PORTFOLIO</a></li>
                <li><a href="#about" className="hover:text-neon-blue transition-colors">PHILOSOPHY</a></li>
                <li><a href="#studios" className="hover:text-neon-blue transition-colors">STUDIOS</a></li>
                <li><a href="#booking" className="hover:text-neon-blue transition-colors">BOOKING</a></li>
              </ul>
            </div>
            
            <div>
              <span className="text-white font-bold uppercase tracking-widest block mb-4">BUSINESS</span>
              <ul className="space-y-3 text-neutral-500">
                <li><a href="#" className="hover:text-neon-purple transition-colors">Commercial Use</a></li>
                <li><a href="#" className="hover:text-neon-purple transition-colors">Media Kit</a></li>
                <li><a href="#" className="hover:text-neon-purple transition-colors">Event Coverage</a></li>
                <li><a href="#" className="hover:text-neon-purple transition-colors">Retouching</a></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <span className="text-white font-bold uppercase tracking-widest block mb-4">SYSTEM</span>
              <button 
                onClick={scrollToTop}
                className="p-3 bg-[#121212] border border-neutral-800 rounded flex items-center justify-between w-full hover:border-neutral-500 hover:bg-neutral-900 transition-all text-neutral-400 hover:text-white cursor-pointer group"
              >
                <span>RETURN TOP</span>
                <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Legal Bottom line */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-neutral-600 font-mono">
            &copy; {currentYear} GHOST TOKYO ARCHIVE. DO NOT REPOST WITHOUT PERMISSION.
          </div>
          <div className="flex gap-4 text-[10px] text-neutral-600 font-mono">
            <a href="#" className="hover:text-neutral-400 transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
