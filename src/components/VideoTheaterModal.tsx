import { useEffect, useState } from 'react';
import { Bookmark, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { DharmaVideo } from '../types/dharma';
import { formatDuration, getActiveVideoCue } from '../utils/library';
import { playSingingBowl } from '../utils/sound';
import { ArchivalImage } from './ArchivalImage';

interface VideoTheaterModalProps {
  video: DharmaVideo | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (video: DharmaVideo) => void;
}

export function VideoTheaterModal({
  video,
  isSaved,
  onClose,
  onToggleSave,
}: VideoTheaterModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<0.75 | 1 | 1.25>(1);
  const [chimeEnabled, setChimeEnabled] = useState(true);

  useEffect(() => {
    if (!video) return;
    setCurrentTime(0);
    setIsPlaying(true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  useEffect(() => {
    if (!video || !isPlaying) return;

    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.25 * playbackRate;
        if (next >= video.durationSec) {
          setIsPlaying(false);
          if (chimeEnabled) {
            playSingingBowl();
          }
          return video.durationSec;
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, [video, isPlaying, playbackRate, chimeEnabled]);

  if (!video) return null;

  const activeCue = getActiveVideoCue(video.cues, currentTime);
  const progressPct = Math.min(100, (currentTime / video.durationSec) * 100);

  const handleTogglePlay = () => {
    if (currentTime >= video.durationSec) {
      setCurrentTime(0);
      setIsPlaying(true);
      if (chimeEnabled) playSingingBowl();
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    if (chimeEnabled) playSingingBowl();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-theater-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-stone-800 bg-[#141210] text-[#F5F2EC]">
        <div className="flex items-center justify-between gap-4 border-b border-stone-800 px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-xs text-stone-400">
              {video.topic} · {video.speaker}
            </p>
            <h2
              id="video-theater-title"
              className="truncate font-serif text-xl font-semibold sm:text-2xl"
            >
              {video.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(video)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium cursor-pointer ${
                isSaved
                  ? 'border-[#D6B48C] bg-[#78350F] text-white'
                  : 'border-stone-700 bg-stone-900 text-stone-200 hover:bg-stone-800'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Đã Lưu' : 'Lưu Video'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình phát video"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-700 text-stone-300 hover:bg-stone-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto">
          {/* Guided Meditation Cinema Frame */}
          <div className="relative aspect-video max-h-[46vh] w-full overflow-hidden bg-black">
            <div
              className="h-full w-full transition-transform duration-1000 ease-out"
              style={{
                transform: isPlaying
                  ? `scale(${1 + (progressPct / 100) * 0.08})`
                  : 'scale(1)',
              }}
            >
              <ArchivalImage
                src={video.thumbnail}
                alt={video.thumbnailAlt}
                title={video.title}
                className="h-full w-full object-cover opacity-85"
              />
            </div>

            <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25"
              aria-hidden="true"
            />

            {/* Synchronized Vietnamese Subtitle Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              {activeCue?.chapter && (
                <p className="text-xs font-medium tracking-wide text-[#D6B48C]">
                  {activeCue.chapter}
                </p>
              )}
              <p
                data-testid="video-active-subtitle"
                className="mt-2 max-w-3xl font-serif text-xl leading-relaxed text-white sm:text-2xl lg:text-3xl"
              >
                {activeCue?.text}
              </p>
            </div>
          </div>

          {/* Player Controls */}
          <div className="border-t border-stone-800 bg-[#1B1815] px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="text-xs tabular-nums text-stone-400">
                {formatDuration(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={video.durationSec}
                step={0.5}
                value={currentTime}
                aria-label="Thanh tiến trình video"
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                className="h-1.5 flex-1 cursor-pointer accent-[#D6B48C]"
              />
              <span className="text-xs tabular-nums text-stone-400">
                {formatDuration(video.durationSec)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#78350F] px-4 py-2 text-xs font-medium text-white hover:bg-[#8E4114] cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Tạm Dừng</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" fill="currentColor" />
                      <span>{currentTime >= video.durationSec ? 'Xem Lại' : 'Tiếp Tục'}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Phát lại từ đầu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-700 text-stone-300 hover:bg-stone-800 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setChimeEnabled((prev) => !prev)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-700 px-3 text-xs text-stone-300 hover:bg-stone-800 cursor-pointer"
                >
                  {chimeEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#D6B48C]" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-stone-500" />
                  )}
                  <span>{chimeEnabled ? 'Chuông Bật' : 'Chuông Tắt'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label="Tốc độ phát">
                {([0.75, 1, 1.25] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackRate(rate)}
                    className={`rounded-md px-2.5 py-1 text-xs tabular-nums cursor-pointer ${
                      playbackRate === rate
                        ? 'bg-stone-700 text-white'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* Chapter Jump List */}
            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-stone-800 pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {video.cues.map((cue, idx) => {
                const active = activeCue?.startSec === cue.startSec;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCurrentTime(cue.startSec);
                      setIsPlaying(true);
                    }}
                    className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D6B48C] bg-stone-800/80 text-white'
                        : 'border-stone-800 bg-stone-900/50 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-[#D6B48C]">
                      {cue.chapter ?? `Đoạn ${idx + 1}`} · {formatDuration(cue.startSec)}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed">
                      {cue.text}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
