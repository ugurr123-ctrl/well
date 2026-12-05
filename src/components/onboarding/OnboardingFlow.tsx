import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, ShieldCheck, Smartphone } from 'lucide-react';
import { GENERATED_ASSETS } from '../../data/gamesCatalog';
import { AVAILABLE_LOCALES, pick, t } from '../../i18n/translations';
import type { PlayMode, SupportedLocale } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';
import { VelouraImage } from '../ui/VelouraImage';
import { VelouraLogo } from '../ui/VelouraLogo';

interface OnboardingFlowProps {
  locale: SupportedLocale;
  onChangeLocale: (locale: SupportedLocale) => void;
  initialPartnerA: string;
  initialPartnerB: string;
  onComplete: (data: { partnerA: string; partnerB: string; playMode: PlayMode }) => void;
}

type Step = 'splash' | 'slides' | 'consent' | 'mode';

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  locale,
  onChangeLocale,
  initialPartnerA,
  initialPartnerB,
  onComplete,
}) => {
  const [step, setStep] = useState<Step>('splash');
  const [slideIdx, setSlideIdx] = useState(0);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [partnerA, setPartnerA] = useState(initialPartnerA === 'Partner 1' ? '' : initialPartnerA);
  const [partnerB, setPartnerB] = useState(initialPartnerB === 'Partner 2' ? '' : initialPartnerB);

  useEffect(() => {
    if (step !== 'splash') return;
    const timer = window.setTimeout(() => {
      setStep('slides');
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [step]);

  const slides = [
    {
      title: t(locale, 'onboarding1Title'),
      body: t(locale, 'onboarding1Body'),
      image: GENERATED_ASSETS.heroDesires,
      alt: 'Obsidian crescent and amethyst lock',
    },
    {
      title: t(locale, 'onboarding2Title'),
      body: t(locale, 'onboarding2Body'),
      image: GENERATED_ASSETS.nightCards,
      alt: 'Matte black night cards with violet foil',
    },
    {
      title: t(locale, 'onboarding3Title'),
      body: t(locale, 'onboarding3Body'),
      image: GENERATED_ASSETS.sevenNights,
      alt: 'Midnight crescent over calm dark water',
    },
  ];

  const handleFinish = (mode: PlayMode) => {
    soundEngine.playRevealChime();
    haptics.medium();
    onComplete({
      partnerA: partnerA.trim() || 'Partner 1',
      partnerB: partnerB.trim() || 'Partner 2',
      playMode: mode,
    });
  };

  return (
    <div className="min-h-screen w-full max-w-full veloura-aura text-[#F8F5FF] flex flex-col justify-between relative overflow-x-clip">
      {/* Subtle top language toggle (hidden during splash) */}
      {step !== 'splash' && (
        <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 flex flex-wrap items-center justify-between gap-3 z-20">
          <VelouraLogo size="sm" />
          <div className="flex flex-wrap items-center justify-end gap-1 p-1 rounded-xl bg-[#120B20] border border-[#C4B5FD]/10">
            {AVAILABLE_LOCALES.map((loc) => (
              <button
                key={loc.code}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onChangeLocale(loc.code);
                }}
                title={loc.native}
                className={`px-2 sm:px-2.5 py-1.5 text-[11px] font-medium rounded-lg transition-colors min-h-[32px] sm:min-h-[34px] shrink-0 ${
                  locale === loc.code
                    ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                    : 'text-[#A49AB8] hover:text-[#F8F5FF]'
                }`}
              >
                {loc.code.toUpperCase()}
              </button>
            ))}
          </div>
        </header>
      )}

      <main className="flex-1 flex items-center justify-center px-5 py-8 z-10">
        <AnimatePresence mode="wait">
          {step === 'splash' && (
            <motion.div
              key="splash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.6 }}
              onClick={() => setStep('slides')}
              className="flex flex-col items-center text-center cursor-pointer max-w-md"
            >
              <motion.div
                initial={{ scale: 0.86, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-44 h-44 mb-8 rounded-full overflow-hidden border border-[#C4B5FD]/20 veloura-rim"
              >
                <VelouraImage
                  src={GENERATED_ASSETS.heroDesires}
                  alt="Veloura obsidian crescent moon and amethyst lock"
                  className="w-full h-full object-cover object-center scale-110"
                />
              </motion.div>
              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.7 }}
              >
                <VelouraLogo size="lg" showWordmark />
              </motion.div>
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.7 }}
                className="mt-4 font-display italic text-xl text-[#C4B5FD]"
              >
                {t(locale, 'slogan')}
              </motion.p>
            </motion.div>
          )}

          {step === 'slides' && (
            <motion.div
              key={`slide-${slideIdx}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/10] rounded-3xl overflow-hidden border border-[#C4B5FD]/15 veloura-rim">
                <VelouraImage
                  src={slides[slideIdx].image}
                  alt={slides[slideIdx].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08060D] via-[#08060D]/20 to-transparent" />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs font-mono-tabular text-[#C4B5FD] tracking-[0.2em] mb-4">
                  0{slideIdx + 1} / 03
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#F8F5FF]">
                  {slides[slideIdx].title}
                </h1>
                <p className="mt-5 text-base text-[#A49AB8] leading-relaxed">
                  {slides[slideIdx].body}
                </p>

                <div className="mt-8 flex items-center gap-2">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === slideIdx ? 'w-10 bg-[#A855F7]' : 'w-3 bg-[#1C122B]'
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      haptics.light();
                      if (slideIdx < slides.length - 1) {
                        setSlideIdx(slideIdx + 1);
                      } else {
                        setStep('consent');
                      }
                    }}
                    className="flex-1 min-h-[48px] px-6 py-3 rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] font-medium text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>{t(locale, 'next')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setStep('consent');
                    }}
                    className="min-h-[48px] px-4 py-3 text-sm text-[#A49AB8] hover:text-[#F8F5FF] transition-colors whitespace-nowrap"
                  >
                    {t(locale, 'skip')}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 'consent' && (
            <motion.div
              key="consent"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 text-xs text-[#C4B5FD]">
                <ShieldCheck className="w-4 h-4 text-[#A855F7]" />
                <span>
                  18+ ·{' '}
                  {pick(locale, {
                    tr: 'Karşılıklı Rıza & Gizlilik',
                    en: 'Mutual Consent & Privacy',
                    de: 'Einverständnis & Privatsphäre',
                    fr: 'Consentement & Confidentialité',
                    es: 'Consentimiento y Privacidad',
                    it: 'Consenso e Privacy',
                    pt: 'Consentimento e Privacidade',
                  })}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#F8F5FF]">
                {t(locale, 'consentTitle')}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#A49AB8] leading-relaxed">
                {t(locale, 'consentSubtitle')}
              </p>

              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    haptics.light();
                    setAgeConfirmed((v) => !v);
                  }}
                  className={`w-full text-left p-5 rounded-2xl border transition-colors flex items-start gap-4 ${
                    ageConfirmed
                      ? 'bg-[#1C122B] border-[#8B5CF6]'
                      : 'bg-[#120B20] border-[#C4B5FD]/10 hover:border-[#C4B5FD]/25'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                      ageConfirmed
                        ? 'bg-[#8B5CF6] border-[#8B5CF6] text-[#F8F5FF]'
                        : 'border-[#A49AB8]/40 bg-transparent'
                    }`}
                  >
                    {ageConfirmed && <Check className="w-4 h-4" />}
                  </span>
                  <span className="text-sm sm:text-base text-[#F8F5FF] leading-relaxed">
                    {t(locale, 'consentAgeCheck')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    haptics.light();
                    setConsentConfirmed((v) => !v);
                  }}
                  className={`w-full text-left p-5 rounded-2xl border transition-colors flex items-start gap-4 ${
                    consentConfirmed
                      ? 'bg-[#1C122B] border-[#8B5CF6]'
                      : 'bg-[#120B20] border-[#C4B5FD]/10 hover:border-[#C4B5FD]/25'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                      consentConfirmed
                        ? 'bg-[#8B5CF6] border-[#8B5CF6] text-[#F8F5FF]'
                        : 'border-[#A49AB8]/40 bg-transparent'
                    }`}
                  >
                    {consentConfirmed && <Check className="w-4 h-4" />}
                  </span>
                  <span className="text-sm sm:text-base text-[#F8F5FF] leading-relaxed">
                    {t(locale, 'consentMutualCheck')}
                  </span>
                </button>
              </div>

              <p className="mt-6 text-xs text-[#A49AB8] leading-relaxed">
                {t(locale, 'consentPrivacyNote')}
              </p>

              <button
                type="button"
                disabled={!ageConfirmed || !consentConfirmed}
                onClick={() => {
                  soundEngine.playTap();
                  haptics.medium();
                  setStep('mode');
                }}
                className="mt-8 w-full min-h-[50px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-40 disabled:cursor-not-allowed text-[#F8F5FF] font-medium text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t(locale, 'consentContinue')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {step === 'mode' && (
            <motion.div
              key="mode"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-2xl"
            >
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F8F5FF] leading-tight">
                {t(locale, 'modeTitle')}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#A49AB8]">
                {t(locale, 'modeSubtitle')}
              </p>

              {/* Optional partner names */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-2">
                    {t(locale, 'partnerALabel')}
                  </label>
                  <input
                    type="text"
                    value={partnerA}
                    onChange={(e) => setPartnerA(e.target.value)}
                    placeholder={t(locale, 'partnerAPlaceholder')}
                    maxLength={24}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#120B20] border border-[#C4B5FD]/15 text-sm text-[#F8F5FF] placeholder:text-[#A49AB8]/50 focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#C4B5FD] mb-2">
                    {t(locale, 'partnerBLabel')}
                  </label>
                  <input
                    type="text"
                    value={partnerB}
                    onChange={(e) => setPartnerB(e.target.value)}
                    placeholder={t(locale, 'partnerBPlaceholder')}
                    maxLength={24}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#120B20] border border-[#C4B5FD]/15 text-sm text-[#F8F5FF] placeholder:text-[#A49AB8]/50 focus:outline-none focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              {/* Same-Phone Start Action */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleFinish('local')}
                  className="group w-full text-left p-6 rounded-3xl bg-[#1C122B] border border-[#8B5CF6]/55 hover:border-[#A855F7] transition-all veloura-rim flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/20 flex items-center justify-center text-[#C4B5FD] shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#F8F5FF] group-hover:text-[#C4B5FD] transition-colors">
                        {t(locale, 'modeLocalTitle')}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A49AB8] leading-relaxed">
                        {t(locale, 'modeLocalDesc')}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-2xl bg-[#8B5CF6] group-hover:bg-[#A855F7] text-sm font-medium text-[#F8F5FF] transition-colors shrink-0 whitespace-nowrap">
                    <span>{t(locale, 'start')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="pb-safe" />
    </div>
  );
};
