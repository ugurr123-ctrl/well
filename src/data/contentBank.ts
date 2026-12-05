import type { ContentCard, ContentCategory, LocalizedText } from '../types/veloura';

// Richly authored, original, adult-tasteful bilingual prompts across all 12 games.
// Store-compliant, emotionally resonant, romantic, flirty, and consensual.

export const SECRET_DESIRES_CARDS: ContentCard[] = [
  {
    id: 'des-001',
    gameType: 'secret-desires',
    category: 'romance',
    intensity: 'romantic',
    text: {
      tr: 'Sadece mum ışığında, hiç konuşmadan yavaş bir müzik eşliğinde uzun bir dans etmek.',
      en: 'Slow-dancing by candlelight alone with soft music and not a single word spoken.',
    },
    isPremium: false,
  },
  {
    id: 'des-002',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'passionate',
    text: {
      tr: 'Sıcak aromatik yağlarla baştan sona 30 dakikalık kesintisiz bir dokunuş ve masaj ritüeli.',
      en: 'An unhurried 30-minute full-body warm aromatic oil massage ritual.',
    },
    isPremium: false,
  },
  {
    id: 'des-003',
    gameType: 'secret-desires',
    category: 'flirt',
    intensity: 'flirty',
    text: {
      tr: 'Gün ortasında akşam için gizemli, flörtöz mesajlarla geceye yavaşça hazırlanmak.',
      en: 'Building anticipation all afternoon with mysterious, playful messages leading into tonight.',
    },
    isPremium: false,
  },
  {
    id: 'des-004',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'bold',
    text: {
      tr: 'Gözlerim ipek bir eşarpla bağlıyken, sadece sesinle ve nazik dokunuşlarınla yönlendirilmek.',
      en: 'Wearing a silk blindfold while being guided solely by your whisper and gentle touch.',
    },
    isPremium: false,
  },
  {
    id: 'des-005',
    gameType: 'secret-desires',
    category: 'romance',
    intensity: 'romantic',
    text: {
      tr: 'Şehirden uzak, şömineli ya da manzaralı bir butik otelde telefonsuz bir hafta sonu kaçamağı.',
      en: 'A phone-free weekend escape at a secluded boutique hotel with dim lighting and quiet views.',
    },
    isPremium: false,
  },
  {
    id: 'des-006',
    gameType: 'secret-desires',
    category: 'flirt',
    intensity: 'passionate',
    text: {
      tr: 'Bir kafede ya da restoranda ilk kez tanışan iki yabancı gibi rol yapıp yeniden flört etmek.',
      en: 'Meeting at a lounge as two strangers and flirting as if we were falling for each other for the first time.',
    },
    isPremium: false,
  },
  {
    id: 'des-007',
    gameType: 'secret-desires',
    category: 'emotional',
    intensity: 'romantic',
    text: {
      tr: 'Karanlıkta baş başa uzanıp birbirimizin kulağına en çok hoşumuza giden dokunuşları ve duyguları anlatmak.',
      en: 'Lying close in the dark and whispering the touches, moods, and moments that make us feel most desired.',
    },
    isPremium: false,
  },
  {
    id: 'des-008',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'passionate',
    text: {
      tr: 'Ilık buharlı bir duş veya köpüklü banyoyu mum ışığında birlikte paylaşmak.',
      en: 'Sharing a warm, steam-filled shower or candlelit bath with zero hurry.',
    },
    isPremium: false,
  },
  {
    id: 'des-009',
    gameType: 'secret-desires',
    category: 'dare',
    intensity: 'bold',
    text: {
      tr: 'Bu gece bütün kontrolü ve ritmi tamamen partnerime bırakmak, sadece anın tadını çıkarmak.',
      en: 'Surrendering the entire pace and lead of tonight to my partner and simply receiving the moment.',
    },
    isPremium: false,
  },
  {
    id: 'des-010',
    gameType: 'secret-desires',
    category: 'flirt',
    intensity: 'flirty',
    text: {
      tr: 'Kıyafetlerimizi birbirimizin seçtiği, özel olarak hazırlandığımız gizli bir akşam yemeği randevusu.',
      en: 'A secret evening date where we each style the other’s outfit beforehand.',
    },
    isPremium: false,
  },
  {
    id: 'des-011',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'bold',
    text: {
      tr: 'Buz küpü ve sıcak nefes kontrastıyla ten üzerinde duyusal bir keşif oyunu denemek.',
      en: 'Exploring sensory temperature play with the contrast of a chilled ice cube and warm breath.',
    },
    isPremium: false,
  },
  {
    id: 'des-012',
    gameType: 'secret-desires',
    category: 'emotional',
    intensity: 'romantic',
    text: {
      tr: 'Birbirimize daha önce hiç söylemediğimiz bir hayalimizi kağıda yazıp gece yarısı değiş tokuş etmek.',
      en: 'Writing an unspoken daydream on paper and exchanging notes at midnight.',
    },
    isPremium: false,
  },
  {
    id: 'des-013',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'passionate',
    text: {
      tr: 'Sadece öpüşmeye ve yakınlaşmaya ayrılmış, acele etmeden geçen 20 dakikalık bir yakınlık molası.',
      en: 'A dedicated 20-minute slow-kissing and closeness interlude with no rush toward anything else.',
    },
    isPremium: false,
  },
  {
    id: 'des-014',
    gameType: 'secret-desires',
    category: 'activities',
    intensity: 'flirty',
    text: {
      tr: 'Gece yarısı boş yollarda sevdiğimiz şarkılarla kısa bir araba turu yapıp yıldızları izlemek.',
      en: 'Taking a midnight drive along quiet roads with our favorite playlist and stopping to watch the sky.',
    },
    isPremium: false,
  },
  {
    id: 'des-015',
    gameType: 'secret-desires',
    category: 'dare',
    intensity: 'bold',
    text: {
      tr: '10 dakika boyunca elleri kullanmadan yalnızca nefes ve dudaklarla yavaşça yakınlaşmak.',
      en: 'Ten minutes of pure closeness guided only by breath and lips, without using hands.',
    },
    isPremium: false,
  },
  {
    id: 'des-016',
    gameType: 'secret-desires',
    category: 'romance',
    intensity: 'passionate',
    text: {
      tr: 'İkimizin de sevdiği parfüm, taze çarşaflar ve özel bir çalma listesiyle evi lüks bir süite dönüştürmek.',
      en: 'Transforming our bedroom into a private luxury suite with crisp sheets, signature scent, and curated sound.',
    },
    isPremium: false,
  },
  {
    id: 'des-017',
    gameType: 'secret-desires',
    category: 'discovery',
    intensity: 'flirty',
    text: {
      tr: 'Birbirimize sadece sesli mesajlarla bir gece öncesi kurgusu anlatıp ertesi akşam yaşamak.',
      en: 'Sending voice notes describing an ideal evening scenario, then bringing it to life the next night.',
    },
    isPremium: true,
  },
  {
    id: 'des-018',
    gameType: 'secret-desires',
    category: 'physical',
    intensity: 'bold',
    text: {
      tr: 'Hafif bir tüy veya ipek kumaşla boyundan bele kadar gözler kapalı duyusal dokunuşlar hissetmek.',
      en: 'Experiencing feather-light silk strokes along the neck and back with eyes gently closed.',
    },
    isPremium: true,
  },
  {
    id: 'des-019',
    gameType: 'secret-desires',
    category: 'romance',
    intensity: 'romantic',
    text: {
      tr: 'Pazar sabahı alarm kurmadan uyanıp yatakta kahve eşliğinde saatlerce sohbet etmek ve sarılmak.',
      en: 'Waking up with no alarms on Sunday for coffee in bed and hours of unhurried conversation.',
    },
    isPremium: false,
  },
  {
    id: 'des-020',
    gameType: 'secret-desires',
    category: 'flirt',
    intensity: 'passionate',
    text: {
      tr: 'Akşam yemeğinde masanın altından gizlice el ele tutuşup gece için sessiz işaretler vermek.',
      en: 'Holding hands discreetly beneath the dinner table and trading quiet glances for later.',
    },
    isPremium: false,
  },
];

