import { useEffect, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { BuddhaArtwork } from '../types/dharma';
import { ArchivalImage } from './ArchivalImage';

interface ArtworkLightboxModalProps {
  artwork: BuddhaArtwork | null;
  artworks: BuddhaArtwork[];
  isSaved: boolean;
  onSelectArtwork: (artwork: BuddhaArtwork) => void;
  onClose: () => void;
  onToggleSave: (artwork: BuddhaArtwork) => void;
}

export function ArtworkLightboxModal({
  artwork,
  artworks,
  isSaved,
  onSelectArtwork,
  onClose,
  onToggleSave,
}: ArtworkLightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;

    const currentIndex = artworks.findIndex((item) => item.id === artwork.id);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex >= 0) {
        const next = artworks[(currentIndex + 1) % artworks.length];
        onSelectArtwork(next);
      } else if (event.key === 'ArrowLeft' && currentIndex >= 0) {
        const prev = artworks[(currentIndex - 1 + artworks.length) % artworks.length];
        onSelectArtwork(prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, artworks, onClose, onSelectArtwork]);

  if (!artwork) return null;

  const currentIndex = artworks.findIndex((item) => item.id === artwork.id);
  const handlePrev = () => {
    const prev = artworks[(currentIndex - 1 + artworks.length) % artworks.length];
    onSelectArtwork(prev);
  };
  const handleNext = () => {
    const next = artworks[(currentIndex + 1) % artworks.length];
    onSelectArtwork(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-artwork-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-stone-800 bg-[#171412] text-[#F5F2EC] lg:flex-row">
        {/* Image Frame */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black p-4 sm:p-8">
          <div
            className={`max-h-[65vh] w-full overflow-hidden transition-transform duration-300 lg:max-h-[82vh] ${
              zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
            }`}
            onClick={() => setZoomed((prev) => !prev)}
          >
            <ArchivalImage
              src={artwork.image}
              alt={artwork.alt}
              title={artwork.title}
              className="mx-auto max-h-[65vh] w-auto rounded object-contain lg:max-h-[78vh]"
            />
          </div>

          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? 'Thu nhỏ ảnh' : 'Phóng to ảnh'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-black/70 text-stone-200 hover:bg-stone-800 cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Tác phẩm trước"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-black/70 text-stone-200 hover:bg-stone-800 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="rounded-md bg-black/65 px-3 py-1 text-xs tabular-nums text-stone-300">
              {currentIndex + 1} / {artworks.length}
            </span>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Tác phẩm tiếp theo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-700 bg-black/70 text-stone-200 hover:bg-stone-800 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Curatorial Accession Sidebar */}
        <aside className="flex w-full flex-col justify-between border-t border-stone-800 bg-[#1B1815] p-6 lg:w-80 lg:border-t-0 lg:border-l">
          <div>
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-medium tracking-wide text-[#D6B48C] tabular-nums">
                {artwork.accessionNo}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng trình xem ảnh"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-700 text-stone-300 hover:bg-stone-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h2
              id="lightbox-artwork-title"
              className="mt-3 font-serif text-2xl font-semibold leading-snug text-white"
            >
              {artwork.title}
            </h2>

            <dl className="mt-6 divide-y divide-stone-800 border-y border-stone-800 text-xs">
              <div className="py-3">
                <dt className="text-stone-400">Chủ đề</dt>
                <dd className="mt-1 text-stone-200">{artwork.subject}</dd>
              </div>
              <div className="py-3">
                <dt className="text-stone-400">Chất liệu &amp; Không gian</dt>
                <dd className="mt-1 text-stone-200">{artwork.medium}</dd>
              </div>
              <div className="py-3">
                <dt className="text-stone-400">Ánh sáng</dt>
                <dd className="mt-1 text-stone-200">{artwork.lighting}</dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-xs font-medium tracking-wide text-[#D6B48C]">
                Lời Quán Chiếu
              </p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-stone-200">
                {artwork.contemplation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(artwork)}
            className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium cursor-pointer ${
              isSaved
                ? 'border-[#D6B48C] bg-[#78350F] text-white'
                : 'border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
            <span>{isSaved ? 'Đã Lưu Tôn Ảnh' : 'Lưu Tôn Ảnh'}</span>
          </button>
        </aside>
      </div>
    </div>
  );
}
