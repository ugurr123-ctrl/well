import type { VelouraState } from '../types/veloura';

const STORAGE_KEY = 'veloura_app_state_v1';

export function getDefaultVelouraState(): VelouraState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    onboardingComplete: false,
    ageConsentAccepted: false,
    profile: {
      partnerA: 'Partner 1',
      partnerB: 'Partner 2',
      relationshipStartDate: today,
      playMode: 'local',
      pairingCode: null,
      pairedPartnerName: null,
    },
    settings: {
      language: 'tr',
      soundEnabled: true,
      ambientEnabled: false,
      hapticsEnabled: true,
      reducedMotion: false,
      themeVariant: 'obsidian',
      discreetNotifications: true,
      usPinHash: null,
      biometricEnabled: false,
      biometricCredentialId: null,
    },
    premium: {
      isActive: false,
      planId: null,
      activatedAt: null,
      sharedWithPartnerCode: null,
      isTestMode: true,
    },
    seenIds: [],
    favoriteCardIds: [],
    favoriteGameIds: ['secret-desires', 'night-cards'],
    desireMatches: [],
    specialDates: [
      {
        id: 'sd-initial',
        title: 'Tanışma Yıldönümümüz',
        date: today,
        note: 'İlk kıvılcım',
      },
    ],
    coupleGoals: [
      {
        id: 'cg-1',
        text: 'Telefonsuz bir hafta sonu kaçamağı yapmak',
        completed: false,
        createdAt: today,
      },
      {
        id: 'cg-2',
        text: '7 Gece yakınlaşma programını birlikte tamamlamak',
        completed: false,
        createdAt: today,
      },
    ],
    coupleNotes: [],
    coupleMemories: [],
    sevenNights: {
      completedDays: [],
      notes: {},
      reminderTime: '21:30',
      reminderEnabled: false,
    },
    recentSessions: [],
    dailyTaskCompletedDate: null,
    totalCompletedGames: 0,
  };
}

export function loadVelouraState(): VelouraState {
  const fallback = getDefaultVelouraState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<VelouraState>;
    return {
      ...fallback,
      ...parsed,
      profile: { ...fallback.profile, ...(parsed.profile ?? {}) },
      settings: { ...fallback.settings, ...(parsed.settings ?? {}) },
      premium: { ...fallback.premium, ...(parsed.premium ?? {}) },
      sevenNights: { ...fallback.sevenNights, ...(parsed.sevenNights ?? {}) },
    };
  } catch {
    return fallback;
  }
}

export function saveVelouraState(state: VelouraState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Handle storage quota gracefully
  }
}

export function clearVelouraState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
