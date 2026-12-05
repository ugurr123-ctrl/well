import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, CheckCircle2, Moon } from 'lucide-react';
import { SEVEN_NIGHTS_PROGRAM } from '../../../data/contentBank';
import { lt, pick, t } from '../../../i18n/translations';
import type { SevenNightProgress, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { AmethystParticles } from '../../ui/AmethystParticles';
import { GameShell } from './GameShell';

interface SevenNightsGameProps {
  state: VelouraState;
  onExit: () => void;
  onUpdateProgress: (next: SevenNightProgress) => void;
}

export const SevenNightsGame: React.FC<SevenNightsGameProps> = ({
  state,
  onExit,
  onUpdateProgress,
}) => {
  const locale = state.settings.language;
  const progress = state.sevenNights;
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    const nextUnfinished = SEVEN_NIGHTS_PROGRAM.find(
      (d) => !progress.completedDays.includes(d.day)
    );
    return nextUnfinished ? nextUnfinished.day : 1;
  });
  const [celebrate, setCelebrate] = useState(false);

  const plan = SEVEN_NIGHTS_PROGRAM.find((d) => d.day === selectedDay) ?? SEVEN_NIGHTS_PROGRAM[0];
  const isCompleted = progress.completedDays.includes(plan.day);

  const toggleDayComplete = () => {
    const exists = progress.completedDays.includes(plan.day);
    const completedDays = exists
      ? progress.completedDays.filter((d) => d !== plan.day)
      : [...progress.completedDays, plan.day].sort((a, b) => a - b);

    if (!exists) {
      soundEngine.playMatchChord();
      haptics.match();
      setCelebrate(true);
    } else {
      soundEngine.playTap();
    }

    onUpdateProgress({
      ...progress,
      completedDays,
      startedAt: progress.startedAt ?? new Date().toISOString(),
    });
  };

  const updateNote = (value: string) => {
    onUpdateProgress({
      ...progress,
      notes: { ...progress.notes, [plan.day]: value },
    });
  };

  const toggleReminder = () => {
    soundEngine.playTap();
    onUpdateProgress({
      ...progress,
      reminderEnabled: !progress.reminderEnabled,
    });
  };

  return (
    <GameShell
      title={pick(locale, {
        tr: '7 Gece',
        en: '7 Nights',
        de: '7 Nächte',
        fr: '7 Nuits',
        es: '7 Noches',
        it: '7 Notti',
        pt: '7 Noites',
      })}
      subtitle={`${progress.completedDays.length} / 7 ${t(locale, 'sevenNightsCompleted')}`}
      locale={locale}
      onExit={onExit}
    >
      <AmethystParticles
        active={celebrate}
        reducedMotion={state.settings.reducedMotion}
        onComplete={() => setCelebrate(false)}
      />

      <div className="max-w-3xl mx-auto w-full space-y-7">
        {/* 7-Day Lunar Progress Calendar */}
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {SEVEN_NIGHTS_PROGRAM.map((item) => {
            const done = progress.completedDays.includes(item.day);
            const active = selectedDay === item.day;
            return (
              <button
                key={item.day}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  setSelectedDay(item.day);
                }}
                className={`min-w-0 min-h-[64px] sm:min-h-[68px] px-0.5 rounded-xl sm:rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all ${
                  active
                    ? 'bg-[#8B5CF6] border-[#C4B5FD] text-[#F8F5FF]'
                    : done
                      ? 'bg-[#1C122B] border-[#8B5CF6]/50 text-[#C4B5FD]'
                      : 'bg-[#120B20] border-[#C4B5FD]/10 text-[#A49AB8]'
                }`}
              >
                <span className="font-mono-tabular text-xs font-semibold">0{item.day}</span>
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5 opacity-60" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Night Editorial Ritual */}
        <motion.div
          key={plan.day}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#A855F7]/30 p-6 sm:p-8 veloura-rim space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#C4B5FD] font-mono-tabular">
                {t(locale, 'sevenNightsDay')} 0{plan.day} · {lt(plan.theme, locale)}
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
                {lt(plan.title, locale)}
              </h2>
            </div>
            <button
              type="button"
              onClick={toggleDayComplete}
              className={`min-h-[46px] px-5 rounded-2xl text-sm font-medium inline-flex items-center gap-2 transition-colors ${
                isCompleted
                  ? 'bg-[#8B5CF6]/25 border border-[#A855F7] text-[#C4B5FD]'
                  : 'bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isCompleted ? t(locale, 'sevenNightsCompleted') : t(locale, 'sevenNightsMarkComplete')}
              </span>
            </button>
          </div>

          <div className="divide-y divide-[#C4B5FD]/10">
            <div className="py-4">
              <p className="text-xs text-[#C4B5FD] mb-1.5">{t(locale, 'sevenNightsActivity')}</p>
              <p className="text-sm sm:text-base text-[#F8F5FF] leading-relaxed">
                {lt(plan.activity, locale)}
              </p>
            </div>
            <div className="py-4">
              <p className="text-xs text-[#C4B5FD] mb-1.5">{t(locale, 'sevenNightsTalk')}</p>
              <p className="font-display text-2xl text-[#F8F5FF] leading-snug">
                “{lt(plan.talkTopic, locale)}”
              </p>
            </div>
            <div className="py-4">
              <p className="text-xs text-[#C4B5FD] mb-1.5">{t(locale, 'sevenNightsTask')}</p>
              <p className="text-sm sm:text-base text-[#F8F5FF] leading-relaxed">
                {lt(plan.coupleTask, locale)}
              </p>
            </div>
          </div>

          {/* Night reflection note */}
          <div>
            <label className="block text-xs text-[#A49AB8] mb-2">
              {pick(locale, {
                tr: 'Bu geceden ikinize not',
                en: 'Private note from this night',
                de: 'Private Notiz zu dieser Nacht',
                fr: 'Note privée de cette nuit',
                es: 'Nota privada de esta noche',
                it: 'Nota privata di questa notte',
                pt: 'Nota privada desta noite',
              })}
            </label>
            <textarea
              rows={2}
              value={progress.notes[plan.day] ?? ''}
              onChange={(e) => updateNote(e.target.value)}
              placeholder={pick(locale, {
                tr: 'Bu akşam hissettiğiniz bir anı yazın...',
                en: 'Write a quiet reflection from tonight...',
                de: 'Schreibe einen stillen Gedanken zu heute Abend...',
                fr: 'Écrivez une pensée douce de cette soirée...',
                es: 'Escribe un recuerdo especial de esta noche...',
                it: 'Scrivi un pensiero intimo di questa serata...',
                pt: 'Escreva uma lembrança especial desta noite...',
              })}
              className="w-full p-3.5 rounded-2xl bg-[#08060D]/70 border border-[#C4B5FD]/15 text-sm text-[#F8F5FF] placeholder:text-[#A49AB8]/50 focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>
        </motion.div>

        {/* Discreet Reminder Settings */}
        <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Bell className="w-5 h-5 text-[#C4B5FD] shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#F8F5FF]">
                {t(locale, 'sevenNightsReminder')}
              </p>
              <p className="text-xs text-[#A49AB8]">
                {pick(locale, {
                  tr: 'Bildirim metni gizlidir: “OnlyWe — Akşam ritüeliniz hazır.”',
                  en: 'Discreet preview only: “OnlyWe — Your evening ritual is ready.”',
                  de: 'Diskrete Vorschau: „OnlyWe — Euer Abendritual ist bereit.“',
                  fr: 'Aperçu discret : « OnlyWe — Votre rituel du soir est prêt. »',
                  es: 'Vista discreta: «OnlyWe — Tu ritual nocturno está listo.»',
                  it: 'Anteprima discreta: «OnlyWe — Il vostro rituale serale è pronto.»',
                  pt: 'Prévia discreta: “OnlyWe — Seu ritual noturno está pronto.”',
                })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <input
              type="time"
              value={progress.reminderTime}
              onChange={(e) =>
                onUpdateProgress({ ...progress, reminderTime: e.target.value })
              }
              className="min-h-[40px] max-w-full px-3 rounded-xl bg-[#1C122B] border border-[#C4B5FD]/15 text-xs font-mono-tabular text-[#F8F5FF]"
            />
            <button
              type="button"
              role="switch"
              aria-checked={progress.reminderEnabled}
              onClick={toggleReminder}
              className={`w-12 h-7 rounded-full transition-colors p-1 ${
                progress.reminderEnabled ? 'bg-[#8B5CF6]' : 'bg-[#1C122B]'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-[#F8F5FF] transition-transform ${
                  progress.reminderEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </GameShell>
  );
};
