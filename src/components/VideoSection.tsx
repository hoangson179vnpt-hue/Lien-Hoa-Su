import { Bookmark, Play } from 'lucide-react';
import type { DharmaVideo, SavedItemRef } from '../types/dharma';
import { formatDuration, isItemSaved } from '../utils/library';
import { ArchivalImage } from './ArchivalImage';

interface VideoSectionProps {
  videos: DharmaVideo[];
  savedItems: SavedItemRef[];
  onPlayVideo: (video: DharmaVideo) => void;
  onToggleSave: (video: DharmaVideo) => void;
}

export function VideoSection({
  videos,
  savedItems,
  onPlayVideo,
  onToggleSave,
}: VideoSectionProps) {
  return (
    <section id="video-phat-phap" className="border-b border-[#E6DFD3] bg-[#F4EFE6]/55 py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-3 border-b border-[#E6DFD3] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#78350F]">
              02 · Thiền Dẫn &amp; Pháp Thoại Hình Ảnh
            </p>
            <h2 className="editorial-balance mt-2 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Video Thiền Tập &amp; Quán Chiếu
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
            Mỗi thước phim kết hợp hình ảnh tĩnh tại, phụ đề dẫn thiền đồng bộ theo từng giây và tiếng chuông tỉnh thức.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {videos.map((video) => {
            const saved = isItemSaved(savedItems, video.id, 'video');
            return (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#FBF9F5] transition-colors hover:border-[#C5B9A5]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#1C1917]">
                  <ArchivalImage
                    src={video.thumbnail}
                    alt={video.thumbnailAlt}
                    title={video.title}
                    className="h-full w-full object-cover opacity-95"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-xs text-stone-200">
                        {video.topic} · <span className="tabular-nums">{formatDuration(video.durationSec)}</span>
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold leading-snug">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#78716C]">
                      <span>{video.speaker}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{video.cues.length} phân đoạn</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E6DFD3] pt-4">
                    <button
                      type="button"
                      onClick={() => onPlayVideo(video)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#78350F] px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#5E290B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" fill="currentColor" />
                      <span>Xem Video Thiền Tập</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(video)}
                      aria-label={
                        saved
                          ? `Bỏ lưu video ${video.title}`
                          : `Lưu video ${video.title}`
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F4EFE6] hover:text-[#78350F] cursor-pointer"
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={saved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
