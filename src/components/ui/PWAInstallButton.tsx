import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWA';
import { t } from '../../i18n/translations';
import type { SupportedLocale } from '../../types/veloura';

interface PWAInstallButtonProps {
  locale: SupportedLocale;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ locale, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#8B5CF6] text-[#F8F5FF] font-medium transition-colors hover:bg-[#A855F7] whitespace-nowrap shrink-0 min-h-[44px] ${
          compact ? 'px-3.5 py-2 text-xs' : 'w-full px-4 py-3 text-sm'
        }`}
      >
        <Download className="w-4 h-4" />
        <span>{t(locale, 'installApp')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#1C122B] text-[#F8F5FF] font-medium transition-colors hover:border-[#A855F7] whitespace-nowrap shrink-0 min-h-[44px] ${
            compact ? 'px-3.5 py-2 text-xs' : 'w-full px-4 py-3 text-sm'
          }`}
        >
          <Smartphone className="w-4 h-4 text-[#C4B5FD]" />
          <span>{t(locale, 'installIOS')}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#08060D]/80 backdrop-blur-md p-4">
            <div className="w-full max-w-sm rounded-3xl bg-[#1C122B] border border-[#C4B5FD]/15 p-6 veloura-rim">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl font-semibold text-[#F8F5FF]">
                  {t(locale, 'iosGuideTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#A49AB8] hover:text-[#F8F5FF]"
                  aria-label={t(locale, 'close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-3 text-sm text-[#A49AB8] leading-relaxed mb-6">
                <li>1. {t(locale, 'iosGuideStep1')}</li>
                <li>2. {t(locale, 'iosGuideStep2')}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#8B5CF6] text-sm font-medium text-[#F8F5FF] hover:bg-[#A855F7] transition-colors"
              >
                {t(locale, 'close')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
