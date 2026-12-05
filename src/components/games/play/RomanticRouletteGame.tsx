import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';
import { ROMANTIC_ROULETTE_PLANS, type RouletteExperience } from '../../../data/contentBank';
import { fairRandomInt } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface RomanticRouletteGameProps {
  state: VelouraState;
  onExit: () => void;
  onRoundComplete: () => void;
}

export const RomanticRouletteGame: React.FC<RomanticRouletteGameProps> = ({
  state,
  onExit,
  onRoundComplete,
}) => {
  const locale = state.settings.language;
  const [durationFilter, setDurationFilter] = useState<'all' | 15 | 30 | 60>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'home' | 'cozy' | 'playful' | 'sensual'>('all');
  const [isSelecting, setIsSelecting] = useState(false);
  const [cyclingTitle, setCyclingTitle] = useState<string | null>(null);
  const [picked, setPicked] = useState<RouletteExperience | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const lastPickedIdRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const filtered = useMemo(() => {
    const matches = ROMANTIC_ROULETTE_PLANS.filter((p) => {
      if (durationFilter !== 'all' && p.durationMinutes !== durationFilter) return false;
      if (typeFilter !== 'all' && p.activityType !== typeFilter) return false;
      return true;
    });
    return matches.length > 0 ? matches : ROMANTIC_ROULETTE_PLANS;
  }, [durationFilter, typeFilter]);

  const drawPlan = () => {
    if (isSelecting) return;
    setIsSelecting(true);
    setPicked(null);

    const candidates =
      filtered.length > 1
        ? filtered.filter((p) => p.id !== lastPickedIdRef.current)
        : filtered;
    const finalPlan = candidates[fairRandomInt(candidates.length)];
    lastPickedIdRef.current = finalPlan.id;

    let step = 0;
    const totalSteps = state.settings.reducedMotion ? 3 : 16;

    const runStep = () => {
      step++;
      const preview = filtered[step % filtered.length];
      setCyclingTitle(lt(preview.title, locale));
      soundEngine.playWheelTick(step % 4);
      haptics.tick();

      if (step < totalSteps) {
        const delay = 55 + Math.pow(step, 1.55) * 6;
        timeoutRef.current = window.setTimeout(runStep, delay);
      } else {
        timeoutRef.current = null;
        setCyclingTitle(null);
        setPicked(finalPlan);
        setIsSelecting(false);
        soundEngine.playMatchChord();
        haptics.match();
        onRoundComplete();
      }
    };

    runStep();
  };

  const typeLabels: { id: 'all' | 'home' | 'cozy' | 'playful' | 'sensual'; label: LocalizedText }[] = [
    { id: 'all', label: { tr: 'Tümü', en: 'All', de: 'Alle', fr: 'Tout', es: 'Todo', it: 'Tutti', pt: 'Tudo' } },
    { id: 'home', label: { tr: 'Evde', en: 'At Home', de: 'Zuhause', fr: 'À la maison', es: 'En casa', it: 'A casa', pt: 'Em casa' } },
    { id: 'cozy', label: { tr: 'Sakin', en: 'Cozy', de: 'Gemütlich', fr: 'Douillet', es: 'Íntimo', it: 'Accogliente', pt: 'Aconchegante' } },
    { id: 'playful', label: { tr: 'Eğlenceli', en: 'Playful', de: 'Verspielt', fr: 'Joueur', es: 'Juguetón', it: 'Giocoso', pt: 'Divertido' } },
    { id: 'sensual', label: { tr: 'Duyusal', en: 'Sensual', de: 'Sinnlich', fr: 'Sensuel', es: 'Sensual', it: 'Sensuale', pt: 'Sensual' } },
  ];

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Romantik Rulet',
        en: 'Romantic Roulette',
        de: 'Romantik-Roulette',
        fr: 'Roulette Romantique',
        es: 'Ruleta Romántica',
        it: 'Roulette Romantica',
        pt: 'Roleta Romântica',
      })}
      subtitle={pick(locale, {
        tr: 'Filtreli sürpriz deneyim seçici',
        en: 'Filtered bespoke evening selector',
        de: 'Gefilterter Abend-Erlebnis-Generator',
        fr: 'Sélecteur de soirée sur mesure',
        es: 'Selector de veladas a medida',
        it: 'Selettore di serate su misura',
        pt: 'Seletor de experiências para a noite',
      })}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full space-y-6">
        {/* Filters */}
        <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#A49AB8]">{t(locale, 'rouletteDuration')}</span>
            <div className="flex items-center gap-1.5">
              {(['all', 15, 30, 60] as const).map((d) => (
                <button
                  key={String(d)}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setDurationFilter(d);
                  }}
                  className={`min-h-[36px] px-3 rounded-xl text-xs font-mono-tabular transition-colors ${
                    durationFilter === d
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#1C122B] text-[#A49AB8]'
                  }`}
                >
                  {d === 'all'
                    ? t(locale, 'all')
                    : `${d} ${pick(locale, { tr: 'dk', en: 'm', de: 'Min', fr: 'min', es: 'min', it: 'min', pt: 'min' })}`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#C4B5FD]/10">
            <span className="text-xs text-[#A49AB8]">{t(locale, 'rouletteType')}</span>
            <div className="flex flex-wrap gap-1.5">
              {typeLabels.map((tp) => (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setTypeFilter(tp.id);
                  }}
                  className={`min-h-[36px] px-3 rounded-xl text-xs transition-colors ${
                    typeFilter === tp.id
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#1C122B] text-[#A49AB8]'
                  }`}
                >
                  {lt(tp.label, locale)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Luxury Kinetic Editorial Drum Display (non-casino) */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-full rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#A855F7]/35 p-8 sm:p-10 veloura-rim min-h-[290px] flex flex-col justify-center">
            {isSelecting ? (
              <div className="text-center space-y-4">
                <Compass className="w-10 h-10 text-[#C4B5FD] mx-auto animate-spin" />
                <motion.p
                  key={cyclingTitle}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-3xl sm:text-4xl text-[#F8F5FF]"
                >
                  {cyclingTitle}
                </motion.p>
              </div>
            ) : picked ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2 text-xs text-[#C4B5FD] font-mono-tabular">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {picked.durationMinutes}{' '}
                    {pick(locale, {
                      tr: 'dakika',
                      en: 'minutes',
                      de: 'Minuten',
                      fr: 'minutes',
                      es: 'minutos',
                      it: 'minuti',
                      pt: 'minutos',
                    })}{' '}
                    ·{' '}
                    {(() => {
                      const found = typeLabels.find((x) => x.id === picked.activityType);
                      return found ? lt(found.label, locale) : '';
                    })()}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
                  {lt(picked.title, locale)}
                </h2>
                <p className="text-sm text-[#A49AB8] leading-relaxed">
                  {lt(picked.description, locale)}
                </p>
                <ol className="space-y-2.5 pt-3 border-t border-[#C4B5FD]/10">
                  {picked.steps.map((s, idx) => (
                    <li key={idx} className="text-sm text-[#F8F5FF] flex items-start gap-3">
                      <span className="font-mono-tabular text-xs text-[#C4B5FD] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{lt(s, locale)}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            ) : (
              <div className="text-center space-y-3">
                <Compass className="w-10 h-10 text-[#8B5CF6] mx-auto" />
                <h2 className="font-display text-3xl text-[#F8F5FF]">
                  {pick(locale, {
                    tr: 'Bu Gecenin Sürprizini Çek',
                    en: 'Draw Tonight’s Surprise',
                    de: 'Ziehe die Überraschung des Abends',
                    fr: 'Tirez la surprise de ce soir',
                    es: 'Saca la sorpresa de esta noche',
                    it: 'Estrai la sorpresa di stasera',
                    pt: 'Sorteie a surpresa de hoje',
                  })}
                </h2>
                <p className="text-sm text-[#A49AB8] max-w-md mx-auto">
                  {pick(locale, {
                    tr: `${filtered.length} uygun romantik deneyim arasından zarif bir akşam planı belirlenir.`,
                    en: `Selects an intimate evening experience from ${filtered.length} matching rituals.`,
                    de: `Wählt aus ${filtered.length} passenden Ritualen ein sinnliches Abenderlebnis.`,
                    fr: `Choisit une expérience intime parmi ${filtered.length} rituels correspondants.`,
                    es: `Selecciona una experiencia íntima entre ${filtered.length} rituales disponibles.`,
                    it: `Seleziona un'esperienza intima tra ${filtered.length} rituali disponibili.`,
                    pt: `Seleciona uma experiência íntima entre ${filtered.length} rituais compatíveis.`,
                  })}
                </p>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          disabled={isSelecting}
          onClick={drawPlan}
          className="w-full min-h-[52px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-50 text-[#F8F5FF] text-sm font-medium transition-colors"
        >
          {t(locale, 'rouletteSpin')}
        </button>
      </div>
    </GameShell>
  );
};
