import { useState } from 'react';
import { PRICING_PLANS, FAQS as FAQ_ITEMS } from '../data';
import { Language } from '../types';
import { HelpCircle, FileText, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RatesAndFaqProps {
  language: Language;
}

export default function RatesAndFaq({ language }: RatesAndFaqProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#090909] relative border-t border-neutral-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono text-neon-crimson tracking-widest uppercase mb-4">
            <FileText className="w-3.5 h-3.5" />
            {language === 'en' ? 'PRODUCTION TIERS & DOSSIER' : '撮影プラン料金とよくあるご質問'}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
            {language === 'en' ? 'RATES & SUPPORT MATRIX' : '料金体系とFAQ'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Pricing List Summary */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-display font-bold text-white uppercase mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-neon-blue" />
              {language === 'en' ? 'BASE STRUCTURE LIST' : '基本料金一覧'}
            </h3>
            
            <div className="space-y-4">
              {PRICING_PLANS.map((plan) => (
                <div key={plan.id} className="p-5 bg-[#121212] border border-neutral-800 rounded-lg relative overflow-hidden group hover:border-neutral-700 transition-colors">
                  {plan.featured && (
                    <div className="absolute top-0 right-0 bg-neon-blue text-black text-[9px] font-bold uppercase px-3 py-1 font-mono tracking-widest">
                      RECOMMENDED
                    </div>
                  )}
                  <h4 className="text-sm font-bold text-white font-display uppercase mb-1">{plan.name[language]}</h4>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-black text-neon-purple font-mono">¥{plan.priceEn.toLocaleString()}</span>
                    <span className="text-[10px] text-neutral-500 font-mono uppercase">{plan.duration[language]}</span>
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-400">
                    {plan.features.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 mt-1 shrink-0 group-hover:bg-neon-purple transition-colors"></span>
                        <span className="font-light">{item[language]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-4 bg-neutral-900 border border-neutral-800 rounded text-xs font-mono text-neutral-500 leading-relaxed">
              {language === 'en' 
                ? "NOTE: Base costs exclude independent studio venue rentals. High-end edit enhancements require +7 days delivery time offset."
                : "※スタジオ代金は別途お客様のご負担となります。※特殊レタッチや合成が必要な場合は別途お見積もり(納期+7日程度)となります。"}
            </div>
          </div>

          {/* Right Column: Interactive FAQ Accordion */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-display font-bold text-white uppercase mb-6 flex items-center gap-2 bg-transparent lg:bg-[#090909] pt-2 z-10 sticky top-0">
              <HelpCircle className="w-5 h-5 text-neon-crimson" />
              {language === 'en' ? 'KNOWLEDGE BASE LOGS' : 'よくあるご質問'}
            </h3>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => (
                <div 
                  key={idx} 
                  className={`border rounded-lg transition-colors overflow-hidden ${
                    openFaqIdx === idx 
                      ? 'border-neutral-700 bg-[#121212]' 
                      : 'border-neutral-800 bg-[#0e0e0e] hover:border-neutral-700/60'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                    className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-medium text-neutral-200 font-sans leading-tight">
                      {faq.question[language]}
                    </span>
                    <ChevronDown 
                      className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform duration-300 ${openFaqIdx === idx ? 'rotate-180 text-white' : ''}`} 
                    />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {openFaqIdx === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-5 pt-0 border-t border-neutral-800/50 mt-1 mx-5 text-sm text-neutral-400 font-light font-sans leading-relaxed">
                          {faq.answer[language]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
