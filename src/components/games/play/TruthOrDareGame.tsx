import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Heart, MessageCircle, SkipForward } from 'lucide-react';
import { TRUTH_OR_DARE_CARDS } from '../../../data/contentBank';
import { shuffleUnseenFirst } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { IntensityLevel, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface TruthOrDareGameProps {
  state: VelouraState;
  onExit: () => void;
  onCardSeen: (cardId: string) => void;
  onToggleFavoriteCard: (cardId: string) => void;
}

const LEVELS: IntensityLevel[] = ['romantic', 'flirty', 'passionate', 'bold'];

export const TruthOrDareGame: React.FC<TruthOrDareGameProps> = ({
  state,
  onExit,
  onCardSeen,
  onToggleFavoriteCard,
}) => {
  const locale = state.settings.language;
  const [level, setLevel] = useState<IntensityLevel>('romantic');
  const [turnIndex, setTurnIndex] = useState(0);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [sessionSeen, setSessionSeen] = useState<string[]>([]);

  const activePartner = turnIndex % 2 === 0 ? state.profile.partnerA : state.profile.partnerB;

  const activeCard = useMemo(
    () => TRUTH_OR_DARE_CARDS.find((c) => c.id === activeCardId) ?? null,
    [activeCardId]
  );

  const drawCard = (mode: 'truth' | 'dare') => {
    const pool = TRUTH_OR_DARE_CARDS.filter(
      (c) => c.mode === mode && c.intensity === level && (state.premium.isActive || !c.isPremium)
    );
    const nonCurrentPool = pool.filter((c) => c.id !== activeCardId);
    const source = nonCurrentPool.length > 0 ? nonCurrentPool : pool;
    const ordered = shuffleUnseenFirst(source, [...state.seenIds, ...sessionSeen]);
    const picked = ordered[0];
    if (!picked) return;

    soundEngine.playCardFlip();
    haptics.medium();
    setActiveCardId(picked.id);
    setSessionSeen((prev) => (prev.includes(picked.id) ? prev : [...prev, picked.id]));
    onCardSeen(picked.id);
  };

  const nextTurn = () => {
    soundEngine.playTap();
    haptics.light();
    setActiveCardId(null);
    setTurnIndex((v) => v + 1);
  };

  const isFav = activeCard ? state.favoriteCardIds.includes(activeCard.id) : false;

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Doğruluk mu Cesaret mi?',
        en: 'Truth or Dare',
        de: 'Wahrheit oder Pflicht',
        fr: 'Action ou Vérité',
        es: 'Verdad o Reto',
        it: 'Obbligo o Verità',
        pt: 'Verdade ou Desafio',
      })}
      subtitle={`${t(locale, 'turnOf')} ${activePartner}`}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-between max-w-xl mx-auto w-full min-w-0">
        {/* Level Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1.5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/10">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setLevel(lvl);
                setActiveCardId(null);
              }}
              className={`min-h-[40px] px-1.5 py-2 rounded-xl text-[11px] sm:text-xs font-medium transition-colors truncate ${
                level === lvl
                  ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                  : 'text-[#A49AB8] hover:text-[#F8F5FF]'
              }`}
            >
              {t(locale, `int_${lvl}` as 'int_romantic')}
            </button>
          ))}
        </div>

        {/* Center Stage */}
        <div className="my-6 flex-1 flex flex-col items-center justify-center w-full">
          <AnimatePresence mode="wait">
            {!activeCard ? (
              <motion.div
                key={`pick-${turnIndex}-${level}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="w-full text-center space-y-6"
              >
                <div>
                  <p className="text-xs text-[#C4B5FD] font-mono-tabular">
                    {t(locale, 'round')} {turnIndex + 1} · {t(locale, `int_${level}` as 'int_romantic')}
                  </p>
                  <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#F8F5FF]">
                    {activePartner}
                  </h2>
                  <p className="mt-2 text-sm text-[#A49AB8]">{t(locale, 'chooseTruthOrDare')}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => drawCard('truth')}
                    className="group p-6 sm:p-7 rounded-3xl bg-[#120B20] border border-[#C4B5FD]/20 hover:border-[#8B5CF6] transition-all flex flex-col items-center justify-center gap-3 min-h-[150px]"
                  >
                    <MessageCircle className="w-8 h-8 text-[#C4B5FD] group-hover:scale-110 transition-transform" />
                    <span className="font-display text-3xl font-semibold text-[#F8F5FF]">
                      {t(locale, 'truth')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => drawCard('dare')}
                    className="group p-6 sm:p-7 rounded-3xl bg-[#1C122B] border border-[#8B5CF6]/50 hover:border-[#A855F7] transition-all veloura-rim flex flex-col items-center justify-center gap-3 min-h-[150px]"
                  >
                    <Flame className="w-8 h-8 text-[#A855F7] group-hover:scale-110 transition-transform" />
                    <span className="font-display text-3xl font-semibold text-[#F8F5FF]">
                      {t(locale, 'dare')}
                    </span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activeCard.id}
                initial={{ opacity: 0, rotateY: -75, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 75, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-[2rem] bg-gradient-to-b from-[#231438] to-[#120B20] border border-[#A855F7]/45 p-6 sm:p-9 veloura-rim min-h-[300px] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#C4B5FD]">
                  <span className="truncate">
                    {activePartner} · {activeCard.mode === 'truth' ? t(locale, 'truth') : t(locale, 'dare')} ·{' '}
                    {t(locale, `int_${activeCard.intensity}` as 'int_romantic')}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      onToggleFavoriteCard(activeCard.id);
                    }}
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full hover:bg-[#08060D]/40 shrink-0"
                    aria-label={t(locale, 'addFavorite')}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-[#A855F7] text-[#A855F7]' : 'text-[#A49AB8]'}`} />
                  </button>
                </div>

                <p className="my-7 font-display text-2xl sm:text-3xl font-medium text-[#F8F5FF] leading-snug text-center">
                  {lt(activeCard.text, locale)}
                </p>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={nextTurn}
                    className="flex-1 min-h-[48px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
                  >
                    {t(locale, 'done')} · {t(locale, 'next')}
                  </button>
                  <button
                    type="button"
                    onClick={() => drawCard(activeCard.mode)}
                    className="min-h-[48px] px-4 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 text-xs text-[#A49AB8] hover:text-[#F8F5FF] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>{t(locale, 'passCard')}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GameShell>
  );
};
