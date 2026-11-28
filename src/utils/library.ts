import type { ReflectionNote, SavedItemRef, VideoCue } from '../types/dharma';

export function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function filterDharmaItems<T extends { title: string; category?: string }>(
  items: T[],
  query: string,
  activeCategory: string,
  extraSearchText?: (item: T) => string,
): T[] {
  const normalizedQuery = normalizeVietnamese(query);

  return items.filter((item) => {
    const categoryMatch =
      activeCategory === 'Tất cả' || item.category === activeCategory;
    if (!categoryMatch) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeVietnamese(
      `${item.title} ${item.category ?? ''} ${extraSearchText ? extraSearchText(item) : ''}`,
    );
    return haystack.includes(normalizedQuery);
  });
}

export function getActiveVideoCue(
  cues: VideoCue[],
  currentTimeSec: number,
): VideoCue | null {
  if (cues.length === 0) {
    return null;
  }
  const match = cues.find(
    (cue) => currentTimeSec >= cue.startSec && currentTimeSec < cue.endSec,
  );
  if (match) {
    return match;
  }
  if (currentTimeSec >= cues[cues.length - 1].endSec) {
    return cues[cues.length - 1];
  }
  return cues[0];
}

export function toggleSavedItem(
  currentList: SavedItemRef[],
  candidate: Omit<SavedItemRef, 'savedAt'>,
  nowIso: string = new Date().toISOString(),
): SavedItemRef[] {
  const exists = currentList.some(
    (item) => item.id === candidate.id && item.type === candidate.type,
  );
  if (exists) {
    return currentList.filter(
      (item) => !(item.id === candidate.id && item.type === candidate.type),
    );
  }
  return [{ ...candidate, savedAt: nowIso }, ...currentList];
}

export function isItemSaved(
  list: SavedItemRef[],
  id: string,
  type: SavedItemRef['type'],
): boolean {
  return list.some((item) => item.id === id && item.type === type);
}

export interface ChantCounterState {
  beads: number;
  rounds: number;
}

export function incrementChantCounter(
  state: ChantCounterState,
  beadsPerRound = 108,
): ChantCounterState {
  const nextBeads = state.beads + 1;
  if (nextBeads >= beadsPerRound) {
    return {
      beads: 0,
      rounds: state.rounds + 1,
    };
  }
  return {
    beads: nextBeads,
    rounds: state.rounds,
  };
}

export function calculateReadingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const scrollable = scrollHeight - clientHeight;
  if (scrollable <= 0) {
    return 100;
  }
  const ratio = Math.min(1, Math.max(0, scrollTop / scrollable));
  return Math.round(ratio * 100);
}

export function createReflectionNote(
  title: string,
  content: string,
  id: string,
  createdAt: string,
): { ok: true; note: ReflectionNote } | { ok: false; error: string } {
  const trimmedTitle = title.trim();
  const trimmedContent = content.trim();

  if (!trimmedTitle) {
    return { ok: false, error: 'Vui lòng nhập tiêu đề chiêm nghiệm.' };
  }
  if (!trimmedContent) {
    return { ok: false, error: 'Vui lòng viết đôi dòng quán chiếu trước khi lưu.' };
  }

  return {
    ok: true,
    note: {
      id,
      title: trimmedTitle,
      content: trimmedContent,
      createdAt,
    },
  };
}
