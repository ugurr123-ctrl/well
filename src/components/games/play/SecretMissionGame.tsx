import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Eye, Lock } from 'lucide-react';
import { SECRET_MISSIONS } from '../../../data/contentBank';
import { fairRandomInt } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell, PrivacyHandoff } from './GameShell';

interface SecretMissionGameProps {
  state: VelouraState;
  onExit: () => void;
  onComplete: () => void;
}

type Phase = 'setup' | 'view-a' | 'handoff-b' | 'view-b' | 'active' | 'reveal';

export const SecretMissionGame: React.FC<SecretMissionGameProps> = ({
  state,
  onExit,
  onComplete,
}) => {
  const locale = state.settings.language;
  const [phase, setPhase] = useState<Phase>('setup');
  const [durationMinutes, setDurationMinutes] = useState<15 | 30 | 60>(30);
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [missionA, setMissionA] = useState<LocalizedText>(SECRET_MISSIONS[0]);
  const [missionB, setMissionB] = useState<LocalizedText>(SECRET_MISSIONS[1]);
  const [peeking, setPeeking] = useState<'A' | 'B' | null>(null);
  const [doneA, setDoneA] = useState(false);
  const [doneB, setDoneB] = useState(false);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const assignMissions = () => {
    soundEngine.playCardFlip();
    haptics.medium();
    const idxA = fairRandomInt(SECRET_MISSIONS.length);
    let idxB = fairRandomInt(SECRET_MISSIONS.length);
    if (idxB === idxA) idxB = (idxA + 1) % SECRET_MISSIONS.length;
    setMissionA(SECRET_MISSIONS[idxA]);
    setMissionB(SECRET_MISSIONS[idxB]);
    setSecondsLeft(durationMinutes * 60);
    setDoneA(false);
    setDoneB(false);
    setPhase('view-a');
  };

  useEffect(() => {
    if (phase !== 'active') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'active' && secondsLeft === 0) {
      soundEngine.playMatchChord();
      haptics.match();
      setPeeking(null);
      setPhase('reveal');
      onCompleteRef.current();
    }
  }, [phase, secondsLeft]);

  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Gizli Görev',
        en: 'Secret Mission',
        de: 'Geheime Mission',
        fr: 'Mission Secrète',
        es: 'Misión Secreta',
        it: 'Missione Segreta',
        pt: 'Missão Secreta',
      })}
      subtitle={pick(locale, {
        tr: 'Süre dolunca sırlar açılır',
        en: 'Secrets unveil when time expires',
        de: 'Geheimnisse werden nach Ablauf der Zeit enthüllt',
        fr: 'Les secrets se dévoilent à la fin du chrono',
        es: 'Los secretos se revelan cuando termina el tiempo',
        it: 'I segreti si svelano allo scadere del tempo',
        pt: 'Os segredos se revelam quando o tempo acaba',
      })}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full">
        {phase === 'setup' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/15 p-7 space-y-6"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
              {pick(locale, {
                tr: 'Gizli Görev Süresini Seçin',
                en: 'Set Your Mission Window',
                de: 'Missionszeit wählen',
                fr: 'Choisissez la durée de la mission',
                es: 'Elige el tiempo de la misión',
                it: 'Scegli la durata della missione',
                pt: 'Defina o tempo da missão',
              })}
            </h2>
            <p className="text-sm text-[#A49AB8] leading-relaxed">
              {pick(locale, {
                tr: 'Her birinize partnerinizin bilmediği özel bir romantik görev atanacak. Süre boyunca doğal akışta tamamlamaya çalışın.',
                en: 'Each partner secretly receives a covert romantic mission to accomplish subtly before the timer finishes.',
                de: 'Jeder von euch erhält heimlich eine romantische Mission, die ihr vor Ablauf der Zeit unauffällig erfüllen sollt.',
                fr: 'Chaque partenaire reçoit en secret une mission romantique à accomplir discrètement avant la fin du temps.',
                es: 'Cada pareja recibe en secreto una misión romántica para cumplir con sutileza antes de que termine el tiempo.',
                it: 'Ogni partner riceve in segreto una missione romantica da compiere con naturalezza prima dello scadere del tempo.',
                pt: 'Cada um recebe em segredo uma missão romântica para cumprir com naturalidade antes do tempo acabar.',
              })}
            </p>

            <div className="grid grid-cols-3 gap-3">
              {([15, 30, 60] as const).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setDurationMinutes(mins);
                  }}
                  className={`min-h-[54px] rounded-2xl text-sm font-mono-tabular font-medium transition-colors ${
                    durationMinutes === mins
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#1C122B] text-[#A49AB8]'
                  }`}
                >
                  {mins}{' '}
                  {pick(locale, {
                    tr: 'dk',
                    en: 'min',
                    de: 'Min.',
                    fr: 'min',
                    es: 'min',
                    it: 'min',
                    pt: 'min',
                  })}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={assignMissions}
              className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
            >
              {pick(locale, {
                tr: `${state.profile.partnerA} Görevini Görsün`,
                en: `Show ${state.profile.partnerA}’s Mission`,
                de: `Mission für ${state.profile.partnerA} zeigen`,
                fr: `Voir la mission de ${state.profile.partnerA}`,
                es: `Ver la misión de ${state.profile.partnerA}`,
                it: `Mostra la missione di ${state.profile.partnerA}`,
                pt: `Ver a missão de ${state.profile.partnerA}`,
              })}
            </button>
          </motion.div>
        )}

        {(phase === 'view-a' || phase === 'view-b') && (
          <motion.div
            key={phase}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#A855F7]/40 p-8 text-center veloura-rim space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs text-[#C4B5FD]">
              <Lock className="w-4 h-4" />
              <span>
                {phase === 'view-a' ? state.profile.partnerA : state.profile.partnerB}
              </span>
            </div>
            <p className="font-display text-3xl text-[#F8F5FF] leading-snug">
              {phase === 'view-a' ? lt(missionA, locale) : lt(missionB, locale)}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playCardFlip();
                haptics.medium();
                if (phase === 'view-a') {
                  setPhase('handoff-b');
                } else {
                  setPhase('active');
                }
              }}
              className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium"
            >
              {t(locale, 'missionAccept')}
            </button>
          </motion.div>
        )}

        {phase === 'handoff-b' && (
          <PrivacyHandoff
            nextPartnerName={state.profile.partnerB}
            locale={locale}
            description={pick(locale, {
              tr: `${state.profile.partnerA} gizli görevini gördü. Şimdi kendi görevini gizlice öğren.`,
              en: `${state.profile.partnerA} memorized their mission. Now privately view yours.`,
              de: `${state.profile.partnerA} hat sich die Mission gemerkt. Sieh dir jetzt heimlich deine an.`,
              fr: `${state.profile.partnerA} a mémorisé sa mission. Découvre la tienne en privé.`,
              es: `${state.profile.partnerA} memorizó su misión. Ahora mira la tuya en secreto.`,
              it: `${state.profile.partnerA} ha memorizzato la sua missione. Ora scopri la tua in privato.`,
              pt: `${state.profile.partnerA} memorizou a missão. Agora veja a sua em segredo.`,
            })}
            onContinue={() => setPhase('view-b')}
          />
        )}

        {phase === 'active' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-[2rem] bg-[#120B20] border border-[#8B5CF6]/35 p-8 text-center space-y-6 veloura-rim"
          >
            <Clock className="w-8 h-8 text-[#C4B5FD] mx-auto" />
            <h2 className="font-display text-3xl font-semibold text-[#F8F5FF]">
              {t(locale, 'missionActiveTitle')}
            </h2>
            <p className="font-mono-tabular text-5xl sm:text-6xl font-semibold text-[#C4B5FD]">
              {fmt(secondsLeft)}
            </p>
            <p className="text-sm text-[#A49AB8] max-w-md mx-auto">
              {t(locale, 'missionActiveDesc')}
            </p>

            {/* Discreet private peek buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPeeking(peeking === 'A' ? null : 'A')}
                className="min-h-[44px] px-3 rounded-xl bg-[#1C122B] text-xs text-[#C4B5FD] inline-flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="truncate">{state.profile.partnerA}</span>
              </button>
              <button
                type="button"
                onClick={() => setPeeking(peeking === 'B' ? null : 'B')}
                className="min-h-[44px] px-3 rounded-xl bg-[#1C122B] text-xs text-[#C4B5FD] inline-flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="truncate">{state.profile.partnerB}</span>
              </button>
            </div>

            {peeking && (
              <div className="p-4 rounded-2xl bg-[#08060D] border border-[#8B5CF6]/30 text-sm text-[#F8F5FF]">
                <p className="text-xs text-[#C4B5FD] mb-1">
                  {peeking === 'A' ? state.profile.partnerA : state.profile.partnerB}
                </p>
                <p>{peeking === 'A' ? lt(missionA, locale) : lt(missionB, locale)}</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                soundEngine.playMatchChord();
                haptics.match();
                setPeeking(null);
                setPhase('reveal');
                onComplete();
              }}
              className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium"
            >
              {t(locale, 'missionRevealNow')}
            </button>
          </motion.div>
        )}

        {phase === 'reveal' && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <h2 className="font-display text-4xl font-semibold text-center text-[#F8F5FF]">
              {t(locale, 'missionRevealedTitle')}
            </h2>

            {[
              { name: state.profile.partnerA, mission: missionA, done: doneA, toggle: () => setDoneA((v) => !v) },
              { name: state.profile.partnerB, mission: missionB, done: doneB, toggle: () => setDoneB((v) => !v) },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#1C122B] border border-[#8B5CF6]/40 space-y-3"
              >
                <p className="text-xs text-[#C4B5FD]">{item.name}</p>
                <p className="font-display text-2xl text-[#F8F5FF]">{lt(item.mission, locale)}</p>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    item.toggle();
                  }}
                  className={`min-h-[42px] px-4 rounded-xl text-xs font-medium inline-flex items-center gap-2 transition-colors ${
                    item.done
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#120B20] text-[#A49AB8] border border-[#C4B5FD]/15'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {item.done
                      ? t(locale, 'done')
                      : pick(locale, {
                          tr: 'Başarıyla Tamamladı',
                          en: 'Completed Successfully',
                          de: 'Erfolgreich erfüllt',
                          fr: 'Accompli avec succès',
                          es: 'Completado con éxito',
                          it: 'Completata con successo',
                          pt: 'Concluída com sucesso',
                        })}
                  </span>
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium"
            >
              {t(locale, 'playAgain')}
            </button>
          </motion.div>
        )}
      </div>
    </GameShell>
  );
};
