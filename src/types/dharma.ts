export type ContentCategory = 'talk' | 'video' | 'sutra' | 'poem' | 'artwork';

export type DharmaCategory =
  | 'Tất cả'
  | 'Thiền Quán'
  | 'Tứ Diệu Đế'
  | 'Bát Chánh Đạo'
  | 'Đời Sống Tỉnh Thức';

export interface DharmaTalk {
  id: string;
  title: string;
  subtitle: string;
  teacher: string;
  category: Exclude<DharmaCategory, 'Tất cả'>;
  readMinutes: number;
  publishedDate: string;
  image?: string;
  imageAlt?: string;
  pullQuote: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface VideoCue {
  startSec: number;
  endSec: number;
  text: string;
  chapter?: string;
}

export interface DharmaVideo {
  id: string;
  title: string;
  speaker: string;
  topic: string;
  durationSec: number;
  publishedDate: string;
  thumbnail: string;
  thumbnailAlt: string;
  description: string;
  cues: VideoCue[];
}

export interface SutraVerse {
  id: string;
  stanza: string;
  commentary: string;
}

export interface BuddhistSutra {
  id: string;
  title: string;
  paliOrSanskrit: string;
  tradition: string;
  chantMinutes: number;
  openingInvocation: string;
  verses: SutraVerse[];
  closingDedication: string;
}

export interface ZenPoem {
  id: string;
  title: string;
  author: string;
  era: string;
  lines: string[];
  reflection: string;
}

export interface BuddhaArtwork {
  id: string;
  accessionNo: string;
  title: string;
  subject: string;
  medium: string;
  lighting: string;
  image: string;
  alt: string;
  aspect: '4/3' | '3/4' | '16/9';
  caption: string;
  contemplation: string;
}

export interface SavedItemRef {
  id: string;
  type: ContentCategory;
  title: string;
  subtitle: string;
  savedAt: string;
}

export interface ReflectionNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}
