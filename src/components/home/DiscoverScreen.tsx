import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  Flame,
  RefreshCw,
} from 'lucide-react';
import { GAMES_CATALOG, GENERATED_ASSETS, getTodayDailyTask } from '../../data/gamesCatalog';
import { lt, pick, t } from '../../i18n/translations';
import type { GameId, LocalizedText, VelouraState } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';
import { GameEmblem } from '../ui/GameEmblem';
import { VelouraImage } from '../ui/VelouraImage';
import { TonightSurpriseLauncher } from './TonightSurpriseLauncher';

interface DiscoverScreenProps {
  state: VelouraState;
  onOpenGame: (gameId: GameId) => void;
  onNavigateGames: () => void;
  onOpenPremium: () => void;
  onToggleDailyTask: (dateKey: string) => void;
}

const DESIRE_SPARKS: LocalizedText[] = [
  {
    tr: 'Partnerinin kulağına bu gece onda en çok arzuladığın detayı fısılda.',
    en: 'Whisper in your partner’s ear the one detail you crave most about them tonight.',
    de: 'Flüstere deinem Partner ins Ohr, welches Detail du heute Nacht am meisten an ihm begehrst.',
    fr: 'Chuchote à l’oreille de ton partenaire le détail que tu désires le plus chez lui ce soir.',
    es: 'Susurra al oído de tu pareja el detalle que más deseas de él esta noche.',
    it: 'Sussurra all’orecchio del tuo partner il dettaglio che desideri di più stasera.',
    pt: 'Sussurre no ouvido do seu par o detalhe que você mais deseja nele hoje à noite.',
  },
  {
    tr: 'Işıkları kısın; 90 saniye boyunca tek kelime etmeden göz göze bakıp yavaşça yaklaşın.',
    en: 'Dim the lights; hold unbroken eye contact for 90 seconds and slowly lean closer.',
    de: 'Dimmt das Licht, haltet 90 Sekunden lang stummen Blickkontakt und kommt euch langsam näher.',
    fr: 'Tamisez la lumière, soutenez vos regards 90 secondes sans parler et rapprochez-vous lentement.',
    es: 'Bajad la luz, mantened la mirada 90 segundos sin hablar y acercaos despacio.',
    it: 'Abbassate le luci, tenete lo sguardo per 90 secondi senza parlare e avvicinatevi piano.',
    pt: 'Diminuam a luz, mantenham o olhar por 90 segundos em silêncio e aproximem-se devagar.',
  },
  {
    tr: 'Gözlerini kapatmasını iste ve sadece dudaklarınla üç farklı noktasına yavaşça dokun.',
    en: 'Ask them to close their eyes and place three unhurried kisses wherever you choose.',
    de: 'Bitte deinen Partner, die Augen zu schließen, und schenke ihm drei langsame Küsse an Orten deiner Wahl.',
    fr: 'Demande-lui de fermer les yeux et dépose trois baisers lents où tu le souhaites.',
    es: 'Pídele que cierre los ojos y deja tres besos lentos donde tú elijas.',
    it: 'Chiedigli di chiudere gli occhi e lascia tre baci lenti nei punti che scegli tu.',
    pt: 'Peça que feche os olhos e dê três beijos lentos nos lugares que você escolher.',
  },
  {
    tr: 'Bu gece 10 dakikalığına tüm kontrolü biriniz alsın; diğeri sadece ana teslim olsun.',
    en: 'For ten unhurried minutes tonight, one partner leads completely while the other simply feels.',
    de: 'Für zehn ruhige Minuten übernimmt heute einer die volle Führung, während der andere nur genießt.',
    fr: 'Pendant dix minutes ce soir, l’un prend entièrement les commandes tandis que l’autre se laisse porter.',
    es: 'Durante diez minutos esta noche, uno lleva todo el control mientras el otro solo se entrega.',
    it: 'Per dieci minuti stasera uno guida completamente mentre l’altro si lascia andare.',
    pt: 'Por dez minutos hoje à noite, um assume todo o controle enquanto o outro apenas sente.',
  },
  {
    tr: 'Telefonları uzaklaştırın; boyun ve omuzlardan başlayan sıcak bir dokunuşla geceyi açın.',
    en: 'Set phones aside and open the night with slow, warm touch along the neck and shoulders.',
    de: 'Legt die Handys weg und eröffnet den Abend mit warmen, langsamen Berührungen an Nacken und Schultern.',
    fr: 'Éloignez les téléphones et ouvrez la soirée par des caresses lentes et chaudes sur la nuque et les épaules.',
    es: 'Apartad los teléfonos y abrid la noche con caricias lentas y cálidas en cuello y hombros.',
    it: 'Allontanate i telefoni e aprite la serata con tocchi lenti e caldi su collo e spalle.',
    pt: 'Afastem os celulares e abram a noite com toques lentos e quentes no pescoço e ombros.',
  },
  {
    tr: 'Birbirinize daha önce söylemediğiniz küçük bir arzuyu tek cümlede itiraf edin.',
    en: 'Confess one quiet desire to each other in a single honest sentence.',
    de: 'Gesteht euch in einem einzigen ehrlichen Satz einen kleinen, noch unausgesprochenen Wunsch.',
    fr: 'Confiez-vous en une seule phrase sincère un petit désir encore jamais avoué.',
    es: 'Confesaos en una sola frase sincera un pequeño deseo que aún no habíais dicho.',
    it: 'Confessatevi in una sola frase sincera un piccolo desiderio mai detto prima.',
    pt: 'Confessem um ao outro em uma única frase sincera um pequeno desejo nunca dito.',
  },
];

