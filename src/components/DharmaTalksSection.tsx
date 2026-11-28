import { useState } from 'react';
import { Bookmark, BookOpen, Search } from 'lucide-react';
import type { DharmaCategory, DharmaTalk, SavedItemRef } from '../types/dharma';
import { filterDharmaItems, isItemSaved } from '../utils/library';
import { ArchivalImage } from './ArchivalImage';

interface DharmaTalksSectionProps {
  talks: DharmaTalk[];
  savedItems: SavedItemRef[];
  onSelectTalk: (talk: DharmaTalk) => void;
  onToggleSave: (talk: DharmaTalk) => void;
}

const CATEGORIES: DharmaCategory[] = [
  'Tất cả',
  'Thiền Quán',
  'Tứ Diệu Đế',
  'Bát Chánh Đạo',
  'Đời Sống Tỉnh Thức',
];

export function DharmaTalksSection({
  talks,
  savedItems,
  onSelectTalk,
  onToggleSave,
}: DharmaTalksSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DharmaCategory>('Tất cả');
  const [query, setQuery] = useState('');

  const filteredTalks = filterDharmaItems(
    talks,
    query,
    activeCategory,
    (talk) =>
      `${talk.teacher} ${talk.subtitle} ${talk.paragraphs.join(' ')} ${talk.takeaways.join(' ')}`,
  );

  const leadTalk = filteredTalks[0];
  const secondaryTalks = filteredTalks.slice(1);

  return (
    <section id="bai-phap" className="border-b border-[#E6DFD3] bg-[#FBF9F5] py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 border-b border-[#E6DFD3] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78350F]">
              01 · Chánh Pháp Khai Thị
            </p>
            <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Bài Pháp Thoại Tuyển Chọn
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <label htmlFor="dharma-search" className="sr-only">
                Tìm kiếm bài pháp
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <input
                id="dharma-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm bài pháp, thiền sư..."
                className="w-full rounded-lg border border-[#D6CEBE] bg-white py-2 pl-9 pr-4 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#78350F] focus:outline-none sm:w-64"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Lọc bài pháp theo chủ đề"
          className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4EFE6] p-1.5 w-fit"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FBF9F5] text-[#78350F] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredTalks.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]/60 p-10 text-center">
            <p className="font-serif text-xl font-medium text-[#1C1917]">
              Chưa tìm thấy bài pháp phù hợp
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Thử đổi từ khóa tìm kiếm hoặc chọn mục “Tất cả” để xem toàn bộ tuyển tập.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('Tất cả');
              }}
              className="mt-5 rounded-lg bg-[#78350F] px-4 py-2 text-xs font-medium text-[#FBF9F5] cursor-pointer hover:bg-[#5E290B]"
            >
              Xem tất cả bài pháp
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {leadTalk && (
              <article className="grid grid-cols-1 gap-8 rounded-xl border border-[#E6DFD3] bg-white p-6 lg:grid-cols-12 lg:items-stretch lg:p-8">
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                      <span className="font-medium text-[#78350F]">{leadTalk.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadTalk.teacher}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadTalk.readMinutes} phút đọc</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadTalk.publishedDate}</span>
                    </div>

                    <h3 className="editorial-balance mt-4 font-serif text-3xl font-semibold leading-tight text-[#1C1917]">
                      {leadTalk.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                      {leadTalk.subtitle}
                    </p>

                    <blockquote className="mt-6 border-y border-[#E6DFD3] py-4 font-serif text-lg italic text-[#44403C]">
                      “{leadTalk.pullQuote}”
                    </blockquote>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectTalk(leadTalk)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#78350F] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#5E290B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Đọc Bài Pháp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(leadTalk)}
                      aria-label={
                        isItemSaved(savedItems, leadTalk.id, 'talk')
                          ? `Bỏ lưu bài pháp ${leadTalk.title}`
                          : `Lưu bài pháp ${leadTalk.title}`
                      }
                      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isItemSaved(savedItems, leadTalk.id, 'talk')
                          ? 'border-[#78350F] bg-[#F4EFE6] text-[#78350F]'
                          : 'border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={
                          isItemSaved(savedItems, leadTalk.id, 'talk')
                            ? 'currentColor'
                            : 'none'
                        }
                      />
                      <span>
                        {isItemSaved(savedItems, leadTalk.id, 'talk') ? 'Đã Lưu' : 'Lưu Đọc Sau'}
                      </span>
                    </button>
                  </div>
                </div>

                {leadTalk.image && (
                  <div className="lg:col-span-5">
                    <div className="h-64 overflow-hidden rounded-lg border border-[#E6DFD3] lg:h-full">
                      <ArchivalImage
                        src={leadTalk.image}
                        alt={leadTalk.imageAlt ?? leadTalk.title}
                        title={leadTalk.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </article>
            )}

            {secondaryTalks.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryTalks.map((talk) => {
                  const saved = isItemSaved(savedItems, talk.id, 'talk');
                  return (
                    <article
                      key={talk.id}
                      className="flex flex-col justify-between rounded-xl border border-[#E6DFD3] bg-white p-6 transition-colors hover:border-[#C5B9A5]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                          <span className="font-medium text-[#78350F]">{talk.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{talk.teacher}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{talk.readMinutes} phút đọc</span>
                        </div>

                        <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#1C1917]">
                          {talk.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                          {talk.subtitle}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E6DFD3] pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectTalk(talk)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#78350F] hover:underline hover:underline-offset-4 cursor-pointer"
                        >
                          <BookOpen className="h-4 w-4" />
                          <span>Đọc toàn văn</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSave(talk)}
                          aria-label={
                            saved
                              ? `Bỏ lưu bài pháp ${talk.title}`
                              : `Lưu bài pháp ${talk.title}`
                          }
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F4EFE6] hover:text-[#78350F] cursor-pointer"
                        >
                          <Bookmark
                            className="h-4 w-4"
                            fill={saved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
