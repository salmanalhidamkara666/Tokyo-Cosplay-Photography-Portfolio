import { motion } from 'motion/react';
import { Award, Camera, User, Layers, Calendar, MapPin, ExternalLink } from 'lucide-react';
import { PORTFOLIO_PHOTOS } from '../data';
import { Language } from '../types';

interface FeaturedPortfolioProps {
  language: Language;
  onExploreMoreClick: () => void;
  onPhotoClick: (id: string) => void;
}

export default function FeaturedPortfolio({ language, onExploreMoreClick, onPhotoClick }: FeaturedPortfolioProps) {
  // Highlight three beautiful photos for the premium editorial layout
  const featuredItems = PORTFOLIO_PHOTOS.slice(0, 3);

  return (
    <section id="portfolio" className="py-24 bg-[#090909] border-t border-neutral-950 relative overflow-hidden">
      {/* Decorative vertical texts behind */}
      <div className="absolute right-4 top-24 pointer-events-none select-none writing-mode-vertical text-[100px] text-neutral-900 font-bold opacity-10 tracking-widest uppercase font-display select-none">
        RETINA EDITORIAL
      </div>
      <div className="absolute left-4 bottom-24 pointer-events-none select-none writing-mode-vertical text-[100px] text-neutral-900 font-bold opacity-10 tracking-widest uppercase font-display select-none">
        TOKYO GHOST
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-neon-purple tracking-widest uppercase">
              <Layers className="w-3.5 h-3.5 text-neon-purple" />
              {language === 'en' ? 'SELECTED COSPHERS // EDITORIAL ARCHIVE' : '特選エディトリアル展示'}
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white uppercase">
              {language === 'en' ? 'FEATURED MASTERWORKS' : 'シネマティック最高傑作'}
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple mt-3"></div>
          </div>
          <p className="text-sm text-neutral-400 font-sans max-w-md leading-relaxed border-l border-neutral-800 pl-4">
            {language === 'en'
              ? "Each masterwork represents thousands of frames, hours of lighting calibration, and direct artistic licensing representing original game aesthetics."
              : "一枚の写真のために何時間ものライティング調整、綿密なカラーバランスを設計。作品への圧倒的リスペクトを宿すシネマカット。"}
          </p>
        </div>

        {/* Editorial Layout: Alternating Large Horizontal Cards */}
        <div className="space-y-20">
          {featuredItems.map((photo, index) => {
            const isRight = index % 2 === 1;

            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch ${
                  isRight ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Photo Frame Container */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl opacity-20 blur-sm group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative overflow-hidden rounded-lg bg-neutral-950 border border-neutral-900 aspect-4/3 pointer-events-auto cursor-pointer" onClick={() => onPhotoClick(photo.id)}>
                    <img
                      src={photo.src}
                      alt={photo.title[language]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter group-hover:brightness-110"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating Awards Badge if exists */}
                    {photo.awards && (
                      <div className="absolute top-4 left-4 bg-[#090909]/95 border border-amber-500/40 px-3 py-1.5 rounded-md flex items-center gap-1.5 backdrop-blur-md shadow-lg">
                        <Award className="w-3.5 h-3.5 text-amber-500 animate-spin-pulse" />
                        <span className="text-[10px] font-mono tracking-wider font-semibold text-amber-400 uppercase">
                          {photo.awards[language]}
                        </span>
                      </div>
                    )}

                    {/* Quick Metadata Overlay on Base */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black to-transparent p-4 flex justify-between items-end">
                      <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900/80 px-2 py-0.5 rounded border border-neutral-800">
                        {photo.metadata.camera}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900/80 px-2 py-0.5 rounded border border-neutral-800">
                        {photo.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Information-Dense Typography & Details block */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <div className="space-y-4">
                    {/* Index Sequence */}
                    <span className="text-4xl font-mono text-neutral-800 font-extrabold tracking-tighter">
                      SEC // 0{index + 1}
                    </span>

                    {/* Title */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-display font-black text-[#F5F5F5] tracking-tight">
                        {photo.title[language]}
                      </h3>
                      <p className="text-xs font-mono text-neon-blue uppercase tracking-widest mt-1">
                        {photo.character[language]} // {photo.series[language]}
                      </p>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed font-sans font-light">
                      {language === 'en'
                        ? `A hyper-realistic cosplay portrait depicting ${photo.character.en} under customized dual atmospheric lighting. Captured live on set with high-frequency strobe synchronicities to provide deep tactile resolution of structural wig fibers.`
                        : `${photo.character.jp}のシニカルな表情と世界観を、特製デュアルネオン照明で再現。髪の1本1本まで高精細に解像するハイコントラスト撮影技術により、3次元衣装特有の重厚感を浮き彫りに。`}
                    </p>

                    {/* Tech & Event Densified Metadata Table */}
                    <div className="grid grid-cols-2 gap-px bg-[#262626]/30 border border-[#262626]/60 rounded overflow-hidden font-mono text-xs">
                      <div className="bg-[#181818]/60 p-3 flex gap-2 items-center">
                        <User className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase">Cosplayer</div>
                          <div className="font-semibold text-neutral-300 truncate">{photo.cosplayer}</div>
                        </div>
                      </div>
                      <div className="bg-[#181818]/60 p-3 flex gap-2 items-center">
                        <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase">Location</div>
                          <div className="font-semibold text-neutral-300 truncate">{photo.location[language]}</div>
                        </div>
                      </div>
                      <div className="bg-[#181818]/60 p-3 flex gap-2 items-center">
                        <Camera className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase">EXIF Setup</div>
                          <div className="font-semibold text-neutral-300 truncate">{photo.metadata.settings}</div>
                        </div>
                      </div>
                      <div className="bg-[#181818]/60 p-3 flex gap-2 items-center">
                        <Calendar className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                        <div>
                          <div className="text-[9px] text-neutral-600 uppercase">Shoot Date</div>
                          <div className="font-semibold text-[#8B5CF6] truncate">{photo.date}</div>
                        </div>
                      </div>
                    </div>

                    {/* Action links */}
                    <div className="pt-4 flex items-center gap-4">
                      <button
                        onClick={() => onPhotoClick(photo.id)}
                        className="px-5 py-2.5 rounded bg-neutral-900 border border-[#262626] font-mono text-[11px] font-semibold text-neutral-300 hover:text-white hover:border-neutral-500 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        {language === 'en' ? 'Analyse Camera Blueprint' : '機材・現像構成データを分析'}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Portfolio Trigger */}
        <div className="mt-20 text-center">
          <button
            onClick={onExploreMoreClick}
            className="px-8 py-4 rounded border border-neon-blue/40 text-neon-blue font-mono font-bold tracking-widest text-xs uppercase hover:bg-neon-blue/10 hover:border-neon-blue hover:text-white active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
          >
            {language === 'en' ? 'Open Unlimited Grid Vault' : 'ギャラリー格納庫システムを展開'}
          </button>
        </div>
      </div>
    </section>
  );
}
