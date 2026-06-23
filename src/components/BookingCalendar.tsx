import React, { useState, useEffect } from 'react';
import { PRICING_PLANS } from '../data';
import { Language } from '../types';
import { Calendar as CalendarIcon, Clock, Sparkles, Check, ChevronLeft, ChevronRight, Calculator, AlertCircle, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface BookingCalendarProps {
  language: Language;
  selectedPlanId?: string;
}

interface CalendarDay {
  dayNum: number;
  isAvailable: boolean;
  isHoliday: boolean;
  isReserved: boolean;
}

export default function BookingCalendar({ language, selectedPlanId = 'plan_lux' }: BookingCalendarProps) {
  const [activePlanId, setActivePlanId] = useState<string>(selectedPlanId);
  const [selectedDay, setSelectedDay] = useState<number | null>(14); // Default to selected day 14th
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('Afternoon');
  const [addons, setAddons] = useState<Record<string, boolean>>({
    hairMakeup: false,
    rushDelivery: false,
    extraCostume: false
  });
  const [isBookedSuccessfully, setIsBookedSuccessfully] = useState<boolean>(false);

  useEffect(() => {
    if (selectedPlanId) {
      setActivePlanId(selectedPlanId);
    }
  }, [selectedPlanId]);

  // Pricing formula
  const activePlan = PRICING_PLANS.find(p => p.id === activePlanId) || PRICING_PLANS[1];

  const currentPrice = activePlan.priceEn; 
  const currentPriceLabel = language === 'en' 
    ? `¥${currentPrice.toLocaleString()}` 
    : `¥${currentPrice.toLocaleString()} (税込)`;

  // Addons price calculation (in JPY)
  const addonPricing = {
    hairMakeup: 18000,
    rushDelivery: 10000,
    extraCostume: 15000
  };

  const getAddonsTotal = () => {
    let sum = 0;
    if (addons.hairMakeup) sum += addonPricing.hairMakeup;
    if (addons.rushDelivery) sum += addonPricing.rushDelivery;
    if (addons.extraCostume) sum += addonPricing.extraCostume;
    return sum;
  };

  const totalEstimate = currentPrice + getAddonsTotal();

  // Simulated Calendar Data grid for June 2026
  const juneDays: CalendarDay[] = Array.from({ length: 30 }, (_, index) => {
    const dayNum = index + 1;
    // Wednesdays (index % 7 === 3) and some other days reserved
    const isHoliday = dayNum % 7 === 0 || dayNum % 7 === 6; // weekends
    const isReserved = dayNum === 3 || dayNum === 4 || dayNum === 10 || dayNum === 17 || dayNum === 24 || dayNum === 25;
    const isAvailable = !isReserved;

    return {
      dayNum,
      isAvailable,
      isHoliday,
      isReserved
    };
  });

  const timeSlots = [
    { key: 'Morning', label: { en: 'Morning // 09:00 - 12:00', jp: '午前枠 // 09:00 - 12:00' }, available: true },
    { key: 'Afternoon', label: { en: 'Afternoon // 13:00 - 17:00', jp: '午後枠 // 13:00 - 17:00' }, available: true },
    { key: 'Evening', label: { en: 'Evening // 18:00 - 21:00', jp: '夜間枠 // 18:00 - 21:00' }, available: true },
    { key: 'LateNight', label: { en: 'Midnight // 22:00 - 02:00', jp: '深夜特殊枠 // 22:00 - 02:00' }, available: activePlanId === 'plan_campaign' }
  ];

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookedSuccessfully(true);
  };

  return (
    <section id="booking" className="py-24 bg-[#090909] text-white border-t border-neutral-950 font-sans relative">
      
      {/* Glow highlight behind section */}
      <div className="absolute right-10 bottom-20 w-80 h-80 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono text-neon-blue tracking-widest uppercase mb-4">
            <CalendarIcon className="w-3.5 h-3.5" />
            {language === 'en' ? 'INTERACTIVE MATRIX CALENDAR' : 'インタラクティブカレンダー'}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight uppercase">
            {language === 'en' ? 'BOOK YOUR FLIGHT' : '撮影のご予約・見積もりシステム'}
          </h2>
          <p className="text-sm text-neutral-400 mt-4 max-w-lg mx-auto">
            {language === 'en'
              ? "Select your target plan, choose an open date segment from our Tokyo schedule, pick your timeblock, and confirm instantly."
              : "パッケージプラン、カレンダー上の空き日程、ご希望時間帯（午前・午後・夜間・深夜）をお選びいただき、お見積もりボタンを押してください。"}
          </p>
        </div>

        {isBookedSuccessfully ? (
          /* Booked Successful UI Panel */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-neutral-900 border border-green-500/50 rounded-2xl p-8 text-center space-y-6 shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >
            <div className="w-16 h-16 bg-green-500/10 border border-green-500 rounded-full flex items-center justify-center mx-auto mb-2 text-green-400">
              <Check className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">PROPOSAL REGISTERED SUCCESSFULLY</span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase">
                {language === 'en' ? 'RESERVATION SLATE CREATED' : '仮予約をお受けいたしました！'}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed font-light">
                {language === 'en' 
                  ? `Thank you! Tokyo photographer GHOST has locked June ${selectedDay}th, 2026 (${selectedTimeSlot} slot) for your shooting session. A customized secure storyboard and styling questionnaire has been emailed to you.`
                  : `ありがとうございます！2026年6月${selectedDay}日（${selectedTimeSlot}枠）のご予約をGHOSTチームにて確保しました。衣装ヒアリングや機材調整のご案内メールを送信しております。`}
              </p>
            </div>

            {/* Booking Summary Table */}
            <div className="bg-black/90 p-5 rounded-lg border border-neutral-800 text-left font-mono text-xs space-y-3">
              <div className="flex justify-between border-b border-neutral-900 pb-2.5">
                <span className="text-neutral-500">Selected Package:</span>
                <span className="text-white font-semibold">{activePlan.name[language]}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-900 pb-2.5">
                <span className="text-neutral-500">Target Date:</span>
                <span className="text-neon-blue font-bold">June {selectedDay}, 2026 ({selectedTimeSlot})</span>
              </div>
              <div className="flex justify-between border-b border-neutral-900 pb-2.5">
                <span className="text-neutral-500">Total Invoice Amount:</span>
                <span className="text-neon-purple font-black">¥{totalEstimate.toLocaleString()} (estimate)</span>
              </div>
              <div className="text-[10px] text-neutral-600 leading-snug">
                * This represents a provisional reservation. No deposit is taken today. Payment instructions are processed after storyboards approvals.
              </div>
            </div>

            <button
              onClick={() => setIsBookedSuccessfully(false)}
              className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 hover:text-white text-xs font-mono uppercase rounded text-neutral-300 cursor-pointer"
            >
              {language === 'en' ? 'Book Another Session' : '新しく別日で予定を立てる'}
            </button>
          </motion.div>
        ) : (
          /* Main Interactive Scheduler Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Side: Package selector & Calendar grid (Bento Span 7) */}
            <div className="lg:col-span-7 bg-[#121212] border border-neutral-800 rounded-xl p-6 sm:p-8 space-y-8 flex flex-col justify-between">
              
              {/* Plan Tabs inside the Booking calendar */}
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-4">
                  STEP 01 // CHOOSE SESSION PLAN
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PRICING_PLANS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePlanId(p.id)}
                      className={`p-4 rounded-lg border text-left transition-all relative overflow-hidden cursor-pointer select-none ${
                        activePlanId === p.id
                          ? 'border-neon-blue bg-neutral-900 shadow-md'
                          : 'border-neutral-800 bg-[#0e0e0e] hover:border-neutral-700'
                      }`}
                    >
                      {p.featured && (
                        <span className="absolute top-0 right-0 bg-neon-blue text-[#090909] text-[8px] font-black uppercase px-2 py-0.5 tracking-wider font-mono">
                          POPULAR
                        </span>
                      )}
                      <span className="block font-display font-medium text-xs text-white truncate">{p.name[language]}</span>
                      <span className="block font-mono text-[10px] text-neon-purple mt-2 font-bold">
                        ¥{p.priceEn.toLocaleString()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Interactive Calendar Display */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                    STEP 02 // SELECT JUNE 2026 DATE
                  </span>
                  
                  {/* Month navigation strip (locked header) */}
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <button type="button" disabled className="p-1 text-neutral-700 cursor-not-allowed">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-white font-bold">JUNE 2026</span>
                    <button type="button" disabled className="p-1 text-neutral-700 cursor-not-allowed">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Day Names index */}
                <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-neutral-600 mb-2 border-b border-neutral-900 pb-2">
                  <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
                </div>

                {/* Grid days panel */}
                <div className="grid grid-cols-7 gap-1.5">
                  {/* Empty offsets for calendar June 2026 starting on Monday */}
                  <div className="aspect-square bg-transparent"></div> {/* June 1 starts on Mon */}

                  {juneDays.map((day) => {
                    const isSelected = selectedDay === day.dayNum;
                    return (
                      <button
                        key={day.dayNum}
                        type="button"
                        disabled={!day.isAvailable}
                        onClick={() => setSelectedDay(day.dayNum)}
                        className={`aspect-square rounded text-xs font-mono flex flex-col items-center justify-center relative cursor-pointer font-bold ${
                          !day.isAvailable 
                            ? 'bg-neutral-950 text-neutral-800 border border-transparent cursor-not-allowed'
                            : isSelected
                            ? 'bg-neon-blue text-white border border-neon-blue shadow-lg shadow-neon-blue/20'
                            : day.isHoliday
                            ? 'bg-[#181818] border border-neutral-800 text-rose-500 hover:border-neutral-500'
                            : 'bg-[#181818] border border-neutral-800 text-neutral-300 hover:border-neutral-500'
                        }`}
                        title={day.isReserved ? "Already booked" : "Available slot"}
                      >
                        <span>{day.dayNum}</span>
                        {/* Status indicators */}
                        {day.isReserved && (
                          <span className="absolute bottom-1 w-1 h-1 rounded-full bg-neutral-800"></span>
                        )}
                        {day.isAvailable && !isSelected && (
                          <span className="absolute bottom-1 w-1 h-1 rounded-full bg-green-500"></span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Guide legends */}
                <div className="mt-4 flex gap-4 text-[9px] font-mono text-neutral-500 justify-center border-t border-neutral-900 pt-3">
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2.5 h-2.5 bg-green-500 rounded-sm"></span>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2.5 h-2.5 bg-neutral-950 rounded-sm"></span>
                    <span>Reserved</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="inline-block w-2.5 h-2.5 bg-neon-blue rounded-sm"></span>
                    <span>Your Selection</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Timing Block & Price Checklist Invoice (Bento Span 5) */}
            <div className="lg:col-span-5 bg-[#121212] border border-neutral-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              
              <form onSubmit={handleBookingConfirm} className="space-y-6">
                
                {/* Time selector block */}
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-3 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    STEP 03 // SELECT TIMING BLOCK
                  </span>

                  <div className="space-y-2">
                    {timeSlots.map((ts) => (
                      <label
                        key={ts.key}
                        className={`flex items-center justify-between p-3 rounded-lg border text-xs font-mono select-none cursor-pointer leading-none transition-all ${
                          !ts.available
                            ? 'border-neutral-900/30 bg-neutral-950/20 text-neutral-700 opacity-60 cursor-not-allowed'
                            : selectedTimeSlot === ts.key
                            ? 'border-neon-purple bg-neutral-900 text-white font-bold'
                            : 'border-neutral-800 bg-[#0e0e0e] text-neutral-400 hover:border-neutral-700 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="timeblock"
                            disabled={!ts.available}
                            checked={selectedTimeSlot === ts.key}
                            onChange={() => setSelectedTimeSlot(ts.key)}
                            className="text-neon-purple focus:ring-0 focus:outline-none"
                          />
                          <span>{ts.label[language]}</span>
                        </div>
                        
                        {!ts.available && (
                          <span className="text-[8px] bg-neutral-950 text-neutral-600 px-1.5 py-0.5 rounded uppercase">
                            Plan Premium Only
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Addons Checklist */}
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-3 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    STEP 04 // OPTIONAL UPGRADES
                  </span>

                  <div className="space-y-2 text-xs font-sans">
                    <label className="flex items-center justify-between p-3 bg-neutral-950/60 border border-neutral-850 rounded-lg text-neutral-300 hover:text-white transition-all cursor-pointer select-none">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={addons.hairMakeup}
                          onChange={(e) => setAddons({ ...addons, hairMakeup: e.target.checked })}
                          className="rounded text-neon-blue"
                        />
                        <div>
                          <span className="font-semibold block">{language === 'en' ? 'Professional Wig Styling' : 'プロヘア＆ウィッグセット帯同'}</span>
                          <span className="text-[10px] text-neutral-500 font-mono block">+ ¥18,000 on site support</span>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center justify-between p-3 bg-neutral-950/60 border border-neutral-850 rounded-lg text-neutral-300 hover:text-white transition-all cursor-pointer select-none">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={addons.rushDelivery}
                          onChange={(e) => setAddons({ ...addons, rushDelivery: e.target.checked })}
                          className="rounded text-neon-blue"
                        />
                        <div>
                          <span className="font-semibold block">{language === 'en' ? 'Ultra Speed Delivery' : '特急72時間以内現像・納品'}</span>
                          <span className="text-[10px] text-neutral-500 font-mono block">+ ¥10,000 priority ticket</span>
                        </div>
                      </div>
                    </label>

                    <label className="flex items-center justify-between p-3 bg-neutral-950/60 border border-neutral-850 rounded-lg text-neutral-300 hover:text-white transition-all cursor-pointer select-none">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={addons.extraCostume}
                          onChange={(e) => setAddons({ ...addons, extraCostume: e.target.checked })}
                          className="rounded text-neon-blue"
                        />
                        <div>
                          <span className="font-semibold block">{language === 'en' ? 'Additional Costume Selection' : '衣装追加・追加ロケプラン'}</span>
                          <span className="text-[10px] text-neutral-500 font-mono block">+ ¥15,000 (+1.5 hours shoot)</span>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Price Total invoice block */}
                <div className="p-4 bg-black rounded-lg border border-neutral-800 space-y-3 font-mono text-xs">
                  <div className="text-neutral-500 text-[10px] uppercase border-b border-neutral-900 pb-1 flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-neutral-500" />
                    LIVE PRICE CALCULATION
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Selected Plan:</span>
                    <span className="text-neutral-300">{activePlan.name[language]}</span>
                  </div>
                  
                  {addons.hairMakeup && (
                    <div className="flex justify-between text-[11px] text-neutral-400">
                      <span>+ Wig & Styling Assistant:</span>
                      <span>¥18,000</span>
                    </div>
                  )}

                  {addons.rushDelivery && (
                    <div className="flex justify-between text-[11px] text-neutral-400">
                      <span>+ Priority Delivery:</span>
                      <span>¥10,000</span>
                    </div>
                  )}

                  {addons.extraCostume && (
                    <div className="flex justify-between text-[11px] text-neutral-400">
                      <span>+ Extra Costume Hour:</span>
                      <span>¥15,000</span>
                    </div>
                  )}

                  <div className="border-t border-neutral-900 pt-2 flex justify-between items-center text-sm font-bold">
                    <span className="text-white uppercase text-xs">Estimated Total:</span>
                    <span className="text-neon-purple text-lg tracking-tight">
                      ¥{totalEstimate.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] bg-neutral-950/80 p-2.5 rounded border border-neutral-900 leading-relaxed text-neutral-500 font-sans flex gap-2 items-start">
                  <AlertCircle className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                  <span>
                    {language === 'en'
                      ? "A friendly representative will contact you within 24 hours to approve the final character visual storyboards. No charges apply today."
                      : "ご予約は仮予約枠として処理されます。24時間以内にスタッフよりメールにて絵コンテ・プラン内容確認のご連絡をいたします。"}
                  </span>
                </div>

                {/* Final Book Now Button */}
                <button
                  type="submit"
                  disabled={!selectedDay}
                  className="w-full py-4 rounded text-xs uppercase font-extrabold tracking-widest text-[#090909] bg-[#F5F5F5] hover:bg-neon-purple hover:text-white transition-all cursor-pointer font-display select-none active:scale-95 shadow-xl disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed"
                >
                  {language === 'en' 
                    ? `CONFIRM RESERVATION FOR JUNE ${selectedDay || '?'}`
                    : `6月${selectedDay || '14'}日での撮影仮予約を申請する`}
                </button>

              </form>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
