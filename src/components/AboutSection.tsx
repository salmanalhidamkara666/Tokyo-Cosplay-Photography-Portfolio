import { motion } from 'motion/react';
import { PHOTOGRAPHER_INFO, GEAR_INVENTORY } from '../data';
import { Language } from '../types';
import { Award, Feather, Cpu, Bookmark, Camera, ShieldCheck } from 'lucide-react';

interface AboutSectionProps {
  language: Language;
}

export default function AboutSection({ language }: AboutSectionProps) {
  return (
    <section id="about" className="py-24 bg-[#090909] relative overflow-hidden border-t border-neutral-950 font-sans">
      {/* Decorative cyber backdrop elements */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-neon-blue tracking-widest uppercase">
            <Feather className="w-3.5 h-3.5" />
            {language === 'en' ? 'CREATIVE MIND // MISSION STATEMENTS' : '創造的理念とクリエイタープロフィール'}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase">
            {language === 'en' ? 'PORTRAIT STORY' : '竜崎 景 (GHOST) の哲学'}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Card 1: Main Portrait & Core statistics (Bento Span 5) */}
          <div className="lg:col-span-5 bg-[#121212] border border-neutral-800 rounded-xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between min-h-[460px] relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-neon-blue/10 to-transparent -mr-8 -mt-8 rounded-full blur-xl pointer-events-none"></div>
            <div>
              <div className="flex items-center gap-4 mb-6">
                {/* Simulated profile portrait */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple p-0.5 shadow-xl flex-shrink-0">
                  <div className="w-full h-full rounded-full bg-[#181818] overflow-hidden flex items-center justify-center">
                    <Camera className="w-8 h-8 text-white opacity-85" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white leading-tight">
                    {PHOTOGRAPHER_INFO.name[language]}
                  </h3>
                  <p className="text-xs text-neon-blue font-mono uppercase tracking-wider mt-1">
                    {PHOTOGRAPHER_INFO.title[language]}
                  </p>
                </div>
              </div>

              {/* Core Philosophy Paragraphs */}
              <p className="text-sm text-neutral-300 leading-relaxed font-light mb-6">
                {PHOTOGRAPHER_INFO.bio[language]}
              </p>

              {/* Manifesto visual callout */}
              <blockquote className="border-l-2 border-neon-crimson pl-4 italic text-xs text-neutral-400 font-sans my-4">
                &ldquo;{PHOTOGRAPHER_INFO.manifesto[language]}&rdquo;
              </blockquote>
            </div>

            {/* Heavy Stats Row */}
            <div className="grid grid-cols-3 gap-px bg-[#262626]/40 border border-[#262626]/60 rounded p-4 text-center mt-6">
              <div>
                <dt className="text-[10px] font-mono text-neutral-500 uppercase">Experience</dt>
                <dd className="text-lg font-mono font-bold text-white mt-1">{PHOTOGRAPHER_INFO.experience}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-mono text-neutral-500 uppercase">Sessions Done</dt>
                <dd className="text-lg font-mono font-bold text-neon-purple mt-1">{PHOTOGRAPHER_INFO.shootsCompleted}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-mono text-neutral-500 uppercase">Status</dt>
                <dd className="text-xs font-mono font-semibold text-green-400 mt-1.5 flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
                  Active
                </dd>
              </div>
            </div>
          </div>

          {/* Card 2: Published features & Awards (Bento Span 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Box A: Published details */}
            <div className="bg-[#121212]/80 border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-4 flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5 text-neutral-500" />
                  PUBLISHED COVERAGE & CLIENTS
                </span>
                <ul className="space-y-4">
                  {PHOTOGRAPHER_INFO.featurePublications.map((pub, idx) => (
                    <li key={idx} className="flex gap-3 text-xs">
                      <span className="text-neon-blue font-mono font-bold leading-none select-none">0{idx + 1}</span>
                      <p className="font-sans font-light text-neutral-300">
                        {pub[language]}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-neutral-900 pt-4 flex items-center gap-2.5 text-xs text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-neutral-500" />
                <span>Verified Cosplay Editorial Licensor</span>
              </div>
            </div>

            {/* Box B: Award programs won */}
            <div className="bg-[#121212]/80 border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-4 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-neutral-500" />
                  HONORS & AWARDS
                </span>
                <ul className="space-y-4">
                  {PHOTOGRAPHER_INFO.awards.map((award, idx) => (
                    <li key={idx} className="flex gap-3 text-xs">
                      <span className="text-amber-500 font-mono font-bold leading-none select-none">★</span>
                      <p className="font-sans font-medium text-neutral-200">
                        {award[language]}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#181818] border border-[#262626] p-4 text-xs font-mono rounded mt-8">
                <span className="text-neon-crimson block font-bold text-[9px] mb-1">TOKYO DIRECTORS UNION</span>
                <span className="text-neutral-400 text-[10px]">Registered Photographer ID: TK-356997</span>
              </div>
            </div>

            {/* Heavy Card 3: Camera Specifications & Rig inventories (full horizontal span 12 inside block) */}
            <div className="md:col-span-2 bg-[#181818] border border-white/5 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-neon-blue" />
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-300">
                  {language === 'en' ? 'CAMERA RIG & STAGE GEAR INVENTORY' : '使用機材構成・撮影プロダクション'}
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {GEAR_INVENTORY.map((gear, idx) => (
                  <div key={idx} className="space-y-3">
                    <span className="text-[9px] font-mono text-neon-purple uppercase font-bold tracking-wider block">
                      {gear.category[language]}
                    </span>
                    <ul className="space-y-2.5 text-xs font-sans font-light text-neutral-400">
                      {gear.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-neutral-700 mt-1.5 flex-shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
