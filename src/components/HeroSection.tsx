import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowRight, Camera, Cpu, Compass } from 'lucide-react';
import { Language } from '../types';

import hero1 from '../assets/images/cyberpunk_tokyo_hero_1_1782201004783.jpg';
import hero2 from '../assets/images/cyberpunk_tokyo_hero_2_1782201024903.jpg';
import hero3 from '../assets/images/cyberpunk_tokyo_hero_3_1782201045692.jpg';

interface HeroSectionProps {
  language: Language;
  onBookClick: () => void;
  onPortfolioClick: () => void;
}

const HERO_IMAGES = [
  {
    url: hero1,
    name: "Akiba Backstreets Nightrun",
    exif: "GFX 100S • GF 80mm • f/1.7 • ISO 400",
    location: "Sotokanda, Chiyoda-ku, Tokyo"
  },
  {
    url: hero2,
    name: "Neo Shinjuku Underpass Grid",
    exif: "A7R V • FE 50mm f/1.2 GM • f/1.2 • ISO 100",
    location: "Kabukicho, Shinjuku, Tokyo"
  },
  {
    url: hero3,
    name: "Gekka Room Cherry Blossom",
    exif: "EOS R5 • RF 85mm f/1.2 DS • f/1.2 • ISO 200",
    location: "Asakusa, Taito-ku, Tokyo"
  }
];

export default function HeroSection({ language, onBookClick, onPortfolioClick }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center">
      {/* Background Slideshow with Ken Burns */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
          >
            <motion.div
              initial={{ scale: 1.05 }}
              animate={{ scale: 1.15 }}
              transition={{ duration: 7, ease: 'easeOut' }}
              className="w-full h-full"
            >
              <img
                src={HERO_IMAGES[currentSlide].url}
                alt={HERO_IMAGES[currentSlide].name}
                className="w-full h-full object-cover object-center opacity-40 brightness-75"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* Editorial Overlay Gradients & Mats */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/70 via-transparent to-[#090909]/40 z-10"></div>
        
        {/* Subtle grid pattern block to give that modern Tokyo architectural look */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.1)_1px,transparent_1px)] bg-[size:40px_40px] mix-blend-overlay z-10"></div>
      </div>

      {/* Main Hero Elements Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16 flex flex-col justify-end h-full pb-20">
        <div className="max-w-3xl">
          {/* Accent Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-4 font-mono text-[10px] sm:text-xs text-neon-blue tracking-widest uppercase"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
            {language === 'en' ? 'TOKYO SPECIALIZED RETINA LAB' : '東京最高峰レティナ撮影ラボ'}
          </motion.div>

          {/* Bilingual Big Editorial Headings */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold text-[#F5F5F5] tracking-tight leading-[1.1] mb-4"
          >
            {language === 'en' ? (
              <>
                Capture Your Character.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-[#ec4899]">
                  Tell Your Story.
                </span>
              </>
            ) : (
              <>
                キャラに息を吹き込み、<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-crimson">
                  唯一無二の物語を描く。
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-xl text-neutral-300 font-sans tracking-wide max-w-xl mb-8 leading-relaxed border-l-2 border-neon-purple pl-4"
          >
            {language === 'en' 
              ? "Bridging digital high-fidelity animation aesthetics and luxury editorial fashion. High-concept cosplay photography based in Akihabara, Tokyo."
              : "2次元の美学とモード誌のラグジュアリーな質感を融合。東京・秋葉原をベースにする、物語性と照明技術を極めたコスプレ撮影。"}
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12"
          >
            <button
              onClick={onBookClick}
              className="px-8 py-4 rounded font-display text-xs uppercase font-bold tracking-widest text-[#090909] bg-[#F5F5F5] hover:bg-neon-blue hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2 group shadow-xl active:scale-95"
            >
              {language === 'en' ? 'Book Session Now' : '撮影のご相談・予約'}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onPortfolioClick}
              className="px-8 py-4 rounded font-display text-xs uppercase font-bold tracking-widest text-[#F5F5F5] bg-neutral-950/60 border border-neutral-800 hover:border-neutral-500 hover:bg-neutral-900 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95"
            >
              {language === 'en' ? 'Explore Portfolio' : '作品一覧を見る'}
            </button>
          </motion.div>
        </div>

        {/* Bottom Panel with Coordinates and Metadata Overlay */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-t border-neutral-900 pt-6 gap-4 text-xs font-mono text-neutral-500">
          {/* Slide metadata */}
          <motion.div
            key={`slide-exif-${currentSlide}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <Camera className="w-4 h-4 text-neon-blue" />
            <div className="flex flex-col">
              <span className="text-neutral-300 font-medium">{HERO_IMAGES[currentSlide].name}</span>
              <span className="text-[10px] text-neutral-500">{HERO_IMAGES[currentSlide].exif}</span>
            </div>
          </motion.div>

          <motion.div 
            key={`slide-loc-${currentSlide}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <Compass className="w-3.5 h-3.5 text-neutral-600" />
            <span>{HERO_IMAGES[currentSlide].location}</span>
          </motion.div>

          {/* Coordinate system and camera active state */}
          <div className="flex items-center gap-4 text-[10px] text-neutral-600 font-mono tracking-wider">
            <span className="hidden sm:inline">AKIHABARA STUDIO BASE // 35.6997° N, 139.7715° E</span>
            <div className="flex items-center gap-1.5 bg-neutral-950/80 px-2 py-1 rounded border border-neutral-900">
              <Cpu className="w-3 h-3 text-neon-purple inline animate-pulse" />
              <span className="text-neutral-400">FPS: 60 // RETINA OK</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Slide Indicators & Tiny Scroll Chevron */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-1.5 h-8 rounded-full transition-all cursor-pointer ${
              currentSlide === index ? 'bg-gradient-to-b from-neon-blue to-neon-purple h-12' : 'bg-neutral-800 hover:bg-neutral-600'
            }`}
            title={`Slide ${index + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-20 pointer-events-none opacity-40">
        <ChevronDown className="w-4 h-4 text-white animate-bounce" />
      </div>
    </section>
  );
}
