import { useEffect, useRef, useState } from 'react';
import { Bookmark, Moon, Sun, Volume2, X } from 'lucide-react';
import type { DharmaTalk } from '../types/dharma';
import { calculateReadingProgress } from '../utils/library';
import { playSingingBowl } from '../utils/sound';
import { ArchivalImage } from './ArchivalImage';

interface DharmaReaderModalProps {
  talk: DharmaTalk | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (talk: DharmaTalk) => void;
}

type FontScale = 'sm' | 'md' | 'lg';

export function DharmaReaderModal({
  talk,
  isSaved,
  onClose,
  onToggleSave,
}: DharmaReaderModalProps) {
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [nightMode, setNightMode] = useState(false);
  const [progress, setProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!talk) return;
    setProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [talk, onClose]);

  if (!talk) return null;

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.75]'
      : fontScale === 'lg'
        ? 'text-[19px] leading-[1.85]'
        : 'text-[17px] leading-[1.8]';

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setProgress(
      calculateReadingProgress(el.scrollTop, el.scrollHeight, el.clientHeight),
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dharma-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border transition-colors ${
          nightMode
            ? 'border-stone-800 bg-[#171412] text-[#E7E2D8]'
            : 'border-[#E6DFD3] bg-[#FBF9F5] text-[#1C1917]'
        }`}
      >
        {/* Reading Progress Bar */}
        <div
          className={`h-1 w-full ${nightMode ? 'bg-stone-800' : 'bg-[#EDE6DA]'}`}
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#78350F] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Reader Toolbar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-8 ${
            nightMode ? 'border-stone-800' : 'border-[#E6DFD3]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs">
            <span className={nightMode ? 'text-[#D6B48C]' : 'text-[#78350F]'}>
              {talk.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className={nightMode ? 'text-stone-400' : 'text-[#57534E]'}>
              {talk.teacher}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`flex items-center rounded-lg border p-0.5 text-xs ${
                nightMode ? 'border-stone-700 bg-stone-900' : 'border-[#D6CEBE] bg-[#F4EFE6]'
              }`}
              role="group"
              aria-label="Cỡ chữ bài đọc"
            >
              {(
                [
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'Lớn' },
                ] as const
              ).map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setFontScale(size.id)}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                    fontScale === size.id
                      ? nightMode
                        ? 'bg-stone-700 text-white'
                        : 'bg-white text-[#78350F] shadow-xs'
                      : nightMode
                        ? 'text-stone-400 hover:text-stone-200'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setNightMode((prev) => !prev)}
              aria-label={nightMode ? 'Chuyển sang nền giấy sáng' : 'Chuyển sang nền đọc đêm'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium cursor-pointer ${
                nightMode
                  ? 'border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800'
                  : 'border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {nightMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{nightMode ? 'Giấy Sáng' : 'Đọc Đêm'}</span>
            </button>

            <button
              type="button"
              onClick={playSingingBowl}
              aria-label="Thỉnh chuông chánh niệm"
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium cursor-pointer ${
                nightMode
                  ? 'border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800'
                  : 'border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thỉnh Chuông</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(talk)}
              aria-label={isSaved ? 'Bỏ lưu bài pháp' : 'Lưu bài pháp'}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium cursor-pointer ${
                isSaved
                  ? 'border-[#78350F] bg-[#78350F] text-[#FBF9F5]'
                  : nightMode
                    ? 'border-stone-700 bg-stone-900 text-stone-200'
                    : 'border-[#D6CEBE] bg-white text-[#57534E]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Đã Lưu' : 'Lưu'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình đọc bài pháp"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border cursor-pointer ${
                nightMode
                  ? 'border-stone-700 text-stone-300 hover:bg-stone-800'
                  : 'border-[#D6CEBE] text-[#57534E] hover:bg-[#F4EFE6]'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Article Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="overflow-y-auto px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="mx-auto max-w-2xl">
            <p
              className={`text-xs font-medium tracking-wide ${
                nightMode ? 'text-stone-400' : 'text-[#78716C]'
              }`}
            >
              {talk.publishedDate} · {talk.readMinutes} phút đọc
            </p>

            <h2
              id="dharma-reader-title"
              className="editorial-balance mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl"
            >
              {talk.title}
            </h2>

            <p
              className={`mt-3 text-base leading-relaxed ${
                nightMode ? 'text-stone-300' : 'text-[#57534E]'
              }`}
            >
              {talk.subtitle}
            </p>

            {talk.image && (
              <figure className="my-7 overflow-hidden rounded-lg border border-[#E6DFD3]/40">
                <ArchivalImage
                  src={talk.image}
                  alt={talk.imageAlt ?? talk.title}
                  title={talk.title}
                  className="h-64 w-full object-cover sm:h-72"
                />
              </figure>
            )}

            <div className="space-y-5">
              {talk.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`${textSizeClass} ${index === 0 ? 'drop-cap' : ''} ${
                    nightMode ? 'text-[#E7E2D8]' : 'text-[#292524]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote
              className={`my-8 border-y py-5 text-center font-serif text-xl italic sm:text-2xl ${
                nightMode
                  ? 'border-stone-800 text-[#D6B48C]'
                  : 'border-[#E6DFD3] text-[#78350F]'
              }`}
            >
              “{talk.pullQuote}”
            </blockquote>

            <div
              className={`rounded-xl border p-6 ${
                nightMode
                  ? 'border-stone-800 bg-stone-900/60'
                  : 'border-[#E6DFD3] bg-[#F4EFE6]/70'
              }`}
            >
              <h3 className="font-serif text-xl font-semibold">
                Điểm Cốt Lõi Thực Tập
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                {talk.takeaways.map((point, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-serif text-base font-semibold text-[#78350F] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className={nightMode ? 'text-stone-300' : 'text-[#44403C]'}>
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