export const WHEEL_PROMPTS: Record<string, LocalizedText[]> = {
  romance: [
    { tr: 'Partnerinin yüzünü avuçlarının içine al, gözlerinin içine bak ve dudaklarına yaklaşmadan önce 10 saniye sadece nefesini hisset.', en: 'Cup your partner’s face gently, hold their gaze, and feel their warm breath for 10 unhurried seconds before kissing.' },
    { tr: 'Partnerinin şakağına, çene hattına ve boynunun en hassas noktasına üç yavaş, derin öpücük bırak.', en: 'Place three slow, lingering kisses along your partner’s temple, jawline, and the softest curve of their neck.' },
    { tr: 'Işıkları kısın; arkasından sıkıca sarılıp kulağına bu gece onda en çok arzuladığın detayı fısılda.', en: 'Dim the lights, wrap your arms around them from behind, and whisper the detail you crave most about them tonight.' },
    { tr: 'Partnerinin el bileğinin iç kısmını yavaşça öp ve ona neden teninin sende bu kadar güçlü bir çekim yarattığını söyle.', en: 'Kiss the inside of your partner’s wrist slowly and tell them what draws you irresistibly to their touch.' },
    { tr: 'Hiç konuşmadan 45 saniye boyunca yakın dans edin; başını boynuna yaslayıp kokusunu içine çek.', en: 'Sway closely together for 45 silent seconds, resting close against their neck and breathing in their scent.' },
    { tr: 'Partnerinin ellerini kendi göğsüne koy, gözlerini kapat ve onu şu an ne kadar istediğini tek bir samimi cümlede söyle.', en: 'Place your partner’s hands over your heart, close your eyes, and tell them in one honest sentence how much you want them right now.' },
    { tr: 'Partnerinin saçlarını geriye çekip ensesine sıcak, uzun bir öpücük kondur ve 20 saniye orada kal.', en: 'Sweep your partner’s hair gently aside, leave a warm lingering kiss at the nape of their neck, and stay close for 20 seconds.' },
    { tr: 'Bu geceye ait en sevdiğin anı değil, birazdan yaşamak istediğin en romantik sahneyi kulağına yavaşça tarif et.', en: 'Whisper into their ear the exact romantic scene you want to unfold between you later tonight.' },
  ],
  flirt: [
    { tr: 'Partnerinin kulağına eğil; dudakların neredeyse tenine değerken bu gece onunla neler yapmak istediğini tek cümleyle fısılda.', en: 'Lean in until your lips almost brush their ear and whisper in one sentence what you want to do with them tonight.' },
    { tr: 'Partnerinde seni en çok tahrik eden 2 fiziksel detayı gözlerini bir saniye bile kaçırmadan yüksek sesle söyle.', en: 'Without breaking eye contact for a second, name two physical details about your partner that turn you on most.' },
    { tr: '20 saniye boyunca dudaklarınız birbirine sadece iki santim mesafede dursun; dokunmak yasak, ilk dayanamayan öper.', en: 'Hold your lips just an inch apart for 20 seconds without touching — whoever gives in first claims a slow kiss.' },
    { tr: 'Partnerinin yakasından ya da belinden yavaşça kendine çek, bir an duraksayıp yoğun bir bakış at ve dudağının kenarından öp.', en: 'Draw your partner in smoothly by the waist or collar, hold an intense gaze, and kiss the corner of their lips.' },
    { tr: 'Partnerinin adını en kısık, en baştan çıkarıcı ses tonunla boynunun hemen yanında üç kez fısılda.', en: 'Whisper your partner’s name three times in your lowest, most velvety voice right beside their neck.' },
    { tr: 'Sadece parmak uçlarınla partnerinin omzundan bileğine kadar çok yavaşça inerken gözlerinin içine bak.', en: 'Trace your fingertips unhurriedly from your partner’s shoulder down to their wrist without ever looking away.' },
    { tr: 'Partnerinin kulağına gece ilerledikçe gerçekleştireceğin gizli bir vaatte bulun; detayı şimdilik yarım bırak.', en: 'Make a tempting promise in your partner’s ear for later tonight — leaving just enough mystery to build tension.' },
    { tr: 'Partnerine 15 saniye boyunca sadece bakışların ve hafif bir gülümsemeyle onu arzuladığını hissettir.', en: 'Hold a slow, magnetic gaze for 15 seconds, letting only your eyes convey how deeply you desire them.' },
  ],
  surprise: [
    { tr: 'Partnerin gözlerini kapatsın; sadece dudaklarınla seçeceğin 3 farklı noktasına beklenmedik, yavaş öpücükler bırak.', en: 'Have your partner close their eyes and place three slow, unexpected kisses wherever you choose.' },
    { tr: 'Partnerinin gözlerini kapatmasını iste; parmak uçlarınla boynundan köprücük kemiğine kadar gizli bir rota çiz.', en: 'Ask your partner to close their eyes and trace a secret, feather-light path from their neck across their collarbone.' },
    { tr: 'Partnerin gözleri kapalıyken bir elini nazikçe yönlendir ve şu an öpülmeyi en çok istediğin yere götür.', en: 'While your partner keeps their eyes closed, gently guide their hand to the exact spot you most want kissed right now.' },
    { tr: 'Gözleri kapalı olan partnerine sıcak nefesinle yaklaşıp kulağına bir sırrını fısılda, hemen ardından boynundan öp.', en: 'Lean close with warm breath to whisper a secret into your blindfolded partner’s ear, then kiss their neck.' },
    { tr: 'Partnerinin avuç içine parmağınla bu gece arzuladığın tek bir kelimeyi yavaşça yaz; bilirse ödülü uzun bir öpücük.', en: 'Slowly trace one desire-filled word onto your partner’s palm with your fingertip — if they guess it, reward them with a long kiss.' },
    { tr: 'Partnerinin belini sarıp hiç beklemediği bir anda kendine çek ve 15 saniyelik derin, sessiz bir kucaklaşmayla şaşırt.', en: 'Wrap your arms around their waist, pull them unexpectedly close, and hold a deep, breathless 15-second embrace.' },
    { tr: 'Partnerinin kollarına, omuzlarına ve sırtına 60 saniye boyunca sıcak ve sakin bir duyusal dokunuş sürprizi yap.', en: 'Surprise your partner with 60 unhurried seconds of warm, attentive sensory touch across their arms, shoulders, and back.' },
    { tr: 'Bu akşam için gizlice aklından geçen bir yakınlaşma fikrini tek kelimelik ipucuyla ver; tahmin ederse hemen uygulayın.', en: 'Give a one-word clue to a closeness idea on your mind tonight — if they guess right, bring it to life.' },
  ],
  confession: [
    { tr: 'Bende seni anında etkileyen, aklından çıkmayan en tutkulu dokunuşum ya da bakışım hangisi? Tüm dürüstlüğünle itiraf et.', en: 'Confess which touch or look of mine instantly pulls you in and lingers in your mind longest.' },
    { tr: 'Birlikte yaşamak isteyip şimdiye kadar yüksek sesle dile getirmediğin çekici bir gece hayalini kulağıma fısılda.', en: 'Whisper an alluring evening fantasy about the two of you that you haven’t voiced out loud yet.' },
    { tr: 'Vücudunda sana dokunulmasından en çok hoşlandığın ama belki de yeterince sık söylemediğin bölgeyi itiraf et.', en: 'Confess the exact spot where you secretly love being touched or kissed most.' },
    { tr: 'Birlikte geçirdiğimiz en unutulmaz yakınlaşma anımızı ve o an seni en çok neyin etkilediğini anlat.', en: 'Share the most unforgettable intimate moment we’ve shared and what made it electric for you.' },
    { tr: 'Bana baktığında içinde aniden yükselen ama çoğu zaman gizlediğin o en cesur düşünceyi tek cümlede itiraf et.', en: 'Confess in one honest sentence the boldest thought that crosses your mind when you catch yourself staring at me.' },
    { tr: 'Bu gece ışıkları kapattığımızda ilk olarak neyin yaşanmasını arzuluyorsun? Hiç çekinmeden söyle.', en: 'Tell me without hesitation the very first thing you crave once the lights go low tonight.' },
    { tr: 'Benim üzerimde en çok hoşuna giden kıyafet, koku veya gece hâlim hangisi? Detay vererek itiraf et.', en: 'Confess the scent, outfit, or late-night look of mine that makes it hardest for you to keep your hands off me.' },
    { tr: 'Sana fısıldadığımda seni anında bana çeken, duymayı en çok sevdiğin o cümleyi şimdi söyle.', en: 'Tell me the exact words that instantly pull you closer whenever I whisper them to you.' },
  ],
  closeness: [
    { tr: 'Yüzleriniz birkaç santim mesafede 25 saniye bekleyin; sadece nefesleriniz karışsın, ardından gecenin en uzun öpücüğünü paylaşın.', en: 'Pause inches apart for 25 breathless seconds letting your breaths mingle, then share tonight’s longest kiss.' },
    { tr: 'Partnerinin köprücük kemiğinden boynuna doğru acele etmeden, dudaklarını teninden ayırmadan 30 saniye boyunca öp.', en: 'Kiss slowly from your partner’s collarbone up along their neck for 30 unhurried seconds.' },
    { tr: 'Partnerinin ensesine, omuzlarına ve sırtına 2 dakikalık derin, sıcak ve yavaş bir dokunuş hediye et.', en: 'Give your partner two deeply attentive, warm, unhurried minutes of neck, shoulder, and back touch.' },
    { tr: 'Partnerini kucağına ya da tam diz dize yanına çek; 1 dakika boyunca ellerinle yüzünü, boynunu ve omuzlarını yavaşça keşfet.', en: 'Draw your partner right beside or onto your lap and spend one slow minute exploring their face, neck, and shoulders.' },
    { tr: 'Partnerinin arkasından sıkıca sarıl, dudaklarını ensesine yasla ve 45 saniye boyunca sadece sıcaklığınızı hissedin.', en: 'Hold your partner closely from behind, press your lips softly to their nape, and linger for 45 quiet seconds.' },
    { tr: '1 dakika boyunca konuşmak yok; yalnızca ellerinizle birbirinizin belini, kollarını ve sırtını yavaşça okşayın.', en: 'No talking for one full minute — let only your hands slowly trace each other’s waist, arms, and back.' },
    { tr: 'Partnerinin dudaklarına üç kez dokunup geri çekil, dördüncüsünde derin ve tutkulu bir öpücükle devam et.', en: 'Brush your partner’s lips softly three times and pull back — then linger on the fourth with a deep, passionate kiss.' },
    { tr: 'Partnerinin parmak uçlarından omzuna kadar dudaklarınla ve nefesinle yavaşça yüksel.', en: 'Travel slowly from your partner’s fingertips up to their shoulder using only soft kisses and warm breath.' },
  ],
  dare: [
    { tr: 'Partnerin gözlerini kapatsın; sadece sıcak nefesinle dudaklarına ve boynuna 20 saniye boyunca değmeden yaklaş, sonra öp.', en: 'Have your partner close their eyes; hover your warm breath near their lips and neck for 20 teasing seconds, then kiss them.' },
    { tr: 'Partnerinin ellerini nazikçe iki yanına sabitle ve 45 saniye boyunca sadece senin yönlendirdiğin yavaş öpücükler ver.', en: 'Gently hold your partner’s hands and spend 45 unhurried seconds kissing them entirely at your own pace.' },
    { tr: 'Sıradaki 2 dakikanın tüm kontrolü sende: partnerin sadece gözlerini kapatıp senin her dokunuşuna teslim olsun.', en: 'You lead completely for the next two minutes while your partner closes their eyes and simply receives every touch.' },
    { tr: 'Partnerini kendine çekip hiç acele etmeden 20 saniye süren tutku dolu, derin bir öpücükle nefessiz bırak.', en: 'Draw your partner close for an unhurried, deeply passionate 20-second kiss.' },
    { tr: 'Partnerinin kulağına bu gece onunla denemek istediğin en cesur ama zarif arzunu fısılda ve tepkisini izle.', en: 'Whisper your boldest tasteful desire for tonight into your partner’s ear and watch their reaction.' },
    { tr: 'Partnerinin seçeceği tek bir bölgeye (boyun, omuz, bel veya dudaklar) 60 saniye boyunca tüm dikkatinle odaklan.', en: 'Devote 60 seconds of undivided, slow attention to whichever single spot your partner chooses (neck, shoulders, waist, or lips).' },
    { tr: '1 dakika boyunca ellerini hiç kullanmadan sadece dudakların ve nefesinle partnerini etkilemeye çalış.', en: 'Spend one full minute captivating your partner using only your lips and warm breath — no hands allowed.' },
    { tr: 'Partnerinin kıyafetinden küçük bir detayı (yaka, omuz veya bilek) yavaşça aralayıp tenine sıcak bir öpücük bırak.', en: 'Gently shift aside a collar, sleeve, or shoulder strap and place one slow, warm kiss directly onto bare skin.' },
  ],
  partnerChoice: [
    { tr: 'Kontrol tamamen partnerinde! Önümüzdeki 2 dakika boyunca senden ne isterse — öpücük, dokunuş ya da fısıltı — hiç tereddüt etmeden uygula.', en: 'Your partner holds complete control for the next 2 minutes — fulfill their chosen kiss, touch, or whisper without hesitation.' },
    { tr: 'Partnerin seçsin: 2 dakikalık duyusal boyun-omuz masajı mı, 30 saniyelik tutku dolu öpücük mü, yoksa cesur bir itiraf mı?', en: 'Partner’s pick: a 2-minute sensual neck massage, a 30-second passionate kiss, or one bold confession?' },
    { tr: 'Partnerin kulağına sadece ikinizin bileceği tutkulu bir görev fısıldasın; hemen şimdi yerine getir.', en: 'Let your partner whisper a private, tempting mini-dare into your ear — carry it out right now.' },
    { tr: 'Partnerin odanın atmosferini (ışık, müzik, mesafe) dilediği gibi değiştirsin ve sıradaki hamleyi belirlesin.', en: 'Let your partner reshape the room’s mood — lighting, music, closeness — and direct the very next move.' },
    { tr: 'Partnerin sana şu an öpülmeyi en çok istediği noktayı göstersin; oraya acele etmeden en özel öpücüğünü bırak.', en: 'Have your partner point to the exact spot they want kissed most right now, and give it your slowest kiss.' },
    { tr: 'Partnerin gecenin geri kalanı için gizli bir işaret belirlesin; o işareti her yaptığında anında yakınlaşıp öpüşeceksiniz.', en: 'Let your partner invent a secret signal for the rest of the night — whenever they give it, you immediately pull close for a kiss.' },
  ],
};

