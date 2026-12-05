import React, { useEffect, useState } from 'react';
import { Compass, Crown, Gamepad2, Heart, User, WifiOff } from 'lucide-react';
import { GamesCatalogScreen } from './components/games/GamesCatalogScreen';
import { ConfessGame } from './components/games/play/ConfessGame';
import { HowWellGame } from './components/games/play/HowWellGame';
import { NightCardsGame } from './components/games/play/NightCardsGame';
import { PassionDiceGame } from './components/games/play/PassionDiceGame';
import { PassionWheelGame } from './components/games/play/PassionWheelGame';
import { RomanticRouletteGame } from './components/games/play/RomanticRouletteGame';
import { SecretDesiresGame } from './components/games/play/SecretDesiresGame';
import { SecretMissionGame } from './components/games/play/SecretMissionGame';
import { SevenNightsGame } from './components/games/play/SevenNightsGame';
import { TonightYouChooseGame } from './components/games/play/TonightYouChooseGame';
import { TruthOrDareGame } from './components/games/play/TruthOrDareGame';
import { WouldYouRatherGame } from './components/games/play/WouldYouRatherGame';
import { DiscoverScreen } from './components/home/DiscoverScreen';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { PremiumModal } from './components/premium/PremiumModal';
import { ProfileSettingsScreen } from './components/profile/ProfileSettingsScreen';
import { IconStarlight } from './components/ui/IconStarlight';
import { VelouraLogo } from './components/ui/VelouraLogo';
import { UsSanctuaryScreen } from './components/us/UsSanctuaryScreen';
import { GAMES_CATALOG } from './data/gamesCatalog';
import { useOnlineStatus } from './hooks/usePWA';
import { pick, t } from './i18n/translations';
import {
  clearVelouraState,
  getDefaultVelouraState,
  loadVelouraState,
  saveVelouraState,
} from './services/storage';
import type {
  AppSettings,
  CoupleGoal,
  CoupleMemory,
  CoupleNote,
  CoupleProfile,
  DesireMatch,
  GameId,
  PremiumState,
  SevenNightProgress,
  SpecialDate,
  TabId,
  VelouraState,
} from './types/veloura';
import { haptics, setHapticsEnabled } from './utils/haptics';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [state, setState] = useState<VelouraState>(() => loadVelouraState());
  const [activeTab, setActiveTab] = useState<TabId>('discover');
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [premiumOpen, setPremiumOpen] = useState(false);
  const isOnline = useOnlineStatus();

  // Persist state locally
  useEffect(() => {
    saveVelouraState(state);
  }, [state]);

  // Reset viewport scroll on tab or game transitions
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab, activeGame]);

  // Sync audio, haptics, reduced motion, and html lang
  useEffect(() => {
    soundEngine.setEnabled(state.settings.soundEnabled);
    soundEngine.setAmbientEnabled(state.settings.ambientEnabled);
    setHapticsEnabled(state.settings.hapticsEnabled);

    document.documentElement.lang = state.settings.language;
    document.documentElement.setAttribute('data-theme-variant', 'obsidian');
    document.documentElement.classList.toggle('reduce-motion', state.settings.reducedMotion);
  }, [state.settings]);

  const locale = state.settings.language;

  const recordSessionActivity = (gameId: GameId, roundsDelta = 1) => {
    setState((prev) => {
      const existing = prev.recentSessions.find((s) => s.gameId === gameId);
      const updatedRecord = {
        gameId,
        lastPlayedAt: new Date().toISOString(),
        roundsPlayed: (existing?.roundsPlayed ?? 0) + roundsDelta,
      };
      const others = prev.recentSessions.filter((s) => s.gameId !== gameId);
      return {
        ...prev,
        totalCompletedGames: prev.totalCompletedGames + 1,
        recentSessions: [updatedRecord, ...others].slice(0, 6),
      };
    });
  };

  const markCardSeen = (cardId: string) => {
    setState((prev) => {
      if (prev.seenIds.includes(cardId)) return prev;
      return { ...prev, seenIds: [...prev.seenIds, cardId] };
    });
  };

  const toggleFavoriteCard = (cardId: string) => {
    setState((prev) => {
      const exists = prev.favoriteCardIds.includes(cardId);
      return {
        ...prev,
        favoriteCardIds: exists
          ? prev.favoriteCardIds.filter((id) => id !== cardId)
          : [...prev.favoriteCardIds, cardId],
      };
    });
  };

  const toggleFavoriteGame = (gameId: GameId) => {
    setState((prev) => {
      const exists = prev.favoriteGameIds.includes(gameId);
      return {
        ...prev,
        favoriteGameIds: exists
          ? prev.favoriteGameIds.filter((id) => id !== gameId)
          : [...prev.favoriteGameIds, gameId],
      };
    });
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  };

  const updateProfile = (patch: Partial<CoupleProfile>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  // First-time Splash & Onboarding Gate
  if (!state.onboardingComplete) {
    return (
      <OnboardingFlow
        locale={locale}
        onChangeLocale={(lang) => updateSettings({ language: lang })}
        initialPartnerA={state.profile.partnerA}
        initialPartnerB={state.profile.partnerB}
        onComplete={({ partnerA, partnerB }) => {
          setState((prev) => {
            const lang = prev.settings.language;
            const localizedInitialDate = pick(lang, {
              tr: 'Özel Gecemiz',
              en: 'Our Special Night',
              de: 'Unsere besondere Nacht',
              fr: 'Notre soirée spéciale',
              es: 'Nuestra noche especial',
              it: 'La nostra serata speciale',
              pt: 'Nossa noite especial',
            });
            const localizedGoal1 = pick(lang, {
              tr: 'Bir hafta sonu telefonsuz, yalnızca ikimize ait bir gece planlamak',
              en: 'Plan a phone-free weekend night just for the two of us',
              de: 'Ein Wochenende ohne Handys nur für uns beide planen',
              fr: 'Prévoir une soirée sans téléphone, rien que pour nous deux',
              es: 'Planear una noche sin teléfonos, solo para los dos',
              it: 'Organizzare una serata senza telefoni, solo per noi due',
              pt: 'Planejar uma noite sem celulares, só para nós dois',
            });
            const localizedGoal2 = pick(lang, {
              tr: '7 Gece Programını birlikte tamamlamak',
              en: 'Complete the 7 Nights Program together',
              de: 'Das 7-Nächte-Programm gemeinsam abschließen',
              fr: 'Terminer ensemble le programme des 7 Nuits',
              es: 'Completar juntos el Programa de 7 Noches',
              it: 'Completare insieme il Programma 7 Notti',
              pt: 'Concluir juntos o Programa de 7 Noites',
            });
            return {
              ...prev,
              onboardingComplete: true,
              ageConsentAccepted: true,
              profile: { ...prev.profile, partnerA, partnerB, playMode: 'local' },
              specialDates: prev.specialDates.map((d) =>
                d.id === 'sd-initial' ? { ...d, title: localizedInitialDate } : d
              ),
              coupleGoals: prev.coupleGoals.map((g) => {
                if (g.id === 'cg-1') return { ...g, text: localizedGoal1 };
                if (g.id === 'cg-2') return { ...g, text: localizedGoal2 };
                return g;
              }),
            };
          });
        }}
      />
    );
  }

  // Dedicated Full-Screen Playable Game View
  if (activeGame) {
    const exit = () => setActiveGame(null);

    switch (activeGame) {
      case 'secret-desires':
        return (
          <SecretDesiresGame
            state={state}
            onExit={exit}
            onRecordMatches={(matches: DesireMatch[], seenIds: string[]) => {
              setState((prev) => ({
                ...prev,
                seenIds: Array.from(new Set([...prev.seenIds, ...seenIds])),
                desireMatches: [...matches, ...prev.desireMatches],
              }));
              recordSessionActivity('secret-desires', seenIds.length);
            }}
          />
        );
      case 'passion-wheel':
        return (
          <PassionWheelGame
            state={state}
            onExit={exit}
            onRoundComplete={() => recordSessionActivity('passion-wheel', 1)}
          />
        );
      case 'truth-or-dare':
        return (
          <TruthOrDareGame
            state={state}
            onExit={exit}
            onCardSeen={(id) => {
              markCardSeen(id);
              recordSessionActivity('truth-or-dare', 1);
            }}
            onToggleFavoriteCard={toggleFavoriteCard}
          />
        );
      case 'night-cards':
        return (
          <NightCardsGame
            state={state}
            onExit={exit}
            onCardSeen={(id) => {
              markCardSeen(id);
              recordSessionActivity('night-cards', 1);
            }}
            onToggleFavoriteCard={toggleFavoriteCard}
          />
        );
      case 'how-well':
        return (
          <HowWellGame
            state={state}
            onExit={exit}
            onComplete={(rounds) => recordSessionActivity('how-well', rounds)}
          />
        );
      case 'passion-dice':
        return (
          <PassionDiceGame
            state={state}
            onExit={exit}
            onRollComplete={() => recordSessionActivity('passion-dice', 1)}
          />
        );
      case 'confess':
        return (
          <ConfessGame
            state={state}
            onExit={exit}
            onToggleFavoriteCard={toggleFavoriteCard}
            onRoundComplete={() => recordSessionActivity('confess', 1)}
          />
        );
      case 'would-you-rather':
        return (
          <WouldYouRatherGame
            state={state}
            onExit={exit}
            onRoundComplete={() => recordSessionActivity('would-you-rather', 1)}
          />
        );
      case 'secret-mission':
        return (
          <SecretMissionGame
            state={state}
            onExit={exit}
            onComplete={() => recordSessionActivity('secret-mission', 1)}
          />
        );
      case 'seven-nights':
        return (
          <SevenNightsGame
            state={state}
            onExit={exit}
            onUpdateProgress={(next: SevenNightProgress) => {
              setState((prev) => ({ ...prev, sevenNights: next }));
              recordSessionActivity('seven-nights', 1);
            }}
          />
        );
      case 'romantic-roulette':
        return (
          <RomanticRouletteGame
            state={state}
            onExit={exit}
            onRoundComplete={() => recordSessionActivity('romantic-roulette', 1)}
          />
        );
      case 'tonight-you-choose':
        return (
          <TonightYouChooseGame
            state={state}
            onExit={exit}
            onSaveMemory={(memory: CoupleMemory) =>
              setState((prev) => ({
                ...prev,
                coupleMemories: [memory, ...prev.coupleMemories],
              }))
            }
            onComplete={() => recordSessionActivity('tonight-you-choose', 1)}
          />
        );
    }
  }

  const navItems: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'discover', label: t(locale, 'navDiscover'), icon: Compass },
    { id: 'games', label: t(locale, 'navGames'), icon: Gamepad2 },
    { id: 'us', label: t(locale, 'navUs'), icon: Heart },
    { id: 'profile', label: t(locale, 'navProfile'), icon: User },
  ];

  const handleOpenGame = (gameId: GameId) => {
    const meta = GAMES_CATALOG.find((g) => g.id === gameId);
    if (meta?.isPremium && !state.premium.isActive) {
      setPremiumOpen(true);
      return;
    }
    setActiveGame(gameId);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip veloura-aura text-[#F8F5FF] flex flex-col">
      {/* Clean 3-Zone Top Header Bar */}
      <header className="sticky top-0 z-30 bg-[#08060D]/82 backdrop-blur-xl border-b border-[#C4B5FD]/10 pt-safe shadow-[0_8px_30px_-18px_rgba(168,85,247,0.35)]">
        {/* Subtle luminous amethyst horizon hairline */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/40 to-transparent"
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setActiveTab('discover');
            }}
            className="text-left focus-visible:outline-none transition-opacity hover:opacity-95"
            aria-label="OnlyWe Home"
          >
            <VelouraLogo size="sm" twinkle />
          </button>

          {/* Zone 2: Desktop Minimal Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    haptics.light();
                    setActiveTab(item.id);
                  }}
                  className={`relative py-2 inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                    active ? 'text-[#F8F5FF]' : 'text-[#A49AB8]/75 hover:text-[#F8F5FF]'
                  }`}
                >
                  <span className="relative inline-flex items-center justify-center">
                    <IconStarlight active={active} variant="nav" seed={idx + 1} />
                    <Icon
                      className={`relative z-10 w-4 h-4 transition-all duration-300 ${
                        active
                          ? 'text-[#E9D5FF] drop-shadow-[0_0_8px_rgba(168,85,247,0.95)]'
                          : 'text-[#A49AB8]/75'
                      }`}
                    />
                  </span>
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#C4B5FD] shadow-[0_0_10px_#A855F7]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Contextual Action (Premium) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                haptics.light();
                setPremiumOpen(true);
              }}
              className="relative min-h-[38px] px-4 py-1.5 rounded-full bg-gradient-to-r from-[#1D1132]/90 via-[#291547]/90 to-[#1D1132]/90 hover:from-[#7C3AED] hover:to-[#A855F7] border border-[#C4B5FD]/30 hover:border-[#F3E8FF]/60 text-xs font-medium text-[#F8F5FF] inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_20px_-8px_rgba(168,85,247,0.65)]"
            >
              <span className="relative inline-flex items-center justify-center">
                <IconStarlight active variant="crown" seed={5} />
                <Crown className="relative z-10 w-3.5 h-3.5 text-[#F3E8FF] drop-shadow-[0_0_6px_rgba(192,132,252,0.95)]" />
              </span>
              <span className="tracking-wide">{state.premium.isActive ? 'Premium' : t(locale, 'premium')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 overflow-x-clip">
        {activeTab === 'discover' && (
          <DiscoverScreen
            state={state}
            onOpenGame={handleOpenGame}
            onNavigateGames={() => setActiveTab('games')}
            onOpenPremium={() => setPremiumOpen(true)}
            onToggleDailyTask={(dateKey) =>
              setState((prev) => ({
                ...prev,
                dailyTaskCompletedDate:
                  prev.dailyTaskCompletedDate === dateKey ? null : dateKey,
              }))
            }
          />
        )}

        {activeTab === 'games' && (
          <GamesCatalogScreen
            state={state}
            onOpenGame={handleOpenGame}
            onToggleFavoriteGame={toggleFavoriteGame}
            onOpenPremium={() => setPremiumOpen(true)}
          />
        )}

        {activeTab === 'us' && (
          <UsSanctuaryScreen
            state={state}
            onUpdateProfile={updateProfile}
            onAddSpecialDate={(item: SpecialDate) =>
              setState((prev) => ({ ...prev, specialDates: [...prev.specialDates, item] }))
            }
            onDeleteSpecialDate={(id) =>
              setState((prev) => ({
                ...prev,
                specialDates: prev.specialDates.filter((d) => d.id !== id),
              }))
            }
            onAddGoal={(item: CoupleGoal) =>
              setState((prev) => ({ ...prev, coupleGoals: [item, ...prev.coupleGoals] }))
            }
            onToggleGoal={(id) =>
              setState((prev) => ({
                ...prev,
                coupleGoals: prev.coupleGoals.map((g) =>
                  g.id === id ? { ...g, completed: !g.completed } : g
                ),
              }))
            }
            onDeleteGoal={(id) =>
              setState((prev) => ({
                ...prev,
                coupleGoals: prev.coupleGoals.filter((g) => g.id !== id),
              }))
            }
            onAddNote={(item: CoupleNote) =>
              setState((prev) => ({ ...prev, coupleNotes: [item, ...prev.coupleNotes] }))
            }
            onDeleteNote={(id) =>
              setState((prev) => ({
                ...prev,
                coupleNotes: prev.coupleNotes.filter((n) => n.id !== id),
              }))
            }
            onAddMemory={(item: CoupleMemory) =>
              setState((prev) => ({ ...prev, coupleMemories: [item, ...prev.coupleMemories] }))
            }
            onDeleteMemory={(id) =>
              setState((prev) => ({
                ...prev,
                coupleMemories: prev.coupleMemories.filter((m) => m.id !== id),
              }))
            }
            onOpenGame={handleOpenGame}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileSettingsScreen
            state={state}
            onUpdateSettings={updateSettings}
            onOpenPremium={() => setPremiumOpen(true)}
            onWipeAllData={() => {
              clearVelouraState();
              setState(getDefaultVelouraState());
              setActiveTab('discover');
            }}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation — Compact Translucent Obsidian Dock with Oval Top Corners & Glowing Active Icon */}
      <nav
        aria-label="Primary Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 veloura-glass rounded-t-[24px] border-t border-x border-[#C4B5FD]/15 shadow-[0_-12px_32px_-12px_rgba(139,92,246,0.32)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 h-[56px] items-center px-3">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  haptics.light();
                  setActiveTab(item.id);
                }}
                className="relative h-full flex flex-col items-center justify-center gap-0.5 transition-all focus-visible:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  <IconStarlight active={active} variant="nav" seed={idx + 2} />
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute w-7 h-7 rounded-full bg-[#A855F7]/35 blur-md pointer-events-none"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-[20px] h-[20px] transition-all duration-300 ${
                      active
                        ? 'text-[#F3E8FF] scale-110 drop-shadow-[0_0_10px_rgba(168,85,247,1)]'
                        : 'text-[#A49AB8]/65'
                    }`}
                  />
                </span>
                <span
                  className={`text-[10px] leading-none tracking-wide whitespace-nowrap transition-colors duration-300 ${
                    active ? 'text-[#F8F5FF] font-semibold' : 'text-[#A49AB8]/65 font-normal'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Non-intrusive Offline Indicator */}
      {!isOnline && (
        <div className="fixed bottom-20 lg:bottom-5 left-4 z-50 px-3.5 py-2 rounded-xl bg-[#1C122B] border border-[#8B5CF6]/40 text-xs text-[#C4B5FD] inline-flex items-center gap-2 shadow-lg">
          <WifiOff className="w-3.5 h-3.5" />
          <span>{t(locale, 'offlineMode')}</span>
        </div>
      )}

      {/* Modals */}
      <PremiumModal
        open={premiumOpen}
        locale={locale}
        premium={state.premium}
        onClose={() => setPremiumOpen(false)}
        onActivated={(next: PremiumState) =>
          setState((prev) => ({ ...prev, premium: next }))
        }
      />
    </div>
  );
}
