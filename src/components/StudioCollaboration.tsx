import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PARTNER_STUDIOS } from '../data';
import { Language } from '../types';
import { Building, MapPin, Grid, Layers, ClipboardList, Info, Eye, Percent, Check } from 'lucide-react';

interface StudioCollaborationProps {
  language: Language;
}

export default function StudioCollaboration({ language }: StudioCollaborationProps) {
  const [activeStudioIdx, setActiveStudioIdx] = useState<number>(0);
  const [showFloorPlan, setShowFloorPlan] = useState<boolean>(false);

  const activeStudio = PARTNER_STUDIOS[activeStudioIdx];

  return (
    <section id="studios" className="py-24 bg-[#0e0e0e] border-t border-neutral-900 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-1.5 mb-2 font-mono text-xs text-neon-purple tracking-widest uppercase">
              <Building className="w-3.5 h-3.5 text-neon-purple" />
              {language === 'en' ? 'CREATIVE VENUE COLLABORATIONS' : '提携スタジオ施設・空間構成'}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase">
              {language === 'en' ? 'STUDIO PARTNERSHIPS' : '提携スタジオ貸切プラン'}
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3"></div>
          </div>
          <p className="text-sm text-neutral-400 font-sans max-w-md leading-relaxed border-l border-neutral-800 pl-4">
            {language === 'en'
              ? "GHOST has exclusive priority reservations with premier cosplay venues in Tokyo, including massive screen LED setup spaces and verified traditional tatami chambers."
              : "秋葉原のサイバー空間や浅草の本格純和室など、撮影に不可欠な最高ロケーション空間を確保。GHOST顧客限定割引をご用意。"}
          </p>
        </div>

        {/* Tab Buttons selection row */}
        <div className="flex border-b border-neutral-800 mb-10 select-none overflow-x-auto">
          {PARTNER_STUDIOS.map((studio, idx) => (
            <button
              key={studio.id}
              onClick={() => {
                setActiveStudioIdx(idx);
                setShowFloorPlan(false);
              }}
              className={`py-4 px-6 text-xs sm:text-sm font-mono tracking-wider transition-all border-b-2 cursor-pointer uppercase ${
                activeStudioIdx === idx
                  ? 'border-neon-blue text-white bg-neutral-900/40 font-bold'
                  : 'border-transparent text-neutral-500 hover:text-neutral-300'
              }`}
            >
              {studio.name[language]}
            </button>
          ))}
        </div>

        {/* Studio Bento Presentation Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card left: Image cover + price discount bonus promo (Bento Span 5) */}
          <div className="lg:col-span-5 relative rounded-xl overflow-hidden min-h-[350px] lg:min-h-[500px] bg-neutral-950 flex flex-col justify-end p-6 sm:p-8 group border border-neutral-800">
            {/* Visual background image with zoom */}
            <div className="absolute inset-0">
              <img
                src={activeStudio.imageUrl}
                alt={activeStudio.name[language]}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.45] group-hover:brightness-[0.55]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
            </div>

            {/* Float discount tag */}
            <div className="absolute top-6 left-6 z-10 bg-neon-crimson text-white font-mono text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-neon-crimson/20">
              <Percent className="w-3.5 h-3.5" />
              <span>{activeStudio.priceBonus[language]}</span>
            </div>

            {/* Info contents over image */}
            <div className="relative z-10 space-y-4">
              <span className="text-[10px] text-neon-blue font-mono tracking-widest uppercase">
                {activeStudio.duration[language]}
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-tight uppercase">
                {activeStudio.tagline[language]}
              </h3>
              
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono">
                <MapPin className="w-4 h-4 text-neutral-500 shrink-0" />
                <span>{activeStudio.location[language]}</span>
              </div>
            </div>
          </div>

          {/* Card right: Detail matrices & specifications (Bento Span 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Box: Fine Facility list with custom icons */}
            <div className="bg-[#121212] border border-neutral-a00 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 mb-6">
                  <Grid className="w-3.5 h-3.5 text-neutral-500" />
                  STUDIO FACILITIES
                </span>
                <ul className="space-y-4 text-xs font-sans">
                  {activeStudio.facilities.map((fac, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-300">
                      <div className="w-5 h-5 rounded bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center text-neon-blue text-[9px] font-mono font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <p className="font-light">{fac[language]}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Badge */}
              <div className="mt-8 border-t border-neutral-900 pt-4 flex items-center gap-2 text-xs text-neutral-500">
                <Building className="w-4 h-4 text-neutral-500" />
                <span>Makeup and changing rooms included</span>
              </div>
            </div>

            {/* Box: Available immersive backdrops and layouts */}
            <div className="bg-[#121212] border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1.5 mb-6">
                  <Layers className="w-3.5 h-3.5 text-neutral-500" />
                  PRE-CONFIGURED BACKDROPS
                </span>
                <ul className="space-y-4 text-xs font-sans">
                  {activeStudio.backdrops.map((back, idx) => (
                    <li key={idx} className="flex gap-2 text-neutral-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-neon-purple mt-2 shrink-0"></div>
                      <p className="font-light">{back[language]}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 bg-[#181818] p-3 rounded-lg border border-[#262626] text-xs flex gap-2">
                <Info className="w-4 h-4 text-neon-blue shrink-0 mt-0.5" />
                <p className="text-neutral-400 text-[11px] font-light leading-snug">
                  {language === 'en'
                    ? "Full customizable light matrix controls linked via tablet included."
                    : "照明マトリックス連動：タブレット操作対応、自由なカラーコントロール。"}
                </p>
              </div>
            </div>

            {/* Bottom Row heavy spanning equipment spec sheet */}
            <div className="md:col-span-2 bg-[#181818] border border-white/5 rounded-xl p-6 sm:p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-neutral-300 font-mono text-xs font-bold uppercase tracking-wider">
                  <ClipboardList className="w-4 h-4 text-neon-blue" />
                  <span>ON-SET PRODUCTION EQUIPMENT PROVIDED</span>
                </div>
                
                {/* Fake action to view Floor Plan blueprints */}
                <button
                  onClick={() => setShowFloorPlan(!showFloorPlan)}
                  className="px-4 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 rounded-md text-[10px] font-mono flex items-center gap-1.5 cursor-pointer select-none"
                >
                  <Eye className="w-3.5 h-3.5 text-neon-purple" />
                  {showFloorPlan 
                    ? (language === 'en' ? 'HIDE STUDY BLUEPRINTS' : '間取り図を閉じる')
                    : (language === 'en' ? 'VIEW STUDIO FLOORPLAN' : 'スタジオ間取り図を見る')}
                </button>
              </div>

              {/* Interactive Floor Plan sketch reveal */}
              <AnimatePresence>
                {showFloorPlan && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 bg-black rounded-lg border border-neutral-800 font-mono text-xs overflow-hidden"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-[10px] text-neutral-500 border-b border-neutral-900 pb-2">
                        <span>ARCHITECTURAL FLOORPLAN SCHEMA v1.4</span>
                        <span className="text-green-500">READY</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div className="p-3 bg-neutral-900 rounded border border-neutral-800">
                          <span className="block text-[9px] text-neutral-500">AREA A // WATER</span>
                          <span className="text-white block mt-1 font-semibold">Splash Bay</span>
                          <span className="text-[10px] text-neutral-400 block mt-0.5">3.5m x 4.0m</span>
                        </div>
                        <div className="p-3 bg-neutral-900 rounded border border-neutral-800">
                          <span className="block text-[9px] text-neutral-500">AREA B // NEON</span>
                          <span className="text-white block mt-1 font-semibold">LED Wall Deck</span>
                          <span className="text-[10px] text-neutral-400 block mt-0.5">5.0m x 4.5m</span>
                        </div>
                        <div className="p-3 bg-neutral-900 rounded border border-neutral-800">
                          <span className="block text-[9px] text-neutral-500">AREA C // MAKEUP</span>
                          <span className="text-white block mt-1 font-semibold">Dual Mirrors</span>
                          <span className="text-[10px] text-neutral-400 block mt-0.5">Comfort seating</span>
                        </div>
                        <div className="p-3 bg-neutral-900 rounded border border-neutral-800">
                          <span className="block text-[9px] text-neutral-500">AREA D // CHILL</span>
                          <span className="text-white block mt-1 font-semibold">Private Lounge</span>
                          <span className="text-[10px] text-neutral-400 block mt-0.5">Wifi • AC • Drinks</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Standard gears listing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs text-neutral-400 font-sans">
                {activeStudio.equipment.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-neon-blue" />
                    <span className="font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
