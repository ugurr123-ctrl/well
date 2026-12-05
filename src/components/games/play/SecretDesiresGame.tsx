import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, HelpCircle, History, Lock, Sparkles, X } from 'lucide-react';
import { SECRET_DESIRES_CARDS } from '../../../data/contentBank';
import { shuffleUnseenFirst } from '../../../data/contentEngine';
import { getLocaleBcp47, lt, pick, t } from '../../../i18n/translations';
import type { ContentCategory, DesireMatch, LocalizedText, VelouraState } from '../../../types/veloura';
import { haptics } from '../../../utils/haptics';
import { soundEngine } from '../../../utils/soundEngine';
import { AmethystParticles } from '../../ui/AmethystParticles';
import { GameShell, PrivacyHandoff } from './GameShell';

interface SecretDesiresGameProps {
  state: VelouraState;
  onExit: () => void;
  onRecordMatches: (matches: DesireMatch[], seenCardIds: string[]) => void;
}

type Vote = 'yes' | 'maybe' | 'no';
type Phase = 'setup' | 'vote-a' | 'handoff-b' | 'vote-b' | 'results' | 'history';

const CATEGORIES: { id: ContentCategory | 'all'; label: LocalizedText }[] = [
  { id: 'all', label: { tr: 'Tümü', en: 'All', de: 'Alle', fr: 'Tout', es: 'Todo', it: 'Tutti', pt: 'Tudo' } },
  { id: 'romance', label: { tr: 'Romantizm', en: 'Romance', de: 'Romantik', fr: 'Romance', es: 'Romance', it: 'Romanticismo', pt: 'Romance' } },
  { id: 'flirt', label: { tr: 'Flört', en: 'Flirt', de: 'Flirt', fr: 'Flirt', es: 'Coqueteo', it: 'Flirt', pt: 'Flerte' } },
  { id: 'physical', label: { tr: 'Yakınlaşma', en: 'Closeness', de: 'Nähe', fr: 'Proximité', es: 'Cercanía', it: 'Vicinanza', pt: 'Proximidade' } },
  { id: 'emotional', label: { tr: 'Duygusal', en: 'Emotional', de: 'Emotional', fr: 'Émotionnel', es: 'Emocional', it: 'Emotivo', pt: 'Emocional' } },
  { id: 'dare', label: { tr: 'Cesur', en: 'Bold', de: 'Mutig', fr: 'Audacieux', es: 'Atrevido', it: 'Audace', pt: 'Ousado' } },
];

