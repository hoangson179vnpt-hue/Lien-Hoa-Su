import { useState } from 'react';
import { Bookmark, RotateCcw, Volume2 } from 'lucide-react';
import type { BuddhistSutra, SavedItemRef } from '../types/dharma';
import { isItemSaved } from '../utils/library';
import type { ChantCounterState } from '../utils/library';
import { playSingingBowl, playWoodenFish } from '../utils/sound';

interface SutraSectionProps {
  sutras: BuddhistSutra[];
  savedItems: SavedItemRef[];
  chantCounter: ChantCounterState;
  onIncrementChant: () => void;
  onResetChant: () => void;
  onToggleSave: (sutra: BuddhistSutra) => void;
}

export function SutraSection({
  sutras,
  savedItems,
  chantCounter,
  onIncrementChant,
  onResetChant,
  onToggleSave,
}: SutraSectionProps) {
  const [selectedId, setSelectedId] = useState(sutras[0]?.id ?? '');
  const [showCommentary, setShowCommentary] = useState(true);

  const activeSutra = sutras.find((s) => s.id === selectedId) ?? sutras[0];
  if (!activeSutra) return null;

  const saved = isItemSaved(savedItems, activeSutra.id, 'sutra');

  const handleWoodenFishChant = () => {
    playWoodenFish();
    onIncrementChant();
  };

  return (
    <section id="kinh-phat" className="border-b border-[#E6DFD3] bg-[#FBF9F5] py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 border-b border-[#E6DFD3] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78350F]">
              03 · Kinh Tạng &amp; Nghi Thức Trì Tụng
            </p>
            <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Kinh Phật Phổ Thông &amp; Lược Giải
            </h2>
          </div>

          <div
            role="group"
            aria-label="Chế độ hiển thị kinh văn"
            className="flex items-center gap-1 rounded-xl bg-[#F4EFE6] p-1 w-fit"
          >
            <button
              type="button"
              onClick={() => setShowCommentary(true)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showCommentary
                  ? 'bg-[#FBF9F5] text-[#78350F] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Kinh Văn &amp; Chú Giải
            </button>
            <button
              type="button"
              onClick={() => setShowCommentary(false)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !showCommentary
                  ? 'bg-[#FBF9F5] text-[#78350F] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Bản Tụng Thuần Túy
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Rail: Sutra List + Chanting Companion */}
          <div className="space-y-6 lg:col-span-4">
            <div className="space-y-2" role="tablist" aria-label="Chọn bộ kinh">
              {sutras.map((sutra, index) => {
                const isSelected = sutra.id === activeSutra.id;
                return (
                  <button
                    key={sutra.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(sutra.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#78350F] bg-[#F4EFE6]'
                        : 'border-[#E6DFD3] bg-white hover:border-[#C5B9A5]'
                    }`}
                  >
                    <p className="text-xs tabular-nums text-[#78716C]">
                      0{index + 1} · {sutra.chantMinutes} phút tụng
                    </p>
                    <p className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                      {sutra.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E]">{sutra.tradition}</p>
                  </button>
                );
              })}
            </div>

            {/* Interactive Chanting Counter & Temple Instruments */}
            <div className="rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]/70 p-6">
              <p className="text-xs font-medium tracking-wide text-[#78350F]">
                Trợ Duyên Trì Tụng · Chuỗi 108 Hạt
              </p>

              <div className="mt-4 flex items-baseline justify-between border-b border-[#E6DFD3] pb-4">
                <div>
                  <span
                    data-testid="chant-beads-count"
                    className="font-serif text-4xl font-semibold tabular-nums text-[#1C1917]"
                  >
                    {chantCounter.beads}
                  </span>
                  <span className="ml-1 text-sm text-[#57534E] tabular-nums">/ 108 hạt</span>
                </div>
                <div className="text-right">
                  <p
                    data-testid="chant-rounds-count"
                    className="font-serif text-2xl font-semibold tabular-nums text-[#78350F]"
                  >
                    {chantCounter.rounds}
                  </p>
                  <p className="text-xs text-[#57534E]">Vòng hoàn thành</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleWoodenFishChant}
                  className="w-full sm:flex-1 rounded-lg bg-[#78350F] px-4 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#5E290B] whitespace-nowrap cursor-pointer"
                >
                  Thỉnh Mõ &amp; Đếm Biến
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={playSingingBowl}
                    aria-label="Thỉnh chuông đồng"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1C1917] hover:bg-[#FBF9F5] cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#78350F]" />
                    <span>Chuông</span>
                  </button>

                  <button
                    type="button"
                    onClick={onResetChant}
                    aria-label="Đặt lại bộ đếm chuỗi hạt"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Pane: Sutra Reader */}
          <article className="rounded-xl border border-[#E6DFD3] bg-white p-6 sm:p-10 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6DFD3] pb-6">
              <div>
                <p className="text-xs text-[#78716C]">
                  {activeSutra.paliOrSanskrit} · {activeSutra.tradition}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                  {activeSutra.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(activeSutra)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium cursor-pointer ${
                  saved
                    ? 'border-[#78350F] bg-[#F4EFE6] text-[#78350F]'
                    : 'border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                <span>{saved ? 'Đã Lưu Kinh' : 'Lưu Bộ Kinh'}</span>
              </button>
            </div>

            <p className="mt-6 text-center font-serif text-lg italic text-[#78350F]">
              {activeSutra.openingInvocation}
            </p>

            <div className="mt-8 space-y-6">
              {activeSutra.verses.map((verse, idx) => (
                <div
                  key={verse.id}
                  className="border-b border-[#F0EAE0] pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-sm font-semibold tabular-nums text-[#78716C]">
                      0{idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-serif text-xl leading-[1.7] text-[#1C1917] sm:text-[22px]">
                        {verse.stanza}
                      </p>
                      {showCommentary && (
                        <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                          {verse.commentary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg bg-[#F4EFE6] px-6 py-4 text-center">
              <p className="text-xs font-medium tracking-wide text-[#78350F]">
                Hồi Hướng Công Đức
              </p>
              <p className="mt-1.5 font-serif text-lg italic text-[#292524]">
                {activeSutra.closingDedication}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
