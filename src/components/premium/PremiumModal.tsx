import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Crown, ShieldCheck, X } from 'lucide-react';
import { lt, pick, t } from '../../i18n/translations';
import { activateTestModePurchase, PREMIUM_PLANS, type PremiumPlan } from '../../services/billing';
import type { PremiumState, SupportedLocale } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';

interface PremiumModalProps {
  open: boolean;
  locale: SupportedLocale;
  premium: PremiumState;
  onClose: () => void;
  onActivated: (next: PremiumState) => void;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({
  open,
  locale,
  premium,
  onClose,
  onActivated,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PremiumPlan['id']>('yearly');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, busy, onClose]);

  if (!open) return null;

  const safeClose = () => {
    if (!busy) onClose();
  };

  const perks = pick(locale, {
    tr: [
      'Tüm 12 çift oyunu (Gizli Görev & 7 Gece dahil)',
      'Romantikten Cesura tüm içerik seviyeleri',
      '1.500+ özenle hazırlanmış kart ve görev arşivi',
      'Reklamsız, çevrimdışı ve tamamen cihaz içi gizlilik',
    ],
    en: [
      'All 12 couples games (including Secret Mission & 7 Nights)',
      'All intensity levels from Romantic to Bold',
      '1,500+ curated cards and prompt archive',
      'Ad-free, offline, and 100% on-device privacy',
    ],
    de: [
      'Alle 12 Paarspiele (inkl. Geheime Mission & 7 Nächte)',
      'Alle Intensitätsstufen von Romantisch bis Mutig',
      'Über 1.500 kuratierte Karten und Aufgaben',
      'Werbefrei, offline und 100 % privat auf eurem Gerät',
    ],
    fr: [
      'Les 12 jeux de couple (Mission Secrète & 7 Nuits inclus)',
      'Tous les niveaux d’intensité, du Romantique à l’Audacieux',
      'Plus de 1 500 cartes et rituels soigneusement créés',
      'Sans publicité, hors ligne et 100 % privé sur l’appareil',
    ],
    es: [
      'Los 12 juegos para parejas (Misión Secreta y 7 Noches incluidos)',
      'Todos los niveles de intensidad, de Romántico a Atrevido',
      'Más de 1.500 cartas y propuestas seleccionadas',
      'Sin anuncios, sin conexión y 100 % privado en tu dispositivo',
    ],
    it: [
      'Tutti i 12 giochi di coppia (Missione Segreta e 7 Notti inclusi)',
      'Tutti i livelli di intensità, da Romantico ad Audace',
      'Oltre 1.500 carte e rituali curati nei dettagli',
      'Senza pubblicità, offline e 100% privato sul dispositivo',
    ],
    pt: [
      'Todos os 12 jogos de casal (Missão Secreta e 7 Noites inclusos)',
      'Todos os níveis de intensidade, do Romântico ao Ousado',
      'Mais de 1.500 cartas e desafios cuidadosamente criados',
      'Sem anúncios, offline e 100% privado no seu dispositivo',
    ],
  });

  const handleActivate = async () => {
    setBusy(true);
    try {
      const next = await activateTestModePurchase(selectedPlan, null);
      soundEngine.playMatchChord();
      haptics.match();
      onActivated(next);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08060D]/88 backdrop-blur-md p-3 sm:p-5"
      onClick={safeClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[88dvh] rounded-[28px] bg-gradient-to-b from-[#1C122B] via-[#120B20] to-[#08060D] border border-[#A855F7]/40 veloura-rim flex flex-col overflow-hidden"
      >
        {/* Pinned Top Header — Close button always visible */}
        <div className="px-5 sm:px-6 pt-5 pb-2 flex items-center justify-between gap-3 shrink-0">
          <div className="inline-flex items-center gap-2 text-xs text-[#C4B5FD]">
            <Crown className="w-4 h-4 text-[#A855F7]" />
            <span className="font-medium">{t(locale, 'premiumTitle')}</span>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={safeClose}
            aria-label={t(locale, 'close')}
            className="w-9 h-9 -mr-1 rounded-full bg-[#08060D]/50 border border-[#C4B5FD]/15 flex items-center justify-center text-[#A49AB8] hover:text-[#F8F5FF] disabled:opacity-40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Scrollable Body */}
        <div className="px-5 sm:px-6 py-2 overflow-y-auto flex-1 space-y-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F5FF] leading-tight">
              {t(locale, 'premiumHeadline')}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#A49AB8] leading-relaxed">
              {t(locale, 'premiumSubline')}
            </p>
          </div>

          {/* Concise Benefits */}
          <ul className="space-y-2">
            {perks.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#F8F5FF]">
                <Check className="w-3.5 h-3.5 text-[#A855F7] shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          {/* Compact 2x2 Pricing Tiers */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {PREMIUM_PLANS.map((plan) => {
              const active = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    setSelectedPlan(plan.id);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between min-h-[88px] min-w-0 ${
                    active
                      ? 'bg-[#261642] border-[#A855F7] shadow-[0_0_20px_-6px_rgba(168,85,247,0.75)]'
                      : 'bg-[#120B20] border-[#C4B5FD]/15 hover:border-[#8B5CF6]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] text-[#C4B5FD]">
                    <span className="truncate">{t(locale, plan.periodKey)}</span>
                    {plan.id === 'yearly' && (
                      <span className="text-[10px] text-[#E9D5FF] shrink-0">★</span>
                    )}
                  </div>
                  <div className="mt-1.5">
                    <p className="font-mono-tabular text-xl font-semibold text-[#F8F5FF] leading-none">
                      {plan.priceUsd}
                    </p>
                    {plan.savingsNote && (
                      <p className="text-[10px] text-[#A49AB8] mt-1 leading-tight line-clamp-1">
                        {lt(plan.savingsNote, locale)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact Test Mode Notice */}
          <div className="px-3 py-2.5 rounded-xl bg-[#08060D]/70 border border-[#C4B5FD]/12 flex items-start gap-2 text-[11px] text-[#A49AB8] leading-snug">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#A855F7]" />
            <span>{t(locale, 'premiumTestBanner')}</span>
          </div>
        </div>

        {/* Pinned Bottom Action CTA */}
        <div className="px-5 sm:px-6 pt-3 pb-5 border-t border-[#C4B5FD]/10 shrink-0">
          {premium.isActive ? (
            <div className="w-full min-h-[46px] rounded-2xl bg-[#8B5CF6]/25 border border-[#A855F7] text-[#C4B5FD] text-xs sm:text-sm font-medium flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>{t(locale, 'premiumActiveBadge')}</span>
            </div>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={handleActivate}
              className="w-full min-h-[46px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-50 text-[#F8F5FF] text-sm font-medium transition-colors shadow-[0_0_24px_-6px_rgba(168,85,247,0.75)]"
            >
              {busy ? '...' : t(locale, 'premiumActivateTest')}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