export const TRUTH_OR_DARE_CARDS: (ContentCard & { mode: 'truth' | 'dare' })[] = [
  // ROMANTIC — TRUTH
  {
    id: 'tod-r-t1', gameType: 'truth-or-dare', mode: 'truth', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Birlikte geçirdiğimiz hangi akşamı hafızanda sonsuza kadar saklamak istersin?', en: 'Which evening we’ve spent together would you freeze in memory forever?' },
  },
  {
    id: 'tod-r-t2', gameType: 'truth-or-dare', mode: 'truth', category: 'emotional', intensity: 'romantic', isPremium: false,
    text: { tr: 'Sana "iyi ki hayatımdasın" dedirten en küçük davranışım hangisi?', en: 'What tiny everyday thing I do makes you think, “I’m so glad you’re mine”?' },
  },
  {
    id: 'tod-r-t3', gameType: 'truth-or-dare', mode: 'truth', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'İlk tanıştığımızda bende en çok dikkatini çeken şey neydi?', en: 'What first drew your attention to me when we met?' },
  },
  {
    id: 'tod-r-t4', gameType: 'truth-or-dare', mode: 'truth', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Bana bakarken içinde en sık oluşan ama yüksek sesle söylemediğin duygu ne?', en: 'What quiet feeling rises most often when you look at me without saying it aloud?' },
  },
  {
    id: 'tod-r-t5', gameType: 'truth-or-dare', mode: 'truth', category: 'emotional', intensity: 'romantic', isPremium: false,
    text: { tr: 'İlişkimizde seni en çok huzurlu ve anlaşılmış hissettiren ritüelimiz hangisi?', en: 'Which shared ritual in our relationship makes you feel most calm and deeply understood?' },
  },
  {
    id: 'tod-r-t6', gameType: 'truth-or-dare', mode: 'truth', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Birlikte yeniden yaşamak istediğin ilk 3 anımızdan biri hangisi?', en: 'Which early memory of ours would you love to step back into for just one hour?' },
  },

  // ROMANTIC — DARE
  {
    id: 'tod-r-d1', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerinin iki elini avuçlarının içine al ve ona içinden gelen en samimi iltifatı söyle.', en: 'Cup both of your partner’s hands in yours and give them the most sincere compliment on your heart.' },
  },
  {
    id: 'tod-r-d2', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerine 60 saniye boyunca hiç bırakmadan, sıcak ve sakin bir şekilde sarıl.', en: 'Hold your partner in an uninterrupted, grounding embrace for 60 full seconds.' },
  },
  {
    id: 'tod-r-d3', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerinin saçlarını okşayarak ona gelecek yıl birlikte görmek istediğin bir yeri tarif et.', en: 'Gently stroke your partner’s hair while describing a place you want to travel to together next year.' },
  },
  {
    id: 'tod-r-d4', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerinin alnına yavaş bir öpücük bırak ve ona bu hafta başardığı bir şey için takdirini söyle.', en: 'Kiss your partner’s forehead slowly and praise one thing they handled gracefully this week.' },
  },
  {
    id: 'tod-r-d5', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerinin elini kalbinin üzerine koy ve 30 saniye boyunca sadece gözlerine bak.', en: 'Place your partner’s hand over your heart and hold gentle eye contact for 30 seconds.' },
  },
  {
    id: 'tod-r-d6', gameType: 'truth-or-dare', mode: 'dare', category: 'romance', intensity: 'romantic', isPremium: false,
    text: { tr: 'Partnerin için şu an aklından geçen en güzel şarkıyı aç ve ilk nakaratında sarılarak dans edin.', en: 'Queue a song that reminds you of your partner and sway together through the first chorus.' },
  },

  // FLIRTY — TRUTH
  {
    id: 'tod-f-t1', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Üzerimde gördüğünde gözünü alamadığın kıyafet ya da renk hangisi?', en: 'Which outfit or color on me makes it impossible for you to look away?' },
  },
  {
    id: 'tod-f-t2', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Gün içinde en beklenmedik hangi anda beni düşünüp gülümsüyorsun?', en: 'At what unexpected moment during the day do you find yourself thinking of me?' },
  },
  {
    id: 'tod-f-t3', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Beni ilk kez öpmek istediğin an hangisiydi? O an ne hissettin?', en: 'When was the exact moment you first wanted to kiss me, and what did it feel like?' },
  },
  {
    id: 'tod-f-t4', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Hangi bakışım ya da mimik hareketim seni anında etkisi altına alıyor?', en: 'Which glance or subtle expression of mine pulls you in instantly?' },
  },
  {
    id: 'tod-f-t5', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Sence hangimiz daha iyi flört ediyor? Bunu kanıtlayan son anımızı hatırla.', en: 'Who between us is the smoother flirt? Recall the last moment that proved it.' },
  },
  {
    id: 'tod-f-t6', gameType: 'truth-or-dare', mode: 'truth', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Bana gün ortasında göndermeyi düşündüğün ama son anda sildiğin en flörtöz mesaj neydi?', en: 'What flirty midday text did you almost send me once before second-guessing yourself?' },
  },

  // FLIRTY — DARE
  {
    id: 'tod-f-d1', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerinin kulağına eğil ve ses tonunu alçaltarak onu neden çekici bulduğunu söyle.', en: 'Lean close to your partner’s ear and tell them in a low whisper what makes them magnetic to you.' },
  },
  {
    id: 'tod-f-d2', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerinin el bileğinden dirseğine doğru çok yavaş ve nazik üç öpücük bırak.', en: 'Trail three slow, delicate kisses from your partner’s wrist up toward their forearm.' },
  },
  {
    id: 'tod-f-d3', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerinle 15 saniye burun buruna durun — kim önce gülümserse diğerine uzun bir öpücük borçlu.', en: 'Hold noses barely touching for 15 seconds — whoever smiles first owes the other a slow kiss.' },
  },
  {
    id: 'tod-f-d4', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerinin çenesinden hafifçe tutup kendine yaklaştır ve 5 saniye bekledikten sonra öp.', en: 'Gently tilt your partner’s chin toward you, hold the anticipation for 5 seconds, then kiss them.' },
  },
  {
    id: 'tod-f-d5', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerine sadece tek bir cümleyle bu gece onu neden çok istediğini fısılda.', en: 'Whisper in one single, memorable sentence why you want your partner close tonight.' },
  },
  {
    id: 'tod-f-d6', gameType: 'truth-or-dare', mode: 'dare', category: 'flirt', intensity: 'flirty', isPremium: false,
    text: { tr: 'Partnerinin oturduğu yere yaklaş, arkasından boynuna dokun ve 20 saniye boyunca sıcak nefesinle yakın kal.', en: 'Step behind your partner, rest your hands on their shoulders, and linger warmly beside their neck for 20 seconds.' },
  },

  // PASSIONATE — TRUTH
  {
    id: 'tod-p-t1', gameType: 'truth-or-dare', mode: 'truth', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Sana dokunduğumda en çok ürperdiğin veya en çok hoşuna giden bölge neresi?', en: 'Where does my touch give you the strongest rush or sense of warmth?' },
  },
  {
    id: 'tod-p-t2', gameType: 'truth-or-dare', mode: 'truth', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Bir gecemizi sıfırdan sen yönetseydin ilk 30 dakikayı nasıl kurgulardın?', en: 'If you orchestrated an entire evening from scratch, how would you choreograph the first 30 minutes?' },
  },
  {
    id: 'tod-p-t3', gameType: 'truth-or-dare', mode: 'truth', category: 'discovery', intensity: 'passionate', isPremium: false,
    text: { tr: 'Yakınlaşırken duymaktan en çok hoşlandığın kelimeler veya ses tonu nedir?', en: 'What kind of words or tone of voice draw you closest when we’re intimate?' },
  },
  {
    id: 'tod-p-t4', gameType: 'truth-or-dare', mode: 'truth', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Seni en hızlı moduna sokan atmosfer hangisi: yağmurlu gece, mum ışığı, yavaş müzik yoksa ani bir yakınlaşma?', en: 'What sets your mood fastest: candlelight, velvet music, rainy quiet, or spontaneous closeness?' },
  },
  {
    id: 'tod-p-t5', gameType: 'truth-or-dare', mode: 'truth', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Yavaş ve uzun süren bir başlangıç mı yoksa tutkulu ve spontane bir an mı seni daha çok etkiler?', en: 'What captivates you more: slow-building anticipation or a sudden, magnetic spark?' },
  },

  // PASSIONATE — DARE
  {
    id: 'tod-p-d1', gameType: 'truth-or-dare', mode: 'dare', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Partnerinin boynunun kenarından köprücük kemiğine kadar 30 saniye boyunca çok yavaş dokunuşlarla yakınlaş.', en: 'Spend 30 unhurried seconds tracing soft kisses and warmth from your partner’s neck to their collarbone.' },
  },
  {
    id: 'tod-p-d2', gameType: 'truth-or-dare', mode: 'dare', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Partnerinin gözlerini kapatmasını iste ve ona 1 dakika boyunca sürpriz dokunuşlarla küçük bir duyusal an yaşat.', en: 'Ask your partner to close their eyes and guide them through 60 seconds of gentle, surprising sensory touches.' },
  },
  {
    id: 'tod-p-d3', gameType: 'truth-or-dare', mode: 'dare', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Partnerini yanına çek, 45 saniye boyunca yalnızca derin ve yavaş öpüşmeye odaklanın.', en: 'Pull your partner close and dedicate 45 uninterrupted seconds to slow, attentive kissing.' },
  },
  {
    id: 'tod-p-d4', gameType: 'truth-or-dare', mode: 'dare', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Partnerinin omuzlarına ve ensesine 90 saniye boyunca yavaş, baskılı ve rahatlatıcı bir masaj yap.', en: 'Give your partner a slow, grounding 90-second neck and shoulder massage.' },
  },
  {
    id: 'tod-p-d5', gameType: 'truth-or-dare', mode: 'dare', category: 'physical', intensity: 'passionate', isPremium: false,
    text: { tr: 'Partnerinin parmaklarını kendi parmaklarına kenetle, yakınlaş ve 20 saniye boyunca sadece dudaklarına odaklan.', en: 'Interlace your fingers with your partner’s, lean in close, and share 20 slow seconds of kiss and breath.' },
  },

  // BOLD — TRUTH
  {
    id: 'tod-b-t1', gameType: 'truth-or-dare', mode: 'truth', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Birlikte henüz denemediğimiz ama aklından geçen en heyecan verici atmosfer veya senaryo nedir?', en: 'What exciting mood or romantic scenario have we not tried yet that quietly crosses your mind?' },
  },
  {
    id: 'tod-b-t2', gameType: 'truth-or-dare', mode: 'truth', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Kontrolü ele almak mı yoksa tamamen partnerine bırakmak mı seni daha çok heyecanlandırır?', en: 'What sparks more excitement for you: taking the confident lead or surrendering control to your partner?' },
  },
  {
    id: 'tod-b-t3', gameType: 'truth-or-dare', mode: 'truth', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Bana daha önce sormaya çekindiğin ama cevabını gerçekten merak ettiğin bir soru sor.', en: 'Ask me one honest question you’ve hesitated to ask before but genuinely want to know.' },
  },
  {
    id: 'tod-b-t4', gameType: 'truth-or-dare', mode: 'truth', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Birlikte geçirdiğimiz en unutulmaz yakınlaşma anımız hangisiydi ve onu özel kılan neydi?', en: 'What was our most unforgettable intimate evening together, and what made it electric?' },
  },
  {
    id: 'tod-b-t5', gameType: 'truth-or-dare', mode: 'truth', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Bu geceye tek bir yeni kural ekleyebilsen ne isterdin?', en: 'If you could add one playful new rule to tonight, what would it be?' },
  },

  // BOLD — DARE
  {
    id: 'tod-b-d1', gameType: 'truth-or-dare', mode: 'dare', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Partnerinin elini tut ve bu gece onun için yapacağın özel bir sözü kulağına fısılda.', en: 'Hold your partner’s hand and whisper a specific sensual promise you intend to keep tonight.' },
  },
  {
    id: 'tod-b-d2', gameType: 'truth-or-dare', mode: 'dare', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: '1 dakika boyunca partnerinin sırtına veya omuzlarına parmak uçlarınla çok hafif, tüyler ürperten çizimler yap.', en: 'Use only your fingertips to trace slow, feather-light patterns across your partner’s shoulders and back for one minute.' },
  },
  {
    id: 'tod-b-d3', gameType: 'truth-or-dare', mode: 'dare', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Odanın ışığını biraz daha kıs ve partnerinin senden sonraki 2 dakikayı tamamen yönetmesine izin ver.', en: 'Dim the lights one notch further and let your partner orchestrate the next two minutes completely.' },
  },
  {
    id: 'tod-b-d4', gameType: 'truth-or-dare', mode: 'dare', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Partnerin gözlerini kapatsın; sadece dudakların ve nefesinle 45 saniye boyunca yüzünü ve boynunu keşfet.', en: 'Ask your partner to close their eyes while you spend 45 unhurried seconds kissing their jawline and neck.' },
  },
  {
    id: 'tod-b-d5', gameType: 'truth-or-dare', mode: 'dare', category: 'dare', intensity: 'bold', isPremium: false,
    text: { tr: 'Partnerine 30 saniye boyunca ellerini hiç kullanmadan sadece yakınlığınla ve bakışlarınla meydan oku.', en: 'Spend 30 magnetic seconds drawing as close as possible without using your hands at all.' },
  },
];

