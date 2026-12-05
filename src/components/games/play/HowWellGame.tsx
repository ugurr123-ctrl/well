import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { HOW_WELL_QUESTIONS } from '../../../data/contentBank';
import { fairShuffle } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { AmethystParticles } from '../../ui/AmethystParticles';
import { GameShell, PrivacyHandoff } from './GameShell';

interface HowWellGameProps {
  state: VelouraState;
  onExit: () => void;
  onComplete: (rounds: number) => void;
}

type Phase = 'answer' | 'handoff' | 'guess' | 'round-feedback' | 'summary';

interface RoundRecord {
  question: LocalizedText;
  subjectName: string;
  guesserName: string;
  actualChoice: LocalizedText;
  guessedChoice: LocalizedText;
  correct: boolean;
}

export const HowWellGame: React.FC<HowWellGameProps> = ({ state, onExit, onComplete }) => {
  const locale = state.settings.language;
  const [questions, setQuestions] = useState(() => fairShuffle(HOW_WELL_QUESTIONS));
  const totalRounds = questions.length;

  const [roundIdx, setRoundIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>('answer');
  const [secretChoiceIdx, setSecretChoiceIdx] = useState<number | null>(null);
  const [guessChoiceIdx, setGuessChoiceIdx] = useState<number | null>(null);
  const [records, setRecords] = useState<RoundRecord[]>([]);
  const [celebrate, setCelebrate] = useState(false);

  const q = questions[roundIdx];
  const isASubject = roundIdx % 2 === 0;
  const subjectName = isASubject ? state.profile.partnerA : state.profile.partnerB;
  const guesserName = isASubject ? state.profile.partnerB : state.profile.partnerA;

  const pickSecret = (idx: number) => {
    soundEngine.playTap();
    haptics.light();
    setSecretChoiceIdx(idx);
    setPhase('handoff');
  };

  const pickGuess = (idx: number) => {
    if (secretChoiceIdx === null) return;
    setGuessChoiceIdx(idx);
    const correct = idx === secretChoiceIdx;
    if (correct) {
      soundEngine.playMatchChord();
      haptics.match();
    } else {
      soundEngine.playRevealChime();
      haptics.light();
    }

    const rec: RoundRecord = {
      question: q.question,
      subjectName,
      guesserName,
      actualChoice: q.choices[secretChoiceIdx],
      guessedChoice: q.choices[idx],
      correct,
    };
    setRecords((prev) => [...prev, rec]);
    setPhase('round-feedback');
  };

  const nextRound = () => {
    soundEngine.playTap();
    if (roundIdx + 1 < totalRounds) {
      setRoundIdx((v) => v + 1);
      setSecretChoiceIdx(null);
      setGuessChoiceIdx(null);
      setPhase('answer');
    } else {
      onComplete(totalRounds);
      setCelebrate(true);
      soundEngine.playMatchChord();
      setPhase('summary');
    }
  };

  const restart = () => {
    setQuestions(fairShuffle(HOW_WELL_QUESTIONS));
    setRoundIdx(0);
    setSecretChoiceIdx(null);
    setGuessChoiceIdx(null);
    setRecords([]);
    setPhase('answer');
  };

  const correctCount = records.filter((r) => r.correct).length;
  const scorePct = Math.round((correctCount / Math.max(1, records.length)) * 100);

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Beni Ne Kadar Tanıyorsun?',
        en: 'How Well Do You Know Me?',
        de: 'Wie gut kennst du mich?',
        fr: 'Me connais-tu vraiment ?',
        es: '¿Cuánto me conoces?',
        it: 'Quanto mi conosci?',
        pt: 'O quanto você me conhece?',
      })}
      subtitle={phase === 'summary' ? t(locale, 'howWellScoreTitle') : `${t(locale, 'round')} ${roundIdx + 1}/${totalRounds}`}
      locale={locale}
      onExit={onExit}
    >
      <AmethystParticles
        active={celebrate}
        reducedMotion={state.settings.reducedMotion}
        onComplete={() => setCelebrate(false)}
      />

      {phase === 'answer' && (
        <motion.div
          key={`ans-${roundIdx}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto w-full flex-1 flex flex-col justify-center"
        >
          <p className="text-xs text-[#C4B5FD]">
            {subjectName} · {t(locale, 'howWellAnswerPrompt')}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF] leading-snug">
            {lt(q.question, locale)}
          </h2>
          <div className="mt-7 space-y-3">
            {q.choices.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => pickSecret(idx)}
                className="w-full text-left p-5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 hover:border-[#8B5CF6] hover:bg-[#1C122B] text-sm sm:text-base text-[#F8F5FF] transition-colors"
              >
                {lt(ch, locale)}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {phase === 'handoff' && (
        <PrivacyHandoff
          nextPartnerName={guesserName}
          locale={locale}
          description={pick(locale, {
            tr: `${subjectName} cevabını gizlice seçti. Bakalım tahmin edebilecek misin?`,
            en: `${subjectName} locked in their answer. Ready to predict it?`,
            de: `${subjectName} hat heimlich geantwortet. Kannst du es erraten?`,
            fr: `${subjectName} a choisi sa réponse en secret. Prêt à deviner ?`,
            es: `${subjectName} eligió su respuesta en secreto. ¿Podrás adivinarla?`,
            it: `${subjectName} ha scelto in segreto. Riesci a indovinare?`,
            pt: `${subjectName} escolheu a resposta em segredo. Consegue adivinhar?`,
          })}
          onContinue={() => setPhase('guess')}
        />
      )}

      {phase === 'guess' && (
        <motion.div
          key={`guess-${roundIdx}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl mx-auto w-full flex-1 flex flex-col justify-center"
        >
          <p className="text-xs text-[#C4B5FD]">
            {guesserName} · {t(locale, 'howWellGuessPrompt')}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF] leading-snug">
            {lt(q.question, locale)}
          </h2>
          <div className="mt-7 space-y-3">
            {q.choices.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => pickGuess(idx)}
                className="w-full text-left p-5 rounded-2xl bg-[#1C122B] border border-[#8B5CF6]/35 hover:border-[#A855F7] text-sm sm:text-base text-[#F8F5FF] transition-colors"
              >
                {lt(ch, locale)}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {phase === 'round-feedback' && secretChoiceIdx !== null && guessChoiceIdx !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl mx-auto w-full flex-1 flex flex-col items-center justify-center text-center"
        >
          {secretChoiceIdx === guessChoiceIdx ? (
            <CheckCircle2 className="w-12 h-12 text-[#C4B5FD] mb-4" />
          ) : (
            <XCircle className="w-12 h-12 text-[#A49AB8] mb-4" />
          )}
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
            {secretChoiceIdx === guessChoiceIdx
              ? pick(locale, {
                  tr: 'Tam İsabet!',
                  en: 'Spot On!',
                  de: 'Volltreffer!',
                  fr: 'Dans le mille !',
                  es: '¡Exacto!',
                  it: 'Centro perfetto!',
                  pt: 'Na mosca!',
                })
              : pick(locale, {
                  tr: 'Yeni Bir Detay Keşfettin',
                  en: 'A Fresh Discovery',
                  de: 'Eine neue Entdeckung',
                  fr: 'Une nouvelle découverte',
                  es: 'Un nuevo descubrimiento',
                  it: 'Una nuova scoperta',
                  pt: 'Uma nova descoberta',
                })}
          </h2>
          <div className="mt-6 w-full rounded-3xl bg-[#120B20] border border-[#C4B5FD]/15 p-6 text-left space-y-3">
            <div>
              <p className="text-xs text-[#C4B5FD]">
                {subjectName} (
                {pick(locale, {
                  tr: 'Gerçek Cevap',
                  en: 'Real Answer',
                  de: 'Echte Antwort',
                  fr: 'Vraie réponse',
                  es: 'Respuesta real',
                  it: 'Risposta vera',
                  pt: 'Resposta real',
                })}
                )
              </p>
              <p className="text-base text-[#F8F5FF] mt-1">{lt(q.choices[secretChoiceIdx], locale)}</p>
            </div>
            {secretChoiceIdx !== guessChoiceIdx && (
              <div className="pt-3 border-t border-[#C4B5FD]/10">
                <p className="text-xs text-[#A49AB8]">
                  {guesserName} (
                  {pick(locale, {
                    tr: 'Tahmin',
                    en: 'Guessed',
                    de: 'Getippt',
                    fr: 'Devinettes',
                    es: 'Suposición',
                    it: 'Indovinato',
                    pt: 'Palpite',
                  })}
                  )
                </p>
                <p className="text-sm text-[#A49AB8] mt-1">{lt(q.choices[guessChoiceIdx], locale)}</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={nextRound}
            className="mt-8 w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
          >
            {roundIdx + 1 < totalRounds ? t(locale, 'next') : t(locale, 'howWellScoreTitle')}
          </button>
        </motion.div>
      )}

      {phase === 'summary' && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto w-full space-y-6"
        >
          <div className="rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#A855F7]/40 p-8 text-center veloura-rim">
            <Sparkles className="w-8 h-8 text-[#C4B5FD] mx-auto mb-3" />
            <p className="text-xs text-[#C4B5FD]">{t(locale, 'howWellScoreTitle')}</p>
            <p className="mt-2 font-mono-tabular text-6xl font-semibold text-[#F8F5FF]">
              {locale === 'tr' ? `%${scorePct}` : `${scorePct}%`}
            </p>
            <p className="mt-2 text-sm text-[#A49AB8] font-mono-tabular">
              {correctCount} / {records.length} {t(locale, 'howWellCorrect')}
            </p>
            <p className="mt-4 text-xs text-[#A49AB8]/85 max-w-md mx-auto">
              {t(locale, 'howWellDisclaimer')}
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl font-semibold text-[#F8F5FF] mb-3">
              {t(locale, 'howWellDiscoveries')}
            </h3>
            <div className="space-y-3">
              {records.map((r, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/10"
                >
                  <p className="text-xs text-[#A49AB8]">
                    {r.subjectName} ·{' '}
                    {r.correct
                      ? pick(locale, {
                          tr: 'Doğru bilindi',
                          en: 'Guessed correctly',
                          de: 'Richtig erraten',
                          fr: 'Bien deviné',
                          es: 'Acertado',
                          it: 'Indovinato',
                          pt: 'Acertou',
                        })
                      : pick(locale, {
                          tr: 'Yeni keşif',
                          en: 'New insight',
                          de: 'Neue Erkenntnis',
                          fr: 'Nouvelle découverte',
                          es: 'Nuevo hallazgo',
                          it: 'Nuova scoperta',
                          pt: 'Nova descoberta',
                        })}
                  </p>
                  <p className="text-sm font-medium text-[#F8F5FF] mt-1">{lt(r.question, locale)}</p>
                  <p className="text-xs text-[#C4B5FD] mt-1">→ {lt(r.actualChoice, locale)}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={restart}
            className="w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium"
          >
            {t(locale, 'playAgain')}
          </button>
        </motion.div>
      )}
    </GameShell>
  );
};