export const SecretDesiresGame: React.FC<SecretDesiresGameProps> = ({
  state,
  onExit,
  onRecordMatches,
}) => {
  const locale = state.settings.language;
  const [phase, setPhase] = useState<Phase>('setup');
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory | 'all'>('all');
  const [deckSize, setDeckSize] = useState<number>(8);
  const [includeMaybeMatches, setIncludeMaybeMatches] = useState(true);

  const [sessionCards, setSessionCards] = useState(SECRET_DESIRES_CARDS.slice(0, 8));
  const [cardIndex, setCardIndex] = useState(0);
  const [votesA, setVotesA] = useState<Record<string, Vote>>({});
  const [votesB, setVotesB] = useState<Record<string, Vote>>({});
  const [sessionMatches, setSessionMatches] = useState<DesireMatch[]>([]);
  const [celebrate, setCelebrate] = useState(false);

  const availablePool = useMemo(() => {
    return SECRET_DESIRES_CARDS.filter((c) => {
      if (!state.premium.isActive && c.isPremium) return false;
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      return true;
    });
  }, [selectedCategory, state.premium.isActive]);

  const startSession = () => {
    soundEngine.playCardFlip();
    haptics.medium();
    const shuffled = shuffleUnseenFirst(availablePool, state.seenIds);
    const chosen = shuffled.slice(0, Math.min(deckSize, shuffled.length));
    setSessionCards(chosen);
    setCardIndex(0);
    setVotesA({});
    setVotesB({});
    setSessionMatches([]);
    setPhase('vote-a');
  };

  const castVote = (vote: Vote) => {
    const current = sessionCards[cardIndex];
    if (!current) return;
    soundEngine.playCardFlip();
    haptics.light();

    if (phase === 'vote-a') {
      const nextA = { ...votesA, [current.id]: vote };
      setVotesA(nextA);
      if (cardIndex + 1 < sessionCards.length) {
        setCardIndex(cardIndex + 1);
      } else {
        setCardIndex(0);
        setPhase('handoff-b');
      }
    } else if (phase === 'vote-b') {
      const nextB = { ...votesB, [current.id]: vote };
      setVotesB(nextB);
      if (cardIndex + 1 < sessionCards.length) {
        setCardIndex(cardIndex + 1);
      } else {
        // Compute STRICT mutual matches — NO negative answers ever revealed!
        const matches: DesireMatch[] = [];
        for (const card of sessionCards) {
          const a = votesA[card.id];
          const b = nextB[card.id];
          if (a === 'yes' && b === 'yes') {
            matches.push({
              id: `m-${card.id}-${Date.now()}`,
              cardId: card.id,
              text: card.text,
              category: card.category,
              matchType: 'mutual-yes',
              matchedAt: new Date().toISOString(),
            });
          } else if (
            includeMaybeMatches &&
            ((a === 'yes' && b === 'maybe') || (a === 'maybe' && b === 'yes'))
          ) {
            matches.push({
              id: `m-${card.id}-${Date.now()}`,
              cardId: card.id,
              text: card.text,
              category: card.category,
              matchType: 'yes-maybe',
              matchedAt: new Date().toISOString(),
            });
          }
        }
        setSessionMatches(matches);
        onRecordMatches(
          matches,
          sessionCards.map((c) => c.id)
        );
        setPhase('results');
        if (matches.length > 0) {
          soundEngine.playMatchChord();
          haptics.match();
          setCelebrate(true);
        } else {
          soundEngine.playRevealChime();
        }
      }
    }
  };

  const activePartner = phase === 'vote-a' ? state.profile.partnerA : state.profile.partnerB;
  const activeCard = sessionCards[cardIndex];

  return (
    <GameShell
      title={pick(locale, {
        tr: 'Gizli Arzular',
        en: 'Secret Desires',
        de: 'Geheime Wünsche',
        fr: 'Désirs Secrets',
        es: 'Deseos Secretos',
        it: 'Desideri Segreti',
        pt: 'Desejos Secretos',
      })}
      subtitle={t(locale, 'desirePrivacyGuarantee')}
      locale={locale}
      onExit={onExit}
      headerRight={
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            setPhase(phase === 'history' ? 'setup' : 'history');
          }}
          className="min-h-[44px] px-3 rounded-xl text-xs text-[#C4B5FD] hover:bg-[#1C122B] inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          <History className="w-4 h-4" />
          <span className="hidden sm:inline">{t(locale, 'desireHistory')}</span>
          <span className="font-mono-tabular">({state.desireMatches.length})</span>
        </button>
      }
    >
      <AmethystParticles
        active={celebrate}
        reducedMotion={state.settings.reducedMotion}
        onComplete={() => setCelebrate(false)}
      />

      <AnimatePresence mode="wait">
        {phase === 'setup' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full"
          >
            <div className="space-y-8">
              <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/15 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs text-[#C4B5FD] mb-3">
                  <Lock className="w-4 h-4 text-[#A855F7]" />
                  <span>{t(locale, 'desirePrivacyGuarantee')}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF]">
                  {pick(locale, {
                    tr: 'Gizli Oturumu Hazırla',
                    en: 'Prepare Your Private Session',
                    de: 'Private Sitzung vorbereiten',
                    fr: 'Préparez votre session privée',
                    es: 'Prepara tu sesión privada',
                    it: 'Prepara la sessione privata',
                    pt: 'Prepare sua sessão privada',
                  })}
                </h2>
                <p className="mt-2 text-sm text-[#A49AB8] leading-relaxed">
                  {pick(locale, {
                    tr: `Önce ${state.profile.partnerA}, ardından ${state.profile.partnerB} kartları gizlice yanıtlar. İkinizin de onayladığı arzular sonunda özel animasyonla açılır.`,
                    en: `${state.profile.partnerA} responds first in private, then ${state.profile.partnerB}. Only mutually approved desires are revealed at the end.`,
                    de: `Zuerst antwortet ${state.profile.partnerA} privat, dann ${state.profile.partnerB}. Nur gegenseitig bestätigte Wünsche werden am Ende enthüllt.`,
                    fr: `${state.profile.partnerA} répond d'abord en privé, puis ${state.profile.partnerB}. Seuls les désirs mutuels sont révélés à la fin.`,
                    es: `Primero responde ${state.profile.partnerA} en privado y luego ${state.profile.partnerB}. Solo se revelan los deseos mutuos al final.`,
                    it: `Prima risponde ${state.profile.partnerA} in privato, poi ${state.profile.partnerB}. Alla fine vengono svelati solo i desideri condivisi.`,
                    pt: `Primeiro ${state.profile.partnerA} responde em segredo, depois ${state.profile.partnerB}. Só os desejos em comum são revelados no final.`,
                  })}
                </p>

                {/* Category filter */}
                <div className="mt-6">
                  <p className="text-xs text-[#A49AB8] mb-2.5">
                    {pick(locale, {
                      tr: 'Kategori Seçimi',
                      en: 'Category Filter',
                      de: 'Kategorie wählen',
                      fr: 'Filtre de catégorie',
                      es: 'Filtro de categoría',
                      it: 'Filtro categoria',
                      pt: 'Filtro de categoria',
                    })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playTap();
                          setSelectedCategory(cat.id);
                        }}
                        className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                          selectedCategory === cat.id
                            ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                            : 'bg-[#1C122B] text-[#A49AB8] hover:text-[#F8F5FF]'
                        }`}
                      >
                        {lt(cat.label, locale)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Deck count */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#C4B5FD]/10">
                  <div>
                    <p className="text-xs text-[#A49AB8]">
                      {pick(locale, {
                        tr: 'Kart Sayısı',
                        en: 'Cards per session',
                        de: 'Karten pro Sitzung',
                        fr: 'Cartes par session',
                        es: 'Cartas por sesión',
                        it: 'Carte per sessione',
                        pt: 'Cartas por sessão',
                      })}
                    </p>
                    <p className="text-xs text-[#C4B5FD] font-mono-tabular mt-0.5">
                      {availablePool.length}{' '}
                      {pick(locale, {
                        tr: 'uygun kart',
                        en: 'available cards',
                        de: 'verfügbare Karten',
                        fr: 'cartes disponibles',
                        es: 'cartas disponibles',
                        it: 'carte disponibili',
                        pt: 'cartas disponíveis',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {[5, 8, 12].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => {
                          soundEngine.playTap();
                          setDeckSize(count);
                        }}
                        className={`min-h-[40px] min-w-[48px] px-3 rounded-xl text-xs font-mono-tabular font-medium transition-colors ${
                          deckSize === count
                            ? 'bg-[#8B5CF6] text-[#F8F5FF]'
                            : 'bg-[#1C122B] text-[#A49AB8]'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Yes+Maybe preference */}
                <div className="mt-5 flex items-center justify-between gap-4 pt-5 border-t border-[#C4B5FD]/10">
                  <span className="text-xs sm:text-sm text-[#A49AB8]">
                    {pick(locale, {
                      tr: '“İsterim + Belki” eşleşmelerini de göster',
                      en: 'Also reveal “Want + Maybe” curious matches',
                      de: 'Auch „Will ich + Vielleicht“-Treffer zeigen',
                      fr: 'Révéler aussi les matchs « Je veux + Peut-être »',
                      es: 'Mostrar también coincidencias «Quiero + Quizás»',
                      it: 'Mostra anche i match «Lo voglio + Forse»',
                      pt: 'Mostrar também combinações «Quero + Talvez»',
                    })}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeMaybeMatches}
                    onClick={() => {
                      soundEngine.playTap();
                      setIncludeMaybeMatches((v) => !v);
                    }}
                    className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
                      includeMaybeMatches ? 'bg-[#8B5CF6]' : 'bg-[#1C122B]'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-[#F8F5FF] transition-transform ${
                        includeMaybeMatches ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={availablePool.length === 0}
              onClick={startSession}
              className="mt-6 w-full min-h-[52px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] disabled:opacity-40 text-[#F8F5FF] font-medium text-sm transition-colors"
            >
              {pick(locale, {
                tr: `${state.profile.partnerA} ile Başla`,
                en: `Start with ${state.profile.partnerA}`,
                de: `Mit ${state.profile.partnerA} starten`,
                fr: `Commencer avec ${state.profile.partnerA}`,
                es: `Empezar con ${state.profile.partnerA}`,
                it: `Inizia con ${state.profile.partnerA}`,
                pt: `Começar com ${state.profile.partnerA}`,
              })}
            </button>
          </motion.div>
        )}

        {(phase === 'vote-a' || phase === 'vote-b') && activeCard && (
          <motion.div
            key={`${phase}-${activeCard.id}`}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col justify-between max-w-xl mx-auto w-full"
          >
            <div className="flex items-center justify-between text-xs text-[#A49AB8] mb-4">
              <span>
                {t(locale, 'turnOf')} <strong className="text-[#F8F5FF]">{activePartner}</strong>
              </span>
              <span className="font-mono-tabular">
                {cardIndex + 1} / {sessionCards.length}
              </span>
            </div>

            {/* Progress hairline */}
            <div className="w-full h-1 bg-[#1C122B] rounded-full overflow-hidden mb-8">
              <div
                className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#C4B5FD] transition-all duration-300"
                style={{ width: `${((cardIndex + 1) / sessionCards.length) * 100}%` }}
              />
            </div>

            {/* Desire Card */}
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full rounded-[2rem] bg-gradient-to-b from-[#1C122B] to-[#120B20] border border-[#C4B5FD]/15 p-6 sm:p-10 text-center veloura-rim min-h-[270px] sm:min-h-[290px] flex flex-col items-center justify-center">
                <p className="text-xs text-[#C4B5FD] mb-4">
                  {t(locale, `cat_${activeCard.category.replace('-', '_')}` as 'cat_romance')} ·{' '}
                  {t(locale, `int_${activeCard.intensity}` as 'int_romantic')}
                </p>
                <p className="font-display text-2xl sm:text-4xl font-medium text-[#F8F5FF] leading-snug">
                  {lt(activeCard.text, locale)}
                </p>
              </div>
            </div>

            {/* Three Consent Buttons */}
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => castVote('no')}
                className="min-w-0 min-h-[58px] px-1.5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 hover:border-[#A49AB8] text-[#A49AB8] hover:text-[#F8F5FF] flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-medium transition-colors"
              >
                <X className="w-5 h-5" />
                <span className="truncate max-w-full">{t(locale, 'desireNo')}</span>
              </button>

              <button
                type="button"
                onClick={() => castVote('maybe')}
                className="min-w-0 min-h-[58px] px-1.5 rounded-2xl bg-[#1C122B] border border-[#8B5CF6]/40 hover:border-[#C4B5FD] text-[#C4B5FD] flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-medium transition-colors"
              >
                <HelpCircle className="w-5 h-5" />
                <span className="truncate max-w-full">{t(locale, 'desireMaybe')}</span>
              </button>

              <button
                type="button"
                onClick={() => castVote('yes')}
                className="min-w-0 min-h-[58px] px-1.5 rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] flex flex-col items-center justify-center gap-1 text-[11px] sm:text-xs font-medium transition-colors"
              >
                <Check className="w-5 h-5" />
                <span className="truncate max-w-full">{t(locale, 'desireYes')}</span>
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'handoff-b' && (
          <PrivacyHandoff
            key="handoff"
            nextPartnerName={state.profile.partnerB}
            locale={locale}
            description={pick(locale, {
              tr: `${state.profile.partnerA} seçimlerini gizlice tamamladı. Şimdi sıra sende.`,
              en: `${state.profile.partnerA} finished privately. Now it’s your turn.`,
              de: `${state.profile.partnerA} ist privat fertig. Jetzt bist du dran.`,
              fr: `${state.profile.partnerA} a répondu en privé. À ton tour maintenant.`,
              es: `${state.profile.partnerA} terminó en privado. Ahora es tu turno.`,
              it: `${state.profile.partnerA} ha risposto in privato. Ora tocca a te.`,
              pt: `${state.profile.partnerA} respondeu em segredo. Agora é a sua vez.`,
            })}
            onContinue={() => setPhase('vote-b')}
          />
        )}

        {phase === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col max-w-2xl mx-auto w-full"
          >
            <div className="text-center mb-8">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#8B5CF6]/20 border border-[#A855F7]/50 flex items-center justify-center text-[#C4B5FD] mb-4">
                <Sparkles className="w-7 h-7" />
              </div>
              <h2 className="font-display text-4xl font-semibold text-[#F8F5FF]">
                {sessionMatches.length > 0
                  ? t(locale, 'desireMatchTitle')
                  : pick(locale, {
                      tr: 'Oturum Tamamlandı',
                      en: 'Session Complete',
                      de: 'Sitzung beendet',
                      fr: 'Session terminée',
                      es: 'Sesión completada',
                      it: 'Sessione completata',
                      pt: 'Sessão concluída',
                    })}
              </h2>
              <p className="mt-2 text-sm text-[#A49AB8]">
                {sessionMatches.length > 0
                  ? t(locale, 'desireMatchSubtitle')
                  : t(locale, 'desireNoMatchesYet')}
              </p>
            </div>

            {sessionMatches.length > 0 && (
              <div className="space-y-4 mb-8">
                {sessionMatches.map((m, idx) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="p-6 rounded-3xl bg-[#1C122B] border border-[#A855F7]/45 veloura-rim"
                  >
                    <p className="text-xs text-[#C4B5FD] mb-2">
                      {m.matchType === 'mutual-yes'
                        ? pick(locale, {
                            tr: 'İkiniz de “İsterim” dediniz',
                            en: 'Both answered “I Want This”',
                            de: 'Ihr habt beide „Will ich“ gewählt',
                            fr: 'Vous avez tous deux choisi « Je veux »',
                            es: 'Ambos eligieron «Lo quiero»',
                            it: 'Entrambi avete scelto «Lo voglio»',
                            pt: 'Ambos escolheram «Eu quero»',
                          })
                        : pick(locale, {
                            tr: 'Ortak Merak (İsterim + Belki)',
                            en: 'Shared Curiosity (Want + Maybe)',
                            de: 'Gemeinsame Neugier (Will ich + Vielleicht)',
                            fr: 'Curiosité partagée (Je veux + Peut-être)',
                            es: 'Curiosidad mutua (Quiero + Quizás)',
                            it: 'Curiosità condivisa (Lo voglio + Forse)',
                            pt: 'Curiosidade mútua (Quero + Talvez)',
                          })}
                    </p>
                    <p className="font-display text-2xl text-[#F8F5FF] leading-snug">
                      {lt(m.text, locale)}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}

            <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="min-h-[48px] rounded-2xl bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors"
              >
                {t(locale, 'desirePlaySession')}
              </button>
              <button
                type="button"
                onClick={() => setPhase('history')}
                className="min-h-[48px] rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15 text-[#C4B5FD] text-sm font-medium hover:border-[#8B5CF6] transition-colors"
              >
                {t(locale, 'desireHistory')} ({state.desireMatches.length})
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto w-full space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-semibold text-[#F8F5FF]">
                {t(locale, 'desireHistory')}
              </h2>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="min-h-[40px] px-4 rounded-xl bg-[#8B5CF6] text-xs font-medium text-[#F8F5FF]"
              >
                {t(locale, 'desirePlaySession')}
              </button>
            </div>

            {state.desireMatches.length === 0 ? (
              <div className="rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 p-8 text-center text-sm text-[#A49AB8]">
                {pick(locale, {
                  tr: 'Henüz ortak eşleşmeniz yok. İlk oturumu başlatarak ortak arzularınızı keşfedin.',
                  en: 'No shared matches yet. Start your first session to unlock mutual desires.',
                  de: 'Noch keine gemeinsamen Treffer. Startet eure erste Sitzung, um gemeinsame Wünsche zu entdecken.',
                  fr: 'Aucun match partagé pour le moment. Lancez votre première session pour découvrir vos désirs communs.',
                  es: 'Aún no hay coincidencias. Empiecen su primera sesión para descubrir deseos mutuos.',
                  it: 'Ancora nessun match condiviso. Avviate la prima sessione per scoprire i vostri desideri comuni.',
                  pt: 'Ainda não há combinações. Comecem a primeira sessão para revelar desejos em comum.',
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {state.desireMatches.map((m) => (
                  <div
                    key={m.id}
                    className="p-5 rounded-2xl bg-[#120B20] border border-[#C4B5FD]/15"
                  >
                    <p className="text-xs text-[#A49AB8] font-mono-tabular mb-1.5">
                      {new Date(m.matchedAt).toLocaleDateString(getLocaleBcp47(locale))}
                      {' · '}
                      {m.matchType === 'mutual-yes'
                        ? pick(locale, {
                            tr: 'Tam Eşleşme',
                            en: 'Mutual Yes',
                            de: 'Voller Treffer',
                            fr: 'Match mutuel',
                            es: 'Coincidencia total',
                            it: 'Match perfetto',
                            pt: 'Combinação total',
                          })
                        : pick(locale, {
                            tr: 'Ortak Merak',
                            en: 'Shared Curiosity',
                            de: 'Gemeinsame Neugier',
                            fr: 'Curiosité partagée',
                            es: 'Curiosidad mutua',
                            it: 'Curiosità condivisa',
                            pt: 'Curiosidade mútua',
                          })}
                    </p>
                    <p className="font-display text-xl text-[#F8F5FF]">{lt(m.text, locale)}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </GameShell>
  );
};
