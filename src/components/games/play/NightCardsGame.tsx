import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';
import { NIGHT_CARDS_DECK } from '../../../data/contentBank';
import { shuffleUnseenFirst } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface NightCardsGameProps {
  state: VelouraState;
  onExit: () => void;
  onCardSeen: (cardId: string) => void;
  onToggleFavoriteCard: (cardId: string) => void;
}

const NIGHT_CATS: { id: string; label: LocalizedText }[] = [
  { id: 'all', label: { tr: 'Tümü', en: 'All', de: 'Alle', fr: 'Tout', es: 'Todo', it: 'Tutti', pt: 'Tudo' } },
  { id: 'romantic', label: { tr: 'Romantik Anlar', en: 'Romantic', de: 'Romantik', fr: 'Moments romantiques', es: 'Romántico', it: 'Romantico', pt: 'Romântico' } },
  { id: 'deep', label: { tr: 'Derin Sorular', en: 'Deep Questions', de: 'Tiefe Fragen', fr: 'Questions profondes', es: 'Preguntas profundas', it: 'Domande profonde', pt: 'Perguntas profundas' } },
  { id: 'flirt', label: { tr: 'Flört', en: 'Flirt', de: 'Flirt', fr: 'Flirt', es: 'Coqueteo', it: 'Flirt', pt: 'Flerte' } },
  { id: 'surprise', label: { tr: 'Sürpriz Görevler', en: 'Surprises', de: 'Überraschungen', fr: 'Surprises', es: 'Sorpresas', it: 'Sorprese', pt: 'Surpresas' } },
  { id: 'closeness', label: { tr: 'Yakınlaşma', en: 'Closeness', de: 'Nähe', fr: 'Proximité', es: 'Cercanía', it: 'Vicinanza', pt: 'Proximidade' } },
  { id: 'discover', label: { tr: 'Birlikte Keşfet', en: 'Discover', de: 'Entdecken', fr: 'Découvrir', es: 'Descubrir', it: 'Scoprire', pt: 'Descobrir' } },
];

