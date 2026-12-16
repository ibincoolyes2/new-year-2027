import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, MapPin, ChevronRight, X, Heart, Camera, SlidersHorizontal, CloudRain, Share2, Check, MessageCircle, Download, Pencil } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PhotoItem, MilestoneItem } from '../types';
import { AnniversarySelfieModal, PHOTO_FILTERS, PhotoFilterType } from './AnniversarySelfieModal';
import { romanticAudio } from '../utils/audio';
import { downloadCollageImage } from '../utils/collageGenerator';

interface FloatingHeartItem {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
  drift: number;
}

interface ScreenGalleryProps {
  galleryTitle?: string;
  gallerySubtitle?: string;
  galleryContinueButtonText?: string;
  daysTogether?: number;
  photos: PhotoItem[];
  milestones: MilestoneItem[];
  onContinue: () => void;
  onAddPhoto: (newPhoto: PhotoItem) => void;
  onUpdateCaption?: (photoId: number, newCaption: string) => void;
}

export const ScreenGallery: React.FC<ScreenGalleryProps> = ({
  galleryTitle = 'Our Journey This Past Year 📸',
  gallerySubtitle = 'From that first shy hello to 365 days by your side, every chapter has been pure magic.',
  galleryContinueButtonText = 'Continue to Our 1 Year Quiz 💖',
  daysTogether = 365,
  photos,
  milestones,
  onContinue,
  onAddPhoto,
  onUpdateCaption,
}) => {
  const [localPhotos, setLocalPhotos] = useState<PhotoItem[]>(photos);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [editingPhotoId, setEditingPhotoId] = useState<number | null>(null);
  const [editingCaptionText, setEditingCaptionText] = useState<string>('');
  const [savedNotification, setSavedNotification] = useState<string | null>(null);
  const [isModalEditingCaption, setIsModalEditingCaption] = useState<boolean>(false);
  const [modalCaptionInput, setModalCaptionInput] = useState<string>('');

  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [activeMilestoneId, setActiveMilestoneId] = useState<number | null>(null);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isGeneratingCollage, setIsGeneratingCollage] = useState<boolean>(false);
  const [isCollageDownloaded, setIsCollageDownloaded] = useState<boolean>(false);
  const [floatingHearts, setFloatingHearts] = useState<FloatingHeartItem[]>([]);

  // Keep localPhotos in sync if parent photos update
  useEffect(() => {
    setLocalPhotos(photos);
  }, [photos]);

  const handleToggleEditMode = () => {
    romanticAudio.playButtonClick();
    const next = !isEditMode;
    setIsEditMode(next);
    if (!next) {
      setEditingPhotoId(null);
      setEditingCaptionText('');
    }
  };

  const handleStartEditCaption = (photo: PhotoItem) => {
    romanticAudio.playButtonClick();
    setEditingPhotoId(photo.id);
    setEditingCaptionText(photo.caption);
  };

  const handleCancelEditCaption = () => {
    romanticAudio.playButtonClick();
    setEditingPhotoId(null);
    setEditingCaptionText('');
  };

  const handleSaveCaption = (photoId: number) => {
    const trimmed = editingCaptionText.trim();
    if (!trimmed) return;

    romanticAudio.playConfettiPop();
    setLocalPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, caption: trimmed } : p))
    );
    onUpdateCaption?.(photoId, trimmed);

    if (selectedPhoto?.id === photoId) {
      setSelectedPhoto((prev) => (prev ? { ...prev, caption: trimmed } : null));
    }

    setEditingPhotoId(null);
    setEditingCaptionText('');
    setSavedNotification('Caption kenangan berhasil disimpan! ✨');
    setTimeout(() => setSavedNotification(null), 2500);
  };

  const handleStartModalEditCaption = () => {
    if (!selectedPhoto) return;
    romanticAudio.playButtonClick();
    setModalCaptionInput(selectedPhoto.caption);
    setIsModalEditingCaption(true);
  };

  const handleCancelModalEditCaption = () => {
    romanticAudio.playButtonClick();
    setIsModalEditingCaption(false);
    setModalCaptionInput('');
  };

  const handleSaveModalCaption = () => {
    if (!selectedPhoto) return;
    const trimmed = modalCaptionInput.trim();
    if (!trimmed) return;

    romanticAudio.playConfettiPop();
    const photoId = selectedPhoto.id;
    setLocalPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, caption: trimmed } : p))
    );
    setSelectedPhoto((prev) => (prev ? { ...prev, caption: trimmed } : null));
    onUpdateCaption?.(photoId, trimmed);

    setIsModalEditingCaption(false);
    setModalCaptionInput('');
    setSavedNotification('Caption kenangan berhasil disimpan! ✨');
    setTimeout(() => setSavedNotification(null), 2500);
  };

  // Trigger floating heart animation bursting from button click position
  const triggerFloatingHearts = (clientX?: number, clientY?: number) => {
    const heartColors = ['#f43f5e', '#fb7185', '#ec4899', '#f472b6', '#e11d48', '#fda4af'];
    const count = 16;
    const now = Date.now();
    const originX = clientX ?? window.innerWidth / 2;
    const originY = clientY ?? window.innerHeight / 2;

    const newHearts: FloatingHeartItem[] = [];
    for (let i = 0; i < count; i++) {
      const offsetX = (Math.random() - 0.5) * 160;
      const offsetY = (Math.random() - 0.5) * 40;
      newHearts.push({
        id: now + i,
        x: Math.max(20, Math.min(window.innerWidth - 40, originX + offsetX)),
        y: originY + offsetY,
        size: Math.floor(Math.random() * 16) + 20,
        color: heartColors[Math.floor(Math.random() * heartColors.length)],
        rotation: Math.floor(Math.random() * 60) - 30,
        drift: Math.floor(Math.random() * 40) - 20,
      });
    }

    setFloatingHearts((prev) => [...prev, ...newHearts]);

    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)));
    }, 2100);
  };

  // Dedicated Web Share API handler with pre-filled romantic message
  const handleWebShare = async (e: React.MouseEvent) => {
    romanticAudio.playButtonClick();
    triggerFloatingHearts(e.clientX, e.clientY);
    const url = window.location.href;

    const shareData = {
      title: 'ForeverCard 1 Year Anniversary 💕',
      text: 'Spesial 1 tahun perjalanan cinta kita berdua, buka kartu anniversary kita ya sayang 💕',
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        romanticAudio.playConfettiPop();
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') return;
      }
    }

    // Fallback: Copy pre-filled romantic message and link to clipboard
    try {
      const fullText = `${shareData.text}\n${shareData.url}`;
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = fullText;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setIsCopied(true);
      romanticAudio.playConfettiPop();
      setTimeout(() => setIsCopied(false), 2800);
    } catch {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2800);
    }
  };

  // Direct copy link to clipboard
  const handleCopyLink = async (e: React.MouseEvent) => {
    romanticAudio.playButtonClick();
    triggerFloatingHearts(e.clientX, e.clientY);
    const url = window.location.href;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setIsCopied(true);
      romanticAudio.playConfettiPop();
      setTimeout(() => setIsCopied(false), 2800);
    } catch {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2800);
    }
  };

  // Direct WhatsApp Share
  const handleShareWhatsApp = (e: React.MouseEvent) => {
    romanticAudio.playButtonClick();
    triggerFloatingHearts(e.clientX, e.clientY);
    romanticAudio.playConfettiPop();
    const url = window.location.href;
    const text = `Spesial 1 tahun perjalanan cinta kita berdua, buka kartu anniversary kita ya sayang 💕\n${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Generate and download romantic scrapbook collage of all photos
  const handleDownloadCollage = async (e: React.MouseEvent) => {
    romanticAudio.playButtonClick();
    triggerFloatingHearts(e.clientX, e.clientY);
    setIsGeneratingCollage(true);

    try {
      const success = await downloadCollageImage(localPhotos, daysTogether);
      if (success) {
        setIsCollageDownloaded(true);
        romanticAudio.playConfettiPop();
        triggerIntenseConfettiRain();
        setTimeout(() => setIsCollageDownloaded(false), 3800);
      }
    } catch (err) {
      console.error('Failed to generate collage', err);
    } finally {
      setIsGeneratingCollage(false);
    }
  };

  // Intense Confetti Rain animation when tapping any polaroid photo
  const triggerIntenseConfettiRain = () => {
    romanticAudio.playIntenseConfettiRainSound();
    const colors = ['#f43f5e', '#fb7185', '#fda4af', '#f59e0b', '#fbbf24', '#c084fc', '#ffffff'];

    // Wave 1: Immediate dual bursts from top left and right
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

    // Wave 2: Sky downpour from upper center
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

    // Wave 3: Cascading rainfall streams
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

  const displayedPhotos = activeMilestoneId
    ? localPhotos.filter((p) => p.milestoneId === activeMilestoneId)
    : localPhotos;

  return (
    <div className="relative min-h-[90vh] max-w-6xl mx-auto px-4 py-10">
      {/* Toast notification when caption is saved */}
      {savedNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-5 py-2.5 rounded-full shadow-xl text-xs sm:text-sm font-bold flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{savedNotification}</span>
        </div>
      )}

      {/* Background gallery wrapper: smoothly blurs when adding or viewing a photo */}
      <div
        className={`transition-all duration-300 ${
          selectedPhoto !== null || isCameraModalOpen
            ? 'filter blur-[6px] opacity-60 scale-[0.995] pointer-events-none select-none'
            : ''
        }`}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-rose-50 via-pink-50 to-amber-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>1 Year &bull; {daysTogether} Days of Our Story</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
          <h2 className="font-serif-display text-2xl sm:text-4xl md:text-5xl font-bold text-stone-800 tracking-tight mb-3 whitespace-nowrap">
            {galleryTitle}
          </h2>
          <p className="text-stone-600 max-w-lg mx-auto text-sm sm:text-base font-medium">
            {gallerySubtitle}
          </p>
        </div>

      {/* Polaroid-style Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
        {displayedPhotos.map((photo) => {
          const rotationDegree = photo.rotation || 0;
          const photoFilterCss = PHOTO_FILTERS.find((f) => f.id === photo.filter)?.cssFilter || 'none';
          const activeFilterInfo = PHOTO_FILTERS.find((f) => f.id === photo.filter && f.id !== 'none');
          const isThisPhotoEditing = editingPhotoId === photo.id;

          return (
            <div
              key={photo.id}
              onClick={() => {
                if (isThisPhotoEditing) return;
                if (isEditMode) {
                  handleStartEditCaption(photo);
                  return;
                }
                triggerIntenseConfettiRain();
                setSelectedPhoto(photo);
              }}
              style={{
                transform: isThisPhotoEditing ? 'none' : `rotate(${rotationDegree}deg)`,
              }}
              className={`group relative bg-white p-3.5 pb-5 rounded-lg shadow-md hover:shadow-2xl border transition-all duration-300 flex flex-col ${
                isThisPhotoEditing
                  ? 'border-rose-400 ring-2 ring-rose-300 scale-[1.02] z-20 shadow-xl'
                  : isEditMode
                  ? 'border-amber-300 hover:border-rose-400 hover:scale-[1.02] cursor-pointer'
                  : 'border-stone-200/60 hover:scale-[1.03] hover:rotate-0 cursor-pointer'
              }`}
            >
              {/* Cute Washi Tape at the top of polaroid */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-rose-200/70 border border-white/60 shadow-xs rotate-[-2deg] rounded-xs backdrop-blur-xs pointer-events-none z-10" />

              {/* Photo Image Frame */}
              <div className="relative aspect-4/3 w-full overflow-hidden rounded bg-stone-100 mb-3.5">
                <img
                  src={photo.imageUrl}
                  alt={photo.caption}
                  loading="lazy"
                  style={{ filter: photoFilterCss }}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-108"
                />
                {!isThisPhotoEditing && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                    <span className="text-[11px] text-white font-semibold flex items-center gap-1 drop-shadow-md">
                      {isEditMode ? (
                        <>
                          <Pencil className="w-3 h-3 text-amber-300" /> Klik untuk Edit Caption
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3 h-3 text-amber-300" /> Tap for Confetti Rain!
                        </>
                      )}
                    </span>
                  </div>
                )}

              </div>


                <div className="flex items-center justify-between text-xs text-stone-400 font-medium pt-2 border-t border-stone-100 mt-auto">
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};