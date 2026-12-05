import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BookmarkPlus, Check, Sparkles } from 'lucide-react';
import { TONIGHT_PREFERENCES } from '../../../data/contentBank';
import { lt, pick, t } from '../../../i18n/translations';
import type { CoupleMemory, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { AmethystParticles } from '../../ui/AmethystParticles';
import { GameShell, PrivacyHandoff } from './GameShell';

interface TonightYouChooseGameProps {
  state: VelouraState;
  onExit: () => void;
  onSaveMemory: (memory: CoupleMemory) => void;
  onComplete: () => void;
}

type Phase = 'pick-a' | 'handoff' | 'pick-b' | 'plan';

export const TonightYouChooseGame: React.FC<TonightYouChooseGameProps> = ({
  state,
  onExit,
  onSaveMemory,
  onComplete,
}) => {
  const locale = state.settings.language;
  const [phase, setPhase] = useState<Phase>('pick-a');
  const [picksA, setPicksA] = useState<string[]>([]);
  const [picksB, setPicksB] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const togglePick = (id: string, isA: boolean) => {
    soundEngine.playTap();
    haptics.light();
    const setter = isA ? setPicksA : setPicksB;
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const planActs = useMemo(() => {
    const overlap = TONIGHT_PREFERENCES.filter(
      (p) => picksA.includes(p.id) && picksB.includes(p.id)
    );
    const union = TONIGHT_PREFERENCES.filter(
      (p) => picksA.includes(p.id) || picksB.includes(p.id)
    );
    const combined = [...overlap];
    for (const item of union) {
      if (combined.length >= 3) break;
      if (!combined.some((c) => c.id === item.id)) combined.push(item);
    }
    while (combined.length < 3) {
      const next = TONIGHT_PREFERENCES.find((p) => !combined.some((c) => c.id === p.id));
      if (!next) break;
      combined.push(next);
    }
    const slots = ['20:30', '21:30', '22:45'];
    return combined.slice(0, 3).map((item, idx) => ({
      time: slots[idx],
      isOverlap: overlap.some((o) => o.id === item.id),
      item,
    }));
  }, [picksA, picksB]);

  const finishPicksB = () => {
    soundEngine.playMatchChord();
    haptics.match();
    setCelebrate(true);
    setSaved(false);
    setPhase('plan');
    onComplete();
  };

  const handleSaveToMemories = () => {
    soundEngine.playRevealChime();
    haptics.medium();
    const summary = planActs
      .map((a) => `${a.time} — ${lt(a.item.actTitle, locale)}`)
      .join(' · ');
    onSaveMemory({
      id: `mem-${Date.now()}`,
      title: pick(locale, {
        tr: 'Bu Geceye Özel Planımız',
        en: 'Our Custom Evening Plan',
        de: 'Unser persönlicher Abendplan',
        fr: 'Notre soirée sur mesure',
        es: 'Nuestro plan nocturno',
        it: 'Il nostro piano per stasera',
        pt: 'Nosso plano de hoje à noite',
      }),
      date: new Date().toISOString().slice(0, 10),
      description: summary,
      gameId: 'tonight-you-choose',
    });
    setSaved(true);
  };

  const currentPicks = phase === 'pick-a' ? picksA : picksB;
  const currentPartner = phase === 'pick-a' ? state.profile.partnerA : state.profile.partnerB;

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Bu Gece Sen Seç',
        en: 'Tonight You Choose',
        de: 'Heute wählst du',
        fr: 'Ce soir, tu choisis',
        es: 'Esta noche eliges tú',
        it: 'Stasera scegli tu',
        pt: 'Hoje você escolhe',
      })}
      subtitle={pick(locale, {
        tr: 'Ortak gece planlayıcısı',
        en: 'Mutual evening curator',
        de: 'Gemeinsamer Abendplaner',
        fr: 'Planificateur de soirée à deux',
        es: 'Planificador de velada mutua',
        it: 'Pianificatore di serata a due',
        pt: 'Curador da noite a dois',
      })}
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
          key={phase}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto w-full flex-1 flex flex-col justify-between space-y-6"
        >
          <div>
            <p className="text-xs text-[#C4B5FD]">{currentPartner}</p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
              {t(locale, 'tonightPickPrompt')}
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TONIGHT_PREFERENCES.map((pref) => {
                const selected = currentPicks.includes(pref.id);
                return (
                  <button
                    key={pref.id}
                    type="button"
                    onClick={() => togglePick(pref.id, phase === 'pick-a')}
                    className={`text-left p-5 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      selected
                        ? 'bg-[#1C122B] border-[#A855F7] veloura-rim'
                        : 'bg-[#120B20] border-[#C4B5FD]/10 hover:border-[#8B5CF6]/50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#F8F5FF]">{lt(pref.label, locale)}</p>
                      <p className="mt-1 text-xs text-[#A49AB8]">{lt(pref.vibe, locale)}</p>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border ${
                        selected
                          ? 'bg-[#8B5CF6] border-[#8B5CF6] text-[#F8F5FF]'
                          : 'border-[#A49AB8]/30'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={currentPicks.length < 2}
            onClick={() => {
              soundEngine.playTap();
              if (phase === 'pick-a') {
                setPhase('handoff');
              } else {
                finishPicksB();
              }
            }}
            className="w-full min-h-[52px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-40 text-[#F8F5FF] text-sm font-medium transition-colors"
          >
            {phase === 'pick-a' ? t(locale, 'next') : t(locale, 'tonightBuildPlan')}
          </button>
        </motion.div>
      )}

      {phase === 'handoff' && (
        <PrivacyHandoff
          nextPartnerName={state.profile.partnerB}
          locale={locale}
          description={pick(locale, {
            tr: `${state.profile.partnerA} modunu gizlice seçti. Şimdi sıra sende — OnlyWe ortak planınızı hazırlayacak.`,
            en: `${state.profile.partnerA} chose their evening vibe. Pick yours to compose your shared plan.`,
            de: `${state.profile.partnerA} hat seine Abendstimmung gewählt. Wähle deine für euren gemeinsamen Plan.`,
            fr: `${state.profile.partnerA} a choisi son ambiance du soir. Choisis la tienne pour composer votre programme.`,
            es: `${state.profile.partnerA} eligió su ambiente de esta noche. Elige el tuyo para armar el plan juntos.`,
            it: `${state.profile.partnerA} ha scelto l'atmosfera della serata. Scegli la tua per creare il vostro programma.`,
            pt: `${state.profile.partnerA} escolheu o clima da noite. Escolha o seu para montar o plano juntos.`,
          })}
          onContinue={() => setPhase('pick-b')}
        />
      )}

      {phase === 'plan' && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto w-full space-y-6"
        >
          <div className="text-center">
            <Sparkles className="w-8 h-8 text-[#C4B5FD] mx-auto mb-3" />
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
              {t(locale, 'tonightPlanTitle')}
            </h2>
          </div>

          <div className="space-y-4">
            {planActs.map((act, idx) => (
              <motion.div
                key={act.item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-[#1C122B] border border-[#8B5CF6]/40 veloura-rim"
              >
                <div className="flex items-center justify-between text-xs text-[#C4B5FD] font-mono-tabular mb-2">
                  <span>
                    {act.time} · {lt(act.item.label, locale)}
                  </span>
                  {act.isOverlap && (
                    <span>
                      {pick(locale, {
                        tr: 'Ortak Seçim',
                        en: 'Mutual Pick',
                        de: 'Gemeinsame Wahl',
                        fr: 'Choix commun',
                        es: 'Elección mutua',
                        it: 'Scelta comune',
                        pt: 'Escolha mútua',
                      })}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F8F5FF]">
                  {lt(act.item.actTitle, locale)}
                </h3>
                <p className="mt-1.5 text-sm text-[#A49AB8] leading-relaxed">
                  {lt(act.item.actDetail, locale)}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={saved}
              onClick={handleSaveToMemories}
              className="min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:bg-[#8B5CF6]/30 text-[#F8F5FF] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>{saved ? t(locale, 'done') : t(locale, 'tonightSaveMemory')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPicksA([]);
                setPicksB([]);
                setPhase('pick-a');
              }}
              className="min-h-[50px] rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 text-[#C4B5FD] text-sm font-medium"
            >
              {t(locale, 'playAgain')}
            </button>
          </div>
        </motion.div>
      )}
    </GameShell>
  );
};
