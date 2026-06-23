import { X, Camera, Eye, Heart, Layers, Cpu, Share2, Download } from 'lucide-react';
import { PhotoItem, Language } from '../types';
import { motion } from 'motion/react';

interface PhotoDetailModalProps {
  photo: PhotoItem | null;
  language: Language;
  onClose: () => void;
}

export default function PhotoDetailModal({ photo, language, onClose }: PhotoDetailModalProps) {
  if (!photo) return null;

  const handleDownload = () => {
    // Mimic downloading a demo watermarked high-res wallpaper image
    const link = document.createElement('a');
    link.href = photo.src;
    link.download = `GHOST_TOKYO_${photo.title.en.replace(/\s+/g, '_')}_WP.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#090909]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none font-sans">
      {/* Background click handler */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="relative bg-[#121212] border border-[#262626] rounded-xl overflow-hidden max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 text-neutral-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-black/80 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
          title="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Photo display area */}
        <div className="lg:col-span-7 bg-[#090909] relative flex items-center justify-center min-h-[350px] lg:min-h-[550px] overflow-hidden group">
          <img
            src={photo.src}
            alt={photo.title[language]}
            className="w-full h-full object-contain max-h-[85vh]"
            referrerPolicy="no-referrer"
          />
          {/* Subtle watermark */}
          <div className="absolute bottom-4 left-4 p-2 bg-[#090909]/80 border border-white/5 text-[9px] font-mono tracking-widest text-neutral-500 rounded backdrop-blur">
            GHOST TOKYO ARCHIVE // WATERMARKED PREVIEW
          </div>
        </div>

        {/* Right Side: Bento Grid Camera & Lighting Blueprint Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#262626] max-h-[85vh] overflow-y-auto">
          <div className="space-y-6">
            {/* Header Identity */}
            <div>
              <span className="text-[10px] font-mono text-neon-blue uppercase tracking-widest mb-1.5 inline-block">
                {photo.category} ARCHIVE // NO. {photo.id.replace('photo_', '00')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tight">
                {photo.title[language]}
              </h3>
              <p className="text-xs text-neutral-400 font-mono mt-1">
                {photo.character[language]} // {photo.series[language]}
              </p>
            </div>

            {/* Cosplayer credit block */}
            <div className="p-3 bg-neutral-900/60 rounded border border-neutral-800/80 flex items-center justify-between text-xs">
              <div>
                <span className="text-neutral-500 block text-[9px] font-mono uppercase">Cast Talent</span>
                <span className="font-semibold text-neutral-200">{photo.cosplayer}</span>
              </div>
              <a
                href={photo.cosplayerSns}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] text-neon-purple font-mono hover:underline uppercase"
              >
                SNS PROFILE
              </a>
            </div>

            {/* Camera EXIF Grid */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest flex items-center gap-1">
                <Camera className="w-3.5 h-3.5 text-neutral-500" />
                EXIF BLUEPRINT DATA
              </span>

              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="bg-neutral-900 p-3 rounded border border-neutral-800">
                  <span className="text-[9px] text-neutral-500 block uppercase">Camera</span>
                  <span className="font-semibold text-neutral-100 truncate block">{photo.metadata.camera.split('(')[0]}</span>
                </div>
                <div className="bg-neutral-900 p-3 rounded border border-neutral-800">
                  <span className="text-[9px] text-neutral-500 block uppercase">Lens Option</span>
                  <span className="font-semibold text-neutral-100 truncate block">{photo.metadata.lens.split('(')[0]}</span>
                </div>
                <div className="bg-neutral-900 p-3 rounded border border-neutral-800">
                  <span className="text-[9px] text-neutral-500 block uppercase">Parameters</span>
                  <span className="font-semibold text-neutral-100 block">{photo.metadata.settings}</span>
                </div>
                <div className="bg-neutral-900 p-3 rounded border border-neutral-800">
                  <span className="text-[9px] text-neutral-500 block uppercase">Captured ON</span>
                  <span className="font-semibold text-neon-purple block">{photo.date}</span>
                </div>
              </div>
            </div>

            {/* Lighting Studio Setup */}
            <div className="p-4 bg-neutral-950/80 border border-neutral-800/60 rounded-lg font-mono text-xs space-y-2">
              <span className="text-neon-blue uppercase text-[10px] font-bold tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                LIGHTING PLOT & EFFECTS
              </span>
              <p className="text-neutral-300 leading-relaxed font-sans font-light">
                {photo.metadata.lighting}
              </p>
            </div>

            {/* Post-Processing Calibration */}
            <div className="p-4 bg-[#181818] border border-white/5 rounded-lg text-xs space-y-2">
              <span className="text-neon-crimson uppercase font-mono text-[10px] font-bold tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                POST DIGITAL COMPOSITING
              </span>
              <p className="text-neutral-400 font-sans leading-relaxed font-light">
                {photo.metadata.postNotes}
              </p>
            </div>
          </div>

          {/* Download and Share Button row */}
          <div className="pt-6 border-t border-[#262626] flex gap-3 mt-6">
            <button
              onClick={handleDownload}
              className="flex-1 py-3 px-4 rounded font-display text-xs font-bold tracking-widest bg-[#F5F5F5] text-black hover:bg-neon-blue hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              {language === 'en' ? 'WALLPAPER PREVIEW' : '高画質壁紙DL (1080P)'}
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/#gallery/${photo.id}`);
                alert(language === 'en' ? "Share blueprint copied!" : "技術直リンクをコピーしました！");
              }}
              className="p-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded text-neutral-400 hover:text-white transition-all cursor-pointer"
              title="Copy link"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
