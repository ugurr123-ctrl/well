import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { fairRandomInt } from '../../data/contentEngine';
import { GAMES_CATALOG, type GameMeta } from '../../data/gamesCatalog';
import { lt, pick } from '../../i18n/translations';
import type { GameId, LocalizedText, SupportedLocale } from '../../types/veloura';
import { haptics } from '../../utils/haptics';
import { soundEngine } from '../../utils/soundEngine';
import { GameEmblem } from '../ui/GameEmblem';

interface TonightSurpriseLauncherProps {
  locale: SupportedLocale;
  isPremium: boolean;
  reducedMotion: boolean;
  onLaunchGame: (gameId: GameId) => void;
}

interface AmbiancePairing {
  mood: LocalizedText;
  lighting: LocalizedText;
  openingCue: LocalizedText;
}

const AMBIANCE_PAIRINGS: AmbiancePairing[] = [
  {
    mood: {
      tr: 'Loş Işık & Yavaş Ritim',
      en: 'Dim Light & Slow Rhythm',
      de: 'Gedimmtes Licht & langsamer Takt',
      fr: 'Lumière tamisée & rythme lent',
      es: 'Luz tenue y ritmo lento',
      it: 'Luce soffusa e ritmo lento',
      pt: 'Luz baixa e ritmo lento',
    },
    lighting: {
      tr: 'Sıcak loş aydınlatma',
      en: 'Warm low lighting',
      de: 'Warmes, sanftes Licht',
      fr: 'Éclairage chaud et tamisé',
      es: 'Iluminación cálida y suave',
      it: 'Luce calda e soffusa',
      pt: 'Iluminação quente e baixa',
    },
    openingCue: {
      tr: 'Işıkları kısın, birbirinize bir adım yaklaşın ve ilk turu fısıltıyla açın.',
      en: 'Dim the lights, lean a little closer, and open the first round in a whisper.',
      de: 'Dimmt das Licht, rückt ein Stück näher und beginnt die erste Runde im Flüsterton.',
      fr: 'Tamisez la lumière, rapprochez-vous et ouvrez le premier tour en chuchotant.',
      es: 'Bajad la luz, acercaos un poco más y abrid la primera ronda en susurros.',
      it: 'Abbassate le luci, avvicinatevi un po’ e aprite il primo round sussurrando.',
      pt: 'Diminuam a luz, aproximem-se um pouco e abram a primeira rodada num sussurro.',
    },
  },
  {
    mood: {
      tr: 'Gece Yarısı Çekimi',
      en: 'Midnight Magnetism',
      de: 'Mitternachtsmagnetismus',
      fr: 'Magnétisme de minuit',
      es: 'Magnetismo de medianoche',
      it: 'Magnetismo di mezzanotte',
      pt: 'Magnetismo da meia-noite',
    },
    lighting: {
      tr: 'Sessiz odak',
      en: 'Quiet focus',
      de: 'Stiller Fokus',
      fr: 'Calme absolu',
      es: 'Enfoque tranquilo',
      it: 'Calma profonda',
      pt: 'Foco silencioso',
    },
    openingCue: {
      tr: 'Bildirimleri kapatın; başlamadan önce 20 saniye hiç konuşmadan göz göze kalın.',
      en: 'Silence notifications and hold twenty quiet seconds of eye contact before starting.',
      de: 'Schaltet Mitteilungen stumm und haltet vor dem Start 20 stille Sekunden Blickkontakt.',
      fr: 'Coupez les notifications et soutenez vos regards 20 secondes en silence avant de commencer.',
      es: 'Silenciad las notificaciones y mantened 20 segundos de mirada en silencio antes de empezar.',
      it: 'Silenziate le notifiche e tenete 20 secondi di sguardo silenzioso prima di iniziare.',
      pt: 'Silenciem as notificações e mantenham 20 segundos de olhar silencioso antes de começar.',
    },
  },
  {
    mood: {
      tr: 'Flörtöz Kıvılcım',
      en: 'Playful Spark',
      de: 'Verspielter Funke',
      fr: 'Étincelle complice',
      es: 'Chispa coqueta',
      it: 'Scintilla complice',
      pt: 'Faísca sedutora',
    },
    lighting: {
      tr: 'Hafif müzik eşliğinde',
      en: 'Soft background music',
      de: 'Leise Hintergrundmusik',
      fr: 'Musique douce en fond',
      es: 'Música suave de fondo',
      it: 'Musica soffusa di sottofondo',
      pt: 'Música suave ao fundo',
    },
    openingCue: {
      tr: 'İkinize de birer içecek alın, omuz omuza yerleşin ve geceyi akışına bırakın.',
      en: 'Pour two drinks, settle shoulder to shoulder, and let tonight unfold spontaneously.',
      de: 'Schenkt euch zwei Drinks ein, rückt Schulter an Schulter und lasst den Abend fließen.',
      fr: 'Servez deux verres, installez-vous épaule contre épaule et laissez la soirée s’écrire.',
      es: 'Servíos dos copas, sentaos hombro con hombro y dejad que la noche fluya sola.',
      it: 'Versate due drink, sistematevi spalla a spalla e lasciate che la serata fluisca.',
      pt: 'Sirvam duas bebidas, sentem-se lado a lado e deixem a noite fluir naturalmente.',
    },
  },
  {
    mood: {
      tr: 'Yakın Temas & Sıcaklık',
      en: 'Close Touch & Warmth',
      de: 'Nähe & Wärme',
      fr: 'Chaleur & proximité',
      es: 'Cercanía y calidez',
      it: 'Contatto e calore',
      pt: 'Toque e calor',
    },
    lighting: {
      tr: 'Yumuşak başucu ışığı',
      en: 'Soft bedside glow',
      de: 'Sanftes Nachttischlicht',
      fr: 'Lueur douce de chevet',
      es: 'Luz cálida de mesilla',
      it: 'Luce morbida sul comodino',
      pt: 'Luz suave de cabeceira',
    },
    openingCue: {
      tr: 'Başlamadan önce partnerinin elini tut; her yeni turda bir adım daha yaklaşın.',
      en: 'Hold your partner’s hand before tapping start, and move closer with every round.',
      de: 'Halte vor dem Start die Hand deines Partners und rückt mit jeder Runde noch näher.',
      fr: 'Tiens la main de ton partenaire avant de lancer, puis rapprochez-vous à chaque tour.',
      es: 'Toma la mano de tu pareja antes de empezar y acercaos un poco más en cada ronda.',
      it: 'Tieni la mano del tuo partner prima di iniziare e avvicinatevi di più a ogni turno.',
      pt: 'Segure a mão do seu par antes de começar e aproximem-se mais a cada rodada.',
    },
  },
  {
    mood: {
      tr: 'Cesur & Meraklı Gece',
      en: 'Bold & Curious Evening',
      de: 'Mutige & neugierige Nacht',
      fr: 'Soirée audacieuse & curieuse',
      es: 'Noche atrevida y curiosa',
      it: 'Notte audace e curiosa',
      pt: 'Noite ousada e curiosa',
    },
    lighting: {
      tr: 'Loş & mahrem ortam',
      en: 'Low intimate ambiance',
      de: 'Gedimmte, intime Atmosphäre',
      fr: 'Ambiance feutrée et intime',
      es: 'Ambiente íntimo y tenue',
      it: 'Atmosfera intima e soffusa',
      pt: 'Clima íntimo e reservado',
    },
    openingCue: {
      tr: 'Bu gece tek kural merak: acele etmeden, dürüstçe ve tamamen birbirinize odaklanarak.',
      en: 'One rule tonight: pure curiosity — unhurried, honest, and fully present together.',
      de: 'Nur eine Regel heute Nacht: pure Neugier — ehrlich, langsam und ganz füreinander da.',
      fr: 'Une seule règle ce soir : la curiosité pure — sans hâte, sincère et entièrement présents.',
      es: 'Una sola regla hoy: pura curiosidad — sin prisa, con sinceridad y plenamente presentes.',
      it: 'Una sola regola stasera: pura curiosità — sincera, lenta e pienamente presente.',
      pt: 'Uma única regra hoje: pura curiosidade — sem pressa, sincera e totalmente presente.',
    },
  },
  {
    mood: {
      tr: 'Ağırdan Alan Tutku',
      en: 'Unhurried Passion',
      de: 'Langsame Leidenschaft',
      fr: 'Passion sans hâte',
      es: 'Pasión sin prisa',
      it: 'Passione senza fretta',
      pt: 'Paixão sem pressa',
    },
    lighting: {
      tr: 'Mum veya sıcak loş ışık',
      en: 'Candlelight or warm lamp',
      de: 'Kerzen oder warmes Licht',
      fr: 'Bougies ou lampe douce',
      es: 'Velas o luz cálida',
      it: 'Candele o luce calda',
      pt: 'Velas ou abajur suave',
    },
    openingCue: {
      tr: 'İlk hamleden önce kulağına bu gece onunla baş başa olmayı ne kadar istediğini fısılda.',
      en: 'Before the first move, whisper in their ear how much you want them close tonight.',
      de: 'Flüstere deinem Partner vor dem ersten Zug ins Ohr, wie sehr du ihn heute Nacht bei dir willst.',
      fr: 'Avant le premier tour, chuchote à son oreille combien tu as envie de l’avoir tout près ce soir.',
      es: 'Antes del primer paso, susurra a su oído cuánto deseas tenerle cerca esta noche.',
      it: 'Prima della prima mossa, sussurra al suo orecchio quanto lo desideri vicino stasera.',
      pt: 'Antes da primeira jogada, sussurre no ouvido o quanto você quer ficar bem perto dele hoje.',
    },
  },
];

