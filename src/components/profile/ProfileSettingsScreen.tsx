import React, { useEffect, useState } from 'react';
import {
  BellOff,
  Crown,
  Fingerprint,
  Globe,
  Lock,
  Trash2,
  Volume2,
} from 'lucide-react';
import { getContentLibraryMetrics } from '../../data/contentEngine';
import { AVAILABLE_LOCALES, pick, t } from '../../i18n/translations';
import { hashPin, isBiometricSupported, registerBiometricLock } from '../../services/security';
import type { AppSettings, SupportedLocale, VelouraState } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';
import { PWAInstallButton } from '../ui/PWAInstallButton';

interface ProfileSettingsScreenProps {
  state: VelouraState;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onOpenPremium: () => void;
  onWipeAllData: () => void;
}

export const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = ({
  state,
  onUpdateSettings,
  onOpenPremium,
  onWipeAllData,
}) => {
  const locale = state.settings.language;
  const metrics = getContentLibraryMetrics();
  const [pinInput, setPinInput] = useState('');
  const [showPinSetup, setShowPinSetup] = useState(false);
  const [bioAvailable, setBioAvailable] = useState(false);
  const [confirmWipe, setConfirmWipe] = useState(false);

  useEffect(() => {
    isBiometricSupported().then(setBioAvailable).catch(() => setBioAvailable(false));
  }, []);

  const handleSavePin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.length < 4) return;
    const hashed = await hashPin(pinInput);
    soundEngine.playRevealChime();
    haptics.medium();
    onUpdateSettings({ usPinHash: hashed });
    setPinInput('');
    setShowPinSetup(false);
  };

  const handleEnableBiometric = async () => {
    if (state.settings.biometricEnabled) {
      onUpdateSettings({ biometricEnabled: false, biometricCredentialId: null });
      return;
    }
    const credId = await registerBiometricLock();
    if (credId) {
      soundEngine.playRevealChime();
      onUpdateSettings({ biometricEnabled: true, biometricCredentialId: credId });
    }
  };



  const ToggleRow = ({
    label,
    checked,
    onChange,
  }: {
    label: string;
    checked: boolean;
    onChange: () => void;
  }) => (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-[#C4B5FD]/10 last:border-b-0">
      <span className="text-sm text-[#F8F5FF]">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => {
          soundEngine.playTap();
          onChange();
        }}
        className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
          checked ? 'bg-[#8B5CF6]' : 'bg-[#1C122B]'
        }`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-[#F8F5FF] transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-8 pb-28 lg:pb-12 max-w-4xl">
      <section>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F8F5FF]">
          {t(locale, 'profileTitle')}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#A49AB8] font-mono-tabular">
          {state.profile.partnerA} &amp; {state.profile.partnerB} · {metrics.totalCatalogCapacity}+{' '}
          {pick(locale, {
            tr: 'kart kapasiteli mimari',
            en: 'card catalog architecture',
            de: 'Karten-Architektur',
            fr: 'architecture de cartes',
            es: 'arquitectura de cartas',
            it: 'architettura di carte',
            pt: 'arquitetura de cartas',
          })}
        </p>
      </section>

      {/* Top Action Card: Premium */}
      <button
        type="button"
        onClick={onOpenPremium}
        className="w-full text-left p-6 rounded-3xl bg-gradient-to-br from-[#231438] to-[#120B20] border border-[#A855F7]/40 hover:border-[#C4B5FD] transition-all veloura-rim"
      >
        <Crown className="w-6 h-6 text-[#C4B5FD] mb-3" />
        <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
          {state.premium.isActive ? t(locale, 'premiumActiveBadge') : t(locale, 'premiumTitle')}
        </h2>
        <p className="mt-1 text-xs text-[#A49AB8]">
          {pick(locale, {
            tr: 'Tüm 12 oyun, tüm içerik seviyeleri ve sınırsız eşleşme arşivi',
            en: 'All 12 games, all intensity levels, and unlimited match archive',
            de: 'Alle 12 Spiele, alle Stufen und unbegrenztes Match-Archiv',
            fr: 'Les 12 jeux, tous les niveaux et archive illimitée de matchs',
            es: 'Los 12 juegos, todos los niveles y archivo ilimitado de coincidencias',
            it: 'Tutti i 12 giochi, tutti i livelli e archivio intese illimitato',
            pt: 'Todos os 12 jogos, todos os níveis e arquivo ilimitado de combinações',
          })}
        </p>
      </button>

      {/* In-app PWA Install Prompt */}
      <PWAInstallButton locale={locale} />

      {/* Audio, Haptics & Motion */}
      <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6">
        <div className="flex items-center gap-2 mb-3">
          <Volume2 className="w-4 h-4 text-[#C4B5FD]" />
          <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
            {t(locale, 'settingsAudio')}
          </h2>
        </div>

        <ToggleRow
          label={t(locale, 'settingsSoundFx')}
          checked={state.settings.soundEnabled}
          onChange={() => onUpdateSettings({ soundEnabled: !state.settings.soundEnabled })}
        />
        <ToggleRow
          label={t(locale, 'settingsAmbient')}
          checked={state.settings.ambientEnabled}
          onChange={() => onUpdateSettings({ ambientEnabled: !state.settings.ambientEnabled })}
        />
        <ToggleRow
          label={t(locale, 'settingsHaptics')}
          checked={state.settings.hapticsEnabled}
          onChange={() => onUpdateSettings({ hapticsEnabled: !state.settings.hapticsEnabled })}
        />
        <ToggleRow
          label={t(locale, 'settingsReducedMotion')}
          checked={state.settings.reducedMotion}
          onChange={() => onUpdateSettings({ reducedMotion: !state.settings.reducedMotion })}
        />
      </section>

      {/* Language */}
      <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#C4B5FD]" />
          <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
            {t(locale, 'settingsLanguage')}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {AVAILABLE_LOCALES.map((loc) => {
            const selected = state.settings.language === loc.code;
            return (
              <button
                key={loc.code}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  haptics.light();
                  onUpdateSettings({ language: loc.code as SupportedLocale });
                }}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium border transition-colors ${
                  selected
                    ? 'bg-[#8B5CF6] border-[#A855F7] text-[#F8F5FF] shadow-[0_0_16px_-4px_rgba(168,85,247,0.75)]'
                    : 'bg-[#1C122B] border-[#C4B5FD]/10 text-[#F8F5FF] hover:border-[#8B5CF6]/60'
                }`}
              >
                {loc.native}
              </button>
            );
          })}
        </div>
      </section>

      {/* Privacy & Security */}
      <section className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#C4B5FD]" />
          <h2 className="font-display text-2xl font-semibold text-[#F8F5FF]">
            {t(locale, 'settingsSecurity')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#C4B5FD]/10">
          <div>
            <p className="text-sm text-[#F8F5FF]">{t(locale, 'settingsPinLock')}</p>
            <p className="text-xs text-[#A49AB8]">
              {state.settings.usPinHash
                ? pick(locale, {
                    tr: 'Aktif — Biz alanı PIN ile korunuyor',
                    en: 'Active — Us sanctuary protected by PIN',
                    de: 'Aktiv — Wir-Bereich mit PIN geschützt',
                    fr: 'Actif — Espace Nous protégé par PIN',
                    es: 'Activo — Espacio Nosotros protegido con PIN',
                    it: 'Attivo — Spazio Noi protetto da PIN',
                    pt: 'Ativo — Espaço Nós protegido por PIN',
                  })
                : pick(locale, {
                    tr: 'Kapalı',
                    en: 'Disabled',
                    de: 'Deaktiviert',
                    fr: 'Désactivé',
                    es: 'Desactivado',
                    it: 'Disattivato',
                    pt: 'Desativado',
                  })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {state.settings.usPinHash && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onUpdateSettings({ usPinHash: null, biometricEnabled: false });
                }}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#1C122B] text-xs text-[#A49AB8] hover:text-[#F8F5FF]"
              >
                {pick(locale, {
                  tr: 'Kilidi Kaldır',
                  en: 'Remove PIN',
                  de: 'PIN entfernen',
                  fr: 'Retirer le PIN',
                  es: 'Quitar PIN',
                  it: 'Rimuovi PIN',
                  pt: 'Remover PIN',
                })}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowPinSetup((v) => !v)}
              className="min-h-[40px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF]"
            >
              {state.settings.usPinHash
                ? pick(locale, {
                    tr: 'PIN Değiştir',
                    en: 'Change PIN',
                    de: 'PIN ändern',
                    fr: 'Modifier le PIN',
                    es: 'Cambiar PIN',
                    it: 'Cambia PIN',
                    pt: 'Alterar PIN',
                  })
                : pick(locale, {
                    tr: 'PIN Belirle',
                    en: 'Set PIN',
                    de: 'PIN festlegen',
                    fr: 'Définir un PIN',
                    es: 'Crear PIN',
                    it: 'Imposta PIN',
                    pt: 'Definir PIN',
                  })}
            </button>
          </div>
        </div>

        {showPinSetup && (
          <form onSubmit={handleSavePin} className="flex gap-2 pb-3 border-b border-[#C4B5FD]/10">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
              placeholder={pick(locale, {
                tr: '4-6 haneli PIN',
                en: '4–6 digit PIN',
                de: '4–6-stellige PIN',
                fr: 'Code PIN 4–6 chiffres',
                es: 'PIN de 4–6 dígitos',
                it: 'PIN di 4–6 cifre',
                pt: 'PIN de 4–6 dígitos',
              })}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#08060D] border border-[#C4B5FD]/20 font-mono-tabular text-sm text-[#F8F5FF]"
            />
            <button
              type="submit"
              disabled={pinInput.length < 4}
              className="min-h-[44px] px-5 rounded-xl bg-[#8B5CF6] disabled:opacity-40 text-xs font-medium text-[#F8F5FF]"
            >
              {t(locale, 'save')}
            </button>
          </form>
        )}

        {bioAvailable && state.settings.usPinHash && (
          <div className="flex items-center justify-between gap-4 py-3 border-b border-[#C4B5FD]/10">
            <div className="flex items-center gap-2.5">
              <Fingerprint className="w-4 h-4 text-[#C4B5FD]" />
              <span className="text-sm text-[#F8F5FF]">{t(locale, 'settingsBiometric')}</span>
            </div>
            <button
              type="button"
              onClick={handleEnableBiometric}
              className="min-h-[38px] px-3.5 rounded-xl bg-[#1C122B] text-xs text-[#C4B5FD]"
            >
              {state.settings.biometricEnabled
                ? pick(locale, {
                    tr: 'Açık',
                    en: 'Enabled',
                    de: 'Aktiv',
                    fr: 'Activé',
                    es: 'Activado',
                    it: 'Attivo',
                    pt: 'Ativo',
                  })
                : pick(locale, {
                    tr: 'Etkinleştir',
                    en: 'Enable',
                    de: 'Aktivieren',
                    fr: 'Activer',
                    es: 'Activar',
                    it: 'Attiva',
                    pt: 'Ativar',
                  })}
            </button>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 py-3 border-b border-[#C4B5FD]/10">
          <div className="flex items-center gap-2.5">
            <BellOff className="w-4 h-4 text-[#C4B5FD]" />
            <span className="text-sm text-[#F8F5FF]">{t(locale, 'settingsDiscreetNotif')}</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={state.settings.discreetNotifications}
            onClick={() =>
              onUpdateSettings({ discreetNotifications: !state.settings.discreetNotifications })
            }
            className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
              state.settings.discreetNotifications ? 'bg-[#8B5CF6]' : 'bg-[#1C122B]'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-[#F8F5FF] transition-transform ${
                state.settings.discreetNotifications ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Destructive Controls */}
        <div className="pt-2 flex flex-wrap gap-3">

          {!confirmWipe ? (
            <button
              type="button"
              onClick={() => setConfirmWipe(true)}
              className="min-h-[44px] px-4 rounded-xl bg-[#1C122B] border border-[#C4B5FD]/15 text-xs text-[#A49AB8] hover:text-[#F8F5FF] inline-flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>{t(locale, 'settingsWipeData')}</span>
            </button>
          ) : (
            <div className="w-full p-4 rounded-2xl bg-[#08060D] border border-[#A855F7]/50 space-y-3">
              <p className="text-xs text-[#F8F5FF]">{t(locale, 'settingsWipeConfirm')}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmWipe(false);
                    onWipeAllData();
                  }}
                  className="min-h-[40px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF]"
                >
                  {t(locale, 'delete')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmWipe(false)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#1C122B] text-xs text-[#A49AB8]"
                >
                  {t(locale, 'cancel')}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
