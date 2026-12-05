import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Heart, Play, Pause, SkipForward } from 'lucide-react';
import { CONFESS_PROMPTS } from '../../../data/contentBank';
import { fairShuffle } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface ConfessGameProps {
  state: VelouraState;
  onExit: () => void;
  onToggleFavoriteCard: (cardId: string) => void;
  onRoundComplete: () => void;
}

export const ConfessGame: React.FC<ConfessGameProps> = ({
  state,
  onExit,
  onToggleFavoriteCard,
  onRoundComplete,
}) => {
  const locale = state.settings.language;
  const [depth, setDepth] = useState<1 | 2 | 3>(1);
  const [indexInDepth, setIndexInDepth] = useState(0);
  const [turnIndex, setTurnIndex] = useState(0);
  const [timerSetting, setTimerSetting] = useState<0 | 60 | 120>(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const depthPrompts = useMemo(
    () => fairShuffle(CONFESS_PROMPTS.filter((p) => p.depth === depth)),
    [depth]
  );

  const currentPrompt = depthPrompts[indexInDepth % depthPrompts.length];
  const activePartner = turnIndex % 2 === 0 ? state.profile.partnerA : state.profile.partnerB;

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          soundEngine.playRevealChime();
          haptics.reveal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const selectTimer = (sec: 0 | 60 | 120) => {
    soundEngine.playTap();
    setTimerSetting(sec);
    setSecondsLeft(sec);
    setTimerRunning(false);
  };

  const nextPrompt = () => {
    soundEngine.playCardFlip();
    haptics.light();
    onRoundComplete();
    setTurnIndex((v) => v + 1);
    setSecondsLeft(timerSetting);
    setTimerRunning(false);

    if (indexInDepth + 1 < depthPrompts.length) {
      setIndexInDepth((v) => v + 1);
    } else if (depth < 3) {
      setDepth((d) => (d + 1) as 1 | 2 | 3);
      setIndexInDepth(0);
    } else {
      setIndexInDepth(0);
    }
  };

  const depthLabels: Record<1 | 2 | 3, string> = {
    1: t(locale, 'confessDepth1'),
    2: t(locale, 'confessDepth2'),
    3: t(locale, 'confessDepth3'),
  };

  const isFav = state.favoriteCardIds.includes(currentPrompt.id);
  const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <GameShell
      title={pick(locale, {
        tr: 'İtiraf Et',
        en: 'Confess',
        de: 'Beichte mir',
        fr: 'Confessions',
        es: 'Confiesa',
        it: 'Confessa',
        pt: 'Confesse',
      })}
      subtitle={`${t(locale, 'turnOf')} ${activePartner}`}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-between max-w-xl mx-auto w-full space-y-6">
        {/* Depth Selector */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/10">
          {([1, 2, 3] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                soundEngine.playTap();
                setDepth(d);
                setIndexInDepth(0);
              }}
              className={`min-h-[42px] px-1.5 sm:px-2 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium leading-tight text-center min-w-0 transition-colors ${
                depth === d
                  ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                  : 'text-[#A49AB8] hover:text-[#F8F5FF]'
              }`}
            >
              0{d}. {depthLabels[d]}
            </button>
          ))}
        </div>

        {/* Prompt Card */}
        <motion.div
          key={currentPrompt.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#C4B5FD]/20 p-6 sm:p-10 veloura-rim flex flex-col justify-between min-h-[290px]"
        >
          <div className="flex items-center justify-between text-xs text-[#C4B5FD] gap-2">
            <span className="truncate">
              {activePartner} · {depthLabels[depth]}
            </span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playTap();
                onToggleFavoriteCard(currentPrompt.id);
              }}
              className="min-h-[36px] min-w-[36px] shrink-0 flex items-center justify-center rounded-full"
              aria-label={t(locale, 'addFavorite')}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-[#A855F7] text-[#A855F7]' : 'text-[#A49AB8]'}`} />
            </button>
          </div>

          <p className="my-8 font-display text-2xl sm:text-4xl text-[#F8F5FF] leading-snug text-center">
            {lt(currentPrompt.text, locale)}
          </p>

          {/* Optional Timer Bar */}
          <div className="pt-5 border-t border-[#C4B5FD]/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[#A49AB8]">
              <Clock className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span>{t(locale, 'confessTimer')}:</span>
              {([0, 60, 120] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => selectTimer(sec)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono-tabular transition-colors ${
                    timerSetting === sec
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#08060D]/50 text-[#A49AB8]'
                  }`}
                >
                  {sec === 0 ? t(locale, 'confessTimerOff') : `${sec}s`}
                </button>
              ))}
            </div>

            {timerSetting > 0 && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  if (secondsLeft === 0) setSecondsLeft(timerSetting);
                  setTimerRunning((r) => !r);
                }}
                className="min-h-[36px] px-3 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-xs font-mono-tabular text-[#C4B5FD] inline-flex items-center gap-1.5"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{fmtTime(secondsLeft)}</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={nextPrompt}
            className="flex-1 min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
          >
            {t(locale, 'next')}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              setIndexInDepth((v) => v + 1);
            }}
            className="min-h-[50px] px-4 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 text-xs text-[#A49AB8] hover:text-[#F8F5FF] inline-flex items-center gap-1.5"
          >
            <SkipForward className="w-4 h-4" />
            <span>{t(locale, 'passCard')}</span>
          </button>
        </div>
      </div>
    </GameShell>
  );
};