export const NIGHT_CARDS_DECK: (ContentCard & { nightCategory: string })[] = [
  // Romantik Anlar
  { id: 'nc-01', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'Birbirimize baktığımızda zamanın yavaşladığı son anı hatırla ve tüm detaylarıyla anlat.', en: 'Recall the last moment when time seemed to slow down between us and describe every detail.' } },
  { id: 'nc-02', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'Bu geceye bir film adı verecek olsan ne koyardın? Başrol sahnesini tarif et.', en: 'If tonight were a cinema film, what would its title be? Describe the defining scene.' } },
  { id: 'nc-03', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'Partnerinin elini kalbinin üzerine koy ve 30 saniye boyunca sadece ritmi hissedin.', en: 'Place your partner’s palm over your heartbeat and share 30 quiet seconds feeling the rhythm.' } },
  { id: 'nc-04', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'Sana kendimi tamamen açtığımı hissettiğin en anlamlı gecemiz hangisiydi?', en: 'Which evening together made you feel I had opened my whole heart to you?' } },
  { id: 'nc-05', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'Partnerinin alnına ve avuç içine yavaşça birer öpücük bırak; ardından ona bir teşekkür et.', en: 'Place a slow kiss on your partner’s forehead and palm, then thank them for one specific gift they bring to your life.' } },
  { id: 'nc-06', gameType: 'night-cards', nightCategory: 'romantic', category: 'romance', intensity: 'romantic', isPremium: false, text: { tr: 'İkimizi anlatan tek bir mevsim, bir koku ve bir saat seçsen hangileri olurdu?', en: 'If our love were a season, a scent, and a specific hour of the night, which ones would they be?' } },

  // Derin Sorular
  { id: 'nc-07', gameType: 'night-cards', nightCategory: 'deep', category: 'deep-talk', intensity: 'romantic', isPremium: false, text: { tr: 'İlişkimizde son altı ayda seni en çok büyüten ya da değiştiren şey ne oldu?', en: 'What in our relationship has helped you grow or softened you most over the past six months?' } },
  { id: 'nc-08', gameType: 'night-cards', nightCategory: 'deep', category: 'deep-talk', intensity: 'romantic', isPremium: false, text: { tr: 'Sana kendimi daha derin ifade edebilmem için benden ne zaman ve nasıl dinlememi istersin?', en: 'When you want to feel truly understood by me, what kind of listening helps you open up most?' } },
  { id: 'nc-09', gameType: 'night-cards', nightCategory: 'deep', category: 'communication', intensity: 'romantic', isPremium: false, text: { tr: 'Birlikte yaşlandığımızı hayal ettiğinde gözünün önüne gelen ilk sıradan pazar sabahı nasıl?', en: 'When you picture us growing older together, what does an ordinary Sunday morning look like?' } },
  { id: 'nc-10', gameType: 'night-cards', nightCategory: 'deep', category: 'deep-talk', intensity: 'romantic', isPremium: false, text: { tr: 'Hayatının bu döneminde en çok hangi konuda omuz omuza olduğumuzu hissetmek istiyorsun?', en: 'In this chapter of your life, where do you most want to feel us standing shoulder to shoulder?' } },
  { id: 'nc-11', gameType: 'night-cards', nightCategory: 'deep', category: 'emotional', intensity: 'romantic', isPremium: false, text: { tr: 'Çocukluğundan ya da geçmişinden bugünkü sevme biçimine taşınan en güzel özellik ne?', en: 'What gentle quality from your past has shaped the way you love today?' } },
  { id: 'nc-12', gameType: 'night-cards', nightCategory: 'deep', category: 'communication', intensity: 'romantic', isPremium: false, text: { tr: 'Tartıştığımız ya da gerildiğimiz anlarda sana yeniden yaklaşmamın en yumuşak yolu nedir?', en: 'During tense moments, what is the softest way I can reach back across the distance to you?' } },

  // Flört
  { id: 'nc-13', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Bende en çok sevdiğin 3 detayı hiç düşünmeden, tek nefeste söyle.', en: 'Name three things about me that pull you in, spoken in a single breath without overthinking.' } },
  { id: 'nc-14', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Şu an sadece gözlerinle bana "gel" demeye çalış; kelimeler yasak.', en: 'Invite me closer using only your eyes and expression — no words allowed.' } },
  { id: 'nc-15', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Birbirimize yarın için gizli bir şifre kelime belirleyin; duyduğunuzda akşam için bir işaret olsun.', en: 'Invent a secret code word for tomorrow — whenever one of you uses it, it signals a private evening ahead.' } },
  { id: 'nc-16', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Partnerinin kulağına eğilip bu akşam onunla baş başa kalmayı neden dört gözle beklediğini fısılda.', en: 'Lean close and whisper why you were looking forward to being alone together tonight.' } },
  { id: 'nc-17', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Partnerinin parmağından bileğine kadar çok yavaş dokun ve o sırada gözlerini hiç kaçırma.', en: 'Trace slowly from your partner’s fingertips to their wrist while keeping steady eye contact.' } },
  { id: 'nc-18', gameType: 'night-cards', nightCategory: 'flirt', category: 'flirt', intensity: 'flirty', isPremium: false, text: { tr: 'Bir akşam yemeğinde beni ilk kez görseydin, masama hangi bahaneyle yaklaşırdın?', en: 'If you spotted me across a velvet lounge for the first time, how would you break the ice?' } },

  // Sürpriz Görevler
  { id: 'nc-19', gameType: 'night-cards', nightCategory: 'surprise', category: 'activities', intensity: 'flirty', isPremium: false, text: { tr: 'İki dakika içinde evdeki en rahat köşeyi yastık ve battaniyelerle ikinize özel bir sinema/sohbet alanına dönüştürün.', en: 'Take two minutes to turn the coziest corner of your home into a candlelit lounge with blankets and cushions.' } },
  { id: 'nc-20', gameType: 'night-cards', nightCategory: 'surprise', category: 'fun', intensity: 'flirty', isPremium: false, text: { tr: 'İkiniz de telefonda kayıtlı en sevdiğiniz ortak fotoğrafı aynı anda açın ve o anın gizli hikayesini anlatın.', en: 'Both pull up your favorite photo of the two of you at the same time and share the hidden memory behind it.' } },
  { id: 'nc-21', gameType: 'night-cards', nightCategory: 'surprise', category: 'activities', intensity: 'romantic', isPremium: false, text: { tr: 'Partnerine 3 cümlelik doğaçlama bir gece hikayesi anlat — hikayenin sonu şu anki odanızda bitsin.', en: 'Improvise a three-sentence midnight story whose ending arrives right here in this room.' } },
  { id: 'nc-22', gameType: 'night-cards', nightCategory: 'surprise', category: 'fun', intensity: 'flirty', isPremium: false, text: { tr: 'Gözler kapalı tahmin oyunu: Partnerin yanağına, eline ya da alnına bir dokunuş yapacak — 3’te 3 bilirsen ödülün uzun bir öpücük.', en: 'Eyes-closed game: Guess three gentle touches in a row to claim a slow, unhurried kiss.' } },
  { id: 'nc-23', gameType: 'night-cards', nightCategory: 'surprise', category: 'activities', intensity: 'romantic', isPremium: false, text: { tr: 'Şu an ikiniz de 1 dakika içinde birbirinize mutfaktan veya odadan küçük bir sürpriz ikram hazırlayın.', en: 'Take one quick minute to bring each other a small thoughtful treat or drink from the kitchen.' } },
  { id: 'nc-24', gameType: 'night-cards', nightCategory: 'surprise', category: 'fun', intensity: 'flirty', isPremium: false, text: { tr: 'Partnerinin avuç içine parmağınla tek bir kelime çiz; doğru bilirse bir sonraki turun kuralını o koyar.', en: 'Trace one word into your partner’s palm; if they guess it, they set the rule for the next card.' } },

  // Yakınlaşma
  { id: 'nc-25', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: 'Partnerinin yüzünü avuçlarının içine al, 10 saniye sadece bak ve ardından yavaşça öp.', en: 'Frame your partner’s face gently with both hands, pause for ten quiet seconds, then kiss them slowly.' } },
  { id: 'nc-26', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: 'Partnerinin sırtına ya da omuzlarına parmak uçlarınla yavaşça dokunarak onun gerilimini 2 dakikada erit.', en: 'Spend two unhurried minutes melting away your partner’s tension with slow, warm fingertip touch.' } },
  { id: 'nc-27', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: 'Birbirinize arkanızdan sarılın; arkadaki partner 1 dakika boyunca sadece fısıldayarak konuşsun.', en: 'Embrace from behind while the partner holding whispers softly for one uninterrupted minute.' } },
  { id: 'nc-28', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: 'Partnerinin boynuna ve köprücük kemiğine acele etmeden, nefesini hissettirerek yaklaş.', en: 'Move unhurriedly along your partner’s neck and collarbone, letting warmth and breath set the rhythm.' } },
  { id: 'nc-29', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: '1 dakika boyunca konuşmadan, sadece alınlarınız birbirine değecek şekilde nefes alın ve sonunda öpüşün.', en: 'Rest foreheads together for one silent minute matching each other’s breath, then share a slow kiss.' } },
  { id: 'nc-30', gameType: 'night-cards', nightCategory: 'closeness', category: 'physical', intensity: 'passionate', isPremium: false, text: { tr: 'Partnerinin elini tut, bileğinden omuzlarına doğru çok hafif ve sakin bir dokunuşla onu rahatlat.', en: 'Hold your partner’s hand and glide soft, calming touches from their wrist up to their shoulders.' } },

  // Birlikte Keşfet
  { id: 'nc-31', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'flirty', isPremium: false, text: { tr: 'Yakınlığımızı daha da güzelleştirecek ama henüz denemediğimiz küçük bir akşam ritüeli öner.', en: 'Suggest one new evening ritual we haven’t tried yet that would deepen our closeness.' } },
  { id: 'nc-32', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'romantic', isPremium: false, text: { tr: 'Stresli bir günün ardından benden en çok hangisini istersin: sessiz bir kucaklama, uzun bir sohbet, yoksa dikkat dağıtıcı bir oyun?', en: 'After a heavy day, what restores you most from me: quiet holding, deep talk, or playful distraction?' } },
  { id: 'nc-33', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'passionate', isPremium: false, text: { tr: 'Beni en çok hangi atmosferde (ışık, koku, müzik) yanında hayal etmeyi seversin?', en: 'What combination of lighting, scent, and music creates your favorite atmosphere for us together?' } },
  { id: 'nc-34', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'flirty', isPremium: false, text: { tr: 'Bu ay içinde birlikte ilk kez denemek istediğin yeni bir deneyim ya da randevu fikri ne?', en: 'What brand-new experience or date idea would you love us to try for the first time this month?' } },
  { id: 'nc-35', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'passionate', isPremium: false, text: { tr: 'Birbirimize dokunurken daha fazla yapmamı istediğin ama söylemeyi unuttuğun bir detay var mı?', en: 'Is there a gentle touch or pace you’d love more of from me that you’ve never quite put into words?' } },
  { id: 'nc-36', gameType: 'night-cards', nightCategory: 'discover', category: 'discovery', intensity: 'romantic', isPremium: false, text: { tr: 'İkimizin birlikte mükemmel yaptığı bir şey ve birlikte geliştirebileceğimiz bir şey söyle.', en: 'Name one thing the two of us do effortlessly well together, and one area we can make even richer.' } },
];