interface CuratedNight {
  game: GameMeta;
  ambiance: AmbiancePairing;
}

const REFERENCE_ARTWORK_SRC = '/assets/aistudio/ilk_tasarim__1__a2f3704f.png';

const TWINKLING_STARS: Array<{
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  kind: 'dot' | 'flare';
}> = [
  { top: '6%', left: '12%', size: 2.2, delay: '0.1s', duration: '2.9s', kind: 'dot' },
  { top: '11%', left: '24%', size: 6.5, delay: '0.9s', duration: '3.4s', kind: 'flare' },
  { top: '8%', left: '42%', size: 1.8, delay: '1.6s', duration: '2.6s', kind: 'dot' },
  { top: '5%', left: '61%', size: 2.4, delay: '0.4s', duration: '3.1s', kind: 'dot' },
  { top: '12%', left: '78%', size: 7.0, delay: '1.2s', duration: '3.6s', kind: 'flare' },
  { top: '7%', left: '89%', size: 2.0, delay: '2.1s', duration: '2.8s', kind: 'dot' },
  { top: '19%', left: '7%', size: 6.0, delay: '1.7s', duration: '3.2s', kind: 'flare' },
  { top: '24%', left: '19%', size: 1.9, delay: '0.5s', duration: '2.7s', kind: 'dot' },
  { top: '18%', left: '84%', size: 2.3, delay: '0.8s', duration: '3.0s', kind: 'dot' },
  { top: '27%', left: '93%', size: 5.5, delay: '2.4s', duration: '3.5s', kind: 'flare' },
  { top: '34%', left: '11%', size: 1.7, delay: '1.1s', duration: '2.5s', kind: 'dot' },
  { top: '38%', left: '88%', size: 2.1, delay: '1.9s', duration: '3.3s', kind: 'dot' },
  { top: '54%', left: '9%', size: 5.5, delay: '0.6s', duration: '3.4s', kind: 'flare' },
  { top: '60%', left: '92%', size: 6.0, delay: '1.4s', duration: '3.1s', kind: 'flare' },
  { top: '69%', left: '15%', size: 2.0, delay: '2.2s', duration: '2.9s', kind: 'dot' },
  { top: '74%', left: '84%', size: 2.2, delay: '0.3s', duration: '2.7s', kind: 'dot' },
  { top: '86%', left: '10%', size: 1.8, delay: '1.5s', duration: '3.2s', kind: 'dot' },
  { top: '89%', left: '89%', size: 5.0, delay: '0.7s', duration: '3.5s', kind: 'flare' },
  { top: '15%', left: '34%', size: 1.6, delay: '2.0s', duration: '2.4s', kind: 'dot' },
  { top: '14%', left: '68%', size: 2.0, delay: '1.3s', duration: '2.9s', kind: 'dot' },
  { top: '46%', left: '16%', size: 1.8, delay: '2.6s', duration: '3.0s', kind: 'dot' },
  { top: '48%', left: '82%', size: 1.9, delay: '0.2s', duration: '2.8s', kind: 'dot' },
];