const QUICK_FEATURED_IDS: GameId[] = ['passion-dice', 'passion-wheel', 'night-cards'];

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  state,
  onOpenGame,
  onNavigateGames,
  onToggleDailyTask,
}) => {
  const locale = state.settings.language;
  const [sparkOffset, setSparkOffset] = useState(0);

  const dailyTask = getTodayDailyTask();
  const isDailyDone = state.dailyTaskCompletedDate === dailyTask.dateKey;
  const sparkText = lt(
    DESIRE_SPARKS[(new Date().getDate() + sparkOffset) % DESIRE_SPARKS.length],
    locale
  );

  const featuredQuick = QUICK_FEATURED_IDS.map((id) =>
    GAMES_CATALOG.find((g) => g.id === id)
  ).filter((g): g is NonNullable<typeof g> => Boolean(g));

  const launch = (id: GameId) => {
    soundEngine.playTap();
    haptics.light();
    onOpenGame(id);
  };

  return (
    <div className="space-y-7 sm:space-y-9 pb-24 lg:pb-12 w-full min-w-0">
      {/* 0. Sürpriz Gece Başlatıcı — Top Interactive Crystal Ritual */}
      <TonightSurpriseLauncher
        locale={locale}
        isPremium={state.premium.isActive}
        reducedMotion={state.settings.reducedMotion}
        onLaunchGame={onOpenGame}
      />

      {/* 1. Featured Spotlight — Gizli Arzular */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => launch('secret-desires')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && launch('secret-desires')}
        className="group relative overflow-hidden rounded-[2rem] border border-[#C4B5FD]/15 veloura-rim cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[300px] lg:min-h-[340px]">
          <div className="relative lg:col-span-7 min-h-[200px] lg:min-h-full overflow-hidden">
            <VelouraImage
              src={GENERATED_ASSETS.secretDesiresCrystal}
              alt="Gizli Arzular — Faceted obsidian heart locket unlocked by glowing amethyst crystal key"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              fallbackEmblem="lock-heart"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#120B20] via-[#120B20]/40 to-transparent" />
          </div>

          <div className="lg:col-span-5 bg-[#120B20] p-6 sm:p-8 flex flex-col justify-between relative z-10">
            <div>
              <div className="text-xs text-[#C4B5FD] flex items-center gap-2">
                <span>{t(locale, 'heroSpotlightLabel')}</span>
                {state.desireMatches.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {state.desireMatches.length} {t(locale, 'heroMatchesCount')}
                    </span>
                  </>
                )}
              </div>

              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5FF] leading-tight">
                {lt(GAMES_CATALOG[0].title, locale)}
              </h2>

              <p className="mt-2.5 text-sm text-[#A49AB8] leading-relaxed">
                {pick(locale, {
                  tr: 'Gizlice seçin; yalnızca ikinizin de arzuladığı anlar açığa çıksın.',
                  en: 'Choose in private; only the desires you both share ever unlock.',
                  de: 'Wählt im Geheimen — nur Wünsche, die ihr beide teilt, werden enthüllt.',
                  fr: 'Choisissez en secret ; seuls les désirs que vous partagez tous deux se révèlent.',
                  es: 'Elegid en secreto; solo se revelan los deseos que ambos compartís.',
                  it: 'Scegliete in segreto; si svelano solo i desideri che condividete entrambi.',
                  pt: 'Escolham em segredo; apenas os desejos compartilhados pelos dois se revelam.',
                })}
              </p>
            </div>

            <div className="mt-6">
              <span className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#8B5CF6] group-hover:bg-[#A855F7] text-[#F8F5FF] text-sm font-medium transition-colors whitespace-nowrap shadow-[0_0_24px_-6px_rgba(168,85,247,0.75)]">
                <span>{t(locale, 'heroSpotlightCta')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. Minimal Desire-Sparking Whisper Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1C122B]/90 via-[#120B20] to-[#08060D] border border-[#A855F7]/25 p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-xl min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#C4B5FD]">
              <Flame className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>
                {pick(locale, {
                  tr: 'Gecenin Kıvılcımı',
                  en: 'Tonight’s Spark',
                  de: 'Funke des Abends',
                  fr: 'Étincelle du soir',
                  es: 'Chispa de la noche',
                  it: 'Scintilla della sera',
                  pt: 'Faísca da noite',
                })}
              </span>
            </div>
            <p className="mt-2.5 font-display text-2xl sm:text-[26px] font-medium text-[#F8F5FF] leading-snug">
              “{sparkText}”
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playCardFlip();
                haptics.light();
                setSparkOffset((v) => v + 1);
              }}
              aria-label={pick(locale, {
                tr: 'Yeni kıvılcım',
                en: 'New spark',
                de: 'Neuer Impuls',
                fr: 'Nouvelle étincelle',
                es: 'Nueva chispa',
                it: 'Nuova scintilla',
                pt: 'Nova faísca',
              })}
              className="min-h-[44px] min-w-[44px] rounded-2xl bg-[#1C122B] hover:bg-[#2A1B42] border border-[#C4B5FD]/15 text-[#C4B5FD] flex items-center justify-center transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playRevealChime();
                haptics.medium();
                onToggleDailyTask(dailyTask.dateKey);
              }}
              className={`min-h-[44px] px-4 rounded-2xl text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                isDailyDone
                  ? 'bg-[#8B5CF6]/25 text-[#C4B5FD] border border-[#8B5CF6]/50'
                  : 'bg-[#8B5CF6] hover:bg-[#A855F7] text-[#F8F5FF]'
              }`}
            >
              {isDailyDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              <span>{isDailyDone ? t(locale, 'dailyTaskDone') : t(locale, 'dailyTaskMark')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Compact Quick-Start Trio + All Games Link */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8F5FF]">
            {t(locale, 'secTonight')}
          </h2>
          <button
            type="button"
            onClick={onNavigateGames}
            className="text-xs sm:text-sm text-[#C4B5FD] hover:text-[#F8F5FF] transition-colors inline-flex items-center gap-1 min-h-[38px] whitespace-nowrap shrink-0"
          >
            <span>{t(locale, 'seeAllGames')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {featuredQuick.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => launch(game.id)}
              className="group text-left p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#120B20] border border-[#C4B5FD]/10 hover:border-[#A855F7]/55 transition-all flex flex-col justify-between min-h-[126px] sm:min-h-[148px] min-w-0"
            >
              <GameEmblem type={game.emblemType} className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
              <div className="mt-3">
                <h3 className="font-display text-base sm:text-xl font-semibold text-[#F8F5FF] group-hover:text-[#E9D5FF] leading-tight line-clamp-2 transition-colors">
                  {lt(game.title, locale)}
                </h3>
                <p className="mt-1 hidden sm:block text-xs text-[#A49AB8] line-clamp-1">
                  {lt(game.subtitle, locale)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Quiet Recent Strip (only shown once the couple has played) */}
      {state.recentSessions.length > 0 && (
        <section className="space-y-3">
          <p className="text-xs text-[#A49AB8] tracking-wide">
            {t(locale, 'secContinue')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {state.recentSessions.slice(0, 2).map((session) => {
              const meta = GAMES_CATALOG.find((g) => g.id === session.gameId);
              if (!meta) return null;
              return (
                <button
                  key={session.gameId}
                  type="button"
                  onClick={() => launch(meta.id)}
                  className="w-full p-3.5 rounded-2xl bg-[#120B20]/90 border border-[#C4B5FD]/10 hover:border-[#8B5CF6]/50 flex items-center justify-between gap-3 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <GameEmblem type={meta.emblemType} className="w-9 h-9 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#F8F5FF] truncate">
                        {lt(meta.title, locale)}
                      </p>
                      <p className="text-[11px] text-[#A49AB8] font-mono-tabular">
                        {session.roundsPlayed} {t(locale, 'roundsPlayed')}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#C4B5FD] shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
