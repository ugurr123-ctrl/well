import type { ExtraLocale } from '../../types/veloura';
import { CONTENT_TRANSLATIONS_A, type ExtraLocaleMap } from './contentTranslationsA';
import { CONTENT_TRANSLATIONS_B } from './contentTranslationsB';

export const CONTENT_LOCALE_BANK: Record<string, ExtraLocaleMap> = {
  ...CONTENT_TRANSLATIONS_A,
  ...CONTENT_TRANSLATIONS_B,
};

export function lookupContentLocale(enText: string | undefined, locale: ExtraLocale): string | undefined {
  if (!enText) return undefined;
  return CONTENT_LOCALE_BANK[enText]?.[locale];
}