const SHOOTING_STARS: Array<{
  top: string;
  left: string;
  width: number;
  angle: number;
  delay: string;
  duration: string;
}> = [
  // Primary upper-left meteor echoing the exact diagonal shooting star in the reference
  { top: '12%', left: '28%', width: 76, angle: 151, delay: '0.4s', duration: '4.6s' },
  // Upper-right high sky meteor
  { top: '10%', left: '82%', width: 64, angle: 155, delay: '2.1s', duration: '5.4s' },
  // Mid-left atmospheric shooting star
  { top: '28%', left: '22%', width: 52, angle: 148, delay: '3.6s', duration: '5.9s' },
  // Mid-right starlight glide
  { top: '34%', left: '92%', width: 58, angle: 153, delay: '1.3s', duration: '6.2s' },
  // Subtle lower-sky drifting meteor
  { top: '62%', left: '86%', width: 46, angle: 156, delay: '4.4s', duration: '6.5s' },
];

export const TonightSurpriseLauncher: React.FC<TonightSurpriseLauncherProps> = ({
  locale,
  isPremium,
  reducedMotion,
  onLaunchGame,
}) => {
  const [curated, setCurated] = useState<CuratedNight | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [previewTitle, setPreviewTitle] = useState<string>('');
  const lastGameIdRef = useRef<GameId | null>(null);
  const lastAmbianceIdxRef = useRef<number>(-1);
  const timersRef = useRef<number[]>([]);

  const clearPendingTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearPendingTimers();
  }, []);

  const composeSurpriseNight = () => {
    if (spinning) return;

    const playablePool = isPremium
      ? GAMES_CATALOG
      : GAMES_CATALOG.filter((g) => !g.isPremium);
    if (playablePool.length === 0) return;

    const gameCandidates =
      playablePool.length > 1
        ? playablePool.filter((g) => g.id !== lastGameIdRef.current)
        : playablePool;
    const chosenGame = gameCandidates[fairRandomInt(gameCandidates.length)];

    let ambianceIdx = fairRandomInt(AMBIANCE_PAIRINGS.length);
    if (AMBIANCE_PAIRINGS.length > 1 && ambianceIdx === lastAmbianceIdxRef.current) {
      ambianceIdx = (ambianceIdx + 1) % AMBIANCE_PAIRINGS.length;
    }
    const chosenAmbiance = AMBIANCE_PAIRINGS[ambianceIdx];

    lastGameIdRef.current = chosenGame.id;
    lastAmbianceIdxRef.current = ambianceIdx;

    clearPendingTimers();
    haptics.medium();

    if (reducedMotion) {
      soundEngine.playRevealChime();
      setCurated({ game: chosenGame, ambiance: chosenAmbiance });
      return;
    }

    setSpinning(true);
    const steps = 7;
    for (let i = 0; i < steps; i++) {
      const tId = window.setTimeout(() => {
        const sample = playablePool[fairRandomInt(playablePool.length)];
        setPreviewTitle(lt(sample.title, locale));
        soundEngine.playWheelTick(i);
      }, i * 82);
      timersRef.current.push(tId);
    }

    const doneId = window.setTimeout(() => {
      soundEngine.playRevealChime();
      haptics.reveal();
      setSpinning(false);
      setCurated({ game: chosenGame, ambiance: chosenAmbiance });
    }, steps * 82 + 120);
    timersRef.current.push(doneId);
  };

  const launcherTitle = pick(locale, {
    tr: 'Bu Geceyi Başlat',
    en: 'Start Tonight',
    de: 'Starte diese Nacht',
    fr: 'Lancer la soirée',
    es: 'Inicia esta noche',
    it: 'Inizia la serata',
    pt: 'Comece esta noite',
  });

  return (
    <section
      aria-label={launcherTitle}
      className="relative overflow-hidden rounded-[2rem] border border-[#C084FC]/28 bg-[#090412] shadow-[0_24px_64px_-22px_rgba(147,51,234,0.52),inset_0_1px_0_rgba(233,213,255,0.22)]"
      style={{
        backgroundImage:
          'radial-gradient(85% 60% at 50% 24%, rgba(139, 92, 246, 0.24) 0%, rgba(19, 9, 36, 0.85) 55%, rgba(8, 4, 16, 1) 100%)',
      }}
    >
      {/* Drifting cosmic violet cloud ambiance at lower corners (matching reference clouds) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-14 w-64 h-48 rounded-full bg-[#7E22CE]/34 blur-3xl veloura-nebula-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-12 w-72 h-52 rounded-full bg-[#9333EA]/30 blur-3xl veloura-nebula-drift"
        style={{ animationDelay: '-5.2s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-80 h-56 rounded-full bg-[#A855F7]/18 blur-3xl veloura-orb-glow"
      />

      {/* Twinkling Starfield Layer Behind & Around the Scene */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
        {TWINKLING_STARS.map((star, idx) =>
          star.kind === 'dot' ? (
            <span
              key={`st-${idx}`}
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
              className="absolute rounded-full bg-[#FFFFFF] veloura-sky-twinkle shadow-[0_0_6px_rgba(255,255,255,0.95),0_0_10px_rgba(196,181,253,0.9)]"
            />
          ) : (
            <svg
              key={`fl-${idx}`}
              width={star.size}
              height={star.size}
              viewBox="0 0 16 16"
              fill="none"
              style={{
                top: star.top,
                left: star.left,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
              className="absolute veloura-sky-twinkle text-[#FFFFFF] drop-shadow-[0_0_6px_rgba(233,213,255,1)]"
            >
              <path
                d="M8 0.5L8.55 7.45L15.5 8L8.55 8.55L8 15.5L7.45 8.55L0.5 8L7.45 7.45L8 0.5Z"
                fill="currentColor"
              />
              <circle cx="8" cy="8" r="1.5" fill="#FFFFFF" />
            </svg>
          )
        )}

        {/* Realistic Shooting Stars Gliding Across the Night Sky */}
        {!reducedMotion &&
          SHOOTING_STARS.map((m, idx) => (
            <span
              key={`meteor-${idx}`}
              style={
                {
                  top: m.top,
                  left: m.left,
                  width: `${m.width}px`,
                  height: '1.6px',
                  animationDelay: m.delay,
                  animationDuration: spinning ? '1.7s' : m.duration,
                  background:
                    'linear-gradient(90deg, rgba(168,85,247,0) 0%, rgba(216,180,254,0.45) 50%, rgba(255,255,255,1) 100%)',
                  boxShadow: '0 0 6px rgba(233,213,255,0.85)',
                  '--ma': `${m.angle}deg`,
                } as React.CSSProperties
              }
              className="absolute rounded-full veloura-sky-meteor origin-right"
            >
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3.5px] h-[3.5px] rounded-full bg-[#FFFFFF] shadow-[0_0_7px_#FFFFFF,0_0_14px_#D8B4FE]" />
            </span>
          ))}
      </div>

      {/* Upper Reference Hero Visual: Full Purple Moon, Obsidian Crescent, Amethyst Lock & Clouds */}
      <div className="relative z-10 w-full flex justify-center overflow-hidden pt-2 sm:pt-3">
        <div
          className="relative w-full max-w-[490px] aspect-[524/336] overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.42) 88%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.42) 88%, transparent 100%)',
          }}
        >
          <img
            src={REFERENCE_ARTWORK_SRC}
            alt="OnlyWe glowing purple moon, obsidian crescent and crystal padlock"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-top select-none transition-transform duration-700 ${
              spinning ? 'scale-[1.04]' : 'scale-100'
            }`}
          />
          {/* Seamless horizontal edge feathering for wider desktop viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#090412] to-transparent sm:w-14"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#090412] to-transparent sm:w-14"
          />
        </div>
      </div>

      {/* Lower Interactive Content Area (Elongated vertical sanctuary matching reference) */}
      <div className="relative z-30 -mt-3 sm:-mt-4 px-5 pb-11 sm:px-8 sm:pb-14 flex flex-col items-center text-center min-h-[248px] sm:min-h-[268px] justify-center">
        <AnimatePresence mode="wait">
          {!curated || spinning ? (
            <motion.div
              key="launcher-idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md flex flex-col items-center"
            >
              <h1 className="font-display text-[38px] sm:text-[44px] font-semibold bg-gradient-to-b from-[#FFFFFF] via-[#F5E8FF] to-[#D8B4FE] bg-clip-text text-transparent drop-shadow-[0_0_22px_rgba(192,132,252,0.72)] leading-[1.12]">
                {spinning && previewTitle ? previewTitle : launcherTitle}
              </h1>

              {/* Minimalist Glowing 4-Point Star Hairline Divider (Matching Reference) */}
              <div aria-hidden="true" className="mt-3.5 flex items-center justify-center gap-3 w-44 sm:w-52">
                <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C4B5FD]/45 to-[#F3E8FF]/85" />
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="veloura-sky-twinkle text-[#F5E8FF] drop-shadow-[0_0_8px_rgba(232,121,249,0.95)] shrink-0"
                >
                  <path
                    d="M9 0.8L10.6 7.4L17.2 9L10.6 10.6L9 17.2L7.4 10.6L0.8 9L7.4 7.4L9 0.8Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C4B5FD]/45 to-[#F3E8FF]/85" />
              </div>

              <p className="mt-3.5 text-[13.5px] sm:text-sm text-[#D8CEE8] leading-relaxed max-w-[310px] sm:max-w-sm">
                {spinning
                  ? pick(locale, {
                      tr: 'Yıldızlar bu gece için özel oyununuzu ve atmosferinizi seçiyor…',
                      en: 'Aligning a surprise game and atmosphere for tonight…',
                      de: 'Die Sterne wählen euer Überraschungsspiel und eure Stimmung…',
                      fr: 'Les étoiles choisissent votre jeu et votre ambiance du soir…',
                      es: 'Las estrellas eligen vuestro juego y ambiente para esta noche…',
                      it: 'Le stelle scelgono il gioco e l’atmosfera di stasera…',
                      pt: 'As estrelas escolhem o jogo e o clima perfeitos para hoje…',
                    })
                  : pick(locale, {
                      tr: 'Kristale dokun; bu geceye özel oyun, atmosfer ve ilk kıvılcım seçilsin.',
                      en: 'Tap below; let tonight choose your surprise game, ambiance, and opening spark.',
                      de: 'Tippe unten — lass den Abend euer Spiel, eure Stimmung und den ersten Funken wählen.',
                      fr: 'Touchez ci-dessous : laissez la nuit choisir votre jeu, l’ambiance et la première étincelle.',
                      es: 'Toca abajo y deja que la noche elija vuestro juego, ambiente y primera chispa.',
                      it: 'Tocca qui sotto: lascia che la notte scelga gioco, atmosfera e prima scintilla.',
                      pt: 'Toque abaixo e deixe a noite escolher seu jogo, clima e primeira faísca.',
                    })}
              </p>

              {/* Glowing Luminous Amethyst Glass Capsule Button (Matching Reference) */}
              <div className="relative mt-8 w-full max-w-[292px] sm:max-w-[312px]">
                {/* Ambient purple glow halo beneath the pill button */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-[#7C3AED]/45 via-[#C026D3]/55 to-[#7C3AED]/45 blur-xl opacity-85"
                />

                <button
                  type="button"
                  onClick={composeSurpriseNight}
                  disabled={spinning}
                  className="group relative w-full min-h-[54px] px-7 py-3.5 rounded-full overflow-hidden border-[1.5px] border-[#F3E8FF]/75 text-[#FFFFFF] inline-flex items-center justify-center gap-3 cursor-pointer transition-transform duration-200 hover:scale-[1.025] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D0FE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090412] shadow-[inset_0_1px_16px_rgba(255,255,255,0.28),inset_0_-6px_18px_rgba(147,51,234,0.65),0_0_28px_-4px_rgba(192,38,211,0.85)]"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(168,85,247,0.48) 0%, rgba(109,40,217,0.58) 52%, rgba(147,51,234,0.68) 100%)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                >
                  {/* Subtle silk light sheen sweeping across glass */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent veloura-btn-sheen"
                  />

                  {/* Hollow glowing 4-point star icon matching reference */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className={`relative z-10 text-[#FFFFFF] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] transition-transform duration-300 ${
                      spinning ? 'rotate-90 scale-110' : 'group-hover:scale-110'
                    }`}
                  >
                    <path
                      d="M12 2.5C12.7 8.4 15.6 11.3 21.5 12C15.6 12.7 12.7 15.6 12 21.5C11.3 15.6 8.4 12.7 2.5 12C8.4 11.3 11.3 8.4 12 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="relative z-10 text-[15px] sm:text-base font-semibold tracking-[0.18em] uppercase text-[#FFFFFF] drop-shadow-[0_1px_8px_rgba(30,10,60,0.8)] whitespace-nowrap">
                    {spinning
                      ? pick(locale, {
                          tr: 'SEÇİLİYOR',
                          en: 'PICKING',
                          de: 'WÄHLT',
                          fr: 'TIRAGE',
                          es: 'ELIGIENDO',
                          it: 'SCELTA',
                          pt: 'ESCOLHENDO',
                        })
                      : pick(locale, {
                          tr: 'BAŞLAT',
                          en: 'START',
                          de: 'STARTEN',
                          fr: 'LANCER',
                          es: 'EMPEZAR',
                          it: 'INIZIA',
                          pt: 'INICIAR',
                        })}
                  </span>
                </button>

                {/* Top & bottom specular starlight edge flares on button border (matching reference) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[2px] left-1/2 -translate-x-1/2 w-16 h-[4px] rounded-full bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent blur-[1.5px] opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-20 h-[4px] rounded-full bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent blur-[1.5px] opacity-95"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`${curated.game.id}-${curated.ambiance.mood.tr}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg flex flex-col items-center pt-1"
            >
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs text-[#E9D5FF]">
                <span>
                  {pick(locale, {
                    tr: 'Bu Gecenin Seçimi',
                    en: 'Tonight’s Alignment',
                    de: 'Wahl für heute Nacht',
                    fr: 'Sélection de ce soir',
                    es: 'Elección de esta noche',
                    it: 'Scelta di stasera',
                    pt: 'Escolha desta noite',
                  })}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lt(curated.ambiance.mood, locale)}</span>
              </div>

              <div className="mt-2.5 flex items-center justify-center gap-3">
                <GameEmblem type={curated.game.emblemType} className="w-11 h-11 shrink-0" />
                <h2 className="font-display text-3xl sm:text-4xl font-semibold bg-gradient-to-b from-[#FFFFFF] via-[#F5E8FF] to-[#D8B4FE] bg-clip-text text-transparent leading-tight">
                  {lt(curated.game.title, locale)}
                </h2>
              </div>

              <p className="mt-2.5 text-sm text-[#DDD6FE] leading-relaxed max-w-md">
                “{lt(curated.ambiance.openingCue, locale)}”
              </p>

              <p className="mt-1.5 text-xs text-[#A49AB8]">
                {lt(curated.ambiance.lighting, locale)} · {lt(curated.game.duration, locale)}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  onClick={composeSurpriseNight}
                  className="min-h-[46px] px-5 rounded-full bg-[#1C122B]/85 hover:bg-[#2A1B42] border border-[#C4B5FD]/30 text-xs sm:text-sm font-medium text-[#E9D5FF] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>
                    {pick(locale, {
                      tr: 'Başka Seç',
                      en: 'Shuffle',
                      de: 'Neu wählen',
                      fr: 'Autre choix',
                      es: 'Cambiar',
                      it: 'Cambia',
                      pt: 'Sortear outro',
                    })}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTap();
                    haptics.medium();
                    onLaunchGame(curated.game.id);
                  }}
                  className="min-h-[46px] px-6 rounded-full border border-[#F3E8FF]/65 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:from-[#9333EA] hover:to-[#C026D3] text-xs sm:text-sm font-semibold text-[#FFFFFF] inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 shadow-[0_0_26px_-4px_rgba(192,38,211,0.88)]"
                >
                  <span>
                    {pick(locale, {
                      tr: 'Oyunu Başlat',
                      en: 'Play Now',
                      de: 'Jetzt spielen',
                      fr: 'Jouer maintenant',
                      es: 'Jugar ahora',
                      it: 'Gioca ora',
                      pt: 'Jogar agora',
                    })}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
