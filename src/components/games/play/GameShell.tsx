import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, EyeOff, Shield } from 'lucide-react';
import { t } from '../../../i18n/translations';
import type { SupportedLocale } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';

interface GameShellProps {
  title: string;
  subtitle?: string;
  locale: SupportedLocale;
  onExit: () => void;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export const GameShell: React.FC<GameShellProps> = ({
  title,
  subtitle,
  locale,
  onExit,
  headerRight,
  children,
}) => {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip veloura-aura text-[#F8F5FF] flex flex-col">
      <header className="sticky top-0 z-30 bg-[#08060D]/85 backdrop-blur-xl border-b border-[#C4B5FD]/10 pt-safe shadow-[0_8px_28px_-18px_rgba(168,85,247,0.35)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#A855F7]/38 to-transparent"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTap();
              haptics.light();
              onExit();
            }}
            className="min-h-[44px] min-w-[44px] px-1 inline-flex items-center gap-2 text-sm text-[#C4B5FD] hover:text-[#F8F5FF] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">{t(locale, 'exitGame')}</span>
          </button>

          <div className="min-w-0 flex-1 text-center">
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#F8F5FF] truncate">
              {title}
            </h1>
            {subtitle && (
              <p className="text-[11px] text-[#B4A8CC] truncate">{subtitle}</p>
            )}
          </div>

          <div className="min-w-[44px] flex items-center justify-end shrink-0">
            {headerRight}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 flex flex-col min-w-0 overflow-x-clip">
        {children}
      </main>

      <footer className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-6 pt-2 pb-safe">
        <p className="text-[11px] text-[#A49AB8]/75 text-center flex items-center justify-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
          <span>{t(locale, 'consentReminder')}</span>
        </p>
      </footer>
    </div>
  );
};

interface PrivacyHandoffProps {
  nextPartnerName: string;
  locale: SupportedLocale;
  description?: string;
  onContinue: () => void;
}

export const PrivacyHandoff: React.FC<PrivacyHandoffProps> = ({
  nextPartnerName,
  locale,
  description,
  onContinue,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4"
    >
      <div className="relative mb-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full bg-[#A855F7]/25 blur-xl"
        />
        <div className="relative w-16 h-16 rounded-3xl bg-gradient-to-b from-[#23133A] to-[#120B20] border border-[#C4B5FD]/35 flex items-center justify-center text-[#E9D5FF] veloura-rim">
          <EyeOff className="w-7 h-7" />
        </div>
      </div>
      <p className="text-xs text-[#C4B5FD] tracking-[0.18em] uppercase mb-2">
        {t(locale, 'handoffTitle')}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl font-semibold bg-gradient-to-b from-[#FFFFFF] via-[#F3E8FF] to-[#C4B5FD] bg-clip-text text-transparent">
        {nextPartnerName}
      </h2>
      <p className="mt-3 text-sm text-[#A49AB8] max-w-md leading-relaxed">
        {description ?? t(locale, 'privacyShieldNote')}
      </p>
      <button
        type="button"
        onClick={() => {
          soundEngine.playCardFlip();
          haptics.medium();
          onContinue();
        }}
        className="mt-8 min-h-[50px] px-8 py-3 rounded-full border border-[#F3E8FF]/50 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:from-[#9333EA] hover:to-[#C026D3] text-[#FFFFFF] text-sm font-medium transition-all shadow-[0_0_24px_-4px_rgba(168,85,247,0.8)]"
      >
        {t(locale, 'handoffReady')}
      </button>
    </motion.div>
  );
};
