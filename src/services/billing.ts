import type { LocalizedText, PremiumState } from '../types/veloura';

export interface PremiumPlan {
  id: 'weekly' | 'monthly' | 'yearly' | 'lifetime';
  priceUsd: string;
  periodKey: 'premiumWeekly' | 'premiumMonthly' | 'premiumYearly' | 'premiumLifetime';
  badge?: string;
  savingsNote?: LocalizedText;
}

export const PREMIUM_PLANS: PremiumPlan[] = [
  {
    id: 'weekly',
    priceUsd: '$2.99',
    periodKey: 'premiumWeekly',
  },
  {
    id: 'monthly',
    priceUsd: '$6.99',
    periodKey: 'premiumMonthly',
  },
  {
    id: 'yearly',
    priceUsd: '$29.99',
    periodKey: 'premiumYearly',
    savingsNote: {
      tr: 'Aylık plana göre %64 tasarruf',
      en: 'Save 64% compared to monthly',
      de: '64 % günstiger als monatlich',
      fr: 'Économisez 64 % par rapport au mensuel',
      es: 'Ahorra un 64 % frente al mensual',
      it: 'Risparmia il 64% rispetto al mensile',
      pt: 'Economize 64% em relação ao mensal',
    },
  },
  {
    id: 'lifetime',
    priceUsd: '$59.99',
    periodKey: 'premiumLifetime',
    savingsNote: {
      tr: 'Tek ödeme, süresiz erişim',
      en: 'One-time unlock, forever yours',
      de: 'Einmalig freischalten, für immer eures',
      fr: 'Paiement unique, accès à vie',
      es: 'Un solo pago, vuestro para siempre',
      it: 'Unico pagamento, per sempre vostro',
      pt: 'Pagamento único, seu para sempre',
    },
  },
];

/**
 * StoreKit (iOS) & Google Play Billing (Android) / Capacitor Purchases adapter interface.
 * Runs cleanly in explicit Test Mode until live store products are linked.
 */
export async function activateTestModePurchase(
  planId: PremiumPlan['id'],
  partnerCode: string | null
): Promise<PremiumState> {
  // Simulate brief store confirmation latency
  await new Promise((resolve) => setTimeout(resolve, 420));
  return {
    isActive: true,
    planId,
    activatedAt: new Date().toISOString(),
    sharedWithPartnerCode: partnerCode,
    isTestMode: true,
  };
}