export const HOW_WELL_QUESTIONS: {
  id: string;
  question: LocalizedText;
  choices: LocalizedText[];
}[] = [
  {
    id: 'hw-1',
    question: { tr: 'İdeal bir romantik akşam nasıl başlamalı?', en: 'How should an ideal romantic evening begin?' },
    choices: [
      { tr: 'Loş ışıkta birlikte yemek hazırlamak', en: 'Cooking together under dim lights' },
      { tr: 'Uzun bir akşam yürüyüşü ve sohbet', en: 'A long twilight walk and deep talk' },
      { tr: 'Müzik, sıcak içecek ve baş başa oyunlar', en: 'Music, warm drinks, and couples games' },
      { tr: 'Sürpriz bir dışarı çıkma planı', en: 'A spontaneous night out somewhere new' },
    ],
  },
  {
    id: 'hw-2',
    question: { tr: 'Seni en hızlı gülümseten sevgi dili hangisi?', en: 'Which love language melts your heart fastest?' },
    choices: [
      { tr: 'Beklenmedik nazik dokunuşlar ve sarılma', en: 'Unexpected gentle touch and closeness' },
      { tr: 'İçten ve detaycı iltifatlar', en: 'Heartfelt, specific words of affirmation' },
      { tr: 'Telefonsuz kaliteli baş başa zaman', en: 'Undivided phone-free quality time' },
      { tr: 'Düşünceli küçük sürprizler ve jestler', en: 'Thoughtful small gestures and surprises' },
    ],
  },
  {
    id: 'hw-3',
    question: { tr: 'Hafta sonu kaçamağı için ilk tercihin neresi olurdu?', en: 'What is your dream weekend getaway?' },
    choices: [
      { tr: 'Orman içinde şömineli sessiz bir kulübe', en: 'A quiet forest cabin with a fireplace' },
      { tr: 'Deniz kenarında gün batımı manzaralı butik otel', en: 'A seaside boutique hotel at sunset' },
      { tr: 'Tarihi sokakları olan yeni bir Avrupa şehri', en: 'A candlelit historic European city' },
      { tr: 'Evde kimseyi görmeden 48 saatlik konfor tatili', en: 'A 48-hour luxury staycation at home' },
    ],
  },
  {
    id: 'hw-4',
    question: { tr: 'Birlikteyken atmosferi en çok ne belirler?', en: 'What sets the mood most powerfully for you?' },
    choices: [
      { tr: 'Doğru çalma listesi ve loş ışık', en: 'The right playlist and low lighting' },
      { tr: 'Kokular — parfüm, mum veya yağmur', en: 'Scent — perfume, candles, or rain' },
      { tr: 'Göz teması ve sakin bir ses tonu', en: 'Eye contact and a calm voice' },
      { tr: 'Bol kahkaha ve rahat bir enerji', en: 'Warm laughter and effortless ease' },
    ],
  },
  {
    id: 'hw-5',
    question: { tr: 'Gece yarısı uykun kaçtığında birlikte ne yapmayı tercih edersin?', en: 'If we’re awake at midnight, what sounds best?' },
    choices: [
      { tr: 'Balkonda veya pencerede derin sohbet', en: 'Deep conversation by the window' },
      { tr: 'Mutfağa girip gece atıştırmalığı hazırlamak', en: 'Sneaking into the kitchen for midnight snacks' },
      { tr: 'Sadece sarılıp müzik dinlemek', en: 'Holding each other and listening to music' },
      { tr: 'Sessizce yıldızlara veya şehre bakmak', en: 'Watching the night skyline in peaceful silence' },
    ],
  },
  {
    id: 'hw-6',
    question: { tr: 'Partnerinden gelen hangi mesaj seni gün içinde en çok heyecanlandırır?', en: 'Which midday text excites you the most?' },
    choices: [
      { tr: '"Bu akşam için planını iptal et, sürprizim var."', en: '“Clear tonight — I have a surprise for you.”' },
      { tr: '"Az önce seni düşündüm ve yüzümde kocaman bir gülümseme oluştu."', en: '“Just thought of you and couldn’t stop smiling.”' },
      { tr: '"Akşam eve gelince telefonları kapatıyoruz, sadece ikimiz."', en: '“Phones off tonight — it’s just the two of us.”' },
      { tr: '"Seninle geçen o akşam aklımdan çıkmıyor..."', en: '“I still can’t stop thinking about that night together...”' },
    ],
  },
];

