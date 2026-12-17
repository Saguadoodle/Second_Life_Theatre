export type ThemeMode = 'theater' | 'parchment';

export interface BilingualLine {
  /** Role or stage cue such as [Rapunzel] or [Lady Tremaine] */
  speaker?: string;
  /** Original language lyric line (EN / FR / ZH) */
  text: string;
  /** Chinese translation line for foreign musical numbers */
  zh?: string;
}

export interface TrackNumber {
  id: string;
  title: string;
  subtitleZh?: string;
  language: 'en-zh' | 'fr-zh' | 'zh';
  creators: string;
  goldenLine: string;
  /** True when the original Chinese stage libretto is copyright-restricted and curated excerpts + dramatic guide are shown */
  isCuratedExcerpt?: boolean;
  sceneGuide?: string;
  stanzas: BilingualLine[][];
}

export interface MusicalProduction {
  id: string;
  /** Sequential index across the whole showcase (1..11) */
  order: number;
  /** Display number within act (01..06) */
  actNumber: string;
  musicalTitle: string;
  originalTitle?: string;
  /** Combined track headline shown on the poster card (e.g. "Edelweiss; So Long, Farewell") */
  tracksHeadline: string;
  performers: string[];
  synopsis: string;
  languageTag: string;
  tracks: TrackNumber[];
}

export interface ActGroup {
  id: 'act-1' | 'intermission' | 'act-2';
  shortNav: string;
  roman: string;
  title: string;
  englishLabel: string;
  tagline: string;
  mood: 'overture' | 'intermission' | 'finale';
  artwork: {
    src: string;
    alt: string;
    caption: string;
  };
  productions: MusicalProduction[];
}

export interface FilmFrameItem {
  src: string;
  title: string;
  productionId: string;
}

export interface PlaybillData {
  slug: string;
  title: string;
  verticalTitle: string;
  subtitle: string;
  englishTitle: string;
  troupeName: string;
  troupeEnglish: string;
  university: string;
  dateYear: string;
  dateDay: string;
  weekday: string;
  timeText: string;
  timeLabel: string;
  venue: string;
  disclaimer: string;
  introParagraphs: string[];
  closingQuote: string;
  filmFrames: FilmFrameItem[];
  triptychMedia: Array<{ src: string; alt: string; caption: string }>;
  acts: ActGroup[];
}

export interface WishlistEntry {
  id: string;
  songTitle: string;
  artist: string;
  note?: string;
  authorId?: string;
  authorSignature?: string;
  votes: number;
  votedByMe?: boolean;
  createdAt: string;
}

export interface WishlistResult {
  mode: 'local-preview' | 'remote';
  entries: WishlistEntry[];
}

export interface WishlistRepository {
  list(showSlug: string): Promise<WishlistResult>;
  add(
    showSlug: string,
    payload: {
      songTitle: string;
      artist: string;
      note?: string;
      authorId?: string;
      authorSignature?: string;
    },
  ): Promise<WishlistResult>;
  toggleVote(showSlug: string, id: string): Promise<WishlistResult>;
  verifyAdmin(token: string): Promise<{ ok: boolean; error?: string }>;
  adminUpdate(
    showSlug: string,
    token: string,
    payload: { id: string; songTitle: string; artist: string; note?: string },
  ): Promise<WishlistResult>;
  adminDelete(
    showSlug: string,
    token: string,
    id: string,
  ): Promise<WishlistResult>;
}
