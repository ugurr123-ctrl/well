import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Dices, Smartphone } from 'lucide-react';
import { PASSION_DICE_DATA } from '../../../data/contentBank';
import { fairRandomInt } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface PassionDiceGameProps {
  state: VelouraState;
  onExit: () => void;
  onRollComplete: () => void;
}

const CUBE_ROTATIONS = [
  { x: 0, y: 0 },
  { x: 0, y: -90 },
  { x: 0, y: -180 },
  { x: 0, y: 90 },
  { x: -90, y: 0 },
  { x: 90, y: 0 },
];

function buildFaceSet<T>(pool: T[], targetIndex: number, faceSlot: number): T[] {
  const faces: T[] = new Array(6);
  faces[faceSlot] = pool[targetIndex];
  const others = pool.filter((_, idx) => idx !== targetIndex);
  let cursor = 0;
  for (let i = 0; i < 6; i++) {
    if (i === faceSlot) continue;
    faces[i] = others.length > 0 ? others[cursor % others.length] : pool[targetIndex];
    cursor += 1;
  }
  return faces;
}

export const PassionDiceGame: React.FC<PassionDiceGameProps> = ({
  state,
  onExit,
  onRollComplete,
}) => {
  const locale = state.settings.language;
  const [approvedCategories, setApprovedCategories] = useState<string[]>(() =>
    PASSION_DICE_DATA.categories.map((c) => c.id)
  );
  const [rolling, setRolling] = useState(false);
  const [shakeEnabled, setShakeEnabled] = useState(false);
  const [rotA, setRotA] = useState({ x: -18, y: 24 });
  const [rotB, setRotB] = useState({ x: 16, y: -28 });
  const [resultActivity, setResultActivity] = useState<LocalizedText | null>(null);
  const [resultModifier, setResultModifier] = useState<LocalizedText | null>(null);
  const [cubeAFaces, setCubeAFaces] = useState<LocalizedText[]>(() =>
    PASSION_DICE_DATA.activities.slice(0, 6)
  );
  const [cubeBFaces, setCubeBFaces] = useState<LocalizedText[]>(() =>
    PASSION_DICE_DATA.modifiers.slice(0, 6)
  );

  const lastShakeRef = useRef(0);
  const rollTimerRef = useRef<number | null>(null);
  const usedActKeysRef = useRef<Set<string>>(new Set());
  const usedModIdxRef = useRef<Set<number>>(new Set());
  const onRollCompleteRef = useRef(onRollComplete);
  useEffect(() => {
    onRollCompleteRef.current = onRollComplete;
  }, [onRollComplete]);

  useEffect(() => {
    return () => {
      if (rollTimerRef.current !== null) {
        window.clearTimeout(rollTimerRef.current);
      }
    };
  }, []);

  const allowedActivities = useMemo(() => {
    const filtered = PASSION_DICE_DATA.activities.filter((a) =>
      approvedCategories.includes(a.category)
    );
    return filtered.length > 0 ? filtered : PASSION_DICE_DATA.activities.slice(0, 4);
  }, [approvedCategories]);

  // Keep preview faces synced with approved categories before first roll
  useEffect(() => {
    if (!resultActivity) {
      setCubeAFaces(buildFaceSet(allowedActivities, 0, 0));
    }
  }, [allowedActivities, resultActivity]);

  const roll = useCallback(() => {
    if (rolling) return;
    setRolling(true);
    soundEngine.playDiceRoll();
    haptics.dice();

    // Pick an unseen activity so rolls don't repeat back-to-back
    let candidateActIdxs = allowedActivities
      .map((_, i) => i)
      .filter((i) => !usedActKeysRef.current.has(allowedActivities[i].tr));

    if (candidateActIdxs.length === 0) {
      usedActKeysRef.current.clear();
      candidateActIdxs = allowedActivities.map((_, i) => i);
      if (candidateActIdxs.length > 1 && resultActivity) {
        candidateActIdxs = candidateActIdxs.filter(
          (i) => allowedActivities[i].tr !== resultActivity.tr
        );
      }
    }

    const actIdx = candidateActIdxs[fairRandomInt(candidateActIdxs.length)];
    const chosenAct = allowedActivities[actIdx];
    usedActKeysRef.current.add(chosenAct.tr);

    // Pick an unseen modifier so styles stay varied
    let candidateModIdxs = PASSION_DICE_DATA.modifiers
      .map((_, i) => i)
      .filter((i) => !usedModIdxRef.current.has(i));

    if (candidateModIdxs.length === 0) {
      usedModIdxRef.current.clear();
      candidateModIdxs = PASSION_DICE_DATA.modifiers.map((_, i) => i);
    }

    const modIdx = candidateModIdxs[fairRandomInt(candidateModIdxs.length)];
    const chosenMod = PASSION_DICE_DATA.modifiers[modIdx];
    usedModIdxRef.current.add(modIdx);

    // Choose which of the 6 physical cube faces lands forward, and bind the exact rolled text to it
    const faceSlotA = fairRandomInt(6);
    const faceSlotB = fairRandomInt(6);
    setCubeAFaces(buildFaceSet(allowedActivities, actIdx, faceSlotA));
    setCubeBFaces(buildFaceSet(PASSION_DICE_DATA.modifiers, modIdx, faceSlotB));

    const faceA = CUBE_ROTATIONS[faceSlotA];
    const faceB = CUBE_ROTATIONS[faceSlotB];

    const spinX1 = 360 * (2 + fairRandomInt(2));
    const spinY1 = 360 * (2 + fairRandomInt(2));
    const spinX2 = 360 * (2 + fairRandomInt(2));
    const spinY2 = 360 * (2 + fairRandomInt(2));

    setRotA((prev) => ({
      x: Math.round(prev.x / 360) * 360 + spinX1 + faceA.x,
      y: Math.round(prev.y / 360) * 360 + spinY1 + faceA.y,
    }));
    setRotB((prev) => ({
      x: Math.round(prev.x / 360) * 360 + spinX2 + faceB.x,
      y: Math.round(prev.y / 360) * 360 + spinY2 + faceB.y,
    }));

    if (rollTimerRef.current !== null) {
      window.clearTimeout(rollTimerRef.current);
    }
    rollTimerRef.current = window.setTimeout(() => {
      rollTimerRef.current = null;
      setResultActivity(chosenAct);
      setResultModifier(chosenMod);
      setRolling(false);
      soundEngine.playRevealChime();
      onRollCompleteRef.current();
    }, state.settings.reducedMotion ? 200 : 950);
  }, [allowedActivities, resultActivity, rolling, state.settings.reducedMotion]);

  // Real device shake detection when toggled on
  useEffect(() => {
    if (!shakeEnabled || typeof window === 'undefined') return;
    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const mag = Math.abs(acc.x ?? 0) + Math.abs(acc.y ?? 0) + Math.abs(acc.z ?? 0);
      const now = Date.now();
      if (mag > 28 && now - lastShakeRef.current > 1500) {
        lastShakeRef.current = now;
        roll();
      }
    };
    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [shakeEnabled, roll]);

  const toggleShake = async () => {
    soundEngine.playTap();
    if (shakeEnabled) {
      setShakeEnabled(false);
      return;
    }
    const DM = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof DM?.requestPermission === 'function') {
      try {
        const res = await DM.requestPermission();
        if (res === 'granted') setShakeEnabled(true);
      } catch {
        setShakeEnabled(false);
      }
    } else {
      setShakeEnabled(true);
    }
  };

  const toggleCategory = (id: string) => {
    soundEngine.playTap();
    setApprovedCategories((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // keep at least 1 active
        return prev.filter((c) => c !== id);
      }
      return [...prev, id];
    });
  };

  const renderCube = (rot: { x: number; y: number }, labels: string[], accent: boolean) => {
    const faceTransforms = [
      'translateZ(48px)',
      'rotateY(90deg) translateZ(48px)',
      'rotateY(180deg) translateZ(48px)',
      'rotateY(-90deg) translateZ(48px)',
      'rotateX(90deg) translateZ(48px)',
      'rotateX(-90deg) translateZ(48px)',
    ];
    return (
      <div className="perspective-1000 w-[96px] h-[96px]">
        <div
          className="w-full h-full relative preserve-3d"
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            transition: state.settings.reducedMotion
              ? 'transform 0.2s ease'
              : 'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {faceTransforms.map((tr, i) => (
            <div
              key={i}
              style={{ transform: tr }}
              className={`absolute inset-0 rounded-2xl border p-2 flex items-center justify-center text-center shadow-inner ${
                accent
                  ? 'bg-gradient-to-br from-[#3B1D63] to-[#160B29] border-[#C4B5FD]/40'
                  : 'bg-gradient-to-br from-[#231438] to-[#0E0818] border-[#8B5CF6]/45'
              }`}
            >
              <span className="text-[10px] font-medium text-[#F8F5FF] leading-tight line-clamp-3">
                {labels[i % labels.length]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const actFaceLabels = cubeAFaces.map((a) => lt(a, locale));
  const modFaceLabels = cubeBFaces.map((m) => lt(m, locale));

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Tutku Zarları',
        en: 'Passion Dice',
        de: 'Leidenschaftswürfel',
        fr: 'Dés de Passion',
        es: 'Dados de Pasión',
        it: 'Dadi della Passione',
        pt: 'Dados da Paixão',
      })}
      subtitle={`${allowedActivities.length} ${pick(locale, {
        tr: 'aktivite',
        en: 'activities',
        de: 'Aktivitäten',
        fr: 'activités',
        es: 'actividades',
        it: 'attività',
        pt: 'atividades',
      })} · ${PASSION_DICE_DATA.modifiers.length} ${pick(locale, {
        tr: 'stil',
        en: 'styles',
        de: 'Stile',
        fr: 'styles',
        es: 'estilos',
        it: 'stili',
        pt: 'estilos',
      })}`}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full space-y-6 sm:space-y-8">
        {/* Mutual Consent Category Bar */}
        <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-[#C4B5FD]">{t(locale, 'diceConsentTitle')}</p>
            <span className="text-[11px] font-mono-tabular text-[#A49AB8]">
              {allowedActivities.length} / {PASSION_DICE_DATA.activities.length}
            </span>
          </div>
          <p className="text-xs text-[#A49AB8] mt-1 mb-3">{t(locale, 'diceConsentDesc')}</p>
          <div className="flex flex-wrap gap-2">
            {PASSION_DICE_DATA.categories.map((cat) => {
              const active = approvedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                    active
                      ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                      : 'bg-[#1C122B] text-[#A49AB8] hover:text-[#F8F5FF]'
                  }`}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                  <span>{lt(cat.label, locale)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Dual Dice Arena */}
        <div
          onClick={roll}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && roll()}
          className="relative cursor-pointer w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#211237]/90 via-[#150B25] to-[#0D0718] border border-[#A855F7]/35 py-11 px-4 sm:px-6 flex flex-col items-center justify-center veloura-rim"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-40 rounded-full bg-[#A855F7]/20 blur-3xl"
          />
          <div className="relative z-10 flex items-center justify-center gap-8 sm:gap-14">
            <div className="flex flex-col items-center gap-4">
              {renderCube(rotA, actFaceLabels, false)}
              <span className="text-[11px] text-[#A49AB8]">{t(locale, 'diceActivity')}</span>
            </div>
            <div className="flex flex-col items-center gap-4">
              {renderCube(rotB, modFaceLabels, true)}
              <span className="text-[11px] text-[#A49AB8]">{t(locale, 'diceStyle')}</span>
            </div>
          </div>

          {resultActivity && resultModifier && !rolling && (
            <motion.div
              key={`${resultActivity.tr}-${resultModifier.tr}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center max-w-md"
            >
              <p className="font-display text-2xl sm:text-4xl font-semibold text-[#F8F5FF] leading-snug">
                {lt(resultActivity, locale)}
              </p>
              <p className="mt-2 text-sm text-[#C4B5FD]">{lt(resultModifier, locale)}</p>
            </motion.div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={rolling}
            onClick={roll}
            className="flex-1 min-h-[52px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-50 text-[#F8F5FF] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Dices className="w-4 h-4" />
            <span>{t(locale, 'rollDice')}</span>
          </button>
          <button
            type="button"
            onClick={toggleShake}
            className={`min-h-[52px] px-5 rounded-2xl border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
              shakeEnabled
                ? 'bg-[#8B5CF6]/20 border-[#A855F7] text-[#C4B5FD]'
                : 'bg-[#120B20] border-[#C4B5FD]/15 text-[#A49AB8] hover:text-[#F8F5FF]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{shakeEnabled ? t(locale, 'shakeActive') : t(locale, 'shakeToRoll')}</span>
          </button>
        </div>
      </div>
    </GameShell>
  );
};
