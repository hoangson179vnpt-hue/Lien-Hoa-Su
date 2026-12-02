import { useEffect, useState } from 'react';
import {
  BUDDHA_ARTWORKS,
  BUDDHIST_SUTRAS,
  DHARMA_TALKS,
  DHARMA_VIDEOS,
  ZEN_POEMS,
} from './data/buddhistContent';
import type {
  BuddhaArtwork,
  BuddhistSutra,
  DharmaTalk,
  DharmaVideo,
  ReflectionNote,
  SavedItemRef,
  ZenPoem,
} from './types/dharma';
import {
  incrementChantCounter,
  isItemSaved,
  toggleSavedItem,
  type ChantCounterState,
} from './utils/library';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DharmaTalksSection } from './components/DharmaTalksSection';
import { DharmaReaderModal } from './components/DharmaReaderModal';
import { VideoSection } from './components/VideoSection';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import { SutraSection } from './components/SutraSection';
import { PoetryAndGallerySection } from './components/PoetryAndGallerySection';
import { ArtworkLightboxModal } from './components/ArtworkLightboxModal';
import { SavedDrawer } from './components/SavedDrawer';

const STORAGE_KEYS = {
  saved: 'lien-hoa-tang:saved',
  chant: 'lien-hoa-tang:chant',
  notes: 'lien-hoa-tang:notes',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [savedItems, setSavedItems] = useState<SavedItemRef[]>(() =>
    readStorage<SavedItemRef[]>(STORAGE_KEYS.saved, []),
  );
  const [chantCounter, setChantCounter] = useState<ChantCounterState>(() =>
    readStorage<ChantCounterState>(STORAGE_KEYS.chant, { beads: 0, rounds: 0 }),
  );
  const [notes, setNotes] = useState<ReflectionNote[]>(() =>
    readStorage<ReflectionNote[]>(STORAGE_KEYS.notes, []),
  );

  const [activeTalk, setActiveTalk] = useState<DharmaTalk | null>(null);
  const [activeVideo, setActiveVideo] = useState<DharmaVideo | null>(null);
  const [activeArtwork, setActiveArtwork] = useState<BuddhaArtwork | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.chant, JSON.stringify(chantCounter));
    } catch {
      // Ignore storage quota errors
    }
  }, [chantCounter]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const handleToggleSaveTalk = (talk: DharmaTalk) => {
    setSavedItems((prev) =>
      toggleSavedItem(prev, {
        id: talk.id,
        type: 'talk',
        title: talk.title,
        subtitle: `${talk.category} · ${talk.teacher}`,
      }),
    );
  };

  const handleToggleSaveVideo = (video: DharmaVideo) => {
    setSavedItems((prev) =>
      toggleSavedItem(prev, {
        id: video.id,
        type: 'video',
        title: video.title,
        subtitle: `${video.topic} · ${video.speaker}`,
      }),
    );
  };

  const handleToggleSaveSutra = (sutra: BuddhistSutra) => {
    setSavedItems((prev) =>
      toggleSavedItem(prev, {
        id: sutra.id,
        type: 'sutra',
        title: sutra.title,
        subtitle: sutra.tradition,
      }),
    );
  };

  const handleToggleSavePoem = (poem: ZenPoem) => {
    setSavedItems((prev) =>
      toggleSavedItem(prev, {
        id: poem.id,
        type: 'poem',
        title: poem.title,
        subtitle: `${poem.author} · ${poem.era}`,
      }),
    );
  };

  const handleToggleSaveArtwork = (artwork: BuddhaArtwork) => {
    setSavedItems((prev) =>
      toggleSavedItem(prev, {
        id: artwork.id,
        type: 'artwork',
        title: artwork.title,
        subtitle: artwork.accessionNo,
      }),
    );
  };

  const handleOpenSavedItem = (item: SavedItemRef) => {
    setSavedDrawerOpen(false);
    if (item.type === 'talk') {
      const found = DHARMA_TALKS.find((t) => t.id === item.id);
      if (found) setActiveTalk(found);
      return;
    }
    if (item.type === 'video') {
      const found = DHARMA_VIDEOS.find((v) => v.id === item.id);
      if (found) setActiveVideo(found);
      return;
    }
    if (item.type === 'artwork') {
      const found = BUDDHA_ARTWORKS.find((a) => a.id === item.id);
      if (found) setActiveArtwork(found);
      return;
    }
    if (item.type === 'sutra') {
      document.getElementById('kinh-phat')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.type === 'poem') {
      document.getElementById('tho-va-anh')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      <Header
        savedCount={savedItems.length}
        onOpenSaved={() => setSavedDrawerOpen(true)}
      />

      <main>
        <HeroSection
          onReadFeaturedTalk={() => setActiveTalk(DHARMA_TALKS[0])}
          counts={{
            talks: DHARMA_TALKS.length,
            videos: DHARMA_VIDEOS.length,
            sutras: BUDDHIST_SUTRAS.length,
            poemsAndArt: ZEN_POEMS.length + BUDDHA_ARTWORKS.length,
          }}
        />

        <DharmaTalksSection
          talks={DHARMA_TALKS}
          savedItems={savedItems}
          onSelectTalk={setActiveTalk}
          onToggleSave={handleToggleSaveTalk}
        />

        <VideoSection
          videos={DHARMA_VIDEOS}
          savedItems={savedItems}
          onPlayVideo={setActiveVideo}
          onToggleSave={handleToggleSaveVideo}
        />

        <SutraSection
          sutras={BUDDHIST_SUTRAS}
          savedItems={savedItems}
          chantCounter={chantCounter}
          onIncrementChant={() =>
            setChantCounter((prev) => incrementChantCounter(prev, 108))
          }
          onResetChant={() => setChantCounter({ beads: 0, rounds: 0 })}
          onToggleSave={handleToggleSaveSutra}
        />

        <PoetryAndGallerySection
          poems={ZEN_POEMS}
          artworks={BUDDHA_ARTWORKS}
          savedItems={savedItems}
          onOpenArtwork={setActiveArtwork}
          onToggleSavePoem={handleToggleSavePoem}
          onToggleSaveArtwork={handleToggleSaveArtwork}
        />
      </main>

      <footer className="border-t border-[#E6DFD3] bg-[#FBF9F5] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              Liên Hoa Sư
            </p>
            <p className="mt-1 text-xs text-[#57534E]">
              Thư viện Phật Pháp, Kinh Tụng, Thi Ca &amp; Tôn Ảnh Tĩnh Lặng
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
            <a href="#bai-phap" className="hover:text-[#78350F]">
              Bài Pháp
            </a>
            <a href="#video-phat-phap" className="hover:text-[#78350F]">
              Video
            </a>
            <a href="#kinh-phat" className="hover:text-[#78350F]">
              Kinh Phật
            </a>
            <a href="#tho-va-anh" className="hover:text-[#78350F]">
              Thơ &amp; Hình Ảnh Phật
            </a>
            <a href="/chinh-sach-quyen-rieng-tu.html" className="hover:text-[#78350F]">
              Chính sách quyền riêng tư
            </a>
          </div>
        </div>
      </footer>

      <DharmaReaderModal
        talk={activeTalk}
        isSaved={activeTalk ? isItemSaved(savedItems, activeTalk.id, 'talk') : false}
        onClose={() => setActiveTalk(null)}
        onToggleSave={handleToggleSaveTalk}
      />

      <VideoTheaterModal
        video={activeVideo}
        isSaved={activeVideo ? isItemSaved(savedItems, activeVideo.id, 'video') : false}
        onClose={() => setActiveVideo(null)}
        onToggleSave={handleToggleSaveVideo}
      />

      <ArtworkLightboxModal
        artwork={activeArtwork}
        artworks={BUDDHA_ARTWORKS}
        isSaved={
          activeArtwork ? isItemSaved(savedItems, activeArtwork.id, 'artwork') : false
        }
        onSelectArtwork={setActiveArtwork}
        onClose={() => setActiveArtwork(null)}
        onToggleSave={handleToggleSaveArtwork}
      />

      <SavedDrawer
        open={savedDrawerOpen}
        savedItems={savedItems}
        notes={notes}
        onClose={() => setSavedDrawerOpen(false)}
        onOpenItem={handleOpenSavedItem}
        onRemoveSaved={(item) => setSavedItems((prev) => toggleSavedItem(prev, item))}
        onAddNote={(note) => setNotes((prev) => [note, ...prev])}
        onDeleteNote={(noteId) =>
          setNotes((prev) => prev.filter((note) => note.id !== noteId))
        }
      />
    </div>
  );
}
