// Language Stream v32 — Voice Pairs, 18-Language Catalog & Companion Metadata
// Exports window.LS_CURRICULUM = { VOICE_PAIRS, CHAPTERS, BASE_CHAPTERS, EXPANSIONS, BRIDGE_LINES, BRIDGE_SNIPPETS, LANGUAGE_CATALOG, buildStarterChapter }
// All 18 languages use clean native Azure Neural voice pairs and direct-to-you sample scenes.

window.LS_CURRICULUM = (function () {
  "use strict";

  const VOICE_PAIRS = {
    "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural", tag: "es-AR", label: "Argentinian Spanish", scale: "CEFR" },
    "zh-CN": { f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural", tag: "zh-CN", label: "Mandarin (Putonghua)", scale: "HSK" },
    "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural", tag: "sv-SE", label: "Swedish", scale: "CEFR" },
  };

  function makeTrack(id, title, focus, vocab, levels, chunks) {
    return { id, title, focus, vocab, levels, chunks: chunks || null };
  }

  // Legacy static story chapters & expansions stripped — companion beats compile dynamically from LS_THEMES_DB & LS_LEXICON_DB
  const CHAPTERS = {};
  const EXPANSIONS = {};

  // Non-repeating pools of everyday conversational bridge lines per language
  const BRIDGE_SNIPPETS = {
    "es-AR": [
      "Che, qué buen plan — salir un rato siempre despeja la cabeza.",
      "De golpe cambian todos los planes y termina saliendo mucho mejor.",
      "Te lo juro, a mí me pasó exactamente lo mismo en Palermo.",
      "Ojalá que salga el sol, pero aunque llueva vale la pena igual.",
      "Dale, pónganse las pilas que ya arrancamos, de una.",
      "Por suerte nos cruzamos justo a tiempo — qué buena onda.",
      "Al final cuando no mirás el reloj, la tarde pasa volando.",
      "Ni te preocupes, vamos viendo sobre la marcha, sin problema.",
    ],
    "zh-CN": [
      "哎呀，外面下雨了，我们先进去喝杯热的吧。",
      "真巧，我上次在上海也走错了，结果发现一家很棒的小店。",
      "反正顺路，顺便买两杯咖啡带过去吧。",
      "走过去差不多十分钟，不着急，边走边聊。",
      "算了，晚几分钟没关系，这顿饭挺好吃的。",
      "早上的风吹过来挺舒服的，不知不觉就习惯了。",
      "这家店挺有意思的，我们约好下次再来吧。",
      "聊着聊着时间过得好快，越来越喜欢这种感觉了。",
    ],
    "sv-SE": [
      "Det gör inget, vi tar en lugn fika medan vi väntar.",
      "Typiskt — båten gick precis, men nästa kommer snart.",
      "Det här var faktiskt jättegott, vilken tur att vi stannade.",
      "Så lugnt och skönt här ute, man glömmer helt bort tiden.",
      "Vi hinner utan problem, ingen stress alls idag.",
      "De där oplanerade kvällarna blir alltid helt magiska.",
    ],
    "fr-FR": [
      "T'inquiète pas, on prend notre temps, il n'y a pas le feu.",
      "C'est dingue, il m'est arrivé exactement la même chose à Paris.",
      "Franchement, quand on arrête de courir, la soirée est meilleure.",
      "Attends, écoute la suite — c'est toujours les imprévus les meilleurs.",
      "On prend deux cafés chauds et on regarde passer la pluie.",
      "Au final, on ne regrette jamais d'avoir dit oui au dernier moment.",
    ],
    "pt-BR": [
      "Relaxa, fica mais um pouco que daqui a pouco a chuva passa.",
      "Nossa, aconteceu a mesma coisa comigo em São Paulo semana passada.",
      "Quando a gente desacelera, o dia inteiro fica bem mais leve.",
      "Espera só até ouvir o final dessa história, é boa demais.",
      "Bora pegar um café quentinho na esquina, sem pressa nenhuma.",
      "Sempre são esses momentos sem roteiro que marcam a gente.",
    ],
    "ja-JP": [
      "まあ、大丈夫だよ。少しゆっくりしよう。",
      "わかる、僕も前に東京でまったく同じことがあったよ。",
      "急がないほうが、意外と楽しい発見があるんだよね。",
      "ちょっと待って、ここからが一番面白いところだよ。",
      "とりあえず温かいお茶でも飲んでひと息つこう。",
      "予定外の出来事って、あとから一番いい思い出になるよね。",
    ],
    "ko-KR": [
      "괜찮아, 천천히 가자. 잠깐 쉬었다 가도 돼.",
      "진짜 신기하네, 나도 서울에서 똑같은 일을 겪은 적 있어.",
      "급하게 안 서두르면 하루가 훨씬 여유로워지더라.",
      "잠깐, 이제부터가 진짜 재밌는 부분이야.",
      "일단 따뜻한 커피 한 잔 마시면서 얘기하자.",
      "계획 없이 흘러간 저녁이 결국 제일 오래 기억에 남더라.",
    ],
    "it-IT": [
      "Tranquillo, non c'è fretta, restiamo ancora un attimo.",
      "Incredibile, mi è successa la stessa cosa a Milano.",
      "Alla fine quando rallenti, la serata prende tutta un'altra piega.",
      "Dai, prendiamoci un caffè al banco e facciamo due chiacchiere.",
      "Sono sempre le serate improvvisate quelle che ricordi col sorriso.",
      "Per fortuna siamo arrivati giusto in tempo prima del temporale.",
    ],
    "de-DE": [
      "Kein Stress, wir haben Zeit, bleiben wir noch kurz hier.",
      "Echt verrückt, mir ist in Berlin genau das Gleiche passiert.",
      "Wenn man kurz durchatmet, wird der Abend viel entspannter.",
      "Halb so wild, trinken wir erst mal einen warmen Kaffee.",
      "Am Ende sind genau diese ungeplanten Momente die schönsten.",
      "Zum Glück haben wir die kleine Seitenstraße genommen.",
    ],
    "en-US": [
      "Honestly, take your time — let's grab a quick coffee and wait out the rain.",
      "No way, the exact same thing happened to me last week.",
      "Funny how those unplanned nights always turn out the best.",
      "Totally worth it — glad we didn't overthink it.",
      "Play it by ear, we'll figure it out when we get there.",
      "Good vibes all around — best way to spend an afternoon.",
    ],
  };

  // Full 18-Language Catalog (3 primary + 15 expandable)
  const LANGUAGE_CATALOG = {
    "es-AR": {
      f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural", tag: "es-AR", label: "Argentinian Spanish", scale: "CEFR",
      sampleTitle: "Morning coffee in Palermo",
      sampleIntro: "Mañana tranquila en la esquina, sol suave en la vereda y olor a café recién hecho.",
      sampleLines: [
        ["es-AR", "un rato"],
        ["en", "A little while — stepping downstairs to grab a quick coffee on the corner."],
        ["es-AR", "Sentate tranqui, sin apuro."],
        ["en", "Take a seat, take your time while the morning wakes up."],
        ["es-AR", "Qué linda mañana se puso hoy."],
      ],
    },
    "zh-CN": {
      f: "zh-CN-XiaoxiaoNeural", m: "zh-CN-YunxiNeural", tag: "zh-CN", label: "Mandarin (Putonghua)", scale: "HSK",
      sampleTitle: "Warm afternoon tea by the park",
      sampleIntro: "下午的微风很舒服，街角的小茶馆里飘着淡淡的茶香。",
      sampleLines: [
        ["zh-CN", "慢慢来"],
        ["en", "Take it slow — no need to hurry through the afternoon."],
        ["zh-CN", "先坐下喝杯热茶吧。"],
        ["en", "Sit down first and have a warm cup of tea while we catch up."],
        ["zh-CN", "今天天气真不错。"],
      ],
    },
    "sv-SE": {
      f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural", tag: "sv-SE", label: "Swedish", scale: "CEFR",
      sampleTitle: "Sunny fika by the water",
      sampleIntro: "Lugn eftermiddag vid vattnet, nybryggt kaffe i koppen och sol på bänken.",
      sampleLines: [
        ["sv-SE", "en stund"],
        ["en", "A little while — sitting outside with warm coffee and zero rush."],
        ["sv-SE", "Ingen stress alls idag."],
        ["en", "No stress at all today while the breeze drifts off the water."],
        ["sv-SE", "Så skönt här ute."],
      ],
    },
    "fr-FR": {
      f: "fr-FR-DeniseNeural", m: "fr-FR-HenriNeural", tag: "fr-FR", label: "French", scale: "CEFR",
      sampleTitle: "Rainy bakery in Le Marais",
      sampleIntro: "C'est mardi matin, il pleut doucement, et ton ami t'envoie un message depuis la boulangerie du coin.",
      sampleLines: [
        ["fr-FR", "dix minutes"],
        ["en", "Ten minutes — your friend texts from the corner bakery asking if you've got ten minutes for coffee."],
        ["fr-FR", "Viens t'asseoir ici, il reste deux croissants tout chauds."],
        ["en", "Come sit here, two warm croissants left. Outside, umbrellas drift past the foggy glass."],
        ["fr-FR", "Prends ton temps."],
        ["en", "Take your time — zero rush all morning."],
      ],
    },
    "pt-BR": {
      f: "pt-BR-FranciscaNeural", m: "pt-BR-AntonioNeural", tag: "pt-BR", label: "Brazilian Portuguese", scale: "CEFR",
      sampleTitle: "Warm cheese bread in Pinheiros",
      sampleIntro: "Chuva fina na rua, cheiro de café passado na hora, e uma mensagem chegando no celular.",
      sampleLines: [
        ["pt-BR", "rapidinho"],
        ["en", "Real quick — your friend texts asking if you can head down for a quick coffee."],
        ["pt-BR", "Senta aí, já pedi pão de queijo quentinho."],
        ["en", "Sit down, warm cheese bread straight out of the oven."],
        ["pt-BR", "Fica tranquilo, sem pressa."],
      ],
    },
    "ja-JP": {
      f: "ja-JP-NanamiNeural", m: "ja-JP-KeitaNeural", tag: "ja-JP", label: "Japanese", scale: "JLPT",
      sampleTitle: "Late train & hot ramen in Shimokitazawa",
      sampleIntro: "夜九時、少し肌寒い帰り道。駅の近くで小さなラーメン屋の明かりが見えた。",
      sampleLines: [
        ["ja-JP", "おつかれ！"],
        ["en", "Long day! A friend spots you by the station and points at the glowing noodle shop."],
        ["ja-JP", "ちょっと食べていかない？"],
        ["en", "Want to grab a quick bite before heading home? Steam fogs up the wooden counter."],
        ["ja-JP", "ゆっくり温まろう。"],
      ],
    },
    "ko-KR": {
      f: "ko-KR-SunHiNeural", m: "ko-KR-InJoonNeural", tag: "ko-KR", label: "Korean", scale: "TOPIK",
      sampleTitle: "Rainy night alley in Seongsu",
      sampleIntro: "갑자기 비가 쏟아져서 골목 안 작은 카페로 뛰어 들어갔다.",
      sampleLines: [
        ["ko-KR", "비 엄청 오네!"],
        ["en", "Whoa, it's pouring — let's duck into this warm corner coffee shop!"],
        ["ko-KR", "따뜻한 라떼 두 잔 주세요."],
        ["en", "Two hot lattes, please. Luckily the window seats are still open."],
        ["ko-KR", "천천히 얘기하다 가자."],
      ],
    },
    "it-IT": {
      f: "it-IT-ElsaNeural", m: "it-IT-DiegoNeural", tag: "it-IT", label: "Italian", scale: "CEFR",
      sampleTitle: "Espresso at the corner bar",
      sampleIntro: "Sole tiepido sul marciapiede, tazzine che tintinnano al bancone, e una voce familiare.",
      sampleLines: [
        ["it-IT", "al volo"],
        ["en", "On the fly — grab a quick espresso at the corner marble bar?"],
        ["it-IT", "Due espressi caldi, per favore."],
        ["en", "Two hot espressos, please. Five minutes later we're laughing like old times."],
        ["it-IT", "Dai, resta altri cinque minuti."],
      ],
    },
    "de-DE": {
      f: "de-DE-KatjaNeural", m: "de-DE-ConradNeural", tag: "de-DE", label: "German", scale: "CEFR",
      sampleTitle: "Sunday bakery run in Kreuzberg",
      sampleIntro: "Sonntagmorgen, frische Luft auf dem Gehweg, und der Geruch von warmen Brötchen an der Ecke.",
      sampleLines: [
        ["de-DE", "an der Ecke"],
        ["en", "Right on the corner — want to grab quick coffee at the bakery?"],
        ["de-DE", "Kein Stress heute."],
        ["en", "Zero stress today — two steaming cups out on the sunny bench."],
      ],
    },
    "es-MX": {
      f: "es-MX-DaliaNeural", m: "es-MX-JorgeNeural", tag: "es-MX", label: "Mexican Spanish", scale: "CEFR",
      sampleTitle: "Morning chilaquiles in Roma Norte",
      sampleIntro: "Mañana soleada bajo los árboles de la Roma y un mensaje de un amigo con hambre.",
      sampleLines: [
        ["es-MX", "Qué onda"],
        ["en", "What's up — awake yet? Want to grab coffee down the street?"],
        ["es-MX", "Pásale, siéntate aquí afuera."],
        ["en", "Come on in, sit outside — the weather is unreal this morning."],
        ["es-MX", "Sin prisa, quédate un rato."],
      ],
    },
    "es-ES": {
      f: "es-ES-ElviraNeural", m: "es-ES-AlvaroNeural", tag: "es-ES", label: "Spanish (Spain)", scale: "CEFR",
      sampleTitle: "Late afternoon terrace in Madrid",
      sampleIntro: "Seis de la tarde en una plaza tranquila y una mesa libre justo al sol.",
      sampleLines: [
        ["es-ES", "¿te apetece?"],
        ["en", "Feel like heading down to the sunny corner patio for a bit?"],
        ["es-ES", "Venga, siéntate aquí."],
        ["en", "Come on, sit down — zero rush all afternoon."],
      ],
    },
    "zh-HK": {
      f: "zh-HK-HiuGaaiNeural", m: "zh-HK-WanLungNeural", tag: "zh-HK", label: "Cantonese (HK)", scale: "HSK",
      sampleTitle: "Morning milk tea in Sheung Wan",
      sampleIntro: "朝早九點，茶餐廳入面好熱鬧，空氣入面全部都係奶茶香。",
      sampleLines: [
        ["zh-HK", "早晨呀！"],
        ["en", "Morning! Let's head downstairs together for a hot milk tea."],
        ["zh-HK", "唔使急，慢慢坐。"],
        ["en", "Take your time — sit down and grab a warm pineapple bun first."],
      ],
    },
    "ru-RU": {
      f: "ru-RU-SvetlanaNeural", m: "ru-RU-DmitryNeural", tag: "ru-RU", label: "Russian", scale: "CEFR",
      sampleTitle: "Warm tea on a snowy evening",
      sampleIntro: "За окном тихо идёт снег, а в маленьком кафе на углу тепло и уютно.",
      sampleLines: [
        ["ru-RU", "Заходи погреться"],
        ["en", "Come warm up — hot tea is already on the table while it snows outside."],
        ["ru-RU", "Никуда не спешим."],
        ["en", "We're in zero rush tonight."],
      ],
    },
    "nl-NL": {
      f: "nl-NL-ColetteNeural", m: "nl-NL-MaartenNeural", tag: "nl-NL", label: "Dutch", scale: "CEFR",
      sampleTitle: "Canal-side coffee in Amsterdam",
      sampleIntro: "De regen is net gestopt en de fietsen glimmen langs de gracht.",
      sampleLines: [
        ["nl-NL", "Gezellig"],
        ["en", "Cozy — grab a chair by the canal while I fetch two hot coffees."],
        ["nl-NL", "Ga lekker zitten."],
      ],
    },
    "tr-TR": {
      f: "tr-TR-EmelNeural", m: "tr-TR-AhmetNeural", tag: "tr-TR", label: "Turkish", scale: "CEFR",
      sampleTitle: "Ferry tea across the Bosphorus",
      sampleIntro: "Vapurda rüzgar serin ama ince belli bardakta çay sıcacık.",
      sampleLines: [
        ["tr-TR", "Acele etme"],
        ["en", "No hurry — two hot teas on the ferry deck watching the water."],
        ["tr-TR", "Gel yanıma, otur."],
      ],
    },
    "ar-SA": {
      f: "ar-SA-ZariyahNeural", m: "ar-SA-HamedNeural", tag: "ar-SA", label: "Arabic", scale: "CEFR",
      sampleTitle: "Evening cardamom coffee",
      sampleIntro: "مساء هادئ ورائحة القهوة بالهيل تملأ المكان.",
      sampleLines: [
        ["ar-SA", "تفضل اجلس"],
        ["en", "Come sit down — warm cardamom coffee and calm evening air."],
        ["ar-SA", "الجو اليوم رائع."],
      ],
    },
    "hi-IN": {
      f: "hi-IN-SwaraNeural", m: "hi-IN-MadhurNeural", tag: "hi-IN", label: "Hindi", scale: "CEFR",
      sampleTitle: "Monsoon chai at the corner stall",
      sampleIntro: "बाहर हल्की बारिश हो रही है और नुक्कड़ पर अदरक वाली चाय बन रही है।",
      sampleLines: [
        ["hi-IN", "गरम चाय"],
        ["en", "Hot ginger chai at the corner stall as the rain rolls in."],
        ["hi-IN", "आराम से बैठो।"],
      ],
    },
    "en-US": {
      f: "en-US-EmmaMultilingualNeural", m: "en-US-BrianMultilingualNeural", tag: "en-US", label: "English (US)", scale: "CEFR",
      sampleTitle: "Rainy coffee shop in Brooklyn",
      sampleIntro: "It's ten on a rainy morning and your friend waves you over to the corner booth with two warm cups.",
      sampleLines: [
        ["es-AR", "Imaginá una mañana lluviosa en Brooklyn. Un amigo te hace seña desde el café y te dice que pases un rato —"],
        ["en-US", "grab a quick coffee."],
        ["es-AR", "Tomar un café rápido. Te sentás junto a la ventana y él te dice tranqui —"],
        ["en-US", "take your time."],
        ["es-AR", "Sin apuro. Al final se quedan charlando toda la mañana —"],
        ["en-US", "totally worth it."],
      ],
    },
  };

  function buildStarterChapter(code, spec) {
    const label = spec.label || code;
    const baseLines = spec.sampleLines || [
      ["en", `Welcome to your live ${label} stream. Tap AI Live on the top bar or queue any topic to generate full native conversations.`],
      [code, spec.sampleIntro || "Hello!"],
    ];
    const nativeOnly = baseLines.filter(([l]) => l === code);
    const l2 = nativeOnly.length ? [
      ...(spec.sampleIntro ? [[code, spec.sampleIntro]] : []),
      ...nativeOnly,
    ] : baseLines;
    return {
      id: `${code}-ch1`,
      num: 1,
      minProf: 0,
      title: spec.sampleTitle || `First Scene in ${label}`,
      subtitle: `Companion starter · ${label}`,
      tracks: [
        makeTrack(
          "1-1",
          spec.sampleTitle || `First Scene in ${label}`,
          `Warm neighborhood scene in ${label}`,
          nativeOnly.map(([, t]) => t).slice(0, 4).join(" · ") || `${label} · Starter`,
          {
            0: [
              ...(code === "en-US" ? [] : [["en", `Here is your opening scene in ${label}. Sit back and let the rhythm wash over you.`]]),
              ...baseLines,
              ...(code === "en-US" ? [] : [["en", `Whenever you want more ${label} conversation, tap AI Live on the player or queue any topic you like.`]]),
            ],
            1: [
              ...(spec.sampleIntro ? [[code, spec.sampleIntro]] : []),
              ...baseLines,
            ],
            2: l2,
          },
          nativeOnly.slice(0, 4).map(([, t]) => ({ p: t, m: `${label} starter chunk` }))
        ),
      ],
    };
  }

  return {
    VOICE_PAIRS,
    CHAPTERS,
    BASE_CHAPTERS: CHAPTERS,
    EXPANSIONS,
    BRIDGE_LINES: {},
    BRIDGE_SNIPPETS,
    LANGUAGE_CATALOG,
    buildStarterChapter,
  };
})();
