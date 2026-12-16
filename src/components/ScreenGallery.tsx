import React, { useState } from 'react';
import { Sparkles, Calendar, MapPin, ChevronRight, X, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PhotoItem, MilestoneItem } from '../types';
import { romanticAudio } from '../utils/audio';

interface ScreenGalleryProps {
  galleryTitle?: string;
  gallerySubtitle?: string;
  galleryContinueButtonText?: string;
  daysTogether?: number;
  photos: PhotoItem[];
  milestones: MilestoneItem[];
  onContinue: () => void;

  // Kept for compatibility with existing parent components.
  // The gallery is intentionally read-only: adding/editing photos is disabled.
  onAddPhoto: (newPhoto: PhotoItem) => void;
  onUpdateCaption?: (photoId: number, newCaption: string) => void;
}

export const ScreenGallery: React.FC<ScreenGalleryProps> = ({
  galleryTitle = 'Unsere Lieblingsmomente 2026 📸',
  gallerySubtitle = 'From that first shy hello to 365 days by your side, every chapter has been pure magic.',
  galleryContinueButtonText = 'Weiter zu unserem Couple-Quiz 💖',
  daysTogether = 214,
  photos,
  milestones,
  onContinue,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const triggerIntenseConfettiRain = () => {
    romanticAudio.playIntenseConfettiRainSound();

    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#f59e0b', '#fbbf24', '#c084fc', '#ffffff'];

    confetti({
      particleCount: 70,
      angle: 60,
      spread: 80,
      origin: { x: 0.05, y: 0.05 },
      colors,
      gravity: 1.15,
      scalar: 1.15,
      ticks: 260,
    });

    confetti({
      particleCount: 70,
      angle: 120,
      spread: 80,
      origin: { x: 0.95, y: 0.05 },
      colors,
      gravity: 1.15,
      scalar: 1.15,
      ticks: 260,
    });

    setTimeout(() => {
      confetti({
        particleCount: 95,
        spread: 120,
        origin: { x: 0.5, y: -0.05 },
        colors,
        gravity: 0.95,
        scalar: 1.25,
        ticks: 280,
      });
    }, 160);

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 80,
        spread: 75,
        origin: { x: 0.25, y: 0.0 },
        colors,
        gravity: 1.05,
      });

      confetti({
        particleCount: 55,
        angle: 100,
        spread: 75,
        origin: { x: 0.75, y: 0.0 },
        colors,
        gravity: 1.05,
      });
    }, 350);
  };

  return (
    <div className="relative min-h-[90vh] max-w-6xl mx-auto px-4 py-10">
      <div
        className={`transition-all duration-300 ${
          selectedPhoto ? 'filter blur-[6px] opacity-60 scale-[0.995] pointer-events-none select-none' : ''
        }`}
      >
        {/* Gallery heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>2026 &bull; {daysTogether} Tage zusammen</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>

          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-3">
            {galleryTitle}
          </h2>

          <p className="text-stone-600 max-w-lg mx-auto text-sm sm:text-base font-medium">
            {gallerySubtitle}
          </p>
        </div>

        {/* Read-only Polaroid scrapbook */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {photos.map((photo) => {
            const rotationDegree = photo.rotation || 0;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  triggerIntenseConfettiRain();
                  setSelectedPhoto(photo);
                }}
                style={{ transform: `rotate(${rotationDegree}deg)` }}
                className="group relative text-left bg-white p-3.5 pb-5 rounded-lg shadow-md hover:shadow-2xl border border-stone-200/60 transition-all duration-300 flex flex-col hover:scale-[1.03] hover:rotate-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                aria-label={`View photo: ${photo.caption}`}
              >
                {/* Decorative washi tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-rose-200/70 border border-white/60 shadow-xs rotate-[-2deg] rounded-xs backdrop-blur-xs pointer-events-none z-10" />

                {/* Photo and frame */}
                <div className="relative aspect-4/3 w-full overflow-hidden rounded bg-stone-100 mb-3.5">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Handwritten caption */}
                <div className="flex-1 flex flex-col justify-between px-1">
                  <p className="font-script text-xl sm:text-2xl text-stone-800 leading-snug tracking-wide mb-2">
                    {photo.caption}
                  </p>

                  {(photo.date || photo.location) && (
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-400 font-medium pt-2 border-t border-stone-100 mt-auto">
                      {photo.date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-rose-400" />
                          {photo.date}
                        </span>
                      )}

                      {photo.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-rose-400" />
                          {photo.location}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Continue */}
        <div className="flex justify-center pb-8">
          <button
            id="gallery-continue-button"
            onClick={() => {
              romanticAudio.playButtonClick();
              onContinue();
            }}
            className="group inline-flex items-center gap-3 px-8 py-3.5 sm:px-10 sm:py-4 rounded-full font-bold text-base sm:text-lg text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 shadow-lg shadow-rose-300 hover:shadow-rose-400 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <span>{galleryContinueButtonText}</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Simple photo lightbox: image and caption only */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative bg-white p-4 sm:p-6 pb-6 rounded-2xl shadow-2xl max-w-lg w-full border border-stone-200 animate-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-rose-100 hover:text-rose-600 transition-colors z-10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={triggerIntenseConfettiRain}
              className="relative aspect-4/3 w-full rounded-xl overflow-hidden mb-4 bg-stone-100 shadow-inner cursor-pointer"
            >
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="font-script text-2xl sm:text-3xl text-stone-800 leading-relaxed text-center px-2">
              &ldquo;{selectedPhoto.caption}&rdquo;
            </p>

            {(selectedPhoto.date || selectedPhoto.location) && (
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-stone-500 pt-3 mt-3 border-t border-stone-100">
                {selectedPhoto.date && (
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-rose-400" />
                    {selectedPhoto.date}
                  </span>
                )}

                {selectedPhoto.location && (
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    {selectedPhoto.location}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
