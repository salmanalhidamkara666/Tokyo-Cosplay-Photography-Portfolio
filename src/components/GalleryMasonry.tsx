import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Share2, ZoomIn, Image, ThumbsUp, Camera, Sparkles, Sliders } from 'lucide-react';
import { PORTFOLIO_PHOTOS } from '../data';
import { Language, PhotoCategory, PhotoItem } from '../types';

import cyber9 from '../assets/images/portfolio_cyber_9_1782201179546.jpg';
import cyber10 from '../assets/images/portfolio_cyber_10_1782201193521.jpg';

interface GalleryMasonryProps {
  language: Language;
  onPhotoClick: (id: string) => void;
}

export default function GalleryMasonry({ language, onPhotoClick }: GalleryMasonryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [visiblePhotos, setVisiblePhotos] = useState<PhotoItem[]>(PORTFOLIO_PHOTOS);
  const [likedPhotos, setLikedPhotos] = useState<Record<string, boolean>>({});
  const [likedCounts, setLikedCounts] = useState<Record<string, number>>({
    photo_1: 492,
    photo_2: 312,
    photo_3: 189,
    photo_4: 730,
    photo_5: 255,
    photo_6: 182,
    photo_7: 411,
    photo_8: 622,
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  // Filters categories as requested: Cosplay, Anime, Original Character, Idol, Fashion, Studio, Outdoor
  const categories = [
    { key: 'All', label: { en: 'ALL VAULT', jp: 'すべて' } },
    { key: 'Cosplay', label: { en: 'COSPLAY', jp: 'コスプレ' } },
    { key: 'Anime', label: { en: 'ANIME', jp: 'アニメ再現' } },
    { key: 'Original', label: { en: 'ORIGINAL CH.', jp: 'オリジナル' } },
    { key: 'Idol', label: { en: 'IDOL', jp: 'アイドル' } },
    { key: 'Fashion', label: { en: 'FASHION', jp: 'ファッション' } },
    { key: 'Studio', label: { en: 'STUDIO', jp: 'スタジオ' } },
    { key: 'Outdoor', label: { en: 'OUTDOOR', jp: '野外ロケ' } }
  ];

  useEffect(() => {
    let filtered = PORTFOLIO_PHOTOS;
    if (selectedCategory !== 'All') {
      filtered = PORTFOLIO_PHOTOS.filter(
        photo => 
          photo.category === selectedCategory || 
          photo.category === 'Outdoor' && selectedCategory === 'Outdoor' ||
          photo.category === 'Studio' && selectedCategory === 'Studio'
      );
    }
    // Simulate pagination filter
    setVisiblePhotos(filtered.slice(0, 8 * page));
  }, [selectedCategory, page]);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = !likedPhotos[id];
    setLikedPhotos(prev => ({ ...prev, [id]: isLiked }));
    setLikedCounts(prev => ({
      ...prev,
      [id]: isLiked ? (prev[id] || 0) + 1 : (prev[id] || 1) - 1
    }));

    triggerToast(
      isLiked 
        ? (language === 'en' ? "Added to your favorites vault!" : "お気に入りライブラリに追加しました！")
        : (language === 'en' ? "Removed from favorites." : "お気に入りから削除しました。")
    );
  };

  const handleShare = (id: string, name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/#gallery/${id}`);
    triggerToast(language === 'en' ? `Link for "${name}" copied to clipboard!` : `「${name}」への直リンクをコピーしました！`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      // Create procedural photos for infinite scroll simulation
      const newItems: PhotoItem[] = [
        {
          id: `procedural_1_${Date.now()}`,
          src: cyber9,
          title: { en: "Neon Sentry", jp: "ネオン・センチネル" },
          character: { en: "Cyborg Assassin V", jp: "サイボーグ・殺し屋・V" },
          series: { en: "Cyberpunk 2077 Night", jp: "サイバーパンク・ナイト" },
          cosplayer: "@Sari_V",
          cosplayerSns: "https://twitter.com",
          location: { en: "Akihabara Station East", jp: "秋葉原駅東側高架下" },
          date: "2026-06-15",
          category: "Cosplay",
          metadata: {
            camera: "Sony Alpha 7R V",
            lens: "FE 35mm f/1.4 GM",
            settings: "f/1.4, 1/160s, ISO 640",
            lighting: "On-camera diffuser + neon ambient backlight",
            postNotes: "Boosted violet shadows and added futuristic scanline textures."
          },
          aspectRatio: "aspect-[1/1]"
        },
        {
          id: `procedural_2_${Date.now()}`,
          src: cyber10,
          title: { en: "Cyber Gothic Bride", jp: "サイバー・ゴシック・ブライド" },
          character: { en: "Lacie Gothic", jp: "レイシー・ゴシック" },
          series: { en: "Vampire Guild", jp: "吸血鬼ギルド" },
          cosplayer: "@Maki_Kyoko",
          cosplayerSns: "https://twitter.com",
          location: { en: "Studio Miyabi (Dark Stage)", jp: "スタジオ雅 - 漆黒部屋" },
          date: "2026-06-10",
          category: "Studio",
          metadata: {
            camera: "Fujifilm GFX 100S",
            lens: "GF 80mm f/1.7 WR",
            settings: "f/1.7, 1/100s, ISO 320",
            lighting: "Rim lighting via Nanlite Pavotubes",
            postNotes: "High dynamic range grayscale mapping with selective rose highlights."
          },
          aspectRatio: "aspect-[9/16]"
        }
      ];

      PORTFOLIO_PHOTOS.push(...newItems);
      setPage(prev => prev + 1);
      setIsLoadingMore(false);
      triggerToast(language === 'en' ? "Loaded newer archive snapshots from the database." : "データベースから新しい追加アーカイブ画像を復元しました。");
    }, 1200);
  };

  return (
    <section id="gallery" className="py-24 bg-[#0e0e0e] text-white border-t border-neutral-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Info */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono text-neon-blue tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {language === 'en' ? '60MP RETINA MASONRY ARCHIVE' : '超高解像度 6100万画素格子'}
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight uppercase">
            {language === 'en' ? 'CREATIVE WORK ENGINE' : 'コスプレ写真展覧ギャラリー'}
          </h2>
          <p className="text-sm text-neutral-400 mt-4 max-w-lg mx-auto font-sans">
            {language === 'en'
              ? "Filter by genres. Hover over frames to check on-set metadata, heart favorites to vote, or tap to open technical camera blueprint."
              : "カテゴリを絞りこめます。ホバーで当日のカメラ設定を表示。ハートを押して投票や、タップで高感度ライト図解分析を開きます。"}
          </p>

          {/* Filter Container */}
          <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setPage(1); // reset page on filter change
                }}
                className={`px-4 py-2 text-xs font-mono rounded-md border lowercase tracking-widest select-none transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-[#F5F5F5] text-neutral-950 border-[#F5F5F5] font-bold shadow-lg shadow-white/5'
                    : 'bg-neutral-950/60 text-neutral-400 border-neutral-800 hover:text-[#F5F5F5] hover:border-neutral-500'
                }`}
              >
                {cat.label[language]}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Output Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {visiblePhotos.map((photo) => {
              const isLiked = !!likedPhotos[photo.id];
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="break-inside-avoid relative rounded-lg overflow-hidden border border-neutral-900 bg-neutral-950 group cursor-pointer"
                  onClick={() => onPhotoClick(photo.id)}
                >
                  {/* Photo Frame */}
                  <img
                    src={photo.src}
                    alt={photo.title[language]}
                    className="w-full h-auto object-cover transition-all duration-500 group-hover:scale-[1.03] group-hover:brightness-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Dark transparent mask displayed on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 z-10">
                    
                    {/* Top Action Indicators (Heart and Share icons) */}
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono tracking-widest px-2 py-0.5 rounded bg-black/60 border border-neutral-800 uppercase text-neutral-400">
                        {photo.category}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => toggleLike(photo.id, e)}
                          className={`p-1.5 rounded-md hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm transition-all border ${
                            isLiked
                              ? 'bg-rose-950/80 border-rose-500 text-rose-500 shadow-sm shadow-rose-500/20'
                              : 'bg-black/60 border-neutral-800 text-neutral-400 hover:text-white'
                          }`}
                          title={language === 'en' ? "Vote favorite" : "お気に入りに投票"}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={(e) => handleShare(photo.id, photo.title[language], e)}
                          className="p-1.5 rounded-md bg-black/60 border border-neutral-800 text-neutral-400 hover:text-white hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm transition-all"
                          title={language === 'en' ? "Copy share link" : "シェアリンクをコピー"}
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom Info Details containing Title, Character, metadata specs */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <ZoomIn className="w-4.5 h-4.5 text-neon-blue" />
                        <span className="text-xs font-mono uppercase text-neon-blue font-bold tracking-widest">
                          VIEW BLUEPRINT
                        </span>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-display font-bold text-white tracking-tight">
                          {photo.title[language]}
                        </h4>
                        <p className="text-[10px] text-neutral-400 truncate tracking-wide">
                          {photo.character[language]} // {photo.series[language]}
                        </p>
                        <p className="text-[10px] font-mono text-neutral-500 mt-0.5">
                          Cast: <span className="text-[#8B5CF6] font-semibold">{photo.cosplayer}</span>
                        </p>
                      </div>

                      {/* Technical specifications strip */}
                      <div className="border-t border-neutral-800 pt-2 mt-2 flex justify-between items-center text-[9px] font-mono text-neutral-400">
                        <div className="flex items-center gap-1">
                          <Camera className="w-3 h-3 text-neutral-500" />
                          <span>{photo.metadata.settings.split(',')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3 text-rose-500" />
                          <span>{likedCounts[photo.id] || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Simulated Infinite Scroll Trigger Button */}
        <div className="text-center mt-12">
          <button
            onClick={handleLoadMore}
            disabled={isLoadingMore}
            className={`px-6 py-3.5 rounded border border-neutral-800 font-mono text-xs tracking-wider uppercase text-neutral-300 hover:text-white hover:border-neutral-500 bg-neutral-950 transition-all cursor-pointer ${
              isLoadingMore ? 'opacity-50 cursor-wait' : ''
            }`}
          >
            {isLoadingMore ? (
              <span className="flex items-center gap-2 justify-center">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-neon-blue border-t-transparent animate-spin inline-block"></span>
                {language === 'en' ? 'CONNECTING DATABASE...' : 'データベースロード中...'}
              </span>
            ) : (
              language === 'en' ? 'LOAD MORE SNAPSHOTS' : '追加画像をフェッチする'
            )}
          </button>
        </div>
      </div>

      {/* Floating Dynamic Custom Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 px-5 py-3 rounded-md bg-[#181818] border border-neon-blue/60 text-white font-mono text-xs shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center gap-2"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-neon-blue animate-pulse"></div>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