export const PASSION_DICE_DATA = {
  categories: [
    { id: 'romance', label: { tr: 'Romantik', en: 'Romantic' } },
    { id: 'flirt', label: { tr: 'Flörtöz', en: 'Flirty' } },
    { id: 'massage', label: { tr: 'Masaj & Dokunuş', en: 'Massage & Touch' } },
    { id: 'kiss', label: { tr: 'Öpücük', en: 'Kisses' } },
    { id: 'whisper', label: { tr: 'Fısıltı & Arzu', en: 'Whispers & Desire' } },
    { id: 'sensual', label: { tr: 'Ten Teması', en: 'Sensual Touch' } },
    { id: 'foreplay', label: { tr: 'Ön Sevişme', en: 'Foreplay' } },
    { id: 'bold', label: { tr: 'Tutkulu & Cesur', en: 'Passionate & Bold' } },
  ],
  activities: [
    // Romantik (4)
    { category: 'romance', tr: 'Yavaş Boyun Öpücüğü', en: 'Slow Neck Kiss' },
    { category: 'romance', tr: 'Derin Göz Teması & Sarılma', en: 'Deep Eye Contact & Hold' },
    { category: 'romance', tr: 'Alından Dudaklara Yumuşak Öpücük', en: 'Forehead to Lips Kiss' },
    { category: 'romance', tr: 'Kalp Atışını Dinleyerek Sarıl', en: 'Hold Close & Feel Heartbeat' },

    // Flörtöz (4)
    { category: 'flirt', tr: 'Kulağa Flörtöz Fısıltı', en: 'Flirty Ear Whisper' },
    { category: 'flirt', tr: 'Parmak Ucuyla Ten Keşfi', en: 'Fingertip Skin Trace' },
    { category: 'flirt', tr: 'Dudaklara Çok Yaklaşıp Beklet', en: 'Tease Inches from the Lips' },
    { category: 'flirt', tr: 'Kıyafet Üzerinden Yavaş Okşama', en: 'Slow Caress Over Clothes' },

    // Masaj & Dokunuş (4)
    { category: 'massage', tr: 'Omuz & Ense Masajı', en: 'Shoulder & Neck Massage' },
    { category: 'massage', tr: 'Bel & Sırt Bölgesine Sıcak Masaj', en: 'Warm Lower Back Massage' },
    { category: 'massage', tr: 'İç Kol & Bilek Masajı', en: 'Inner Arm & Wrist Caress' },
    { category: 'massage', tr: 'Kalça & Bacaklara Yavaş Masaj', en: 'Slow Hip & Thigh Massage' },

    // Öpücük (5)
    { category: 'kiss', tr: 'Uzun & Derin Fransız Öpücüğü', en: 'Deep Lingering French Kiss' },
    { category: 'kiss', tr: 'Köprücük Kemiği Boyunca Öpücükler', en: 'Collarbone Trail of Kisses' },
    { category: 'kiss', tr: 'Kulak Memesine Hafif Öpücük', en: 'Gentle Earlobe Kisses' },
    { category: 'kiss', tr: 'Alt Dudağa Hafif Isırık & Öpücük', en: 'Soft Lower-Lip Nibble & Kiss' },
    { category: 'kiss', tr: 'Boyundan Omuza Sıcak Öpücük Yolu', en: 'Warm Kiss Trail Neck to Shoulder' },

    // Fısıltı & Arzu (4)
    { category: 'whisper', tr: 'Bu Gece Ne İstediğini Fısılda', en: 'Whisper What You Crave Tonight' },
    { category: 'whisper', tr: 'Bedeninde En Çekici Bulduğun Yeri Söyle', en: 'Name Their Most Irresistible Feature' },
    { category: 'whisper', tr: 'Gizli Bir Fantezini Kulağına Anlat', en: 'Share a Secret Fantasy in Their Ear' },
    { category: 'whisper', tr: 'Bir Sonraki Adımı Fısıltıyla Yönlendir', en: 'Guide the Next Move in a Whisper' },

    // Ten Teması (5)
    { category: 'sensual', tr: 'Sırtta Yavaş Tırnak & Parmak Gezdirme', en: 'Light Fingertips Along the Spine' },
    { category: 'sensual', tr: 'Karın & Bel Çevresinde Yavaş Okşama', en: 'Slow Caress Across Waist & Belly' },
    { category: 'sensual', tr: 'İç Bacaklarda Sabırlı Dokunuş', en: 'Unhurried Inner-Thigh Touch' },
    { category: 'sensual', tr: 'Sıcak Nefesle Boyun & Ense Teması', en: 'Warm Breath Along Neck & Nape' },
    { category: 'sensual', tr: 'Göğüs & Omuz Çizgisinde Yavaş Dokunuş', en: 'Slow Touch Along Chest & Shoulders' },

    // Ön Sevişme (5)
    { category: 'foreplay', tr: 'Bir Parça Kıyafeti Yavaşça Çıkar', en: 'Slowly Remove One Piece of Clothing' },
    { category: 'foreplay', tr: 'Kucakta Yakınlaşma & Tutkulu Öpücük', en: 'Close Lap Embrace & Passionate Kiss' },
    { category: 'foreplay', tr: 'Ellerini Partnerinin Seçtiği Yere Götür', en: 'Let Partner Guide Your Hands' },
    { category: 'foreplay', tr: 'Öperek & Okşayarak Sıcak Ön Sevişme', en: 'Slow Kissing & Teasing Foreplay' },
    { category: 'foreplay', tr: 'Boyun, Göğüs & Belde Kesintisiz Temas', en: 'Unbroken Touch: Neck, Chest & Waist' },

    // Tutkulu & Cesur (5)
    { category: 'bold', tr: 'Gözler Kapalı Sürpriz Yakınlaşma', en: 'Eyes-Closed Surprise Intimacy' },
    { category: 'bold', tr: 'Tam Kontrolü Partnerine Bırak', en: 'Surrender Full Control to Partner' },
    { category: 'bold', tr: 'Bilekleri Nazikçe Tutarak Tutkulu Öpücük', en: 'Gentle Wrist Hold & Passionate Kiss' },
    { category: 'bold', tr: 'Partnerinin İstediği Pozisyonda Yakınlaş', en: 'Partner Chooses the Intimate Position' },
    { category: 'bold', tr: 'Sadece Dudaklarınla İstediğin Bir Bölgeyi Keşfet', en: 'Lips-Only Exploration of Your Choice' },
  ],
  modifiers: [
    { tr: '1 Dakika · Çok Yavaş', en: '1 Min · Ultra Slow' },
    { tr: '2 Dakika · Gözler Kapalı', en: '2 Min · Eyes Closed' },
    { tr: '3 Dakika · Loş Işıkta', en: '3 Min · Dim Light' },
    { tr: '90 Saniye · Tam Sessizlikte', en: '90 Sec · Complete Silence' },
    { tr: '2 Dakika · Müzik Eşliğinde', en: '2 Min · With Music' },
    { tr: '3 Dakika · Partnerin Ritmiyle', en: '3 Min · Partner’s Pace' },
    { tr: '2 Dakika · Sadece Dudaklarla', en: '2 Min · Lips Only' },
    { tr: '2 Dakika · Sadece Ellerle', en: '2 Min · Hands Only' },
    { tr: '90 Saniye · Yavaş Başla, Hızlan', en: '90 Sec · Start Slow, Build Up' },
    { tr: '3 Dakika · Durmadan & Sabırla', en: '3 Min · Unhurried & Continuous' },
    { tr: '2 Dakika · Kulağa Fısıldayarak', en: '2 Min · Whispering Throughout' },
    { tr: '90 Saniye · Derin Nefes Eşliğinde', en: '90 Sec · Synced Breathing' },
    { tr: '2 Dakika · Göz Temasını Bozmadan', en: '2 Min · Unbroken Eye Contact' },
    { tr: '3 Dakika · Yatakta Rahatça', en: '3 Min · Comfortably in Bed' },
    { tr: '1 Dakika · Tutkulu & Yoğun', en: '1 Min · Intense & Passionate' },
    { tr: '2 Dakika · Bekletip Meraklandırarak', en: '2 Min · Slow Tease & Anticipation' },
    { tr: '3 Dakika · Masaj Yağı veya Losyonla', en: '3 Min · With Oil or Lotion' },
    { tr: '2 Dakika · Rolleri Değiştirerek', en: '2 Min · Switch Roles Halfway' },
  ],
};

export const CONFESS_PROMPTS: { id: string; depth: 1 | 2 | 3; text: LocalizedText }[] = [
  // Depth 1 — Light
  { id: 'cf-101', depth: 1, text: { tr: 'Benimle ilk kez baş başa kaldığımızda içinden geçen ama söylemediğin şey neydi?', en: 'What crossed your mind the very first time we were alone together that you never said aloud?' } },
  { id: 'cf-102', depth: 1, text: { tr: 'Bende sana en çok huzur veren ses, koku ya da mimik hangisi?', en: 'Which voice tone, scent, or little expression of mine brings you the deepest calm?' } },
  { id: 'cf-103', depth: 1, text: { tr: 'Gizlice çok hoşuna giden ama benim fark etmediğimi düşündüğün küçük bir davranışım var mı?', en: 'Is there a small gesture of mine you secretly adore that you think I haven’t noticed?' } },
  { id: 'cf-104', depth: 1, text: { tr: 'İlişkimizde tekrar tekrar yaşamak istediğin en eğlenceli an hangisi?', en: 'Which playful moment in our relationship would you happily relive on repeat?' } },
  { id: 'cf-105', depth: 1, text: { tr: 'Sana göre ikimizin en uyumlu olduğu ortak alışkanlık ne?', en: 'What shared habit do you think shows off our best chemistry?' } },
  { id: 'cf-106', depth: 1, text: { tr: 'Gün içinde bana bakıp içinden “ne kadar çekici” dediğin son an hangisiydi?', en: 'When was the last time you caught sight of me during a normal moment and thought, “so irresistible”?' } },

  // Depth 2 — Sincere
  { id: 'cf-201', depth: 2, text: { tr: 'Benden daha sık duymak istediğin ama söylemeye çekindiğin bir cümle var mı?', en: 'Is there a sentence you wish you heard from me more often, even if it feels vulnerable to ask?' } },
  { id: 'cf-202', depth: 2, text: { tr: 'Birlikteyken seni en çok arzulanan ve değerli hissettiren anlar hangileri?', en: 'What moments together make you feel most cherished and deeply desired?' } },
  { id: 'cf-203', depth: 2, text: { tr: 'Zor bir dönemden geçerken sana en iyi nasıl eşlik edebilirim?', en: 'When life feels heavy, how can I show up beside you in the way that heals you most?' } },
  { id: 'cf-204', depth: 2, text: { tr: 'İlişkimizin başından bugüne bende en çok takdir ettiğin değişim ne oldu?', en: 'What evolution have you admired most in me since the beginning of our story?' } },
  { id: 'cf-205', depth: 2, text: { tr: 'Bazen sessizleştiğinde aslında benden nasıl bir yaklaşım beklersin?', en: 'When you grow quiet sometimes, what kind of warmth or presence from me helps most?' } },
  { id: 'cf-206', depth: 2, text: { tr: 'İlişkimizde daha çok zaman ayırmamızı dilediğin şey ne?', en: 'What is one thing in our relationship you wish we gave even more unhurried time to?' } },

  // Depth 3 — Deep
  { id: 'cf-301', depth: 3, text: { tr: 'Yakınlığımızda bir adım daha cesur olsaydık keşfetmek isteyeceğin duygu veya deneyim ne olurdu?', en: 'If we stepped just slightly beyond our comfort zone in intimacy, what feeling or experience would you want to explore?' } },
  { id: 'cf-302', depth: 3, text: { tr: 'Bana henüz tam olarak açmadığın bir korkun ya da kırılgan bir hayalin var mı?', en: 'Is there a quiet fear or tender dream you haven’t fully shared with me yet?' } },
  { id: 'cf-303', depth: 3, text: { tr: 'Beş yıl sonra ikimize baktığında en çok neyi korumuş olmamızı dilersin?', en: 'Looking at the two of us five years from now, what do you most hope we’ve fiercely protected?' } },
  { id: 'cf-304', depth: 3, text: { tr: 'Şu an bu odada tamamen yargısız bir alanda, bana içtenlikle söylemek istediğin tek bir gerçek ne?', en: 'Right here in complete safety and zero judgment, what is one pure truth you want me to hear tonight?' } },
  { id: 'cf-305', depth: 3, text: { tr: 'Seni en derin yerinden sevildiğini hissettiren dokunuş ya da söz nedir?', en: 'What touch or spoken truth makes you feel loved down to your core?' } },
  { id: 'cf-306', depth: 3, text: { tr: 'Bu gece bittiğinde birbirimiz hakkında neyi daha iyi anlamış olarak uyuyalım?', en: 'When tonight ends, what do you hope we understand more deeply about one another?' } },
];