export const NightCardsGame: React.FC<NightCardsGameProps> = ({
  state,
  onExit,
  onCardSeen,
  onToggleFavoriteCard,
}) => {
  const locale = state.settings.language;
  const [cat, setCat] = useState('all');
  const [sessionDrawnIds, setSessionDrawnIds] = useState<string[]>([]);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const deck = useMemo(() => {
    const filtered = NIGHT_CARDS_DECK.filter((c) => cat === 'all' || c.nightCategory === cat);
    const remaining = filtered.filter((c) => !sessionDrawnIds.includes(c.id));
    return shuffleUnseenFirst(remaining, state.seenIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, sessionDrawnIds.length, shuffleSeed]);

  const topCard = deck[0] ?? null;

  const revealOrAdvance = () => {
    if (!topCard) return;
    if (!isFlipped) {
      soundEngine.playCardFlip();
      haptics.medium();
      setIsFlipped(true);
      onCardSeen(topCard.id);
    } else {
      soundEngine.playCardFlip();
      haptics.light();
      setIsFlipped(false);
      setSessionDrawnIds((prev) => [...prev, topCard.id]);
    }
  };

  const resetDeck = () => {
    soundEngine.playCardFlip();
    haptics.medium();
    setSessionDrawnIds([]);
    setShuffleSeed((v) => v + 1);
    setIsFlipped(false);
  };

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Gece Kartları',
        en: 'Night Cards',
        de: 'Nachtkarten',
        fr: 'Cartes de Nuit',
        es: 'Cartas de Noche',
        it: 'Carte della Notte',
        pt: 'Cartas da Noite',
      })}
      subtitle={`${t(locale, 'remaining')}: ${deck.length}`}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-between max-w-xl mx-auto w-full min-w-0">
        {/* Category selector */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 max-w-full">
          {NIGHT_CATS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setCat(c.id);
                setIsFlipped(false);
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                cat === c.id
                  ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                  : 'bg-[#120B20] text-[#A49AB8] border border-[#C4B5FD]/10'
              }`}
            >
              {lt(c.label, locale)}
            </button>
          ))}
        </div>

        {/* Physical Stacked Deck — Zero-Blank Bulletproof 3D Flip */}
        <div className="my-6 flex-1 flex flex-col items-center justify-center relative min-h-[370px] w-full overflow-hidden px-2">
          {topCard ? (
            <div className="relative w-full max-w-[336px] h-[380px] perspective-1000">
              {/* Background stacked cards for depth */}
              {deck.length > 2 && (
                <div className="absolute inset-0 rounded-[2rem] bg-[#120B20] border border-[#C4B5FD]/10 translate-y-4 scale-[0.92] opacity-55 pointer-events-none" />
              )}
              {deck.length > 1 && (
                <div className="absolute inset-0 rounded-[2rem] bg-[#180F28] border border-[#C4B5FD]/15 translate-y-2 scale-[0.96] opacity-80 pointer-events-none" />
              )}

              <AnimatePresence mode="wait" initial={false}>
                {!isFlipped ? (
                  <motion.div
                    key={`back-${topCard.id}`}
                    initial={{ rotateY: -90, opacity: 0.35 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: 90, opacity: 0.35 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    onClick={revealOrAdvance}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && revealOrAdvance()}
                    className="absolute inset-0 cursor-pointer rounded-[2rem] bg-gradient-to-br from-[#1C122B] via-[#120B20] to-[#08060D] border border-[#A855F7]/45 p-7 flex flex-col items-center justify-between veloura-rim select-none"
                  >
                    <span className="text-[11px] font-mono-tabular text-[#C4B5FD] tracking-[0.22em]">
                      ONLYWE · {String(deck.length).padStart(2, '0')}
                    </span>

                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="w-20 h-20 rounded-full border border-[#8B5CF6]/45 flex items-center justify-center bg-[#08060D]/60">
                        <Sparkles className="w-8 h-8 text-[#C4B5FD]" />
                      </div>
                      <p className="text-xs font-medium text-[#C4B5FD]">
                        {(() => {
                          const found = NIGHT_CATS.find((c) => c.id === topCard.nightCategory);
                          return found ? lt(found.label, locale) : '';
                        })()}
                      </p>
                    </div>

                    <p className="text-xs text-[#A49AB8]">
                      {pick(locale, {
                        tr: 'Kartı açmak için dokun',
                        en: 'Tap to reveal this card',
                        de: 'Tippen, um die Karte aufzudecken',
                        fr: 'Touchez pour révéler cette carte',
                        es: 'Toca para revelar esta carta',
                        it: 'Tocca per rivelare questa carta',
                        pt: 'Toque para revelar esta carta',
                      })}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`front-${topCard.id}`}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 75) {
                        revealOrAdvance();
                      }
                    }}
                    initial={{ rotateY: -90, opacity: 0.35 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ x: 140, opacity: 0, rotate: 6 }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    onClick={revealOrAdvance}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && revealOrAdvance()}
                    className="absolute inset-0 cursor-pointer rounded-[2rem] bg-gradient-to-b from-[#25153D] via-[#1C122B] to-[#120B20] border border-[#C4B5FD]/35 p-6 sm:p-7 flex flex-col justify-between veloura-rim select-none"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#C4B5FD]">
                      <span className="truncate">
                        {(() => {
                          const found = NIGHT_CATS.find((c) => c.id === topCard.nightCategory);
                          return found ? lt(found.label, locale) : '';
                        })()}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playTap();
                          onToggleFavoriteCard(topCard.id);
                        }}
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full shrink-0"
                        aria-label={t(locale, 'addFavorite')}
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            state.favoriteCardIds.includes(topCard.id)
                              ? 'fill-[#A855F7] text-[#A855F7]'
                              : 'text-[#A49AB8]'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="my-4 flex-1 flex items-center justify-center overflow-y-auto no-scrollbar">
                      <p className="font-display text-2xl sm:text-[27px] text-[#F8F5FF] leading-snug text-center">
                        {lt(topCard.text, locale)}
                      </p>
                    </div>

                    <p className="text-[11px] text-[#A49AB8] text-center">
                      {pick(locale, {
                        tr: 'Sonraki kart için kaydır veya dokun',
                        en: 'Swipe or tap for the next card',
                        de: 'Wischen oder tippen für die nächste Karte',
                        fr: 'Glissez ou touchez pour la carte suivante',
                        es: 'Desliza o toca para la siguiente carta',
                        it: 'Scorri o tocca per la prossima carta',
                        pt: 'Deslize ou toque para a próxima carta',
                      })}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/15 p-8 text-center max-w-sm">
              <h2 className="font-display text-3xl font-semibold text-[#F8F5FF]">
                {pick(locale, {
                  tr: 'Bu Deste Tamamlandı',
                  en: 'Deck Complete',
                  de: 'Deck abgeschlossen',
                  fr: 'Paquet terminé',
                  es: 'Mazo completado',
                  it: 'Mazzo completato',
                  pt: 'Baralho concluído',
                })}
              </h2>
              <p className="mt-2 text-sm text-[#A49AB8]">
                {pick(locale, {
                  tr: 'Aynı oturumda hiçbir kart tekrar etmedi. Yeni bir tur için desteyi karıştırabilirsiniz.',
                  en: 'Every card in this category was unique. Reshuffle whenever you want another round.',
                  de: 'Jede Karte dieser Kategorie war einzigartig. Mische neu für eine weitere Runde.',
                  fr: 'Chaque carte de cette catégorie était unique. Mélangez à nouveau quand vous voulez.',
                  es: 'Cada carta de esta categoría fue única. Baraja de nuevo cuando quieras otra ronda.',
                  it: 'Ogni carta di questa categoria era unica. Rimescola quando vuoi un altro giro.',
                  pt: 'Cada carta desta categoria foi única. Embaralhe novamente quando quiser outra rodada.',
                })}
              </p>
              <button
                type="button"
                onClick={resetDeck}
                className="mt-6 min-h-[46px] px-6 rounded-2xl bg-[#8B5CF6] text-sm font-medium text-[#F8F5FF] inline-flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t(locale, 'reshuffle')}</span>
              </button>
            </div>
          )}
        </div>

        {/* Bottom quick controls */}
        {topCard && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={revealOrAdvance}
              className="flex-1 min-h-[48px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
            >
              {isFlipped
                ? pick(locale, {
                    tr: 'Sonraki Kart',
                    en: 'Next Card',
                    de: 'Nächste Karte',
                    fr: 'Carte suivante',
                    es: 'Siguiente carta',
                    it: 'Prossima carta',
                    pt: 'Próxima carta',
                  })
                : pick(locale, {
                    tr: 'Kartı Aç',
                    en: 'Flip Card',
                    de: 'Karte umdrehen',
                    fr: 'Retourner la carte',
                    es: 'Voltear carta',
                    it: 'Gira la carta',
                    pt: 'Virar carta',
                  })}
            </button>
            <button
              type="button"
              onClick={resetDeck}
              className="min-h-[48px] px-4 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 text-xs text-[#A49AB8] hover:text-[#F8F5FF]"
              aria-label={t(locale, 'reshuffle')}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
};
