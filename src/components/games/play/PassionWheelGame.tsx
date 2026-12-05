import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, RotateCw, SkipForward, Sparkles } from 'lucide-react';
import { WHEEL_PROMPTS } from '../../../data/contentBank';
import { fairRandomInt } from '../../../data/contentEngine';
import { lt, pick, t } from '../../../i18n/translations';
import type { LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { GameShell } from './GameShell';

interface PassionWheelGameProps {
  state: VelouraState;
  onExit: () => void;
  onRoundComplete: () => void;
}

const SEGMENTS: {
  key: keyof typeof WHEEL_PROMPTS;
  label: LocalizedText;
  gradStart: string;
  gradEnd: string;
  accent: string;
}[] = [
  {
    key: 'romance',
    label: { tr: 'Romantik', en: 'Romantic', de: 'Romantik', fr: 'Romance', es: 'Romance', it: 'Romantico', pt: 'Romântico' },
    gradStart: '#4C1D95',
    gradEnd: '#1A0B30',
    accent: '#E9D5FF',
  },
  {
    key: 'flirt',
    label: { tr: 'Flört', en: 'Flirt', de: 'Flirt', fr: 'Flirt', es: 'Coqueteo', it: 'Flirt', pt: 'Flerte' },
    gradStart: '#2A1247',
    gradEnd: '#10071D',
    accent: '#D8B4FE',
  },
  {
    key: 'surprise',
    label: { tr: 'Sürpriz', en: 'Surprise', de: 'Überrasch.', fr: 'Surprise', es: 'Sorpresa', it: 'Sorpresa', pt: 'Surpresa' },
    gradStart: '#6B21A8',
    gradEnd: '#240C3D',
    accent: '#F5D0FE',
  },
  {
    key: 'confession',
    label: { tr: 'İtiraf', en: 'Confess', de: 'Beichte', fr: 'Aveu', es: 'Confiesa', it: 'Confessa', pt: 'Confissão' },
    gradStart: '#22103B',
    gradEnd: '#0D0617',
    accent: '#C4B5FD',
  },
  {
    key: 'closeness',
    label: { tr: 'Yakınlaşma', en: 'Closeness', de: 'Nähe', fr: 'Proximité', es: 'Cercanía', it: 'Vicinanza', pt: 'Carinho' },
    gradStart: '#7E22CE',
    gradEnd: '#2B0D48',
    accent: '#F5D0FE',
  },
  {
    key: 'dare',
    label: { tr: 'Cesaret', en: 'Dare', de: 'Mut', fr: 'Action', es: 'Reto', it: 'Obbligo', pt: 'Desafio' },
    gradStart: '#3B1563',
    gradEnd: '#140824',
    accent: '#E879F9',
  },
  {
    key: 'partnerChoice',
    label: { tr: 'Partnerin', en: 'Partner', de: 'Partner', fr: 'Partenaire', es: 'Pareja', it: 'Partner', pt: 'Parceiro' },
    gradStart: '#581C87',
    gradEnd: '#1C0A33',
    accent: '#E9D5FF',
  },
];

export const PassionWheelGame: React.FC<PassionWheelGameProps> = ({
  state,
  onExit,
  onRoundComplete,
}) => {
  const uid = useId().replace(/:/g, '');
  const locale = state.settings.language;
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [pointerKick, setPointerKick] = useState(false);
  const [turnIndex, setTurnIndex] = useState(0);
  const [activeSegIdx, setActiveSegIdx] = useState<number | null>(null);
  const [result, setResult] = useState<{
    id: string;
    categoryLabel: LocalizedText;
    prompt: LocalizedText;
  } | null>(null);

  const rafRef = useRef<number>(0);
  const kickTimerRef = useRef<number | null>(null);
  const rotRef = useRef<number>(0);
  const lastSegRef = useRef<number>(-1);
  const usedPromptsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (kickTimerRef.current !== null) {
        window.clearTimeout(kickTimerRef.current);
      }
    };
  }, []);

  const segAngle = 360 / SEGMENTS.length;

  const pickFreshPrompt = (segKey: keyof typeof WHEEL_PROMPTS): { id: string; prompt: LocalizedText } => {
    const list = WHEEL_PROMPTS[segKey];
    const availableIndices: number[] = [];
    for (let i = 0; i < list.length; i++) {
      if (!usedPromptsRef.current.has(`${segKey}:${i}`)) {
        availableIndices.push(i);
      }
    }

    if (availableIndices.length === 0) {
      for (let i = 0; i < list.length; i++) {
        usedPromptsRef.current.delete(`${segKey}:${i}`);
        availableIndices.push(i);
      }
    }

    const chosenIdx = availableIndices[fairRandomInt(availableIndices.length)];
    const key = `${segKey}:${chosenIdx}`;
    usedPromptsRef.current.add(key);
    return { id: `${key}-${Date.now()}`, prompt: list[chosenIdx] };
  };

  const triggerPointerKick = () => {
    setPointerKick(true);
    if (kickTimerRef.current !== null) {
      window.clearTimeout(kickTimerRef.current);
    }
    kickTimerRef.current = window.setTimeout(() => setPointerKick(false), 75);
  };

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);
    setActiveSegIdx(null);

    let targetIndex = fairRandomInt(SEGMENTS.length);
    if (targetIndex === lastSegRef.current && SEGMENTS.length > 1) {
      targetIndex = (targetIndex + 1 + fairRandomInt(SEGMENTS.length - 1)) % SEGMENTS.length;
    }
    lastSegRef.current = targetIndex;

    const extraSpins = 5 + fairRandomInt(3);
    const segmentCenter = targetIndex * segAngle + segAngle / 2;
    const jitter = (Math.random() - 0.5) * (segAngle * 0.42);
    const desiredMod = (360 - (segmentCenter + jitter) + 360) % 360;
    const currentMod = ((rotRef.current % 360) + 360) % 360;
    const delta = extraSpins * 360 + ((desiredMod - currentMod + 360) % 360);

    const startRot = rotRef.current;
    const startTime = performance.now();
    const duration = state.settings.reducedMotion ? 450 : 3900;
    let lastPeg = Math.floor(startRot / segAngle);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - p, 4.35);
      const current = startRot + delta * eased;
      rotRef.current = current;
      setRotation(current);

      const peg = Math.floor(current / segAngle);
      if (peg !== lastPeg) {
        lastPeg = peg;
        soundEngine.playWheelTick(peg % 3);
        haptics.tick();
        if (!state.settings.reducedMotion) {
          triggerPointerKick();
        }
      }

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setIsSpinning(false);
        setActiveSegIdx(targetIndex);
        const seg = SEGMENTS[targetIndex];
        const { id, prompt } = pickFreshPrompt(seg.key);
        setResult({
          id,
          categoryLabel:
            seg.key === 'partnerChoice'
              ? {
                  tr: 'Partnerin Seçsin',
                  en: 'Partner Chooses',
                  de: 'Partner wählt',
                  fr: 'Au choix du partenaire',
                  es: 'Elige tu pareja',
                  it: 'Sceglie il partner',
                  pt: 'Parceiro escolhe',
                }
              : seg.label,
          prompt,
        });
        soundEngine.playMatchChord();
        haptics.reveal();
        onRoundComplete();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const activePartner = turnIndex % 2 === 0 ? state.profile.partnerA : state.profile.partnerB;

  const describeSector = (index: number, radius: number) => {
    const startDeg = index * segAngle - 90;
    const endDeg = (index + 1) * segAngle - 90;
    const startRad = (startDeg * Math.PI) / 180;
    const endRad = (endDeg * Math.PI) / 180;
    const x1 = 170 + radius * Math.cos(startRad);
    const y1 = 170 + radius * Math.sin(startRad);
    const x2 = 170 + radius * Math.cos(endRad);
    const y2 = 170 + radius * Math.sin(endRad);
    return `M 170 170 L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
  };

  const rimRivets = Array.from({ length: 14 }, (_, idx) => {
    const deg = idx * (360 / 14) - 90;
    const rad = (deg * Math.PI) / 180;
    return {
      cx: 170 + 160 * Math.cos(rad),
      cy: 170 + 160 * Math.sin(rad),
      major: idx % 2 === 0,
    };
  });

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Tutku Çarkı',
        en: 'Wheel of Passion',
        de: 'Rad der Leidenschaft',
        fr: 'Roue de la Passion',
        es: 'Ruleta de la Pasión',
        it: 'Ruota della Passione',
        pt: 'Roda da Paixão',
      })}
      subtitle={`${t(locale, 'turnOf')} ${activePartner}`}
      locale={locale}
      onExit={onExit}
    >
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-w-0">
        {/* Luxury Faceted Obsidian-Amethyst Wheel Stage */}
        <div className="lg:col-span-7 flex flex-col items-center min-w-0">
          <div className="relative w-[min(86vw,346px)] h-[min(86vw,346px)] flex items-center justify-center">
            {/* Ambient Passion Aura Behind Wheel */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-4 rounded-full blur-3xl transition-all duration-500 ${
                isSpinning
                  ? 'bg-[#C026D3]/38 scale-105 opacity-100'
                  : result
                    ? 'bg-[#A855F7]/30 scale-100 opacity-95'
                    : 'bg-[#8B5CF6]/20 scale-95 opacity-80'
              }`}
            />

            {/* Sculpted Faceted Amethyst Crystal Pointer at 12 o'clock */}
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30 pointer-events-none origin-top transition-transform duration-75"
              style={{
                transform: `translateX(-50%) rotate(${pointerKick ? '-14deg' : '0deg'})`,
              }}
            >
              <svg
                width="34"
                height="40"
                viewBox="0 0 34 40"
                fill="none"
                className="drop-shadow-[0_4px_12px_rgba(232,121,249,0.9)]"
              >
                <defs>
                  <linearGradient id={`${uid}-ptr`} x1="17" y1="2" x2="17" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#E9D5FF" />
                    <stop offset="100%" stopColor="#A855F7" />
                  </linearGradient>
                </defs>
                <path
                  d="M17 37L4.5 9.5C3.5 7 5.3 4 8 4H26C28.7 4 30.5 7 29.5 9.5L17 37Z"
                  fill={`url(#${uid}-ptr)`}
                  stroke="#08060D"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M17 32L10 9H24L17 32Z" fill="#FFFFFF" fillOpacity="0.26" />
                <circle cx="17" cy="11" r="2.4" fill="#08060D" />
              </svg>
            </div>

            {/* Outer Metallic Obsidian Bezel Frame */}
            <div className="relative w-full h-full rounded-full p-2.5 bg-gradient-to-b from-[#2A1447] via-[#120A22] to-[#080510] border border-[#E9D5FF]/30 shadow-[0_24px_60px_-16px_rgba(168,85,247,0.6),inset_0_2px_10px_rgba(243,232,255,0.22)]">
              {/* Rotating Wheel SVG */}
              <div
                className="w-full h-full rounded-full"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  willChange: 'transform',
                }}
              >
                <svg viewBox="0 0 340 340" className="w-full h-full">
                  <defs>
                    {SEGMENTS.map((seg) => (
                      <radialGradient
                        key={seg.key}
                        id={`${uid}-seg-${seg.key}`}
                        cx="50%"
                        cy="50%"
                        r="68%"
                      >
                        <stop offset="0%" stopColor={seg.gradStart} />
                        <stop offset="100%" stopColor={seg.gradEnd} />
                      </radialGradient>
                    ))}
                    <radialGradient id={`${uid}-hub`} cx="35%" cy="30%" r="72%">
                      <stop offset="0%" stopColor="#FDF4FF" />
                      <stop offset="28%" stopColor="#C084FC" />
                      <stop offset="70%" stopColor="#6D28D9" />
                      <stop offset="100%" stopColor="#1E1036" />
                    </radialGradient>
                  </defs>

                  {/* Outer bezel ring & jewel rivets */}
                  <circle cx="170" cy="170" r="166" fill="#0B0615" stroke="#C4B5FD" strokeOpacity="0.32" strokeWidth="1.5" />

                  {/* 7 Jewel-Cut Slices */}
                  {SEGMENTS.map((seg, i) => {
                    const midAngle = i * segAngle + segAngle / 2 - 90;
                    const rad = (midAngle * Math.PI) / 180;
                    const tx = 170 + 104 * Math.cos(rad);
                    const ty = 170 + 104 * Math.sin(rad);
                    const starX = 170 + 137 * Math.cos(rad);
                    const starY = 170 + 137 * Math.sin(rad);
                    const isHit = activeSegIdx === i && !isSpinning;
                    return (
                      <g key={seg.key}>
                        <path
                          d={describeSector(i, 152)}
                          fill={`url(#${uid}-seg-${seg.key})`}
                          stroke={isHit ? '#F5D0FE' : '#C4B5FD'}
                          strokeOpacity={isHit ? '0.95' : '0.32'}
                          strokeWidth={isHit ? '2.2' : '1.1'}
                        />
                        {/* Delicate micro-star marker near slice outer arc */}
                        <circle
                          cx={starX}
                          cy={starY}
                          r={isHit ? 2.6 : 1.7}
                          fill={isHit ? '#FFFFFF' : seg.accent}
                          fillOpacity={isHit ? '1' : '0.75'}
                        />
                        <text
                          x={tx}
                          y={ty}
                          fill={isHit ? '#FFFFFF' : '#F8F5FF'}
                          fontSize="11"
                          fontWeight="600"
                          letterSpacing="0.02em"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${midAngle + 90} ${tx} ${ty})`}
                        >
                          {lt(seg.label, locale)}
                        </text>
                      </g>
                    );
                  })}

                  {/* Fine inner hairline accent ring */}
                  <circle cx="170" cy="170" r="152" fill="none" stroke="#E9D5FF" strokeOpacity="0.45" strokeWidth="1.5" />
                  <circle cx="170" cy="170" r="56" fill="none" stroke="#C4B5FD" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" />

                  {/* 14 Glowing Perimeter Jewel Studs */}
                  {rimRivets.map((riv, idx) => (
                    <circle
                      key={idx}
                      cx={riv.cx}
                      cy={riv.cy}
                      r={riv.major ? 2.6 : 1.7}
                      fill={riv.major ? '#F5D0FE' : '#C4B5FD'}
                      fillOpacity={riv.major ? '0.95' : '0.6'}
                    />
                  ))}
                </svg>
              </div>

              {/* Stationary Center Faceted Crystal Spin Button */}
              <button
                type="button"
                disabled={isSpinning}
                onClick={spin}
                aria-label={t(locale, 'spinWheel')}
                className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[74px] h-[74px] rounded-full border-2 border-[#F5D0FE]/80 flex flex-col items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 disabled:cursor-default shadow-[0_0_26px_rgba(192,38,211,0.85),inset_0_2px_10px_rgba(255,255,255,0.45)]"
                style={{
                  background:
                    'radial-gradient(circle at 34% 26%, #FDF4FF 0%, #C084FC 32%, #7C3AED 70%, #2E1065 100%)',
                }}
              >
                <Flame
                  className={`w-5 h-5 text-[#FFFFFF] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-transform ${
                    isSpinning ? 'animate-pulse scale-110' : 'group-hover:scale-110'
                  }`}
                />
                <span className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] uppercase text-[#FFFFFF]">
                  {pick(locale, {
                    tr: 'ÇEVİR',
                    en: 'SPIN',
                    de: 'DREH',
                    fr: 'TOURNE',
                    es: 'GIRA',
                    it: 'GIRA',
                    pt: 'GIRAR',
                  })}
                </span>
              </button>
            </div>
          </div>

          {/* Luminous Glass Spin CTA */}
          <button
            type="button"
            disabled={isSpinning}
            onClick={spin}
            className="mt-7 min-h-[52px] px-9 py-3 rounded-full border border-[#F3E8FF]/60 bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#9333EA] hover:from-[#9333EA] hover:to-[#C026D3] disabled:opacity-50 text-[#FFFFFF] font-semibold text-sm tracking-wide inline-flex items-center gap-2.5 transition-all shadow-[0_0_28px_-4px_rgba(192,38,211,0.8)]"
          >
            <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? t(locale, 'spinning') : t(locale, 'spinWheel')}</span>
          </button>
        </div>

        {/* Desire-Sparking Result Stage */}
        <div className="lg:col-span-5 min-w-0">
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#23123A] via-[#150B25] to-[#0D0718] border border-[#C084FC]/45 p-6 sm:p-8 shadow-[0_24px_56px_-22px_rgba(168,85,247,0.58)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[1px] left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-[#F5D0FE] to-transparent"
                />

                <div className="flex items-center gap-2 text-xs text-[#E9D5FF]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E879F9]" />
                  <span>{activePartner}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#F5D0FE]">{lt(result.categoryLabel, locale)}</span>
                </div>

                <p className="mt-4 font-display text-2xl sm:text-[30px] font-medium text-[#F8F5FF] leading-snug">
                  “{lt(result.prompt, locale)}”
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      haptics.light();
                      setTurnIndex((v) => v + 1);
                      setResult(null);
                      setActiveSegIdx(null);
                    }}
                    className="flex-1 min-h-[48px] rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:from-[#9333EA] hover:to-[#C026D3] text-sm font-medium text-[#FFFFFF] transition-all shadow-[0_0_20px_-6px_rgba(168,85,247,0.85)]"
                  >
                    {pick(locale, {
                      tr: 'Sıradaki Tur',
                      en: 'Next Turn',
                      de: 'Nächste Runde',
                      fr: 'Tour suivant',
                      es: 'Siguiente turno',
                      it: 'Prossimo turno',
                      pt: 'Próxima rodada',
                    })}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      spin();
                    }}
                    className="min-h-[48px] px-4 rounded-2xl bg-[#120B20]/90 border border-[#C4B5FD]/20 text-xs text-[#C4B5FD] hover:text-[#FFFFFF] hover:border-[#A855F7]/50 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <SkipForward className="w-4 h-4" />
                    <span>{t(locale, 'passCard')}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="wheel-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-[2rem] bg-gradient-to-b from-[#170D28] to-[#10081D] border border-[#C4B5FD]/14 p-7 text-center"
              >
                <p className="text-xs text-[#C4B5FD] tracking-wide">
                  {pick(locale, {
                    tr: 'Sıradaki Oyuncu',
                    en: 'Active Turn',
                    de: 'Aktiver Zug',
                    fr: 'Tour actif',
                    es: 'Turno actual',
                    it: 'Turno attivo',
                    pt: 'Vez atual',
                  })}
                </p>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[#F8F5FF]">
                  {activePartner}
                </p>
                <p className="mt-2.5 text-sm text-[#A49AB8] leading-relaxed">
                  {pick(locale, {
                    tr: 'Merkez kristale ya da butona dokun; her dönüşte yakınlığı yükselten yeni bir arzu görevi açılır.',
                    en: 'Tap the center crystal or button — each spin unlocks a fresh, non-repeating sensual prompt.',
                    de: 'Tippe auf den Kristall in der Mitte oder den Button – jeder Dreh öffnet eine neue sinnliche Aufgabe.',
                    fr: 'Touchez le cristal central ou le bouton — chaque tour dévoile un défi sensuel inédit.',
                    es: 'Toca el cristal central o el botón: cada giro revela una nueva propuesta sensual sin repetir.',
                    it: 'Tocca il cristallo centrale o il pulsante: ogni giro svela una nuova proposta sensuale.',
                    pt: 'Toque no cristal central ou no botão — cada giro revela um novo desafio sensual inédito.',
                  })}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GameShell>
  );
};
