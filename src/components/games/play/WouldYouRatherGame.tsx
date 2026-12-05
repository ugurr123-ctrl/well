import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { WOULD_YOU_RATHER_CARDS } from '../../../data/contentBank';
import { fairShuffle } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { AmethystParticles } from '../../ui/AmethystParticles';
import { GameShell, PrivacyHandoff } from './GameShell';

interface WouldYouRatherGameProps {
  state: VelouraState;
  onExit: () => void;
  onRoundComplete: () => void;
}

type Phase = 'pick-a' | 'handoff' | 'pick-b' | 'reveal';

export const WouldYouRatherGame: React.FC<WouldYouRatherGameProps> = ({
  state,
  onExit,
  onRoundComplete,
}) => {
  const locale = state.settings.language;
  const [deck] = useState(() => fairShuffle(WOULD_YOU_RATHER_CARDS));
  const [cardIdx, setCardIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('pick-a');
  const [choiceA, setChoiceA] = useState<'A' | 'B' | null>(null);
  const [choiceB, setChoiceB] = useState<'A' | 'B' | null>(null);
  const [matchedCount, setMatchedCount] = useState(0);
  const [celebrate, setCelebrate] = useState(false);

  const card = deck[cardIdx % deck.length];

  const handlePickA = (choice: 'A' | 'B') => {
    soundEngine.playTap();
    haptics.light();
    setChoiceA(choice);
    setPhase('handoff');
  };

  const handlePickB = (choice: 'A' | 'B') => {
    setChoiceB(choice);
    setPhase('reveal');
    onRoundComplete();
    if (choice === choiceA) {
      setMatchedCount((v) => v + 1);
      setCelebrate(true);
      soundEngine.playMatchChord();
      haptics.match();
    } else {
      soundEngine.playRevealChime();
      haptics.medium();
    }
  };

  const nextCard = () => {
    soundEngine.playCardFlip();
    setCardIdx((v) => v + 1);
    setChoiceA(null);
    setChoiceB(null);
    setPhase('pick-a');
  };

  const isMatch = choiceA !== null && choiceA === choiceB;

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Hangisini Seçerdin?',
        en: 'Would You Rather',
        de: 'Würdest du eher',
        fr: 'Tu préfères',
        es: '¿Qué prefieres?',
        it: 'Preferiresti',
        pt: 'O que você prefere?',
      })}
      subtitle={`${t(locale, 'round')} ${cardIdx + 1} · ${matchedCount} ${pick(locale, {
        tr: 'eşleşme',
        en: 'matches',
        de: 'Treffer',
        fr: 'matchs',
        es: 'coincidencias',
        it: 'match',
        pt: 'combinações',
      })}`}
      locale={locale}
      onExit={onExit}
    >
      <AmethystParticles
        active={celebrate}
        reducedMotion={state.settings.reducedMotion}
        onComplete={() => setCelebrate(false)}
      />

      {(phase === 'pick-a' || phase === 'pick-b') && (
        <motion.div
          key={`${phase}-${card.id}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full space-y-5"
        >
          <p className="text-center text-xs text-[#C4B5FD]">
            {t(locale, 'turnOf')}{' '}
            <strong className="text-[#F8F5FF]">
              {phase === 'pick-a' ? state.profile.partnerA : state.profile.partnerB}
            </strong>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => (phase === 'pick-a' ? handlePickA('A') : handlePickB('A'))}
              className="group p-7 sm:p-8 rounded-3xl bg-[#120B20] border border-[#C4B5FD]/15 hover:border-[#8B5CF6] hover:bg-[#1C122B] text-left transition-all min-h-[210px] flex flex-col justify-between"
            >
              <span className="font-mono-tabular text-xs text-[#C4B5FD]">A</span>
              <p className="font-display text-2xl sm:text-3xl text-[#F8F5FF] leading-snug mt-4">
                {lt(card.optionA, locale)}
              </p>
            </button>

            <button
              type="button"
              onClick={() => (phase === 'pick-a' ? handlePickA('B') : handlePickB('B'))}
              className="group p-7 sm:p-8 rounded-3xl bg-[#1C122B] border border-[#8B5CF6]/35 hover:border-[#A855F7] text-left transition-all min-h-[210px] flex flex-col justify-between veloura-rim"
            >
              <span className="font-mono-tabular text-xs text-[#C4B5FD]">B</span>
              <p className="font-display text-2xl sm:text-3xl text-[#F8F5FF] leading-snug mt-4">
                {lt(card.optionB, locale)}
              </p>
            </button>
          </div>
        </motion.div>
      )}

      {phase === 'handoff' && (
        <PrivacyHandoff
          nextPartnerName={state.profile.partnerB}
          locale={locale}
          description={pick(locale, {
            tr: `${state.profile.partnerA} kararını gizlice verdi. Şimdi senin seçimin — ikisi aynı anda açılacak.`,
            en: `${state.profile.partnerA} locked in their choice. Pick yours to unveil both together.`,
            de: `${state.profile.partnerA} hat heimlich gewählt. Triff deine Wahl, um beide gleichzeitig zu enthüllen.`,
            fr: `${state.profile.partnerA} a fait son choix en secret. Choisis le tien pour les révéler ensemble.`,
            es: `${state.profile.partnerA} eligió en secreto. Haz tu elección para revelarlas juntas.`,
            it: `${state.profile.partnerA} ha scelto in segreto. Fai la tua scelta per svelarle insieme.`,
            pt: `${state.profile.partnerA} escolheu em segredo. Faça sua escolha para revelar ambas juntas.`,
          })}
          onContinue={() => setPhase('pick-b')}
        />
      )}

      {phase === 'reveal' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full space-y-6"
        >
          <div className="text-center">
            {isMatch && <Sparkles className="w-8 h-8 text-[#C4B5FD] mx-auto mb-3" />}
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
              {isMatch ? t(locale, 'wyrMatched') : t(locale, 'wyrDifferent')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div
              initial={{ x: -16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={`p-6 rounded-3xl border ${
                isMatch ? 'bg-[#1C122B] border-[#A855F7]/60 veloura-rim' : 'bg-[#120B20] border-[#C4B5FD]/15'
              }`}
            >
              <p className="text-xs text-[#C4B5FD] mb-2">
                {state.profile.partnerA} · {choiceA}
              </p>
              <p className="font-display text-2xl text-[#F8F5FF] leading-snug">
                {choiceA === 'A' ? lt(card.optionA, locale) : lt(card.optionB, locale)}
              </p>
            </motion.div>

            <motion.div
              initial={{ x: 16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className={`p-6 rounded-3xl border ${
                isMatch ? 'bg-[#1C122B] border-[#A855F7]/60 veloura-rim' : 'bg-[#120B20] border-[#C4B5FD]/15'
              }`}
            >
              <p className="text-xs text-[#C4B5FD] mb-2">
                {state.profile.partnerB} · {choiceB}
              </p>
              <p className="font-display text-2xl text-[#F8F5FF] leading-snug">
                {choiceB === 'A' ? lt(card.optionA, locale) : lt(card.optionB, locale)}
              </p>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={nextCard}
            className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
          >
            {t(locale, 'next')}
          </button>
        </motion.div>
      )}
    </GameShell>
  );
};
