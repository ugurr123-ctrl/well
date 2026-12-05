export type SupportedLocale = 'tr' | 'en' | 'de' | 'fr' | 'es' | 'it' | 'pt';
export type ExtraLocale = 'de' | 'fr' | 'es' | 'it' | 'pt';
export type AnyLocale = SupportedLocale;

export type TabId = 'discover' | 'games' | 'us' | 'profile';

export type GameId =
  | 'secret-desires'
  | 'passion-wheel'
  | 'truth-or-dare'
  | 'night-cards'
  | 'how-well'
  | 'passion-dice'
  | 'confess'
  | 'would-you-rather'
  | 'secret-mission'
  | 'seven-nights'
  | 'romantic-roulette'
  | 'tonight-you-choose';

export type ContentCategory =
  | 'romance'
  | 'flirt'
  | 'emotional'
  | 'physical'
  | 'communication'
  | 'fun'
  | 'deep-talk'
  | 'activities'
  | 'discovery'
  | 'dare';

export type IntensityLevel = 'romantic' | 'flirty' | 'passionate' | 'bold';

export type PlayMode = 'local' | 'remote';

export type ThemeVariant = 'obsidian' | 'midnight-orchid' | 'velvet-eclipse';

export interface LocalizedText {
  tr: string;
  en: string;
  de?: string;
  fr?: string;
  es?: string;
  it?: string;
  pt?: string;
}

export interface ContentCard {
  id: string;
  gameType: GameId;
  category: ContentCategory;
  intensity: IntensityLevel;
  text: LocalizedText;
  subtext?: LocalizedText;
  optionA?: LocalizedText;
  optionB?: LocalizedText;
  choices?: LocalizedText[];
  durationMinutes?: number;
  activityType?: 'home' | 'cozy' | 'playful' | 'sensual';
  isPremium: boolean;
}

export interface DesireMatch {
  id: string;
  cardId: string;
  text: LocalizedText;
  category: ContentCategory;
  matchType: 'mutual-yes' | 'yes-maybe';
  matchedAt: string;
}

export interface SpecialDate {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  note?: string;
}

export interface CoupleGoal {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface CoupleNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface CoupleMemory {
  id: string;
  title: string;
  date: string;
  description: string;
  photoDataUrl?: string;
  gameId?: GameId;
}

export interface SevenNightProgress {
  completedDays: number[];
  notes: Record<number, string>;
  reminderTime: string;
  reminderEnabled: boolean;
  startedAt?: string;
}

export interface GameSessionRecord {
  gameId: GameId;
  lastPlayedAt: string;
  roundsPlayed: number;
  summary?: string;
}

export interface AppSettings {
  language: SupportedLocale;
  soundEnabled: boolean;
  ambientEnabled: boolean;
  hapticsEnabled: boolean;
  reducedMotion: boolean;
  themeVariant: ThemeVariant;
  discreetNotifications: boolean;
  usPinHash: string | null;
  biometricEnabled: boolean;
  biometricCredentialId: string | null;
}

export interface PremiumState {
  isActive: boolean;
  planId: 'weekly' | 'monthly' | 'yearly' | 'lifetime' | null;
  activatedAt: string | null;
  sharedWithPartnerCode: string | null;
  isTestMode: boolean;
}

export interface CoupleProfile {
  partnerA: string;
  partnerB: string;
  partnerAPhoto?: string;
  partnerBPhoto?: string;
  relationshipStartDate: string; // YYYY-MM-DD
  playMode: PlayMode;
  pairingCode: string | null;
  pairedPartnerName: string | null;
}

export interface VelouraState {
  onboardingComplete: boolean;
  ageConsentAccepted: boolean;
  profile: CoupleProfile;
  settings: AppSettings;
  premium: PremiumState;
  seenIds: string[];
  favoriteCardIds: string[];
  favoriteGameIds: GameId[];
  desireMatches: DesireMatch[];
  specialDates: SpecialDate[];
  coupleGoals: CoupleGoal[];
  coupleNotes: CoupleNote[];
  coupleMemories: CoupleMemory[];
  sevenNights: SevenNightProgress;
  recentSessions: GameSessionRecord[];
  dailyTaskCompletedDate: string | null;
  totalCompletedGames: number;
}
