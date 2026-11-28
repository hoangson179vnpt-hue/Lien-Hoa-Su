import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateReadingProgress,
  createReflectionNote,
  filterDharmaItems,
  formatDuration,
  getActiveVideoCue,
  incrementChantCounter,
  isItemSaved,
  normalizeVietnamese,
  toggleSavedItem,
} from './library';

test('normalizeVietnamese removes Vietnamese accents and đ/Đ accurately', () => {
  assert.equal(normalizeVietnamese('Bát Nhã Tâm Kinh'), 'bat nha tam kinh');
  assert.equal(normalizeVietnamese('Đời Sống Tỉnh Thức'), 'doi song tinh thuc');
});

test('filterDharmaItems filters by category and diacritic-insensitive query', () => {
  const sample = [
    { id: '1', title: 'Hơi Thở Chánh Niệm', category: 'Thiền Quán', teacher: 'Thích Minh Niệm' },
    { id: '2', title: 'Ý Nghĩa Tứ Diệu Đế', category: 'Tứ Diệu Đế', teacher: 'Thích Nhất Hạnh' },
  ];

  assert.equal(filterDharmaItems(sample, 'chanh niem', 'Tất cả').length, 1);
  assert.equal(filterDharmaItems(sample, '', 'Tứ Diệu Đế').length, 1);
  assert.equal(
    filterDharmaItems(sample, 'nhat hanh', 'Tất cả', (x) => x.teacher).length,
    1,
  );
  assert.equal(filterDharmaItems(sample, 'chanh niem', 'Tứ Diệu Đế').length, 0);
});

test('formatDuration formats seconds as mm:ss', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(605), '10:05');
  assert.equal(formatDuration(-4), '00:00');
});

test('getActiveVideoCue selects matching cue for playback time', () => {
  const cues = [
    { startSec: 0, endSec: 10, text: 'Mở đầu hơi thở' },
    { startSec: 10, endSec: 25, text: 'Quán chiếu thân tâm' },
  ];
  assert.equal(getActiveVideoCue(cues, 4)?.text, 'Mở đầu hơi thở');
  assert.equal(getActiveVideoCue(cues, 15)?.text, 'Quán chiếu thân tâm');
  assert.equal(getActiveVideoCue(cues, 30)?.text, 'Quán chiếu thân tâm');
});

test('toggleSavedItem adds and removes items cleanly without mutation', () => {
  const initial = toggleSavedItem(
    [],
    { id: 'talk-1', type: 'talk', title: 'Bước Chân An Lạc', subtitle: 'Thiền Quán' },
    '2026-11-27T00:00:00Z',
  );
  assert.equal(initial.length, 1);
  assert.equal(isItemSaved(initial, 'talk-1', 'talk'), true);

  const afterRemove = toggleSavedItem(
    initial,
    { id: 'talk-1', type: 'talk', title: 'Bước Chân An Lạc', subtitle: 'Thiền Quán' },
  );
  assert.equal(afterRemove.length, 0);
  assert.equal(isItemSaved(afterRemove, 'talk-1', 'talk'), false);
});

test('incrementChantCounter wraps at 108 beads and increments rounds', () => {
  const s1 = incrementChantCounter({ beads: 10, rounds: 0 }, 108);
  assert.deepEqual(s1, { beads: 11, rounds: 0 });

  const s2 = incrementChantCounter({ beads: 107, rounds: 2 }, 108);
  assert.deepEqual(s2, { beads: 0, rounds: 3 });
});

test('calculateReadingProgress bounds output between 0 and 100', () => {
  assert.equal(calculateReadingProgress(0, 1000, 500), 0);
  assert.equal(calculateReadingProgress(250, 1000, 500), 50);
  assert.equal(calculateReadingProgress(600, 1000, 500), 100);
  assert.equal(calculateReadingProgress(0, 400, 500), 100);
});

test('createReflectionNote validates required fields', () => {
  const missingTitle = createReflectionNote('   ', 'Tâm tĩnh lặng', 'n1', '2026-11-27');
  assert.equal(missingTitle.ok, false);

  const missingContent = createReflectionNote('Buổi sáng', '  ', 'n1', '2026-11-27');
  assert.equal(missingContent.ok, false);

  const valid = createReflectionNote('  Buổi sáng  ', '  Thở vào tâm tĩnh lặng.  ', 'n1', '2026-11-27');
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.note.title, 'Buổi sáng');
    assert.equal(valid.note.content, 'Thở vào tâm tĩnh lặng.');
  }
});
