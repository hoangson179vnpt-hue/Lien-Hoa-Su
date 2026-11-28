import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { IMAGES } from '../data/buddhistContent';
import { ArchivalImage } from './ArchivalImage';
import { playSingingBowl } from '../utils/sound';

interface HeroSectionProps {
  onReadFeaturedTalk: () => void;
  counts: {
    talks: number;
    videos: number;
    sutras: number;
    poemsAndArt: number;
  };
}

export function HeroSection({ onReadFeaturedTalk, counts }: HeroSectionProps) {
  const [bellResonating, setBellResonating] = useState(false);

  const handleRingBell = () => {
    playSingingBowl();
    setBellResonating(true);
    window.setTimeout(() => setBellResonating(false), 3200);
  };

  return (
    <section
      id="trang-chu"
      className="border-b border-[#E6DFD3] bg-[#FBF9F5]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6 lg:pr-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#78350F]">
                Thư Viện Phật Pháp · Lưu Trữ &amp; Quán Chiếu
              </p>

              <h1 className="editorial-balance mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.5rem]">
                An Nhiên Giữa Dòng Đời Vô Thường
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
                Không gian tĩnh lặng lưu giữ những bài pháp thoại sâu sắc, video thiền dẫn,
                kinh kệ tụng niệm, thiền thi cổ kim và bộ sưu tập tôn ảnh Đức Phật trang nghiêm.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onReadFeaturedTalk}
                  className="inline-flex items-center justify-center rounded-lg bg-[#78350F] px-6 py-3 text-sm font-medium text-[#FBF9F5] transition-colors duration-150 hover:bg-[#5E290B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
                >
                  Đọc Bài Pháp Mới
                </button>

                <button
                  type="button"
                  onClick={handleRingBell}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D6CEBE] bg-[#F4EFE6] px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#78350F]/40 hover:bg-[#ECE4D6] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78350F]"
                >
                  <Volume2 className="h-4 w-4 text-[#78350F]" />
                  <span>{bellResonating ? 'Chuông Đang Ngân · Thở Nhẹ' : 'Thỉnh Chuông Tĩnh Tâm'}</span>
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#E6DFD3] pt-6">
              <p className="font-serif text-lg italic text-[#44403C]">
                “Thở vào tâm tĩnh lặng, thở ra miệng mỉm cười; an trú trong hiện tại, giờ phút đẹp tuyệt vời.”
              </p>
              <p className="mt-2 text-xs text-[#78716C]">
                Kệ Chánh Niệm · Thực tập dừng lại trước khi đọc kinh sách
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[440px]">
                <ArchivalImage
                  src={IMAGES.heroSanctuary}
                  alt="Tôn tượng Đức Phật Thích Ca bằng đồng ngồi thiền giữa sân đá chùa cổ trong nắng sớm"
                  title="Tôn tượng Đức Phật Thích Ca"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#E6DFD3] bg-[#FBF9F5] px-5 py-3 text-xs text-[#57534E]">
                Tôn tượng Đức Phật Thích Ca Mâu Ni · Sân đá thiền viện buổi bình minh
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#E6DFD3] pt-8 md:grid-cols-4 md:gap-8">
          <a
            href="#bai-phap"
            className="group block py-1 transition-colors hover:text-[#78350F]"
          >
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#1C1917] group-hover:text-[#78350F]">
              {String(counts.talks).padStart(2, '0')}
            </p>
            <p className="mt-1 text-sm font-medium text-[#57534E]">Bài Pháp Thoại</p>
            <p className="mt-0.5 text-xs text-[#78716C]">Thiền quán · Tứ Diệu Đế</p>
          </a>

          <a
            href="#video-phat-phap"
            className="group block py-1 transition-colors hover:text-[#78350F]"
          >
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#1C1917] group-hover:text-[#78350F]">
              {String(counts.videos).padStart(2, '0')}
            </p>
            <p className="mt-1 text-sm font-medium text-[#57534E]">Video Thiền Tập</p>
            <p className="mt-0.5 text-xs text-[#78716C]">Phụ đề chánh niệm đồng bộ</p>
          </a>

          <a
            href="#kinh-phat"
            className="group block py-1 transition-colors hover:text-[#78350F]"
          >
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#1C1917] group-hover:text-[#78350F]">
              {String(counts.sutras).padStart(2, '0')}
            </p>
            <p className="mt-1 text-sm font-medium text-[#57534E]">Bộ Kinh Phổ Thông</p>
            <p className="mt-0.5 text-xs text-[#78716C]">Tụng niệm · Chú giải · Gõ mõ</p>
          </a>

          <a
            href="#tho-va-anh"
            className="group block py-1 transition-colors hover:text-[#78350F]"
          >
            <p className="font-serif text-3xl font-semibold tabular-nums text-[#1C1917] group-hover:text-[#78350F]">
              {String(counts.poemsAndArt).padStart(2, '0')}
            </p>
            <p className="mt-1 text-sm font-medium text-[#57534E]">Thi Phẩm &amp; Tôn Ảnh</p>
            <p className="mt-0.5 text-xs text-[#78716C]">Thơ Lý Trần · Triển lãm Phật</p>
          </a>
        </div>
      </div>
    </section>
  );
}
