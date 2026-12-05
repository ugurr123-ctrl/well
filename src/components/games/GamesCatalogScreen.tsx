import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Flame, Heart, LayoutGrid, Lock, Moon, Sparkles } from 'lucide-react';
import { GAMES_CATALOG, type GameMeta } from '../../data/gamesCatalog';
import { lt, pick, t } from '../../i18n/translations';
import type { GameId, LocalizedText, VelouraState } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';
import { GameEmblem } from '../ui/GameEmblem';
import { VelouraImage } from '../ui/VelouraImage';

interface GamesCatalogScreenProps {
  state: VelouraState;
  onOpenGame: (id: GameId) => void;
  onToggleFavoriteGame: (id: GameId) => void;
  onOpenPremium: () => void;
}

type MoodFilter = 'all' | 'romantic' | 'flirty' | 'passionate';

const MOOD_TABS: {
  id: MoodFilter;
  label: LocalizedText;
  whisper: LocalizedText;
  icon: React.ComponentType<{ className?: string }>;
  gameIds: GameId[] | null;
}[] = [
  {
    id: 'all',
    label: {
      tr: 'Tümü',
      en: 'All',
      de: 'Alle',
      fr: 'Tous',
      es: 'Todos',
      it: 'Tutti',
      pt: 'Todos',
    },
    whisper: {
      tr: 'Bu gece sizi nereye götürsün?',
      en: 'Where should tonight take the two of you?',
      de: 'Wohin darf diese Nacht euch zwei entführen?',
      fr: 'Où la nuit va-t-elle vous emmener tous les deux ?',
      es: '¿A dónde queréis que os lleve esta noche?',
      it: 'Dove vi porterà questa notte insieme?',
      pt: 'Para onde esta noite vai levar vocês dois?',
    },
    icon: LayoutGrid,
    gameIds: null,
  },
  {
    id: 'romantic',
    label: {
      tr: 'Romantik',
      en: 'Romantic',
      de: 'Romantik',
      fr: 'Romance',
      es: 'Romántico',
      it: 'Romantico',
      pt: 'Romântico',
    },
    whisper: {
      tr: 'Işıkları kısın, acele etmeden birbirinize yaklaşın.',
      en: 'Dim the lights and draw closer without rushing.',
      de: 'Dimmt das Licht und kommt euch ganz ohne Eile näher.',
      fr: 'Tamisez la lumière et rapprochez-vous sans aucune hâte.',
      es: 'Bajad la luz y acercaos el uno al otro sin ninguna prisa.',
      it: 'Abbassate le luci e avvicinatevi senza fretta.',
      pt: 'Diminuam a luz e aproximem-se sem pressa.',
    },
    icon: Moon,
    gameIds: ['night-cards', 'confess', 'seven-nights', 'tonight-you-choose'],
  },
  {
    id: 'flirty',
    label: {
      tr: 'Flört',
      en: 'Flirty',
      de: 'Flirt',
      fr: 'Flirt',
      es: 'Coqueto',
      it: 'Flirt',
      pt: 'Flerte',
    },
    whisper: {
      tr: 'Küçük bir bakış, fısıltıyla gelen cesaret.',
      en: 'A lingering glance and a spark of playful daring.',
      de: 'Ein tiefer Blick und ein verspielter Funke Mut.',
      fr: 'Un regard qui s’attarde et une étincelle d’audace.',
      es: 'Una mirada cómplice y una chispa de atrevimiento.',
      it: 'Uno sguardo che resta e una scintilla di audacia.',
      pt: 'Um olhar demorado e uma faísca de ousadia.',
    },
    icon: Sparkles,
    gameIds: ['passion-wheel', 'truth-or-dare', 'would-you-rather', 'how-well'],
  },
  {
    id: 'passionate',
    label: {
      tr: 'Tutkulu',
      en: 'Passionate',
      de: 'Leidenschaft',
      fr: 'Passion',
      es: 'Pasión',
      it: 'Passione',
      pt: 'Paixão',
    },
    whisper: {
      tr: 'Ten teması, sürpriz adımlar ve yalnızca ikinize ait anlar.',
      en: 'Skin-to-skin warmth, bold turns, and moments meant only for two.',
      de: 'Wärme auf der Haut, mutige Schritte und Momente nur für euch zwei.',
      fr: 'Peau contre peau, gestes audacieux et instants rien qu’à deux.',
      es: 'Piel con piel, giros atrevidos y momentos solo para los dos.',
      it: 'Pelle contro pelle, mosse audaci e istanti solo per voi due.',
      pt: 'Pele na pele, passos ousados e momentos só para vocês dois.',
    },
    icon: Flame,
    gameIds: ['secret-desires', 'passion-dice', 'secret-mission', 'romantic-roulette'],
  },
];

