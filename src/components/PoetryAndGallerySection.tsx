import { useState } from 'react';
import { Bookmark, Maximize2 } from 'lucide-react';
import type { BuddhaArtwork, SavedItemRef, ZenPoem } from '../types/dharma';
import { isItemSaved } from '../utils/library';
import { ArchivalImage } from './ArchivalImage';

interface PoetryAndGallerySectionProps {
  poems: ZenPoem[];
  artworks: BuddhaArtwork[];
  savedItems: SavedItemRef[];
  onOpenArtwork: (artwork: BuddhaArtwork) => void;
  onToggleSavePoem: (poem: ZenPoem) => void;
  onToggleSaveArtwork: (artwork: BuddhaArtwork) => void;
}

export function PoetryAndGallerySection({
  poems,
  artworks,
  savedItems,
  onOpenArtwork,
  onToggleSavePoem,
  onToggleSaveArtwork,
}: PoetryAndGallerySectionProps) {
  const [expandedPoemId, setExpandedPoemId] = useState<string | null>(poems[0]?.id ?? null);

  return (
    <section id="tho-va-anh" className="bg-[#F4EFE6]/45 py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Part A: Zen & Buddhist Poetry */}
        <div className="border-b border-[#E6DFD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78350F]">
            04 · Thi Ca Thiền Vị
          </p>
          <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            Thơ Thiền &amp; Kệ Tụng Cổ Kim
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            Những vần thơ kết tinh tuệ giác của các bậc Thiền sư Việt Nam từ thời Lý – Trần đến thiền thi đương đại.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {poems.map((poem) => {
            const saved = isItemSaved(savedItems, poem.id, 'poem');
            const isExpanded = expandedPoemId === poem.id;
            return (
              <article
                key={poem.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6DFD3] bg-[#FBF9F5] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-[#78716C]">
                        {poem.author} · {poem.era}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1C1917]">
                        {poem.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSavePoem(poem)}
                      aria-label={
                        saved
                          ? `Bỏ lưu bài thơ ${poem.title}`
                          : `Lưu bài thơ ${poem.title}`
                      }
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F4EFE6] hover:text-[#78350F] cursor-pointer"
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  <div className="mt-5 space-y-1.5 border-y border-[#E6DFD3] py-4 font-serif text-lg italic leading-relaxed text-[#292524]">
                    {poem.lines.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedPoemId(isExpanded ? null : poem.id)
                    }
                    className="text-xs font-medium text-[#78350F] hover:underline hover:underline-offset-4 cursor-pointer"
                  >
                    {isExpanded ? 'Thu gọn bình giảng' : 'Xem ý nghĩa chiêm nghiệm'}
                  </button>

                  {isExpanded && (
                    <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                      {poem.reflection}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Part B: Buddha Art & Sacred Photography Gallery */}
        <div id="hinh-anh-phat" className="mt-20 border-b border-[#E6DFD3] pb-8">
          <p className="text-xs font-medium tracking-wide text-[#78350F]">
            05 · Triển Lãm Tôn Ảnh &amp; Thiền Tự
          </p>
          <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            Hình Ảnh Đức Phật &amp; Không Gian Tĩnh Lặng
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            Nhấn vào từng tác phẩm để mở trình xem triển lãm toàn màn hình kèm chú thích chiêm bái.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {artworks.map((artwork) => {
            const saved = isItemSaved(savedItems, artwork.id, 'artwork');
            return (
              <figure
                key={artwork.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#FBF9F5]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE6DA]">
                  <ArchivalImage
                    src={artwork.image}
                    alt={artwork.alt}
                    title={artwork.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => onOpenArtwork(artwork)}
                    aria-label={`Xem phóng lớn tác phẩm ${artwork.title}`}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1C1917]/80 px-3 py-1.5 text-xs font-medium text-[#FBF9F5] backdrop-blur-xs transition-colors hover:bg-[#78350F] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Chiêm Bái</span>
                  </button>
                </div>

                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-[#78716C] tabular-nums">
                      {artwork.accessionNo} · {artwork.subject}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1C1917]">
                      {artwork.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                      {artwork.caption}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E6DFD3] pt-3">
                    <button
                      type="button"
                      onClick={() => onOpenArtwork(artwork)}
                      className="text-xs font-medium text-[#78350F] hover:underline hover:underline-offset-4 cursor-pointer"
                    >
                      Mở phòng triển lãm
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSaveArtwork(artwork)}
                      aria-label={
                        saved
                          ? `Bỏ lưu tôn ảnh ${artwork.title}`
                          : `Lưu tôn ảnh ${artwork.title}`
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F4EFE6] hover:text-[#78350F] cursor-pointer"
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
