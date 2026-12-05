import { lookupContentLocale } from '../data/locales';
import type { AnyLocale, ExtraLocale, LocalizedText, SupportedLocale } from '../types/veloura';
import { extraTranslations } from './localesExtra';

export const AVAILABLE_LOCALES: {
  code: AnyLocale;
  label: string;
  native: string;
  bcp47: string;
  ready: boolean;
}[] = [
  { code: 'tr', label: 'Turkish', native: 'Türkçe', bcp47: 'tr-TR', ready: true },
  { code: 'en', label: 'English', native: 'English', bcp47: 'en-US', ready: true },
  { code: 'de', label: 'German', native: 'Deutsch', bcp47: 'de-DE', ready: true },
  { code: 'fr', label: 'French', native: 'Français', bcp47: 'fr-FR', ready: true },
  { code: 'es', label: 'Spanish', native: 'Español', bcp47: 'es-ES', ready: true },
  { code: 'it', label: 'Italian', native: 'Italiano', bcp47: 'it-IT', ready: true },
  { code: 'pt', label: 'Portuguese', native: 'Português', bcp47: 'pt-BR', ready: true },
];

export const translations = {
  tr: {
    brand: 'OnlyWe',
    slogan: 'İkinize ait bir dünya.',
    skip: 'Atla',
    next: 'Devam Et',
    back: 'Geri',
    start: 'Başla',
    close: 'Kapat',
    save: 'Kaydet',
    cancel: 'Vazgeç',
    reset: 'Sıfırla',
    delete: 'Sil',
    add: 'Ekle',
    done: 'Tamamlandı',
    play: 'Oyna',
    playAgain: 'Tekrar Oyna',
    passCard: 'Pas Geç',
    exitGame: 'Oyundan Çık',
    all: 'Tümü',
    premium: 'Premium',
    free: 'Ücretsiz',
    offlineMode: 'Çevrimdışı Mod — Yerel oyunlar hazır',
    installApp: 'Uygulamayı Yükle',
    installIOS: 'Ana Ekrana Ekle',
    iosGuideTitle: 'iPhone / iPad’e Yükle',
    iosGuideStep1: 'Safari alt çubuğundaki Paylaş simgesine dokunun.',
    iosGuideStep2: 'Aşağı kaydırıp Ana Ekrana Ekle seçeneğini seçin.',

    // Onboarding
    onboarding1Title: 'Birbirinizi yeniden keşfedin.',
    onboarding1Body: 'Derin sohbetler, zarif dokunuşlar ve ikinize özel ritüellerle bağınızı tazeleyin.',
    onboarding2Title: 'Sıradan geceleri unutulmaz anlara dönüştürün.',
    onboarding2Body: '12 özgün çift oyunu, 1.500’den fazla kartlık genişletilebilir kütüphane.',
    onboarding3Title: 'Sadece ikinizin bildiği bir dünya yaratın.',
    onboarding3Body: 'Özel cevaplarınız korunur; karşılıklı rıza ve kişisel sınırlar her zaman önceliğinizdir.',

    consentTitle: '18+ Onay ve Karşılıklı Rıza',
    consentSubtitle: 'OnlyWe, yalnızca 18 yaş ve üzerindeki gerçek çiftler için tasarlanmıştır.',
    consentAgeCheck: '18 yaşından büyük olduğumu onaylıyorum.',
    consentMutualCheck: 'Tüm oyunlarda karşılıklı rızaya ve partnerimin sınırlarına saygı göstereceğimi kabul ediyorum. İstediğimiz an pas geçebiliriz.',
    consentPrivacyNote: 'Hesap oluşturmanız gerekmez. Tüm yerel oyun verileriniz yalnızca cihazınızda saklanır ve yapay zekâ servislerine gönderilmez.',
    consentContinue: 'Onayla ve Devam Et',

    modeTitle: 'Bu gece nasıl oynayacaksınız?',
    modeSubtitle: 'İsterseniz hemen aynı telefondan çevrimdışı başlayın, isterseniz partnerinizle uzaktan eşleşin.',
    partnerALabel: 'Birinci Partner',
    partnerBLabel: 'İkinci Partner',
    partnerAPlaceholder: 'Örn. Deniz',
    partnerBPlaceholder: 'Örn. Arda',
    modeLocalTitle: 'Aynı telefondan oyna',
    modeLocalDesc: 'İnternet bağlantısı gerekmez. Hesap oluşturmadan tüm yerel oyunları anında oynayın.',
    modeRemoteTitle: 'Partnerinle eşleş',
    modeRemoteDesc: '6 haneli oda kodu ve davet bağlantısıyla farklı konumlardan gerçek zamanlı oynayın.',

    // Greetings
    greetMorning: 'Günaydın',
    greetAfternoon: 'İyi günler',
    greetEvening: 'İyi akşamlar',
    greetNight: 'İyi geceler',
    homeHeadline: 'Bu gece birbirinizi yeniden keşfedin.',
    homeSubline: 'Gizli arzular, samimi sorular ve ikinize özel gece ritüelleri.',

    // Home sections
    heroSpotlightLabel: 'Öne Çıkan Deneyim',
    heroSpotlightCta: 'Gizli Arzuları Başlat',
    heroMatchesCount: 'ortak eşleşme',
    secTonight: 'Bu gece ne oynuyoruz?',
    secPopular: 'En popüler oyunlar',
    secRomanticStart: 'Romantik bir başlangıç',
    secExploreBold: 'Cesaretini keşfet',
    secDailyTask: 'Günün çift görevi',
    secContinue: 'Kaldığın yerden devam et',
    secRecommendations: 'İkinize özel öneriler',
    dailyTaskDone: 'Bugünün görevi tamamlandı',
    dailyTaskMark: 'Görevi Tamamla',
    seeAllGames: 'Tümünü Gör',

    // Navigation
    navDiscover: 'Keşfet',
    navGames: 'Oyunlar',
    navUs: 'Biz',
    navProfile: 'Profil',

    // Games catalog
    gamesTitle: 'Çift Oyunları',
    gamesSubtitle: 'Her biri özgün mekaniklere sahip 12 interaktif deneyim.',
    searchGames: 'Oyun veya kategori ara...',
    filterAll: 'Tümü',
    filterRomantic: 'Romantik',
    filterPlayful: 'Eğlenceli',
    filterIntimate: 'Yakınlaşma',
    filterDeep: 'Derin Sohbet',
    roundsPlayed: 'tur oynandı',
    cardsInDeck: 'kartlık seri',

    // Categories
    cat_romance: 'Romantizm',
    cat_flirt: 'Flört',
    cat_emotional: 'Duygusal Yakınlık',
    cat_physical: 'Fiziksel Yakınlık',
    cat_communication: 'İletişim',
    cat_fun: 'Eğlence',
    cat_deep_talk: 'Derin Sohbet',
    cat_activities: 'Çift Aktiviteleri',
    cat_discovery: 'İlişkiyi Keşfetme',
    cat_dare: 'Cesaret',

    // Intensities
    int_romantic: 'Romantik',
    int_flirty: 'Flörtöz',
    int_passionate: 'Tutkulu',
    int_bold: 'Cesur',

    // Common game UI
    handoffTitle: 'Telefonu Partnerine Ver',
    handoffReady: 'Hazırım, Ekranı Aç',
    privacyShieldNote: 'Diğer partnerin cevapları tamamen gizli tutulur.',
    turnOf: 'Sıra:',
    round: 'Tur',
    remaining: 'Kalan',
    reshuffle: 'Desteyi Karıştır',
    favorited: 'Favorilerde',
    addFavorite: 'Favorile',
    changeLevel: 'Seviye',
    consentReminder: 'Karşılıklı rıza önceliklidir — dilediğin kartı pas geçebilirsin.',

    // Secret Desires
    desireYes: 'İsterim',
    desireMaybe: 'Belki',
    desireNo: 'İstemiyorum',
    desireMatchTitle: 'Ortak Bir Arzu Keşfettiniz',
    desireMatchSubtitle: 'İkiniz de bunu deneyimlemek istiyorsunuz.',
    desireNoMatchesYet: 'Bu turda ortak eşleşme çıkmadı, ancak hiçbir olumsuz cevap paylaşılmadı.',
    desireHistory: 'Eşleşme Geçmişi',
    desirePlaySession: 'Yeni Oturum',
    desirePrivacyGuarantee: 'İstemiyorum dediğiniz kartlar partnerinize asla gösterilmez.',

    // Wheel
    spinWheel: 'Çarkı Çevir',
    spinning: 'Dönüyor...',
    partnerChooses: 'Partnerin Seçsin',

    // Truth or Dare
    truth: 'Doğruluk',
    dare: 'Cesaret',
    chooseTruthOrDare: 'Doğruluk mu, Cesaret mi?',

    // How Well
    howWellAnswerPrompt: 'Kendi cevabını gizlice seç:',
    howWellGuessPrompt: 'Partnerin hangisini seçti?',
    howWellScoreTitle: 'Uyum Puanınız',
    howWellDisclaimer: 'Bu uyum puanı yalnızca eğlence ve sohbet başlatma amaçlıdır.',
    howWellDiscoveries: 'Birbiriniz Hakkında Keşfettikleriniz',
    howWellCorrect: 'Doğru Tahmin',

    // Dice
    rollDice: 'Zarları At',
    shakeToRoll: 'Sallayarak At',
    shakeActive: 'Sallama Algılama Açık',
    diceConsentTitle: 'Ortak Kategori Onayı',
    diceConsentDesc: 'Yalnızca ikinizin de onayladığı kategoriler zarlara dahil edilir.',
    diceActivity: 'Aktivite',
    diceStyle: 'Süre / Tema',

    // Confess
    confessTimer: 'Zamanlayıcı',
    confessTimerOff: 'Kapalı',
    confessDepth1: 'Hafif Başlangıç',
    confessDepth2: 'Samimi Paylaşım',
    confessDepth3: 'Derin İtiraf',

    // Would You Rather
    wyrMatched: 'Aynı Seçimi Yaptınız!',
    wyrDifferent: 'Farklı Dünyalar — Harika Bir Sohbet Konusu',
    wyrReveal: 'Seçimleri Aç',

    // Secret Mission
    missionAccept: 'Görevimi Gizlice Gördüm',
    missionTimerDuration: 'Görev Süresi',
    missionActiveTitle: 'Gizli Görevler Aktif',
    missionActiveDesc: 'Partnerine hissettirmeden görevini tamamlamaya çalış. Süre bitince görevler açıklanır.',
    missionPeekA: 'Görevini Gizlice Hatırla',
    missionRevealNow: 'Süreyi Bitir ve Görevleri Açıkla',
    missionRevealedTitle: 'Gizli Görevler Açıklandı',

    // 7 Nights
    sevenNightsDay: 'Gece',
    sevenNightsActivity: 'Gecenin Aktivitesi',
    sevenNightsTalk: 'Derin Sohbet Konusu',
    sevenNightsTask: 'Çift Görevi',
    sevenNightsReminder: 'Akşam Hatırlatıcısı (Gizli Metin)',
    sevenNightsMarkComplete: 'Bu Geceyi Tamamla',
    sevenNightsCompleted: 'Tamamlandı',

    // Romantic Roulette
    rouletteSpin: 'Sürpriz Planı Seç',
    rouletteDuration: 'Süre',
    rouletteType: 'Atmosfer',

    // Tonight You Choose
    tonightPickPrompt: 'Bu gece moduna uyan en az 2 aktivite seç:',
    tonightBuildPlan: 'Ortak Gece Planını Oluştur',
    tonightPlanTitle: 'İkinize Özel Bu Gece Planı',
    tonightSaveMemory: 'Bu Planı Anılara Kaydet',

    // Us Page
    usTitle: 'Bizim Alanımız',
    daysTogether: 'Birlikte Geçen Gün',
    specialDates: 'Özel Tarihler',
    completedGames: 'Tamamlanan Oyun',
    favoriteGames: 'Favori Oyunlar',
    sharedMatches: 'Ortak Eşleşmeler',
    coupleGoals: 'Çift Hedefleri',
    privateNotes: 'Özel Notlar',
    sharedMemories: 'Anılarımız',
    usLockedTitle: 'Özel Alan Kilitli',
    usLockedSubtitle: 'Biz sayfanıza erişmek için PIN kodunuzu girin veya biyometrik doğrulama kullanın.',
    unlockBiometric: 'Biyometrik ile Aç',
    pinIncorrect: 'Hatalı PIN kodu',

    // Premium
    premiumTitle: 'OnlyWe Premium',
    premiumHeadline: 'Gecelerinizin sınırlarını zarafetle genişletin.',
    premiumSubline: 'Tüm 12 çift oyunu, tüm içerik seviyeleri, 1.500+ kartlık arşiv ve reklamsız deneyim — cihazınızda tamamen özel.',
    premiumTestBanner: 'Test Modu — Gerçek App Store / Google Play ödeme entegrasyonu aktif olana kadar satın alma akışı simüle edilmektedir.',
    premiumWeekly: 'Haftalık',
    premiumMonthly: 'Aylık',
    premiumYearly: 'Yıllık',
    premiumLifetime: 'Ömür Boyu',
    premiumPopular: 'En Tercih Edilen',
    premiumActivateTest: 'Test Modunda Etkinleştir',
    premiumActiveBadge: 'Premium Aktif (Test Modu)',
    premiumRestore: 'Satın Alımları Geri Yükle',

    // Profile & Settings
    profileTitle: 'Profil ve Ayarlar',
    settingsGeneral: 'Genel',
    settingsLanguage: 'Dil Seçimi',
    settingsAudio: 'Ses ve Atmosfer',
    settingsSoundFx: 'Oyun Ses Efektleri',
    settingsAmbient: 'Yumuşak Gece Ambiyansı',
    settingsHaptics: 'Hafif Titreşimler',
    settingsReducedMotion: 'Hareket Efektlerini Azalt',
    settingsThemes: 'Tema Atmosferi',
    settingsSecurity: 'Gizlilik ve Güvenlik',
    settingsPinLock: 'Biz Sayfası PIN Kilidi',
    settingsBiometric: 'Biyometrik Kilit (WebAuthn)',
    settingsDiscreetNotif: 'Bildirimlerde Hassas İçerik Gizle',
    settingsUnpair: 'Partner Eşleşmesini Sonlandır',
    settingsWipeData: 'Tüm Yerel Verileri Sil',
    settingsWipeConfirm: 'Tüm anılar, notlar, eşleşmeler ve ayarlar cihazınızdan kalıcı olarak silinecek. Emin misiniz?',
  },
  en: {
    brand: 'OnlyWe',
    slogan: 'A world that belongs to the two of you.',
    skip: 'Skip',
    next: 'Continue',
    back: 'Back',
    start: 'Start',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    reset: 'Reset',
    delete: 'Delete',
    add: 'Add',
    done: 'Completed',
    play: 'Play',
    playAgain: 'Play Again',
    passCard: 'Pass',
    exitGame: 'Exit Game',
    all: 'All',
    premium: 'Premium',
    free: 'Free',
    offlineMode: 'Offline Mode — Local games ready',
    installApp: 'Install App',
    installIOS: 'Add to Home Screen',
    iosGuideTitle: 'Install on iPhone / iPad',
    iosGuideStep1: 'Tap the Share icon in Safari’s bottom toolbar.',
    iosGuideStep2: 'Scroll down and tap Add to Home Screen.',

    // Onboarding
    onboarding1Title: 'Rediscover each other.',
    onboarding1Body: 'Renew your bond through deep conversation, tender rituals, and playful curiosity.',
    onboarding2Title: 'Turn ordinary nights into unforgettable moments.',
    onboarding2Body: '12 original couples games backed by an extensible 1,500+ card library.',
    onboarding3Title: 'Create a world only the two of you know.',
    onboarding3Body: 'Private answers stay protected; mutual consent and personal boundaries always come first.',

    consentTitle: '18+ Verification & Mutual Consent',
    consentSubtitle: 'OnlyWe is crafted exclusively for real adult couples aged 18 and over.',
    consentAgeCheck: 'I confirm that I am 18 years of age or older.',
    consentMutualCheck: 'I agree to uphold mutual consent and respect my partner’s boundaries in every game. Either of us may skip any prompt at any time.',
    consentPrivacyNote: 'No account required. Your local game history stays strictly on your device and is never sent to AI services.',
    consentContinue: 'Confirm & Continue',

    modeTitle: 'How are you playing tonight?',
    modeSubtitle: 'Start offline on the same phone right away, or pair with your partner remotely.',
    partnerALabel: 'First Partner',
    partnerBLabel: 'Second Partner',
    partnerAPlaceholder: 'e.g. Elena',
    partnerBPlaceholder: 'e.g. Julian',
    modeLocalTitle: 'Play on same phone',
    modeLocalDesc: 'Works completely offline with no account required. Pass the phone and play immediately.',
    modeRemoteTitle: 'Pair with your partner',
    modeRemoteDesc: 'Play in real time from separate locations using a 6-digit room code and invite link.',

    // Greetings
    greetMorning: 'Good morning',
    greetAfternoon: 'Good afternoon',
    greetEvening: 'Good evening',
    greetNight: 'Good night',
    homeHeadline: 'Rediscover each other tonight.',
    homeSubline: 'Secret desires, intimate questions, and bespoke rituals for two.',

    // Home sections
    heroSpotlightLabel: 'Featured Experience',
    heroSpotlightCta: 'Launch Secret Desires',
    heroMatchesCount: 'shared matches',
    secTonight: 'What are we playing tonight?',
    secPopular: 'Most popular games',
    secRomanticStart: 'A romantic beginning',
    secExploreBold: 'Explore your daring side',
    secDailyTask: 'Couple task of the day',
    secContinue: 'Continue where you left off',
    secRecommendations: 'Curated for the two of you',
    dailyTaskDone: 'Today’s task completed',
    dailyTaskMark: 'Complete Task',
    seeAllGames: 'View All',

    // Navigation
    navDiscover: 'Discover',
    navGames: 'Games',
    navUs: 'Us',
    navProfile: 'Profile',

    // Games catalog
    gamesTitle: 'Couples Games',
    gamesSubtitle: '12 interactive experiences with distinct mechanics and atmosphere.',
    searchGames: 'Search games or moods...',
    filterAll: 'All',
    filterRomantic: 'Romantic',
    filterPlayful: 'Playful',
    filterIntimate: 'Intimacy',
    filterDeep: 'Deep Talk',
    roundsPlayed: 'rounds played',
    cardsInDeck: 'cards in series',

    // Categories
    cat_romance: 'Romance',
    cat_flirt: 'Flirt',
    cat_emotional: 'Emotional Intimacy',
    cat_physical: 'Physical Closeness',
    cat_communication: 'Communication',
    cat_fun: 'Fun',
    cat_deep_talk: 'Deep Talk',
    cat_activities: 'Couple Activities',
    cat_discovery: 'Relationship Discovery',
    cat_dare: 'Dare',

    // Intensities
    int_romantic: 'Romantic',
    int_flirty: 'Flirty',
    int_passionate: 'Passionate',
    int_bold: 'Bold',

    // Common game UI
    handoffTitle: 'Pass the Phone to Your Partner',
    handoffReady: 'I’m Ready, Reveal Screen',
    privacyShieldNote: 'Your partner’s private responses remain completely hidden.',
    turnOf: 'Turn:',
    round: 'Round',
    remaining: 'Remaining',
    reshuffle: 'Reshuffle Deck',
    favorited: 'Favorited',
    addFavorite: 'Favorite',
    changeLevel: 'Level',
    consentReminder: 'Mutual consent comes first — skip any card freely.',

    // Secret Desires
    desireYes: 'I Want This',
    desireMaybe: 'Maybe',
    desireNo: 'Not for Me',
    desireMatchTitle: 'A Shared Desire Unlocked',
    desireMatchSubtitle: 'You both expressed interest in experiencing this together.',
    desireNoMatchesYet: 'No mutual matches in this set — and none of your private declines were shared.',
    desireHistory: 'Match History',
    desirePlaySession: 'New Session',
    desirePrivacyGuarantee: 'Cards you decline are never revealed to your partner.',

    // Wheel
    spinWheel: 'Spin the Wheel',
    spinning: 'Spinning...',
    partnerChooses: 'Partner Chooses',

    // Truth or Dare
    truth: 'Truth',
    dare: 'Dare',
    chooseTruthOrDare: 'Truth or Dare?',

    // How Well
    howWellAnswerPrompt: 'Secretly pick your real answer:',
    howWellGuessPrompt: 'Which one did your partner choose?',
    howWellScoreTitle: 'Compatibility Score',
    howWellDisclaimer: 'This compatibility score is purely for fun and sparking conversation.',
    howWellDiscoveries: 'What You Discovered About Each Other',
    howWellCorrect: 'Correct Guesses',

    // Dice
    rollDice: 'Roll the Dice',
    shakeToRoll: 'Shake to Roll',
    shakeActive: 'Shake Sensor Active',
    diceConsentTitle: 'Mutual Category Consent',
    diceConsentDesc: 'Only categories accepted by both partners appear on the dice.',
    diceActivity: 'Activity',
    diceStyle: 'Duration / Mood',

    // Confess
    confessTimer: 'Timer',
    confessTimerOff: 'Off',
    confessDepth1: 'Gentle Opening',
    confessDepth2: 'Honest Reflection',
    confessDepth3: 'Deep Confession',

    // Would You Rather
    wyrMatched: 'You Chose the Same!',
    wyrDifferent: 'Different Perspectives — Talk It Through',
    wyrReveal: 'Reveal Both Choices',

    // Secret Mission
    missionAccept: 'I’ve Seen My Mission',
    missionTimerDuration: 'Mission Window',
    missionActiveTitle: 'Secret Missions Active',
    missionActiveDesc: 'Complete your romantic mission subtly before time runs out. Both missions are unveiled at the end.',
    missionPeekA: 'Privately Peek at Mission',
    missionRevealNow: 'Finish & Reveal Missions',
    missionRevealedTitle: 'Secret Missions Unveiled',

    // 7 Nights
    sevenNightsDay: 'Night',
    sevenNightsActivity: 'Tonight’s Activity',
    sevenNightsTalk: 'Deep Conversation Topic',
    sevenNightsTask: 'Couple Ritual',
    sevenNightsReminder: 'Evening Reminder (Discreet Text)',
    sevenNightsMarkComplete: 'Complete This Night',
    sevenNightsCompleted: 'Completed',

    // Romantic Roulette
    rouletteSpin: 'Draw Surprise Plan',
    rouletteDuration: 'Duration',
    rouletteType: 'Atmosphere',

    // Tonight You Choose
    tonightPickPrompt: 'Select at least 2 moods you’re craving tonight:',
    tonightBuildPlan: 'Build Shared Evening Plan',
    tonightPlanTitle: 'Your Personalized Plan for Tonight',
    tonightSaveMemory: 'Save Plan to Memories',

    // Us Page
    usTitle: 'Our Sanctuary',
    daysTogether: 'Days Together',
    specialDates: 'Special Dates',
    completedGames: 'Games Completed',
    favoriteGames: 'Favorite Games',
    sharedMatches: 'Shared Matches',
    coupleGoals: 'Couple Goals',
    privateNotes: 'Private Notes',
    sharedMemories: 'Memories Together',
    usLockedTitle: 'Sanctuary Locked',
    usLockedSubtitle: 'Enter your PIN or use biometric verification to open your private Us space.',
    unlockBiometric: 'Unlock with Biometrics',
    pinIncorrect: 'Incorrect PIN',

    // Premium
    premiumTitle: 'OnlyWe Premium',
    premiumHeadline: 'Expand your nights with quiet elegance.',
    premiumSubline: 'All 12 couples games, every intensity level, 1,500+ card archive, and ad-free evenings — completely private on your device.',
    premiumTestBanner: 'Test Mode — Purchase actions run in simulated test mode until live App Store / Google Play billing is connected.',
    premiumWeekly: 'Weekly',
    premiumMonthly: 'Monthly',
    premiumYearly: 'Yearly',
    premiumLifetime: 'Lifetime',
    premiumPopular: 'Most Chosen',
    premiumActivateTest: 'Activate in Test Mode',
    premiumActiveBadge: 'Premium Active (Test Mode)',
    premiumRestore: 'Restore Purchases',

    // Profile & Settings
    profileTitle: 'Profile & Settings',
    settingsGeneral: 'General',
    settingsLanguage: 'Language',
    settingsAudio: 'Sound & Atmosphere',
    settingsSoundFx: 'Game Sound Effects',
    settingsAmbient: 'Soft Night Ambience',
    settingsHaptics: 'Subtle Haptics',
    settingsReducedMotion: 'Reduce Motion',
    settingsThemes: 'Theme Atmosphere',
    settingsSecurity: 'Privacy & Security',
    settingsPinLock: 'Us Space PIN Lock',
    settingsBiometric: 'Biometric Lock (WebAuthn)',
    settingsDiscreetNotif: 'Hide Sensitive Content in Notifications',
    settingsUnpair: 'End Partner Pairing',
    settingsWipeData: 'Erase All Local Data',
    settingsWipeConfirm: 'All memories, notes, matches, and preferences will be permanently deleted from this device. Continue?',
  },
  ...extraTranslations,
} as const;

export type TranslationKey = keyof typeof translations.tr;

export function t(locale: SupportedLocale, key: TranslationKey): string {
  const dict = translations[locale] as Record<TranslationKey, string> | undefined;
  return dict?.[key] ?? translations.en[key] ?? translations.tr[key];
}

/**
 * Resolves any LocalizedText object into the active language across all 7 locales,
 * seamlessly translating contentBank prompts (and persisted localStorage records) via CONTENT_LOCALE_BANK.
 */
export function lt(text: LocalizedText | undefined | null, locale: SupportedLocale): string {
  if (!text) return '';
  const direct = text[locale];
  if (direct) return direct;
  if (locale !== 'tr' && locale !== 'en') {
    const mapped = lookupContentLocale(text.en, locale as ExtraLocale);
    if (mapped) return mapped;
  }
  return text.en || text.tr;
}

/**
 * Selects a value from a 7-language dictionary cleanly.
 */
export function pick<T>(locale: SupportedLocale, map: Record<SupportedLocale, T>): T {
  return map[locale] ?? map.en;
}

export function getLocaleBcp47(locale: SupportedLocale): string {
  return AVAILABLE_LOCALES.find((l) => l.code === locale)?.bcp47 ?? 'en-US';
}