export const WOULD_YOU_RATHER_CARDS: {
  id: string;
  category: ContentCategory;
  optionA: LocalizedText;
  optionB: LocalizedText;
}[] = [
  {
    id: 'wyr-1',
    category: 'romance',
    optionA: { tr: 'Yağmurlu bir gecede şömine başında sabaha kadar sohbet etmek', en: 'Talking until dawn beside a fireplace on a rainy night' },
    optionB: { tr: 'Sıcak bir yaz gecesinde denize sıfır yıldızların altında dans etmek', en: 'Dancing barefoot under the stars by the ocean on a warm summer night' },
  },
  {
    id: 'wyr-2',
    category: 'physical',
    optionA: { tr: '30 dakikalık yavaş ve aromatik tam vücut masajı almak', en: 'Receiving a slow 30-minute aromatic full-body massage' },
    optionB: { tr: 'Gözler kapalı, nefes ve dokunuşlarla yönlendirilen bir sürpriz gece', en: 'A blindfolded sensory evening guided by breath and gentle touch' },
  },
  {
    id: 'wyr-3',
    category: 'flirt',
    optionA: { tr: 'Bir otel lobisinde ilk kez tanışan iki yabancı gibi rol yapmak', en: 'Roleplaying two strangers meeting for the first time at a velvet lounge' },
    optionB: { tr: 'Bütün günü birbirimize gizli flört notları bırakarak geçirmek', en: 'Spending an entire day hiding playful, flirty notes for each other' },
  },
  {
    id: 'wyr-4',
    category: 'activities',
    optionA: { tr: 'Spontane karar verip bu akşam ilk tren/uçakla başka bir şehre kaçmak', en: 'Spontaneously escaping to a new city tonight on the next train or flight' },
    optionB: { tr: 'Evde telefonları kapatıp özel menü ve mum ışığıyla lüks bir gece kurmak', en: 'Turning phones off at home for a bespoke candlelit tasting evening' },
  },
  {
    id: 'wyr-5',
    category: 'emotional',
    optionA: { tr: 'Gelecekteki 10 yılımızdan tek bir romantik anıyı şimdiden görebilmek', en: 'Glimpsing one romantic memory from ten years into our future' },
    optionB: { tr: 'İlk tanıştığımız akşamı tüm heyecanıyla bir kez daha yaşamak', en: 'Reliving the very first night we met with all its electric anticipation' },
  },
  {
    id: 'wyr-6',
    category: 'physical',
    optionA: { tr: 'Sabah kahvesi yatakta, tembel ve uzun bir pazar sabahı yakınlığı', en: 'Coffee in bed and an unhurried, lazy Sunday morning in each other’s arms' },
    optionB: { tr: 'Gece yarısı mum ışığında, müziğin ritmiyle başlayan tutkulu bir akşam', en: 'A midnight candlelit evening unfolding slowly to velvety music' },
  },
  {
    id: 'wyr-7',
    category: 'communication',
    optionA: { tr: 'Birbirimize her yıl açılmak üzere gizli aşk mektupları yazmak', en: 'Writing sealed love letters to open together on every anniversary' },
    optionB: { tr: 'Her ay bir geceyi sadece yeni bir deneyim veya oyun keşfine ayırmak', en: 'Dedicating one night every month purely to a brand-new shared ritual' },
  },
  {
    id: 'wyr-8',
    category: 'flirt',
    optionA: { tr: 'Bütün akşam kıyafetlerini partnerinin seçmesine izin vermek', en: 'Letting your partner style your entire outfit for date night' },
    optionB: { tr: 'Bütün akşamın programını partnerinin sürpriz olarak gizlice yönetmesi', en: 'Letting your partner secretly plan every hour of tonight’s itinerary' },
  },
];

export const SECRET_MISSIONS: LocalizedText[] = [
  { tr: 'Süre bitmeden partnerine fark ettirmeden en az 3 kez farklı yerlerden nazikçe dokun (omuz, el, bel gibi).', en: 'Before time runs out, gently touch your partner in 3 distinct, natural moments (hand, shoulder, waist) without giving away your mission.' },
  { tr: 'Konuşma sırasında doğal bir an yakalayıp partnerinin gözlerinin içine bakarak ona hiç beklemediği özel bir iltifat et.', en: 'Wait for a natural moment, meet your partner’s eyes, and offer a specific compliment they wouldn’t expect.' },
  { tr: 'Süre içinde partnerine en sevdiği içeceği veya küçük bir ikramı hiç sormadan hazırlayıp sun.', en: 'Prepare and bring your partner their favorite drink or small treat without being asked.' },
  { tr: 'Partnerinin elini tuttuğun bir anda parmağınla avuç içine küçük bir kalp çiz ve hiçbir şey olmamış gibi devam et.', en: 'While holding hands, subtly trace a tiny heart into your partner’s palm and carry on casually.' },
  { tr: 'Süre bitmeden partnerini yavaş bir şarkıda en az 30 saniye dansa kaldır.', en: 'Invite your partner into an impromptu 30-second slow dance before the timer finishes.' },
  { tr: 'Partnerinin kulağına eğilip ona bu geceyle ilgili zarif ve gizemli bir cümle fısılda.', en: 'Lean in smoothly and whisper one mysterious, romantic sentence about tonight into your partner’s ear.' },
  { tr: 'Partnerine telefonundan ya da küçük bir kağıttan yalnızca 4 kelimelik gizli bir romantik not ilet.', en: 'Deliver a secret four-word romantic message to your partner via note or text before time expires.' },
  { tr: 'Partnerinin boynuna veya yanağına beklenmedik, 5 saniye süren yavaş bir öpücük bırak.', en: 'Surprise your partner with an unhurried, five-second kiss on their cheek or neck.' },
];

export interface SevenNightPlan {
  day: number;
  title: LocalizedText;
  theme: LocalizedText;
  activity: LocalizedText;
  talkTopic: LocalizedText;
  coupleTask: LocalizedText;
}

export const SEVEN_NIGHTS_PROGRAM: SevenNightPlan[] = [
  {
    day: 1,
    title: { tr: 'İlk Kıvılcım', en: 'The First Spark' },
    theme: { tr: 'Yeniden Tanışma', en: 'Rediscovery' },
    activity: {
      tr: 'Telefonları başka bir odada bırakın, ortam ışığını kısın ve ilk tanıştığınız dönemden 3 şarkı açın.',
      en: 'Leave phones in another room, dim the lights, and play three tracks from the season you first met.',
    },
    talkTopic: {
      tr: 'İlk tanıştığımız gün bugünkü halimizi görseydin en çok neye şaşırırdın ve neye gülümserdin?',
      en: 'If your past self from the day we met could see us tonight, what would surprise and delight them most?',
    },
    coupleTask: {
      tr: 'Birbirinizin ellerini tutarak 2 dakika sessiz göz teması kurun ve geceyi yavaş bir öpücükle kapatın.',
      en: 'Hold hands for two quiet minutes of eye contact, closing the ritual with an unhurried kiss.',
    },
  },
  {
    day: 2,
    title: { tr: 'Duyuların Uyanışı', en: 'Awakening the Senses' },
    theme: { tr: 'Dokunuş ve Huzur', en: 'Touch & Presence' },
    activity: {
      tr: 'Sıcak bir losyon veya aromatik yağ hazırlayın; sırayla 10’ar dakikalık konuşmasız omuz ve el masajı yapın.',
      en: 'Warm some lotion or aromatic oil and trade 10-minute silent hand and shoulder massages.',
    },
    talkTopic: {
      tr: 'Hangi dokunuşlar bedeninde anında güven ve yakınlık hissi uyandırıyor?',
      en: 'Which touches immediately evoke a sense of safety, warmth, and closeness in you?',
    },
    coupleTask: {
      tr: 'Partnerinizin avuç içine parmağınızla 3 kelime yazın ve tahmin etmesini isteyin.',
      en: 'Trace three tender words onto your partner’s palm with your fingertip and let them guess each one.',
    },
  },
  {
    day: 3,
    title: { tr: 'Fısıltı ve Merak', en: 'Whispers & Curiosity' },
    theme: { tr: 'Flört', en: 'Playful Flirtation' },
    activity: {
      tr: 'Gün içinde birbirinize akşam için yalnızca 2 gizemli ipucu mesajı gönderin; akşam buluşunca açıklayın.',
      en: 'Send each other two mysterious hints during the day about tonight’s mood, then unveil them face to face.',
    },
    talkTopic: {
      tr: 'Birlikteyken seni en çok şaşırtan ya da heyecanlandıran flört anımız hangisiydi?',
      en: 'Which flirty moment between us caught you off guard in the best possible way?',
    },
    coupleTask: {
      tr: 'İkiniz de OnlyWe’de 10 kartlık bir Gizli Arzular turu oynayıp ortak eşleşmeleri keşfedin.',
      en: 'Play a 10-card round of Secret Desires inside OnlyWe and discover your mutual matches.',
    },
  },
  {
    day: 4,
    title: { tr: 'Derin Sular', en: 'Quiet Depths' },
    theme: { tr: 'Duygusal Yakınlık', en: 'Emotional Intimacy' },
    activity: {
      tr: 'İki sıcak içecek hazırlayın, birbirinize yaslanarak oturun ve kesintisiz dinleme kurallarıyla sohbet edin.',
      en: 'Brew two warm drinks, lean close together, and hold a conversation with zero interruptions.',
    },
    talkTopic: {
      tr: 'Son zamanlarda içinde taşıdığın ama beni yormamak için paylaşmadığın bir duygu var mı?',
      en: 'Have you been carrying any quiet feeling lately that you hesitated to voice so you wouldn’t worry me?',
    },
    coupleTask: {
      tr: 'Birbirinize gelecek ay için gerçekleştireceğiniz somut birer destek sözü verin.',
      en: 'Offer each other one tangible, heartfelt promise of support for the month ahead.',
    },
  },
  {
    day: 5,
    title: { tr: 'Oyun ve Kahkaha', en: 'Play & Laughter' },
    theme: { tr: 'Eğlence', en: 'Joyful Energy' },
    activity: {
      tr: 'Mutfağa girip birlikte yeni bir atıştırmalık veya içecek tarifi deneyin, ardından Tutku Çarkı çevirin.',
      en: 'Step into the kitchen to craft a fresh mocktail or dessert together, then spin the Wheel of Passion.',
    },
    talkTopic: {
      tr: 'Birlikte en çok güldüğümüz ve her hatırladığımızda yüzümüzü aydınlatan an hangisi?',
      en: 'Which shared laugh still lights up your face every single time it crosses your mind?',
    },
    coupleTask: {
      tr: 'Biz sayfasına bu geceden küçük bir anı notu kaydedin.',
      en: 'Record a short memory from tonight inside your Us sanctuary.',
    },
  },
  {
    day: 6,
    title: { tr: 'Gece Yarısı Ritimleri', en: 'Midnight Rhythms' },
    theme: { tr: 'Yakınlaşma', en: 'Sensual Closeness' },
    activity: {
      tr: 'Sadece mum ışığı ve yavaş bir çalma listesiyle acele etmeden geçen, zaman sınırının olmadığı bir akşam ayırın.',
      en: 'Set aside an unhurried evening lit only by candlelight and a slow velvet playlist with no clock-watching.',
    },
    talkTopic: {
      tr: 'Yakınlaştığımızda zamanı durdurmak istediğin o en özel an hangisi?',
      en: 'What moment during our closeness makes you wish you could pause time altogether?',
    },
    coupleTask: {
      tr: 'Tutku Zarları oyununda ortak onaylı kategorilerinizi seçip 5 tur atın.',
      en: 'Set your mutual categories in Passion Dice and roll five slow rounds together.',
    },
  },
  {
    day: 7,
    title: { tr: 'İkinize Ait Dünya', en: 'A World for Two' },
    theme: { tr: 'Gelecek ve Bağ', en: 'Devotion & Future' },
    activity: {
      tr: 'Son 6 gecenin favori anlarını kutlayan şık bir akşam yemeği veya gece pikniği hazırlayın.',
      en: 'Host an intimate indoor picnic or candlelit dinner celebrating your favorite moments from the past six nights.',
    },
    talkTopic: {
      tr: 'Bu 7 gecede birbirimiz hakkında yeniden keşfettiğimiz en güzel şey ne oldu?',
      en: 'What is the most meaningful thing we rediscovered about each other across these seven nights?',
    },
    coupleTask: {
      tr: 'Önümüzdeki 6 ay için 3 yeni Çift Hedefi belirleyip Biz sayfanıza ekleyin.',
      en: 'Choose three new Couple Goals for the next six months and save them to your Us page.',
    },
  },
];

