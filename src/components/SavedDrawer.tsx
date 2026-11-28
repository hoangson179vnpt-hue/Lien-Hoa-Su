import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import type { ContentCategory, ReflectionNote, SavedItemRef } from '../types/dharma';
import { createReflectionNote } from '../utils/library';

interface SavedDrawerProps {
  open: boolean;
  savedItems: SavedItemRef[];
  notes: ReflectionNote[];
  onClose: () => void;
  onOpenItem: (item: SavedItemRef) => void;
  onRemoveSaved: (item: SavedItemRef) => void;
  onAddNote: (note: ReflectionNote) => void;
  onDeleteNote: (noteId: string) => void;
}

const TYPE_LABELS: Record<ContentCategory, string> = {
  talk: 'Bài Pháp',
  video: 'Video',
  sutra: 'Kinh Phật',
  poem: 'Thơ Thiền',
  artwork: 'Hình Ảnh Phật',
};

export function SavedDrawer({
  open,
  savedItems,
  notes,
  onClose,
  onOpenItem,
  onRemoveSaved,
  onAddNote,
  onDeleteNote,
}: SavedDrawerProps) {
  const [activeTab, setActiveTab] = useState<'saved' | 'notes'>('saved');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createReflectionNote(
      noteTitle,
      noteContent,
      `note-${Date.now()}`,
      new Date().toLocaleDateString('vi-VN'),
    );
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    onAddNote(res.note);
    setNoteTitle('');
    setNoteContent('');
    setErrorMsg('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#E6DFD3] bg-[#FBF9F5] text-[#1C1917]">
        <div className="flex items-center justify-between border-b border-[#E6DFD3] px-6 py-4">
          <h2 id="saved-drawer-title" className="font-serif text-2xl font-semibold">
            Tủ Kinh &amp; Quán Tâm
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tủ đã lưu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DFD3] text-[#57534E] hover:bg-[#F4EFE6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[#E6DFD3] px-6 py-3">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#F4EFE6] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`rounded-lg py-2 text-xs font-medium cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-[#FBF9F5] text-[#78350F] shadow-xs'
                  : 'text-[#57534E]'
              }`}
            >
              Mục Đã Lưu ({savedItems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className={`rounded-lg py-2 text-xs font-medium cursor-pointer ${
                activeTab === 'notes'
                  ? 'bg-[#FBF9F5] text-[#78350F] shadow-xs'
                  : 'text-[#57534E]'
              }`}
            >
              Nhật Ký Quán Tâm ({notes.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'saved' ? (
            savedItems.length === 0 ? (
              <div className="rounded-xl border border-[#E6DFD3] bg-[#F4EFE6]/60 p-8 text-center">
                <p className="font-serif text-xl font-medium text-[#1C1917]">
                  Tủ lưu trữ đang trống
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Nhấn biểu tượng lưu ở bất kỳ bài pháp, video, kinh Phật, bài thơ hoặc tôn ảnh nào để đọc lại khi cần.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {savedItems.map((item) => (
                  <li
                    key={`${item.type}-${item.id}`}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E6DFD3] bg-white p-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenItem(item)}
                      className="flex-1 text-left cursor-pointer group"
                    >
                      <p className="text-[11px] font-medium tracking-wide text-[#78350F]">
                        {TYPE_LABELS[item.type]}
                      </p>
                      <p className="mt-1 font-serif text-lg font-semibold text-[#1C1917] group-hover:text-[#78350F]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#57534E]">{item.subtitle}</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveSaved(item)}
                      aria-label={`Xóa ${item.title} khỏi tủ đã lưu`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#78716C] hover:bg-[#F4EFE6] hover:text-[#9A3412] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <div className="space-y-6">
              <form
                onSubmit={handleSubmitNote}
                className="space-y-4 rounded-xl border border-[#E6DFD3] bg-white p-5"
              >
                <div>
                  <label
                    htmlFor="note-title"
                    className="block text-xs font-medium text-[#44403C]"
                  >
                    Chủ đề quán chiếu
                  </label>
                  <input
                    id="note-title"
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="Ví dụ: Thực tập hơi thở buổi sáng"
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#78350F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="note-content"
                    className="block text-xs font-medium text-[#44403C]"
                  >
                    Lời tự nhắc &amp; Chiêm nghiệm
                  </label>
                  <textarea
                    id="note-content"
                    rows={3}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Ghi lại một điều bạn nhận ra hôm nay..."
                    className="mt-1.5 w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#78350F] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#9A3412]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#78350F] px-4 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#5E290B] cursor-pointer"
                >
                  Lưu Vào Nhật Ký
                </button>
              </form>

              {notes.length === 0 ? (
                <p className="text-center text-sm text-[#78716C]">
                  Chưa có ghi chép quán tâm nào.
                </p>
              ) : (
                <ul className="space-y-3">
                  {notes.map((note) => (
                    <li
                      key={note.id}
                      className="rounded-xl border border-[#E6DFD3] bg-white p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-[#78716C] tabular-nums">
                            {note.createdAt}
                          </p>
                          <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#1C1917]">
                            {note.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label={`Xóa ghi chép ${note.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#78716C] hover:bg-[#F4EFE6] hover:text-[#9A3412] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                        {note.content}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
