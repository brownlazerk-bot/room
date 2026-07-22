import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const LightboxModal: React.FC = () => {
  const { lightboxImages, lightboxIndex, closeLightbox, openLightbox } = useApp();

  if (!lightboxImages || lightboxImages.length === 0) return null;

  const currentImage = lightboxImages[lightboxIndex] || lightboxImages[0];

  const handlePrev = () => {
    const nextIdx = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
    openLightbox(lightboxImages, nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (lightboxIndex + 1) % lightboxImages.length;
    openLightbox(lightboxImages, nextIdx);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col justify-between p-4 animate-fadeIn">
      {/* Top Bar */}
      <div className="flex items-center justify-between text-slate-300 z-10">
        <span className="text-xs font-mono uppercase tracking-widest text-[#d4af37]">
          Image {lightboxIndex + 1} of {lightboxImages.length}
        </span>
        <button
          onClick={closeLightbox}
          className="p-2 text-slate-400 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        {lightboxImages.length > 1 && (
          <button
            onClick={handlePrev}
            className="absolute left-2 sm:left-6 z-10 p-3 rounded-full bg-black/60 hover:bg-[#d4af37] text-white hover:text-black transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          src={currentImage}
          alt={`Lightbox view ${lightboxIndex + 1}`}
          className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-2xl transition-all duration-300"
        />

        {lightboxImages.length > 1 && (
          <button
            onClick={handleNext}
            className="absolute right-2 sm:right-6 z-10 p-3 rounded-full bg-black/60 hover:bg-[#d4af37] text-white hover:text-black transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {lightboxImages.length > 1 && (
        <div className="flex items-center justify-center space-x-2 overflow-x-auto py-2 z-10">
          {lightboxImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => openLightbox(lightboxImages, idx)}
              className={`w-14 h-10 rounded overflow-hidden border-2 transition-all shrink-0 ${
                idx === lightboxIndex ? 'border-[#d4af37] scale-110 opacity-100' : 'border-transparent opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`thumb ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