export interface RouletteExperience {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: 'romance' | 'flirt' | 'sensory' | 'cozy';
  durationMinutes: 15 | 30 | 60;
  activityType: 'home' | 'cozy' | 'playful' | 'sensual';
  steps: LocalizedText[];
}

export const ROMANTIC_ROULETTE_PLANS: RouletteExperience[] = [
  {
    id: 'rr-1',
    title: { tr: 'Mum Işığında Duyusal Masaj', en: 'Candlelit Sensory Massage' },
    description: { tr: 'Işıkları kapatın, sıcak bir müzik açın ve yalnızca dokunuşun diline odaklanın.', en: 'Dim every lamp, play warm ambient sound, and speak exclusively through touch.' },
    category: 'sensory',
    durationMinutes: 30,
    activityType: 'sensual',
    steps: [
      { tr: 'İki mum yakın ve telefonları sessize alın.', en: 'Light two candles and silence both phones.' },
      { tr: '15 dakika boyunca sırayla omuz, boyun ve sırt masajı yapın.', en: 'Trade 15-minute unhurried shoulder, neck, and back massages.' },
      { tr: 'Son 5 dakikada konuşmadan birbirinize sarılıp dinlenin.', en: 'Rest in a quiet embrace for the final five minutes.' },
    ],
  },
  {
    id: 'rr-2',
    title: { tr: 'Gece Yarısı Salon Dansı', en: 'Midnight Living-Room Slow Dance' },
    description: { tr: 'En sevdiğiniz 4 yavaş şarkıyla evi özel bir gece kulübüne dönüştürün.', en: 'Turn your living room into a private velvet lounge with four slow tracks.' },
    category: 'romance',
    durationMinutes: 15,
    activityType: 'home',
    steps: [
      { tr: 'Her partner sırayla 2 yavaş şarkı seçsin.', en: 'Each partner queues two slow, atmospheric tracks.' },
      { tr: 'Ayakkabılar olmadan, yakın tutuşla 4 şarkı boyunca dans edin.', en: 'Dance barefoot in a close embrace through all four songs.' },
      { tr: 'Son şarkıda kulağa birer gizli teşekkür fısıldayın.', en: 'Whisper one heartfelt gratitude during the final chorus.' },
    ],
  },
  {
    id: 'rr-3',
    title: { tr: 'Tadım & Gözler Kapalı Keşif', en: 'Blindfolded Taste & Scent Discovery' },
    description: { tr: 'Çikolata, meyve ve sıcak içeceklerle eğlenceli ve baştan çıkarıcı bir tadım oyunu.', en: 'A playful, intimate tasting ritual with dark chocolate, fruit, and warm aromas.' },
    category: 'flirt',
    durationMinutes: 30,
    activityType: 'playful',
    steps: [
      { tr: 'Mutfaktan 4 farklı lezzet seçin (çikolata, çilek, kahve, tarçın gibi).', en: 'Gather 4 contrasting flavors from the kitchen (dark chocolate, berries, espresso, honey).' },
      { tr: 'Bir partner gözlerini kapatır, diğeri nazikçe tattırıp koklatır.', en: 'One partner closes their eyes while the other gently feeds and guides each taste.' },
      { tr: 'Her doğru tahminde küçük bir öpücük ödülü verilir.', en: 'Each correct guess earns a slow kiss before switching roles.' },
    ],
  },
  {
    id: 'rr-4',
    title: { tr: 'Yıldızların Altında Gece Pikniği', en: 'Indoor or Balcony Midnight Picnic' },
    description: { tr: 'Yere yumuşak battaniyeler serin, loş ışıkta baş başa derin bir gece sofrası kurun.', en: 'Spread plush blankets on the floor or balcony for a quiet late-night picnic.' },
    category: 'cozy',
    durationMinutes: 60,
    activityType: 'cozy',
    steps: [
      { tr: 'Yumuşak yastıklar ve battaniyelerle rahat bir köşe oluşturun.', en: 'Layer soft blankets and pillows in your favorite corner.' },
      { tr: 'İki kadeh içecek ve pratik atıştırmalıklar hazırlayın.', en: 'Prepare two glasses and effortless late-night bites.' },
      { tr: 'Gece Kartları destesinden 6 kart çekerek sohbeti derinleştirin.', en: 'Draw six prompts from Night Cards to deepen the conversation.' },
    ],
  },
  {
    id: 'rr-5',
    title: { tr: 'İlk Buluşma Rol Oyunu', en: 'First Date Revisited' },
    description: { tr: 'Ayrı odalarda özenle hazırlanın ve kapıda birbirinizle ilk kez tanışıyor gibi buluşun.', en: 'Get dressed in separate rooms and greet each other at the doorway as if it were date one.' },
    category: 'flirt',
    durationMinutes: 60,
    activityType: 'playful',
    steps: [
      { tr: '10 dakika ayrı hazırlanıp sevdiğiniz parfümü sürün.', en: 'Take 10 minutes to dress up and wear your signature scent.' },
      { tr: 'Salonda yeni tanışan iki kişi gibi sohbete başlayın.', en: 'Greet each other in the living room as intrigued strangers.' },
      { tr: 'Geceyi ilk öpücüğün heyecanıyla sonlandırın.', en: 'Let the evening build naturally toward a first-kiss spark.' },
    ],
  },
  {
    id: 'rr-6',
    title: { tr: 'Buharlı Spa & Yenilenme', en: 'Private Warm Spa Ritual' },
    description: { tr: 'Ilık duş, temiz havlular ve yavaş dokunuşlarla günün tüm yorgunluğunu geride bırakın.', en: 'Warm steam, fresh towels, and gentle care to wash away the entire week.' },
    category: 'sensory',
    durationMinutes: 30,
    activityType: 'sensual',
    steps: [
      { tr: 'Banyoda yalnızca loş bir ışık veya mum kullanın.', en: 'Use only dim lighting or candlelight in the bathroom.' },
      { tr: 'Ilık su eşliğinde birbirinizin saçlarını veya omuzlarını özenle yıkayın.', en: 'Care for each other unhurriedly in warm water.' },
      { tr: 'Çıkışta sıcak havlularla sarılıp sessizce uzanın.', en: 'Wrap in fresh towels and linger together in calm silence.' },
    ],
  },
  {
    id: 'rr-7',
    title: { tr: '15 Dakikalık Sessiz Bağ', en: '15-Minute Silent Connection' },
    description: { tr: 'Kelimelerin olmadığı, sadece nefes, bakış ve dokunuşla kurulan saf yakınlık.', en: 'Pure closeness with zero words — only breath, eye contact, and gentle warmth.' },
    category: 'romance',
    durationMinutes: 15,
    activityType: 'cozy',
    steps: [
      { tr: 'Karşılıklı rahatça oturun ve telefonları kapatın.', en: 'Sit comfortably facing each other with phones turned away.' },
      { tr: '5 dakika el ele, 5 dakika sarılarak, 5 dakika yakınlaşarak geçirin.', en: 'Spend 5 minutes hand-in-hand, 5 minutes embracing, and 5 minutes in slow affection.' },
    ],
  },
];

export const TONIGHT_PREFERENCES: {
  id: string;
  label: LocalizedText;
  vibe: LocalizedText;
  actTitle: LocalizedText;
  actDetail: LocalizedText;
}[] = [
  {
    id: 'cinema',
    label: { tr: 'Film & Sinema', en: 'Atmospheric Film' },
    vibe: { tr: 'Battaniye altında loş sinema keyfi', en: 'Dim-lit cinema wrapped in velvet warmth' },
    actTitle: { tr: 'Özel Gece Gösterimi', en: 'Private Midnight Screening' },
    actDetail: { tr: 'İkinizin de merak ettiği romantik veya gizemli bir film seçin, ışıkları tamamen kapatın.', en: 'Pick a captivating romantic or atmospheric film together and turn every lamp off.' },
  },
  {
    id: 'music',
    label: { tr: 'Müzik & Yavaş Dans', en: 'Music & Slow Dance' },
    vibe: { tr: 'Sıcak akustik veya R&B tınılar', en: 'Velvet acoustics and midnight R&B' },
    actTitle: { tr: 'İkinize Özel Çalma Listesi', en: 'Curated Vinyl Mood & Dance' },
    actDetail: { tr: 'Sırayla 3’er şarkı seçip loş ışıkta yakın bir dansla geceye ritim verin.', en: 'Each queue three favorite songs and open the evening with a slow dance.' },
  },
  {
    id: 'deeptalk',
    label: { tr: 'Romantik Sohbet', en: 'Romantic Deep Talk' },
    vibe: { tr: 'Telefonlar kapalı, kalpten sohbet', en: 'Phones away, unhurried heart-to-heart' },
    actTitle: { tr: 'Samimi Gece Sohbeti', en: 'Candlelit Heart-to-Heart' },
    actDetail: { tr: 'İtiraf Et veya Gece Kartları destesinden 5 soruyla birbirinizin dünyasına derinleşin.', en: 'Draw five prompts from Confess or Night Cards to explore each other’s inner world.' },
  },
  {
    id: 'cooking',
    label: { tr: 'Birlikte Yemek', en: 'Cooking Together' },
    vibe: { tr: 'Acele etmeden mutfak ritüeli', en: 'Unhurried culinary date at home' },
    actTitle: { tr: 'İki Kişilik Şef Masası', en: 'Two-Person Chef’s Table' },
    actDetail: { tr: 'Müzik açıkken birlikte makarna, tatlı veya özel bir akşam tabağı hazırlayın.', en: 'Cook a comforting dish or dessert side by side with music softly playing.' },
  },
  {
    id: 'massage',
    label: { tr: 'Masaj & Dokunuş', en: 'Massage & Touch' },
    vibe: { tr: 'Duyusal rahatlama ve yakınlık', en: 'Sensory warmth and slow touch' },
    actTitle: { tr: 'Aromatik Dokunuş Ritüeli', en: 'Warm Aromatic Massage' },
    actDetail: { tr: '15’er dakikalık dönüşümlü omuz ve sırt masajıyla günün tüm stresini geride bırakın.', en: 'Trade 15-minute unhurried shoulder and back massages to dissolve all tension.' },
  },
  {
    id: 'games',
    label: { tr: 'Çift Oyunları', en: 'Couples Games' },
    vibe: { tr: 'Gizli Arzular, Zarlar veya Çark', en: 'Secret Desires, Dice, or Wheel' },
    actTitle: { tr: 'OnlyWe Oyun Oturumu', en: 'OnlyWe Signature Play' },
    actDetail: { tr: 'Gizli Arzular veya Tutku Zarları ile gecenin enerjisini oyunla yükseltin.', en: 'Spark playfulness and anticipation with a round of Secret Desires or Passion Dice.' },
  },
];