export const GamesCatalogScreen: React.FC<GamesCatalogScreenProps> = ({
  state,
  onOpenGame,
  onToggleFavoriteGame,
  onOpenPremium,
}) => {
  const locale = state.settings.language;
  const [activeMood, setActiveMood] = useState<MoodFilter>('all');

  const currentMood = MOOD_TABS.find((m) => m.id === activeMood) ?? MOOD_TABS[0];

  const visibleGames = useMemo(() => {
    if (!currentMood.gameIds) return GAMES_CATALOG;
    return currentMood.gameIds
      .map((id) => GAMES_CATALOG.find((g) => g.id === id))
      .filter((g): g is GameMeta => Boolean(g));
  }, [currentMood]);

  const handleCardPress = (game: GameMeta, locked: boolean) => {
    soundEngine.playTap();
    haptics.light();
    if (locked) {
      onOpenPremium();
    } else {
      onOpenGame(game.id);
    }
  };

  return (
    <div className="space-y-6 pb-24 lg:pb-12 w-full min-w-0">
      {/* Header + Bu Gecenin Modu */}
      <section className="space-y-4">
        <div>
          <p className="text-xs text-[#C4B5FD] tracking-wide">
            {pick(locale, {
              tr: 'Bu Gecenin Modu',
              en: 'Tonight’s Mood',
              de: 'Stimmung heute Nacht',
              fr: 'Ambiance du soir',
              es: 'Ambiente de esta noche',
              it: 'Atmosfera di stasera',
              pt: 'Clima desta noite',
            })}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF] leading-tight">
            {t(locale, 'gamesTitle')}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#A49AB8] italic">
            {lt(currentMood.whisper, locale)}
          </p>
        </div>

        {/* 4-Tab Minimal Mood Switcher */}
        <div className="grid grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/10">
          {MOOD_TABS.map((mood) => {
            const Icon = mood.icon;
            const active = activeMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  haptics.light();
                  setActiveMood(mood.id);
                }}
                className={`min-h-[46px] sm:min-h-[42px] px-1 sm:px-3 py-1.5 sm:py-2 rounded-xl text-[10px] sm:text-xs font-medium inline-flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 transition-all min-w-0 ${
                  active
                    ? 'bg-[#8B5CF6] text-[#F8F5FF] shadow-[0_0_20px_-6px_rgba(168,85,247,0.85)]'
                    : 'text-[#A49AB8] hover:text-[#F8F5FF]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#F3E8FF]' : ''}`} />
                <span className="truncate max-w-full">{lt(mood.label, locale)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compact Editorial 2-col (Mobile) / 3-col (Tablet) / 4-col (Desktop) Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeMood}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {visibleGames.map((game) => {
            const isFav = state.favoriteGameIds.includes(game.id);
            const locked = game.isPremium && !state.premium.isActive;

            return (
              <div
                key={game.id}
                role="button"
                tabIndex={0}
                onClick={() => handleCardPress(game, locked)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardPress(game, locked);
                  }
                }}
                className="group relative rounded-[22px] bg-[#120B20] border border-[#C4B5FD]/12 hover:border-[#A855F7]/65 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer veloura-rim focus-visible:outline-none focus-visible:border-[#A855F7]"
              >
                {/* Compact Atmospheric Header */}
                <div className="relative h-24 sm:h-28 w-full overflow-hidden bg-gradient-to-br from-[#211338] via-[#150C25] to-[#0E0818]">
                  {game.heroImage ? (
                    <>
                      <VelouraImage
                        src={game.heroImage}
                        alt={lt(game.title, locale)}
                        fallbackEmblem={game.emblemType}
                        className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#120B20] via-[#120B20]/35 to-transparent" />
                    </>
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute -top-6 -left-6 w-28 h-28 rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none"
                      />
                      <div className="h-full px-3.5 pt-3.5 flex items-center">
                        <GameEmblem
                          type={game.emblemType}
                          className="w-12 h-12 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#120B20] to-transparent" />
                    </>
                  )}

                  {/* Minimal Top-Right Favorite Toggle */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playTap();
                      haptics.light();
                      onToggleFavoriteGame(game.id);
                    }}
                    aria-label={isFav ? t(locale, 'favorited') : t(locale, 'addFavorite')}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#08060D]/55 backdrop-blur-sm border border-[#C4B5FD]/15 flex items-center justify-center text-[#A49AB8] hover:text-[#F3E8FF] transition-colors"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${isFav ? 'fill-[#A855F7] text-[#A855F7]' : ''}`}
                    />
                  </button>
                </div>

                {/* Compact Card Content */}
                <div className="px-3.5 pb-3.5 pt-1.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F8F5FF] group-hover:text-[#E9D5FF] leading-snug line-clamp-2 transition-colors">
                      {lt(game.title, locale)}
                    </h2>
                    <p className="mt-1 text-[11px] sm:text-xs text-[#A49AB8] leading-snug line-clamp-2">
                      {lt(game.subtitle, locale)}
                    </p>
                  </div>

                  {/* Subtle Bottom Footer Meta */}
                  <div className="pt-2.5 border-t border-[#C4B5FD]/10 flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                    <span className="font-mono-tabular text-[#A49AB8] truncate">
                      {lt(game.duration, locale)}
                    </span>
                    {locked ? (
                      <span className="inline-flex items-center gap-1 text-[#C4B5FD] font-medium shrink-0">
                        <Lock className="w-3 h-3" />
                        <span>Premium</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 text-[#C4B5FD] group-hover:text-[#F8F5FF] font-medium shrink-0 transition-colors">
                        <span>{t(locale, 'play')}</span>
                        <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
