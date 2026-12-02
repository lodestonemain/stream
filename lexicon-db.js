// Language Stream — Universal Multilingual Spoken Lexicon Database
// Exports window.LS_LEXICON_DB covering 18 languages across 4 proficiency tiers (0..3).
// Tier 0: True Day-1 Absolute Zero (8 survival chunks: 2 greet, 2 order, 1 polite, 2 react, 1 bye)
// Tier 1: A1 / HSK 1 / N5 / T1 — Neighborhood & Hanging Out (7 chunks covering all 6 roles)
// Tier 2: A2 / HSK 2 / N4 / T2 — Everyday Stories & Reactions (7 chunks covering all 6 roles)
// Tier 3: B1+ / HSK 3+ / N3+ / T3+ — Real Banter, Plans & Opinions (7 chunks covering all 6 roles)
// Strict invariants:
// - p & line use authentic native script only (no pinyin, romaji, or transliteration)
// - m is 100% pure ASCII English (2-5 natural words, safe for English TTS)

window.LS_LEXICON_DB = {
  // ════════════════════════════════════════════════════════════════════════
  // 1. ARGENTINIAN SPANISH (es-AR) — Rioplatense voseo
  // ════════════════════════════════════════════════════════════════════════
  "es-AR": {
    0: [
      { p: "hola", m: "hello there", role: "greet", line: "Hola, ¿todo bien por acá?", hook: "The opening letter is completely silent, leaving two breezy beats that open every door in town." },
      { p: "buen día", m: "good morning", role: "greet", line: "Buen día, qué linda mañana.", hook: "In Argentina people keep this greeting singular rather than plural, crisp and warm every morning." },
      { p: "un café", m: "one coffee please", role: "order", line: "Un café con leche, por favor.", hook: "At a corner counter here, naming what you want with a smile carries the whole order." },
      { p: "la cuenta", m: "the bill please", role: "order", line: "¿Me traés la cuenta, por favor?", hook: "Catching the server's eye and dropping these two words gets the bill moving with zero fuss." },
      { p: "muchas gracias", m: "thank you very much", role: "polite", line: "Muchas gracias, sos muy amable.", hook: "Rolling this out warmly as you head for the door always earns a genuine smile back." },
      { p: "sí, claro", m: "yes, of course", role: "react", line: "Sí, claro, sentate nomás.", hook: "Literally yes clear, an upbeat, reassuring way to say of course right away." },
      { p: "todo bien", m: "everything is good", role: "react", line: "Todo bien, no te preocupes.", hook: "Works effortlessly as both a friendly check-in and an instant way to wave off an apology." },
      { p: "chau", m: "bye for now", role: "bye", line: "Chau, nos vemos pronto.", hook: "Borrowed straight from Italian waves of immigration, Argentina's universal friendly goodbye." },
      { p: "buenas tardes", m: "good afternoon", role: "greet", line: "Buenas tardes, ¿cómo viene el día por acá?", hook: "Warm afternoon hello that carries you right from lunchtime all the way until dusk." },
      { p: "un vaso de agua", m: "a glass of water", role: "order", line: "Disculpá, ¿me traés un vaso de agua fresca?", hook: "Literally a glass of water, flowing smoothly together like one easy counter phrase." },
      { p: "perdón", m: "excuse me, sorry", role: "polite", line: "Perdón, ¿puedo pasar un segundo por acá?", hook: "Stress lands cleanly on the final beat, handy both for squeezing past someone and quick apologies." },
      { p: "genial", m: "that is great", role: "react", line: "Genial, entonces nos encontramos en la esquina.", hook: "Breathier opening sound than English, tossed out constantly by locals to mean awesome." }
    ],
    1: [
      { p: "¿cómo andás?", m: "how are you doing?", role: "greet", line: "Che, ¿cómo andás hoy?", hook: "Literally asks how you walk or get along, with that unmistakable Argentine lift right at the end." },
      { p: "pasame el agua", m: "pass me the water", role: "order", line: "Che, pasame el agua cuando puedas.", hook: "Notice the stress shifts cleanly to the middle beat in Argentine commands, casual and warm." },
      { p: "disculpá, che", m: "excuse me there", role: "polite", line: "Disculpá, che, ¿sabés dónde queda la plaza?", hook: "Pairs a friendly excuse me with Argentina's famous one-syllable hey to catch someone's ear warmly." },
      { p: "dale", m: "sure, sounds good", role: "react", line: "Dale, vamos a caminar por el barrio.", hook: "The ultimate Buenos Aires green light, meaning sure, go for it, or sounds like a plan." },
      { p: "tranqui", m: "take it easy", role: "flow", line: "Sentate tranqui que ya viene el mozo.", hook: "Shortened straight from the longer word for calm, peak relaxed Buenos Aires energy." },
      { p: "un rato", m: "a little while", role: "flow", line: "Quedate un rato más a charlar.", hook: "Never an exact count of minutes, it is that elastic stretch of hanging out without checking the clock." },
      { p: "hasta mañana", m: "see you tomorrow", role: "bye", line: "Hasta mañana, descansá bien.", hook: "Silent opening letter lets it glide right into a warm see you tomorrow." },
      { p: "recién", m: "just a moment ago", role: "flow", line: "Recién llegué al barrio y ya me dieron ganas de un cortado.", hook: "In Argentina this single crisp word means just a moment ago, heard constantly in everyday stories." },
      { p: "bárbaro", m: "awesome, sounds great", role: "react", line: "Bárbaro, así aprovechamos antes de que empiece a refrescar.", hook: "Literally wild or barbaric, yet across Argentina it simply means awesome or sounds fantastic." },
      { p: "dos medialunas", m: "two warm croissants", role: "order", line: "Para acompañar el café, sumame dos medialunas calentitas.", hook: "Literally two half-moons, the lightly glazed neighborhood croissants everyone pairs with morning coffee." },
      { p: "cualquier cosa", m: "if anything comes up", role: "flow", line: "Cualquier cosa mandame un audio y lo acomodamos.", hook: "Literally whatever thing, the easygoing Argentine sign-off meaning just ping me if anything comes up." }
    ],
    2: [
      { p: "che, ¿qué hacés?", m: "hey, what is up?", role: "greet", line: "Che, ¿qué hacés? Hace mil que no te veo.", hook: "Literally hey what are you doing, yet in Buenos Aires it simply means hey, how have you been." },
      { p: "de golpe", m: "all of a sudden", role: "flow", line: "De golpe se largó a llover en la esquina.", hook: "Literally of a strike, vivid everyday shorthand for something happening out of nowhere." },
      { p: "al final", m: "in the end", role: "flow", line: "Al final llegamos justo antes de que cerraran.", hook: "Transparent to English ears, smoothly wrapping up a story with how things turned out." },
      { p: "qué loco", m: "how crazy is that", role: "react", line: "Qué loco que justo nos crucemos acá.", hook: "Literally how crazy, the classic wide-eyed reaction when life hands you a funny coincidence." },
      { p: "¿me traés otro?", m: "could you bring another?", role: "order", line: "Estaba riquísimo, ¿me traés otro cortado?", hook: "Listen for that crisp Argentine lift on the second beat, warm and casual for ordering round two." },
      { p: "no hay drama", m: "no problem at all", role: "polite", line: "No hay drama, yo te espero afuera.", hook: "Literally there is no drama, peak relaxed Buenos Aires energy for shrugging off small snags." },
      { p: "hablamos después", m: "talk to you later", role: "bye", line: "Me tengo que ir, hablamos después.", hook: "Literally we talk afterward, breezy and natural whenever you need to run." },
      { p: "qué buena onda", m: "what great vibes", role: "react", line: "Qué buena onda tiene la gente en esta esquina del barrio.", hook: "Literally what a good wave, the highest compliment you can give someone's warm, easy energy." },
      { p: "por las dudas", m: "just in case", role: "flow", line: "Llevate un paraguas chico por las dudas, mirá esas nubes.", hook: "Literally for the doubts, everyday Argentine shorthand for bringing an umbrella just in case." },
      { p: "ni idea", m: "honestly no clue", role: "react", line: "La verdad que ni idea a qué hora cierra la librería los domingos.", hook: "Literally not even an idea, two snappy words for honestly having no clue." },
      { p: "nos cruzamos", m: "we bumped into each other", role: "flow", line: "Qué casualidad que nos cruzamos justo frente al parque.", hook: "Literally we crossed each other, warm and conversational for bumping into a friend on the street." }
    ],
    3: [
      { p: "¿tenés un segundo?", m: "got a quick second?", role: "greet", line: "Che, ¿tenés un segundo para charlar de algo?", hook: "Features that signature Buenos Aires stress on the opening word, polite and low-pressure." },
      { p: "ojalá que sí", m: "hopefully yes", role: "flow", line: "Ojalá que sí, porque tengo muchas ganas de ir.", hook: "Rooted in an ancient Arabic wish, heartfelt and warm whenever you are crossing your fingers." },
      { p: "la verdad que", m: "to be honest", role: "flow", line: "La verdad que este lugar me encantó.", hook: "Literally the truth that, locals drop this right before sharing a candid, honest opinion." },
      { p: "tal cual", m: "spot on, exactly", role: "react", line: "Tal cual, yo estaba pensando lo mismo.", hook: "Literally such as which, Argentina's favorite two-word nod meaning spot on or totally agree." },
      { p: "pedimos para picar", m: "let us order snacks", role: "order", line: "Si tenés hambre, pedimos para picar algo rico.", hook: "Literally we order to peck at, capturing the shared-plates joy of snacking with friends." },
      { p: "te re agradezco", m: "I really appreciate it", role: "polite", line: "Te re agradezco por darme una mano hoy.", hook: "Tucking that tiny two-letter booster right in the middle turns plain thanks into deeply grateful." },
      { p: "avisame cuando llegues", m: "text me when home", role: "bye", line: "Buen viaje a casa, avisame cuando llegues.", hook: "Catch that soft sh sound near the end, the caring phrase every Argentine friend says at night." },
      { p: "de una", m: "for sure, count me in", role: "react", line: "Si pinta ir a caminar por la costanera, de una que me sumo.", hook: "Literally of one, punchy Buenos Aires shorthand meaning count me in without a second thought." },
      { p: "vale la pena", m: "totally worth it", role: "flow", line: "Aunque quede un poquito lejos, ese bodegón vale la pena.", hook: "Literally worth the trouble, smooth and expressive for a bakery or walk that pays off." },
      { p: "ni te preocupes", m: "do not even worry", role: "polite", line: "Ni te preocupes por la hora, yo todavía estoy tomando mate.", hook: "Opening with not even makes do not worry sound genuinely warm and zero-pressure." },
      { p: "sobre la marcha", m: "play it by ear", role: "flow", line: "No hace falta planear todo, vamos viendo sobre la marcha.", hook: "Literally on the march, easygoing everyday speech for figuring out plans as you go." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 2. MANDARIN CHINESE (zh-CN) — Putonghua, Simplified Chinese only
  // ════════════════════════════════════════════════════════════════════════
  "zh-CN": {
    0: [
      { p: "你好", m: "hello there", role: "greet", line: "你好，很高兴认识你。", hook: "Literally you good, and when two low dipping tones meet like this the first naturally lifts up smoothly." },
      { p: "早上好", m: "good morning", role: "greet", line: "早上好，今天天气真不错。", hook: "Literally early morning good, crisp and cheerful as soon as you step outside." },
      { p: "一杯咖啡", m: "one coffee please", role: "order", line: "你好，我要一杯咖啡。", hook: "Stacks neatly as one cup coffee, with that counting word sliding in right before the drink." },
      { p: "买单", m: "the bill please", role: "order", line: "服务员，麻烦买单。", hook: "Literally buy the bill, crisp and friendly when you wave lightly from your table." },
      { p: "谢谢你", m: "thank you very much", role: "polite", line: "谢谢你，帮了我大忙。", hook: "Adds you right onto thank you, making your gratitude sound extra personal and warm." },
      { p: "好的", m: "okay, sounds good", role: "react", line: "好的，我马上过来。", hook: "The everyday Mandarin thumbs-up, softer and friendlier than a blunt yes." },
      { p: "没关系", m: "it does not matter", role: "react", line: "没关系，别放在心上。", hook: "Literally no connection, the warmest way to brush off a small delay or apology." },
      { p: "再见", m: "goodbye for now", role: "bye", line: "再见，路上小心。", hook: "Literally again see, crisp and upbeat whenever you part ways with someone." },
      { p: "晚上好", m: "good evening", role: "greet", line: "晚上好，今晚外面的风真舒服。", hook: "Mirrors morning good cleanly, just swapping the opening word to evening." },
      { p: "一杯热水", m: "a cup of hot water", role: "order", line: "服务员，麻烦给我来一杯热水。", hook: "Literally one cup hot water, a deeply comforting everyday drink ordered year-round across China." },
      { p: "不客气", m: "you are welcome", role: "polite", line: "不客气，举手之劳而已。", hook: "Literally no guest-air, telling someone not to stand on ceremony after they thank you." },
      { p: "太好了", m: "that is wonderful", role: "react", line: "雨终于停了，太好了，咱们可以出门了。", hook: "Literally too good now, bright and genuinely delighted whenever good news lands." }
    ],
    1: [
      { p: "最近怎么样", m: "how have you been?", role: "greet", line: "嗨，最近怎么样，忙不忙？", hook: "Literally most recent how is it, the warm go-to opener for catching up with a friend." },
      { p: "来一个这个", m: "bring me one of these", role: "order", line: "老板，给我来一个这个吧。", hook: "Literally bring one this, wonderfully practical when pointing right at something delicious." },
      { p: "麻烦你了", m: "sorry to trouble you", role: "polite", line: "麻烦你了，请问地铁站怎么走？", hook: "Literally troubled you now, gracious everyday politeness whenever you ask someone for a small favor." },
      { p: "挺好的", m: "pretty good indeed", role: "react", line: "这家小馆子味道挺好的。", hook: "That opening beat softens good into genuinely pretty nice, relaxed and authentic." },
      { p: "顺便", m: "by the way", role: "flow", line: "我出去买菜，顺便给你带杯奶茶。", hook: "Literally following convenience, crisp shorthand for grabbing something while you are already out." },
      { p: "等一下", m: "wait a moment", role: "flow", line: "等一下，我拿个外套就走。", hook: "Literally wait one bit, breezy and polite whenever you need a quick ten seconds." },
      { p: "明天见", m: "see you tomorrow", role: "bye", line: "今天聊得很开心，明天见。", hook: "Literally tomorrow see, snapping tomorrow right onto the front of see you." },
      { p: "正好", m: "just right, happens to", role: "flow", line: "我正好路过附近，顺手给你带点水果。", hook: "Literally straight good, expressing that lucky feeling when timing works out just right." },
      { p: "没问题", m: "no problem at all", role: "react", line: "没问题，这件事交给我来安排就行。", hook: "Literally no question or problem, snappy and confident whenever you take something on." },
      { p: "打包带走", m: "pack it to go", role: "order", line: "老板，这份小笼包帮我打包带走吧。", hook: "Literally wrap a bundle and carry off, essential at any dumpling shop or corner cafe." },
      { p: "一会儿见", m: "see you in a bit", role: "bye", line: "我已经在路上了，咱们一会儿见。", hook: "Catch that warm northern rolled r color in the middle, casual and upbeat for see you shortly." }
    ],
    2: [
      { p: "好久不见", m: "long time no see", role: "greet", line: "好久不见，你一点都没变。", hook: "Literally good long not see, the exact phrase that inspired English long time no see." },
      { p: "突然", m: "all of a sudden", role: "flow", line: "刚才还是晴天，突然就下起雨来。", hook: "Two crisp beats that snap right into a story when weather or plans flip out of nowhere." },
      { p: "结果", m: "in the end", role: "flow", line: "我们找了半天，结果钥匙就在桌上。", hook: "Literally bear fruit, smoothly pivoting a story to how everything turned out in the end." },
      { p: "真的假的", m: "are you serious?", role: "react", line: "真的假的，你竟然中奖了？", hook: "Literally real or fake, the bouncy, playful reaction when someone drops surprising news." },
      { p: "再来一份", m: "one more order please", role: "order", line: "这个饺子太香了，再来一份吧。", hook: "Literally again bring one portion, effortless when the first plate was way too good to stop." },
      { p: "不好意思", m: "excuse me, sorry", role: "polite", line: "不好意思，路上堵车来晚了几分钟。", hook: "Literally not good feeling, China's gentle Swiss-army phrase for excuse me and quick apologies." },
      { p: "回头聊", m: "talk to you later", role: "bye", line: "我先去开会了，回头聊。", hook: "Literally turn head chat, breezy and casual when you have to run into a meeting." },
      { p: "真巧", m: "what a coincidence", role: "react", line: "真巧啊，没想到在这条小巷也能碰见你。", hook: "Literally truly clever or coincidental, two snappy beats when you bump into someone unexpectedly." },
      { p: "反正", m: "anyway, might as well", role: "flow", line: "反正离得不远，咱们慢慢溜达过去吧。", hook: "Literally reverse or upright, casual shorthand for anyway or might as well." },
      { p: "少放点辣", m: "go easy on spice", role: "order", line: "老板，这碗面稍微少放点辣，谢谢。", hook: "Literally less put a bit spicy, a lifesaver phrase when ordering steaming bowls of noodles." },
      { p: "路上小心", m: "get home safely", role: "bye", line: "天色不早了，你回去路上小心。", hook: "Literally road on small heart, tender everyday care wishing someone a safe trip home." }
    ],
    3: [
      { p: "现在方便吗", m: "is now a good time?", role: "greet", line: "打扰一下，现在方便吗，想问你件事。", hook: "Literally right now convenient question, polite and considerate before diving into a chat." },
      { p: "说实话", m: "to be honest", role: "flow", line: "说实话，我更喜欢安静一点的地方。", hook: "Literally speak real words, crisp three-beat opener right before sharing a candid thought." },
      { p: "按我说", m: "if you ask me", role: "flow", line: "按我说，咱们周末直接去海边算了。", hook: "Literally by my speaking, relaxed and conversational when offering your own take." },
      { p: "那必须的", m: "of course, definitely", role: "react", line: "那必须的，有好地方我肯定叫你。", hook: "Literally that must be, upbeat and wholehearted when you are completely on board." },
      { p: "咱们点几个菜", m: "let us order some dishes", role: "order", line: "人都到齐了，咱们点几个菜慢慢吃。", hook: "Uses the warm inclusive we that pulls everyone at the table together while picking dishes." },
      { p: "太感谢你了", m: "I really appreciate it", role: "polite", line: "今天太感谢你了，改天我请你吃饭。", hook: "Stretches plain thanks into deep, heartfelt appreciation when someone really came through." },
      { p: "到家跟我说一声", m: "text me when home", role: "bye", line: "天黑了，到家跟我说一声。", hook: "Literally reach home with me say one sound, the classic caring check-in after a late hangout." },
      { p: "不知不觉", m: "before you know it", role: "flow", line: "边喝茶边聊天，不知不觉就坐了一个下午。", hook: "Literally not knowing not feeling, a vivid four-beat idiom for time flying straight past you." },
      { p: "值得", m: "totally worth it", role: "react", line: "虽然多走了十分钟，但这片海景绝对值得。", hook: "Literally worth getting, two crisp beats for a scenic walk or favorite spot that pays off." },
      { p: "别客气", m: "make yourself at home", role: "polite", line: "到了这里就当自己家，千万别客气。", hook: "Literally do not be a guest, telling a friend warmly to kick back and make themselves at home." },
      { p: "看情况吧", m: "play it by ear", role: "flow", line: "明天去不去郊外，咱们看情况吧，不着急定。", hook: "Literally look at the situation, ending on a soft tone that keeps weekend plans totally flexible." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 3. SWEDISH (sv-SE)
  // ════════════════════════════════════════════════════════════════════════
  "sv-SE": {
    0: [
      { p: "hej", m: "hello there", role: "greet", line: "Hej, kul att se dig.", hook: "Short, bright single syllable that sounds remarkably like English hey, used warmly with everyone in Sweden." },
      { p: "god morgon", m: "good morning", role: "greet", line: "God morgon, sov du gott?", hook: "Familiar to English ears right away, with Swedes often gliding lightly over the middle d." },
      { p: "en kaffe, tack", m: "one coffee please", role: "order", line: "Hej, en kaffe, tack.", hook: "Crisp, polite counter shorthand combining one coffee with Sweden's favorite thank-you-and-please word." },
      { p: "notan, tack", m: "the bill please", role: "order", line: "Ursäkta, kan vi få notan, tack?", hook: "Tucks the right onto the tail of note, smoothly asking for the bill with a warm thanks." },
      { p: "tack så mycket", m: "thank you very much", role: "polite", line: "Tack så mycket för hjälpen.", hook: "Musical and warm, rolling smoothly from thanks straight into so very much." },
      { p: "ja, absolut", m: "yes, absolutely", role: "react", line: "Ja, absolut, det går jättebra.", hook: "Bright, enthusiastic agreement ending on a stretched oo vowel." },
      { p: "ingen fara", m: "no worries at all", role: "react", line: "Ingen fara, vi har gott om tid.", hook: "Literally no danger, wonderfully calm and reassuring when brushing off a tiny mishap." },
      { p: "hejdå", m: "goodbye for now", role: "bye", line: "Hejdå, ha en fin dag.", hook: "Literally hey then, ending on a deep warm vowel for Sweden's everyday goodbye." },
      { p: "god kväll", m: "good evening", role: "greet", line: "God kväll, skönt med lite lugn efter dagen.", hook: "Warm, crisp evening greeting that feels right at home as streetlights flicker on." },
      { p: "ett glas vatten", m: "a glass of water", role: "order", line: "Hej, kan jag få ett glas vatten till kaffet?", hook: "Notice the crisp t ending on one matching glass, practically mirroring English words cleanly." },
      { p: "varsågod", m: "here you go", role: "polite", line: "Varsågod, slå dig ner vid fönstret så länge.", hook: "Literally be so good, a gracious Swedish gem covering here you go and you are welcome." },
      { p: "jättebra", m: "really great", role: "react", line: "Det funkar jättebra för mig, vi kör på det.", hook: "Literally giant-good, upbeat and heard constantly whenever plans click into place." }
    ],
    1: [
      { p: "hur är läget?", m: "how is it going?", role: "greet", line: "Tjena, hur är läget idag?", hook: "Literally asks how is the situation, Sweden's breezy go-to for checking in on a friend." },
      { p: "kan jag få", m: "could I have", role: "order", line: "Kan jag få en kanelbulle också?", hook: "Literally can I get, the polite, relaxed opener Swedes use at every bakery counter." },
      { p: "ursäkta mig", m: "excuse me please", role: "polite", line: "Ursäkta mig, ligger stationen här borta?", hook: "Soft sh-like sound near the middle makes excuse me glide gently when asking directions." },
      { p: "låter bra", m: "that sounds good", role: "react", line: "Låter bra, vi ses vid hörnet.", hook: "Literally sounds good, effortless two-word reply heard all day long." },
      { p: "en stund", m: "a little while", role: "flow", line: "Vi kan sitta i solen en stund.", hook: "That cozy, elastic little stretch of time for sitting in the sun or catching up." },
      { p: "förresten", m: "by the way", role: "flow", line: "Förresten, har du testat det nya bageriet?", hook: "Literally for the rest, snappy everyday bridge meaning by the way." },
      { p: "vi ses imorgon", m: "see you tomorrow", role: "bye", line: "Ha det fint, vi ses imorgon.", hook: "Literally we see each other tomorrow, bright and casual as you head home." },
      { p: "precis", m: "exactly right", role: "react", line: "Ja precis, det var exakt det caféet jag tänkte på.", hook: "Close cousin to English precise, dropped nonstop by Swedes to mean exactly right." },
      { p: "en kanelbulle", m: "a cinnamon bun", role: "order", line: "Jag tar gärna en kanelbulle till mitt kaffe också.", hook: "Sweden's beloved cardamom-scented cinnamon bun, practically inseparable from afternoon coffee." },
      { p: "på vägen", m: "on the way", role: "flow", line: "Jag kan köpa bröd på vägen hem från stationen.", hook: "Literally on the way, with that tidy ending tacked right onto the back of way." },
      { p: "ha det fint", m: "take good care", role: "bye", line: "Tack för idag, ha det fint så ses vi snart.", hook: "Literally have it fine, warm and affectionate whenever you part with someone." },
      { p: "det är varmt", m: "it is warm out", role: "react", line: "Oj, det är varmt idag, perfekt för en promenad vid vattnet.", hook: "Notice that crisp t tacked onto the end whenever you talk about how the weather or room feels." }
    ],
    2: [
      { p: "länge sen", m: "long time no see", role: "greet", line: "Men hej, länge sen sist!", hook: "Literally long since, joyful and warm the moment you spot an old friend." },
      { p: "helt plötsligt", m: "all of a sudden", role: "flow", line: "Helt plötsligt började det ösregna ute.", hook: "Literally completely suddenly, adding a lively twist right into a story." },
      { p: "i alla fall", m: "in any case", role: "flow", line: "I alla fall hann vi med sista tåget.", hook: "Literally in all cases, flowing together smoothly like one quick beat meaning anyway." },
      { p: "vad kul", m: "how fun is that", role: "react", line: "Vad kul att ni äntligen flyttar hit.", hook: "Literally what fun, crisp two-word reaction whenever a friend shares good news." },
      { p: "en till, tack", m: "one more please", role: "order", line: "Den här var riktigt god, en till, tack.", hook: "Literally one more thanks, concise and polite when the first cup hit the spot." },
      { p: "inga problem", m: "no problem at all", role: "polite", line: "Inga problem, jag fixar det sen.", hook: "Virtually English no problem, breezy and relaxed whenever plans change." },
      { p: "vi hörs sen", m: "talk to you later", role: "bye", line: "Nu måste jag springa, vi hörs sen.", hook: "Literally we hear each other later, Sweden's natural casual sign-off." },
      { p: "vilken tur", m: "what good luck", role: "react", line: "Vilken tur att vi hann in innan regnet började.", hook: "Literally what luck, cheerful relief when you dodge the rain or catch the bus." },
      { p: "faktiskt", m: "actually, honestly", role: "flow", line: "Det var faktiskt mycket mysigare här än jag trodde.", hook: "Twin to English fact with a crisp ending, peppered into everyday Swedish for actually." },
      { p: "vi hinner", m: "we have enough time", role: "flow", line: "Ta det lugnt, vi hinner utan problem innan tåget går.", hook: "Uses a handy Swedish action word with no single English match, meaning we will make it in time." },
      { p: "ta med", m: "to take away", role: "order", line: "Kan jag få två koppar kaffe att ta med?", hook: "Literally take with, crisp two-beat counter tag for grabbing your coffee to go." }
    ],
    3: [
      { p: "har du en minut?", m: "got a quick minute?", role: "greet", line: "Hej, har du en minut att bolla en idé?", hook: "Literally have you a minute, polite and low-pressure before floating an idea." },
      { p: "ärligt talat", m: "to be honest", role: "flow", line: "Ärligt talat föredrar jag en lugn kväll hemma.", hook: "Literally honestly spoken, warm and candid right before sharing your real preference." },
      { p: "om du frågar mig", m: "if you ask me", role: "flow", line: "Om du frågar mig borde vi ta båten ut.", hook: "Literally if you ask me, rolling smoothly in four easy beats." },
      { p: "precis så", m: "exactly like that", role: "react", line: "Precis så, du satte ord på det.", hook: "Literally precisely so, a warm, affirming nod when someone nails what you were thinking." },
      { p: "ska vi dela något?", m: "shall we share something?", role: "order", line: "Ska vi dela något litet till kaffet?", hook: "Literally shall we share something, friendly and natural over coffee and pastries." },
      { p: "stort tack", m: "a huge thank you", role: "polite", line: "Stort tack för att du ställde upp idag.", hook: "Literally big thanks, pairing that crisp t ending on big right with gratitude." },
      { p: "hör av dig sen", m: "let me know later", role: "bye", line: "Skriv när du är hemma, hör av dig sen.", hook: "Literally hear from yourself later, Sweden's warm equivalent of text me when you are home." },
      { p: "helt klart", m: "without a doubt", role: "react", line: "Det här bageriet är helt klart bäst i hela kvarteret.", hook: "Literally completely clear, confident and upbeat for without a doubt." },
      { p: "det gör inget", m: "it does not matter", role: "polite", line: "Det gör inget alls att bussen gick, vi promenerar.", hook: "Literally it does nothing, gentle and generous when shrugging off a missed bus." },
      { p: "vi tar det som det kommer", m: "play it by ear", role: "flow", line: "Ingen press inför helgen, vi tar det som det kommer.", hook: "Literally we take it as it comes, peak easygoing Swedish weekend philosophy." },
      { p: "värt det", m: "totally worth it", role: "react", line: "Det var verkligen värt det att gå upp tidigt och se soluppgången.", hook: "Close cousin to English worth it, crisp and sincere after an early sunrise walk." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 4. ENGLISH US (en-US) — for non-English base speakers
  // ════════════════════════════════════════════════════════════════════════
  "en-US": {
    0: [
      { p: "hey there", m: "friendly casual hello", role: "greet", line: "Hey there, nice to meet you." },
      { p: "good morning", m: "warm morning greeting", role: "greet", line: "Good morning, lovely day outside." },
      { p: "one coffee, please", m: "ordering one coffee", role: "order", line: "Hi, can I get one coffee, please?" },
      { p: "the check, please", m: "asking for the bill", role: "order", line: "Excuse me, could we get the check, please?" },
      { p: "thank you so much", m: "warm polite thanks", role: "polite", line: "Thank you so much for your help." },
      { p: "sounds good", m: "casual easy agreement", role: "react", line: "Sounds good, I am ready whenever." },
      { p: "no worries", m: "it is totally fine", role: "react", line: "No worries, take all the time you need." },
      { p: "see you soon", m: "friendly warm goodbye", role: "bye", line: "Have a great day, see you soon." }
    ],
    1: [
      { p: "how is it going?", m: "asking how someone is", role: "greet", line: "Hey, how is it going today?" },
      { p: "I will take one", m: "choosing an item", role: "order", line: "Those muffins look fresh, I will take one." },
      { p: "excuse me", m: "polite attention getter", role: "polite", line: "Excuse me, is the subway around this corner?" },
      { p: "that works", m: "agreeing to a plan", role: "react", line: "Seven o'clock? Sure, that works for me." },
      { p: "for a bit", m: "for a short while", role: "flow", line: "Let us sit on the patio for a bit." },
      { p: "by the way", m: "adding a side note", role: "flow", line: "By the way, did you try that taco spot?" },
      { p: "catch you tomorrow", m: "see you next day", role: "bye", line: "I am heading home, catch you tomorrow." }
    ],
    2: [
      { p: "long time no see", m: "greeting an old friend", role: "greet", line: "Whoa, long time no see, how have you been?" },
      { p: "out of nowhere", m: "happening very suddenly", role: "flow", line: "Out of nowhere, it started pouring rain." },
      { p: "in the end", m: "how things turned out", role: "flow", line: "In the end, we caught the last train." },
      { p: "no way", m: "strong surprised reaction", role: "react", line: "No way, you actually ran into him there?" },
      { p: "could we get another", m: "ordering one more", role: "order", line: "This lemonade is great, could we get another?" },
      { p: "my bad", m: "casual quick apology", role: "polite", line: "Oh, my bad, I completely missed your text." },
      { p: "talk to you later", m: "ending a chat warmly", role: "bye", line: "Got to run into a meeting, talk to you later." }
    ],
    3: [
      { p: "got a quick minute?", m: "asking for brief time", role: "greet", line: "Hey, got a quick minute to talk plans?" },
      { p: "to be honest", m: "sharing a candid view", role: "flow", line: "To be honest, I would rather stay nearby tonight." },
      { p: "if you ask me", m: "giving personal opinion", role: "flow", line: "If you ask me, walking there is way faster." },
      { p: "fair enough", m: "accepting a good point", role: "react", line: "Fair enough, let us leave a bit earlier then." },
      { p: "let us split something", m: "suggesting shared food", role: "order", line: "I am not starving, let us split something small." },
      { p: "I really appreciate it", m: "deep sincere gratitude", role: "polite", line: "I really appreciate it, thanks for helping out." },
      { p: "text me when home", m: "checking safe arrival", role: "bye", line: "Safe trip back, text me when home." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 5. FRENCH (fr-FR)
  // ════════════════════════════════════════════════════════════════════════
  "fr-FR": {
    0: [
      { p: "salut", m: "hello there", role: "greet", line: "Salut, ravi de te voir." },
      { p: "bonjour", m: "good morning", role: "greet", line: "Bonjour, il fait beau aujourd'hui." },
      { p: "un café", m: "one coffee please", role: "order", line: "Bonjour, un café allongé, s'il vous plaît." },
      { p: "l'addition", m: "the bill please", role: "order", line: "Excusez-moi, l'addition, s'il vous plaît." },
      { p: "merci beaucoup", m: "thank you very much", role: "polite", line: "Merci beaucoup, c'est très gentil." },
      { p: "d'accord", m: "okay, sounds good", role: "react", line: "D'accord, on fait comme ça." },
      { p: "pas de souci", m: "no worries at all", role: "react", line: "Pas de souci, prends ton temps." },
      { p: "à bientôt", m: "see you soon", role: "bye", line: "Bonne journée, à bientôt." }
    ],
    1: [
      { p: "ça va ?", m: "how is it going?", role: "greet", line: "Coucou, ça va bien aujourd'hui ?" },
      { p: "je vais prendre", m: "I will have", role: "order", line: "Je vais prendre un croissant chaud, merci." },
      { p: "excusez-moi", m: "excuse me please", role: "polite", line: "Excusez-moi, le métro est par là ?" },
      { p: "carrément", m: "totally, for sure", role: "react", line: "Carrément, j'adore ce petit quartier." },
      { p: "un moment", m: "a little while", role: "flow", line: "On reste en terrasse un moment ?" },
      { p: "au fait", m: "by the way", role: "flow", line: "Au fait, tu as goûté leur pain aux noix ?" },
      { p: "à demain", m: "see you tomorrow", role: "bye", line: "Repose-toi bien, à demain." }
    ],
    2: [
      { p: "ça fait longtemps", m: "long time no see", role: "greet", line: "Oh, ça fait longtemps qu'on ne s'est pas vus !" },
      { p: "tout à coup", m: "all of a sudden", role: "flow", line: "Tout à coup, une grosse averse est tombée." },
      { p: "du coup", m: "so in the end", role: "flow", line: "Le bus était plein, du coup on a marché." },
      { p: "sans blague", m: "no kidding, really?", role: "react", line: "Sans blague, tu l'as croisé dans la rue ?" },
      { p: "la même chose", m: "the same thing please", role: "order", line: "C'était délicieux, la même chose, s'il vous plaît." },
      { p: "c'est pas grave", m: "it is no big deal", role: "polite", line: "C'est pas grave, cinq minutes de retard ça va." },
      { p: "on se rappelle", m: "talk to you later", role: "bye", line: "Je file au travail, on se rappelle ce soir." }
    ],
    3: [
      { p: "tu as deux minutes ?", m: "got a quick minute?", role: "greet", line: "Dis-moi, tu as deux minutes pour en parler ?" },
      { p: "franchement", m: "to be honest", role: "flow", line: "Franchement, je préfère qu'on y aille à pied." },
      { p: "à mon avis", m: "in my opinion", role: "flow", line: "À mon avis, il vaut mieux réserver une table." },
      { p: "ça marche", m: "that works for me", role: "react", line: "Ça marche, je m'en occupe tout de suite." },
      { p: "on partage un truc", m: "let us share something", role: "order", line: "Si tu n'as pas très faim, on partage un truc." },
      { p: "merci mille fois", m: "thanks a million", role: "polite", line: "Merci mille fois de m'avoir dépanné." },
      { p: "tiens-moi au courant", m: "keep me posted", role: "bye", line: "Rentre bien et tiens-moi au courant." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 6. BRAZILIAN PORTUGUESE (pt-BR)
  // ════════════════════════════════════════════════════════════════════════
  "pt-BR": {
    0: [
      { p: "oi", m: "hello there", role: "greet", line: "Oi, prazer em te conhecer." },
      { p: "bom dia", m: "good morning", role: "greet", line: "Bom dia, que sol gostoso hoje." },
      { p: "um café", m: "one coffee please", role: "order", line: "Um café coado, por favor." },
      { p: "a conta", m: "the bill please", role: "order", line: "Amigo, traz a conta, por favor." },
      { p: "muito obrigado", m: "thank you very much", role: "polite", line: "Muito obrigado pela sua ajuda." },
      { p: "com certeza", m: "yes, for sure", role: "react", line: "Com certeza, pode contar comigo." },
      { p: "imagina", m: "no worries at all", role: "react", line: "Imagina, não precisa agradecer." },
      { p: "tchau", m: "goodbye for now", role: "bye", line: "Tchau, a gente se vê logo." }
    ],
    1: [
      { p: "e aí, tudo bem?", m: "hey, how is it going?", role: "greet", line: "E aí, tudo bem por aqui?" },
      { p: "me vê um", m: "get me one please", role: "order", line: "Por favor, me vê um pão de queijo quentinho." },
      { p: "com licença", m: "excuse me please", role: "polite", line: "Com licença, o metrô fica nessa rua?" },
      { p: "combinado", m: "sounds like a plan", role: "react", line: "Combinado, te encontro na esquina às sete." },
      { p: "um tempinho", m: "a little while", role: "flow", line: "Vamos ficar na praça só um tempinho." },
      { p: "aliás", m: "by the way", role: "flow", line: "Aliás, você já conheceu aquela padaria nova?" },
      { p: "até amanhã", m: "see you tomorrow", role: "bye", line: "Bom descanso, até amanhã." }
    ],
    2: [
      { p: "quanto tempo", m: "long time no see", role: "greet", line: "Nossa, quanto tempo que a gente não se vê!" },
      { p: "do nada", m: "out of nowhere", role: "flow", line: "Do nada começou a chover forte na avenida." },
      { p: "no fim das contas", m: "in the end", role: "flow", line: "No fim das contas, conseguimos pegar o último ônibus." },
      { p: "que loucura", m: "how crazy is that", role: "react", line: "Que loucura encontrar vocês dois aqui." },
      { p: "mais um, por favor", m: "one more please", role: "order", line: "Esse suco está ótimo, traz mais um, por favor." },
      { p: "sem problema", m: "no problem at all", role: "polite", line: "Sem problema, eu cheguei agora também." },
      { p: "a gente se fala", m: "talk to you later", role: "bye", line: "Vou correndo pro trabalho, a gente se fala." }
    ],
    3: [
      { p: "tem um minutinho?", m: "got a quick minute?", role: "greet", line: "Ei, tem um minutinho pra trocar uma ideia?" },
      { p: "pra falar a verdade", m: "to be honest", role: "flow", line: "Pra falar a verdade, eu prefiro um lugar mais calmo." },
      { p: "na minha opinião", m: "in my opinion", role: "flow", line: "Na minha opinião, ir andando é bem mais rápido." },
      { p: "fechado", m: "deal, count me in", role: "react", line: "Fechado, sábado eu passo aí pra te buscar." },
      { p: "vamos pedir algo", m: "let us order something", role: "order", line: "Enquanto conversamos, vamos pedir algo pra dividir." },
      { p: "valeu demais", m: "thanks a ton", role: "polite", line: "Valeu demais por me dar essa força hoje." },
      { p: "me avisa quando chegar", m: "text me when home", role: "bye", line: "Boa volta pra casa, me avisa quando chegar." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 7. JAPANESE (ja-JP) — Authentic Kana/Kanji ONLY, NO romaji
  // ════════════════════════════════════════════════════════════════════════
  "ja-JP": {
    0: [
      { p: "こんにちは", m: "hello there", role: "greet", line: "こんにちは、いい天気ですね。" },
      { p: "おはよう", m: "good morning", role: "greet", line: "おはよう、よく眠れた？" },
      { p: "コーヒーください", m: "one coffee please", role: "order", line: "すみません、温かいコーヒーください。" },
      { p: "お会計お願いします", m: "the bill please", role: "order", line: "すみません、お会計お願いします。" },
      { p: "ありがとう", m: "thank you very much", role: "polite", line: "本当にありがとう、助かったよ。" },
      { p: "いいですよ", m: "yes, sounds good", role: "react", line: "いいですよ、ぜひ一緒に行きましょう。" },
      { p: "大丈夫です", m: "it is totally fine", role: "react", line: "大丈夫です、気にしないでください。" },
      { p: "またね", m: "see you soon", role: "bye", line: "今日は楽しかったよ、またね。" }
    ],
    1: [
      { p: "元気ですか", m: "how are you doing?", role: "greet", line: "やあ、最近元気ですか？" },
      { p: "これをください", m: "I will take this one", role: "order", line: "美味しそうなので、これをください。" },
      { p: "すみません", m: "excuse me please", role: "polite", line: "すみません、駅はこっちで合っていますか？" },
      { p: "いいですね", m: "that sounds great", role: "react", line: "そのカフェ、静かでいいですね。" },
      { p: "ちょっとだけ", m: "just a little bit", role: "flow", line: "公園でちょっとだけ休んでいこう。" },
      { p: "ところで", m: "by the way", role: "flow", line: "ところで、新しいパン屋さんもう行った？" },
      { p: "また明日", m: "see you tomorrow", role: "bye", line: "気をつけて帰ってね、また明日。" }
    ],
    2: [
      { p: "久しぶり", m: "long time no see", role: "greet", line: "わあ、久しぶりだね、変わらないね。" },
      { p: "いきなり", m: "all of a sudden", role: "flow", line: "さっきまで晴れていたのに、いきなり雨が降ってきた。" },
      { p: "結局", m: "in the end", role: "flow", line: "迷ったけど、結局いつものお店にしたよ。" },
      { p: "マジで", m: "are you serious?", role: "react", line: "マジで、偶然ここで会うなんてすごいね。" },
      { p: "もう一つお願いします", m: "one more please", role: "order", line: "これすごく美味しいので、もう一つお願いします。" },
      { p: "気にしないで", m: "do not worry about it", role: "polite", line: "少し遅れたくらい、気にしないで。" },
      { p: "また連絡するね", m: "talk to you later", role: "bye", line: "そろそろ行かなくちゃ、また連絡するね。" }
    ],
    3: [
      { p: "今ちょっといい", m: "got a quick minute?", role: "greet", line: "ねえ、今ちょっといい？週末のことで相談があるんだ。" },
      { p: "正直なところ", m: "to be honest", role: "flow", line: "正直なところ、歩いて行けるお店の方が楽なんだよね。" },
      { p: "個人的には", m: "if you ask me", role: "flow", line: "個人的には、夕方の海が一番好きだな。" },
      { p: "まさにそれ", m: "spot on, exactly", role: "react", line: "まさにそれ、私も同じこと思ってた。" },
      { p: "何か頼もうか", m: "let us order something", role: "order", line: "お腹すいたし、シェアして何か頼もうか。" },
      { p: "本当に助かった", m: "I really appreciate it", role: "polite", line: "手伝ってくれて本当に助かったよ。" },
      { p: "着いたら教えてね", m: "text me when home", role: "bye", line: "夜遅いから、家に着いたら教えてね。" }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 8. KOREAN (ko-KR) — Authentic Hangul ONLY, NO romanization
  // ════════════════════════════════════════════════════════════════════════
  "ko-KR": {
    0: [
      { p: "안녕하세요", m: "hello there", role: "greet", line: "안녕하세요, 만나서 반가워요." },
      { p: "좋은 아침이에요", m: "good morning", role: "greet", line: "좋은 아침이에요, 오늘 날씨 정말 좋네요." },
      { p: "커피 한 잔 주세요", m: "one coffee please", role: "order", line: "따뜻한 커피 한 잔 주세요." },
      { p: "계산해 주세요", m: "the bill please", role: "order", line: "저기요, 여기 계산해 주세요." },
      { p: "감사합니다", m: "thank you very much", role: "polite", line: "도와주셔서 정말 감사합니다." },
      { p: "네, 좋아요", m: "yes, sounds good", role: "react", line: "네, 좋아요, 지금 바로 출발해요." },
      { p: "괜찮아요", m: "it is totally fine", role: "react", line: "괜찮아요, 천천히 오셔도 돼요." },
      { p: "안녕히 가세요", m: "goodbye for now", role: "bye", line: "조심해서 들어가세요, 안녕히 가세요." }
    ],
    1: [
      { p: "잘 지냈어요?", m: "how have you been?", role: "greet", line: "요즘 잘 지냈어요? 바쁘지는 않아요?" },
      { p: "이거 하나 주세요", m: "one of these please", role: "order", line: "사장님, 이거 하나 주세요." },
      { p: "저기요", m: "excuse me please", role: "polite", line: "저기요, 지하철역이 이쪽인가요?" },
      { p: "진짜 좋아요", m: "that is really great", role: "react", line: "이 동네 분위기가 진짜 좋아요." },
      { p: "잠깐만요", m: "just a moment", role: "flow", line: "잠깐만요, 가방만 챙기고 나갈게요." },
      { p: "그런데", m: "by the way", role: "flow", line: "그런데 새로 생긴 빵집 가 봤어요?" },
      { p: "내일 봐요", m: "see you tomorrow", role: "bye", line: "오늘 즐거웠어요, 내일 봐요." }
    ],
    2: [
      { p: "오랜만이에요", m: "long time no see", role: "greet", line: "어머, 정말 오랜만이에요!" },
      { p: "갑자기", m: "all of a sudden", role: "flow", line: "잘 걷고 있었는데 갑자기 소나기가 내렸어요." },
      { p: "결국", m: "in the end", role: "flow", line: "한참 고민하다가 결국 원래 가던 곳에 갔어요." },
      { p: "말도 안 돼요", m: "no way, really?", role: "react", line: "말도 안 돼요, 여기서 우연히 만나다니요." },
      { p: "하나 더 주세요", m: "one more please", role: "order", line: "너무 맛있어서 그런데 하나 더 주세요." },
      { p: "신경 쓰지 마세요", m: "do not worry about it", role: "polite", line: "조금 늦은 건 신경 쓰지 마세요." },
      { p: "나중에 연락할게요", m: "talk to you later", role: "bye", line: "이제 들어가 봐야 해요, 나중에 연락할게요." }
    ],
    3: [
      { p: "잠깐 시간 있어요?", m: "got a quick minute?", role: "greet", line: "혹시 잠깐 시간 있어요? 주말 약속 정하려고요." },
      { p: "솔직히 말하면", m: "to be honest", role: "flow", line: "솔직히 말하면 조용한 카페가 더 편해요." },
      { p: "제 생각에는", m: "in my opinion", role: "flow", line: "제 생각에는 걸어가는 게 훨씬 빨라요." },
      { p: "당연하죠", m: "of course, definitely", role: "react", line: "당연하죠, 좋은 곳 있으면 같이 가야죠." },
      { p: "뭐 좀 시킬까요?", m: "shall we order something?", role: "order", line: "배도 고픈데 나눠 먹을 거 뭐 좀 시킬까요?" },
      { p: "정말 고마워요", m: "I really appreciate it", role: "polite", line: "오늘 신경 써 줘서 정말 고마워요." },
      { p: "도착하면 연락해요", m: "text me when home", role: "bye", line: "밤늦었으니까 집에 도착하면 연락해요." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 9. ITALIAN (it-IT)
  // ════════════════════════════════════════════════════════════════════════
  "it-IT": {
    0: [
      { p: "ciao", m: "hello there", role: "greet", line: "Ciao, piacere di conoscerti." },
      { p: "buongiorno", m: "good morning", role: "greet", line: "Buongiorno, che bella giornata oggi." },
      { p: "un caffè", m: "one coffee please", role: "order", line: "Buongiorno, un caffè macchiato, per favore." },
      { p: "il conto", m: "the bill please", role: "order", line: "Scusi, ci porta il conto, per favore?" },
      { p: "grazie mille", m: "thank you very much", role: "polite", line: "Grazie mille, sei gentilissimo." },
      { p: "va bene", m: "okay, sounds good", role: "react", line: "Va bene, ci troviamo lì davanti." },
      { p: "certo", m: "yes, of course", role: "react", line: "Certo, accomodati pure." },
      { p: "a presto", m: "see you soon", role: "bye", line: "Buona giornata, a presto." }
    ],
    1: [
      { p: "come va?", m: "how is it going?", role: "greet", line: "Ehi, come va oggi?" },
      { p: "vorrei questo", m: "I would like this", role: "order", line: "Ha un ottimo aspetto, vorrei questo cornetto." },
      { p: "scusi un attimo", m: "excuse me a second", role: "polite", line: "Scusi un attimo, la stazione è da questa parte?" },
      { p: "volentieri", m: "gladly, with pleasure", role: "react", line: "Volentieri, faccio due passi molto volentieri." },
      { p: "un attimo", m: "just a moment", role: "flow", line: "Restiamo seduti al sole un attimo." },
      { p: "a proposito", m: "by the way", role: "flow", line: "A proposito, hai provato la gelateria nuova?" },
      { p: "ci vediamo domani", m: "see you tomorrow", role: "bye", line: "Riposati bene, ci vediamo domani." }
    ],
    2: [
      { p: "quanto tempo", m: "long time no see", role: "greet", line: "Ma ciao, quanto tempo che non ci vediamo!" },
      { p: "all'improvviso", m: "all of a sudden", role: "flow", line: "All'improvviso ha iniziato a piovere forte." },
      { p: "alla fine", m: "in the end", role: "flow", line: "Alla fine siamo riusciti a prendere il treno." },
      { p: "non ci credo", m: "I cannot believe it", role: "react", line: "Non ci credo, ci siamo incontrati per puro caso." },
      { p: "un altro, per favore", m: "one more please", role: "order", line: "Era buonissimo, ce ne porta un altro, per favore?" },
      { p: "figurati", m: "do not mention it", role: "polite", line: "Figurati, cinque minuti non sono niente." },
      { p: "ci sentiamo dopo", m: "talk to you later", role: "bye", line: "Devo scappare in ufficio, ci sentiamo dopo." }
    ],
    3: [
      { p: "hai un minuto?", m: "got a quick minute?", role: "greet", line: "Senti, hai un minuto per decidere per sabato?" },
      { p: "a dire il vero", m: "to be honest", role: "flow", line: "A dire il vero, preferisco un posto più tranquillo." },
      { p: "secondo me", m: "in my opinion", role: "flow", line: "Secondo me conviene andare a piedi stasera." },
      { p: "ci sto", m: "count me in", role: "react", line: "Ci sto, sembra proprio una bella idea." },
      { p: "ordiniamo qualcosa", m: "let us order something", role: "order", line: "Se hai fame, ordiniamo qualcosa da dividere." },
      { p: "ti ringrazio davvero", m: "I really appreciate it", role: "polite", line: "Ti ringrazio davvero per la mano di oggi." },
      { p: "fammi sapere", m: "let me know later", role: "bye", line: "Appena arrivi a casa, fammi sapere." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 10. GERMAN (de-DE)
  // ════════════════════════════════════════════════════════════════════════
  "de-DE": {
    0: [
      { p: "hallo", m: "hello there", role: "greet", line: "Hallo, schön dich zu sehen." },
      { p: "guten Morgen", m: "good morning", role: "greet", line: "Guten Morgen, hast du gut geschlafen?" },
      { p: "einen Kaffee, bitte", m: "one coffee please", role: "order", line: "Hallo, ich nehme einen Kaffee, bitte." },
      { p: "die Rechnung, bitte", m: "the bill please", role: "order", line: "Entschuldigung, die Rechnung, bitte." },
      { p: "vielen Dank", m: "thank you very much", role: "polite", line: "Vielen Dank für deine Hilfe." },
      { p: "alles klar", m: "okay, sounds good", role: "react", line: "Alles klar, wir treffen uns vor dem Café." },
      { p: "kein Problem", m: "no problem at all", role: "react", line: "Kein Problem, lass dir ruhig Zeit." },
      { p: "bis bald", m: "see you soon", role: "bye", line: "Mach es gut, bis bald." }
    ],
    1: [
      { p: "wie geht's?", m: "how is it going?", role: "greet", line: "Na, wie geht's dir heute?" },
      { p: "ich hätte gern", m: "I would like", role: "order", line: "Ich hätte gern eine frische Brezel dazu." },
      { p: "entschuldigung", m: "excuse me please", role: "polite", line: "Entschuldigung, geht es hier zum Bahnhof?" },
      { p: "klingt gut", m: "that sounds good", role: "react", line: "Klingt gut, ich bin sofort dabei." },
      { p: "kurz mal", m: "just a quick moment", role: "flow", line: "Setzen wir uns kurz mal in die Sonne." },
      { p: "übrigens", m: "by the way", role: "flow", line: "Übrigens, kennst du schon die neue Bäckerei?" },
      { p: "bis morgen", m: "see you tomorrow", role: "bye", line: "Schönen Abend noch, bis morgen." }
    ],
    2: [
      { p: "lange nicht gesehen", m: "long time no see", role: "greet", line: "Mensch, lange nicht gesehen, was machst du so?" },
      { p: "auf einmal", m: "all of a sudden", role: "flow", line: "Auf einmal fing es draußen heftig an zu regnen." },
      { p: "am Ende", m: "in the end", role: "flow", line: "Am Ende haben wir die letzte Bahn noch erwischt." },
      { p: "echt jetzt?", m: "are you serious?", role: "react", line: "Echt jetzt? Du hast ihn zufällig dort getroffen?" },
      { p: "noch eins, bitte", m: "one more please", role: "order", line: "Das war super lecker, noch eins, bitte." },
      { p: "macht nichts", m: "it does not matter", role: "polite", line: "Macht nichts, ich warte erst seit zwei Minuten." },
      { p: "wir hören uns", m: "talk to you later", role: "bye", line: "Ich muss leider los, wir hören uns später." }
    ],
    3: [
      { p: "hast du kurz Zeit?", m: "got a quick minute?", role: "greet", line: "Hey, hast du kurz Zeit wegen Samstag?" },
      { p: "ehrlich gesagt", m: "to be honest", role: "flow", line: "Ehrlich gesagt bleibe ich heute lieber im Viertel." },
      { p: "meiner Meinung nach", m: "in my opinion", role: "flow", line: "Meiner Meinung nach sind wir zu Fuß viel schneller." },
      { p: "auf jeden Fall", m: "yes, definitely", role: "react", line: "Auf jeden Fall, da komme ich gern mit." },
      { p: "bestellen wir was", m: "let us order something", role: "order", line: "Hast du Hunger? Bestellen wir was zum Teilen." },
      { p: "tausend Dank", m: "thanks a million", role: "polite", line: "Tausend Dank, dass du mir heute geholfen hast." },
      { p: "meld dich später", m: "text me later", role: "bye", line: "Komm gut heim und meld dich später." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 11. MEXICAN SPANISH (es-MX)
  // ════════════════════════════════════════════════════════════════════════
  "es-MX": {
    0: [
      { p: "hola", m: "hello there", role: "greet", line: "Hola, qué gusto saludarte." },
      { p: "buenos días", m: "good morning", role: "greet", line: "Buenos días, qué rica está la mañana." },
      { p: "un café, por favor", m: "one coffee please", role: "order", line: "Me regala un café, por favor." },
      { p: "la cuenta, por favor", m: "the bill please", role: "order", line: "Disculpe, nos trae la cuenta, por favor." },
      { p: "muchas gracias", m: "thank you very much", role: "polite", line: "Muchas gracias, muy amable." },
      { p: "claro que sí", m: "yes, of course", role: "react", line: "Claro que sí, ahorita mismo vamos." },
      { p: "está bien", m: "okay, sounds good", role: "react", line: "Está bien, nos vemos en la esquina." },
      { p: "nos vemos", m: "see you soon", role: "bye", line: "Que te vaya muy bien, nos vemos." }
    ],
    1: [
      { p: "¿qué onda?", m: "hey, what is up?", role: "greet", line: "¿Qué onda, cómo te ha ido esta semana?" },
      { p: "me da uno", m: "give me one please", role: "order", line: "Buenas tardes, me da uno de esos tamales." },
      { p: "con permiso", m: "excuse me please", role: "polite", line: "Con permiso, ¿puedo pasar por aquí?" },
      { p: "qué padre", m: "how cool is that", role: "react", line: "Qué padre que abrieron un café tan cerca." },
      { p: "ahorita", m: "in a little moment", role: "flow", line: "Espérame un segundo, ahorita bajo contigo." },
      { p: "por cierto", m: "by the way", role: "flow", line: "Por cierto, ¿ya probaste los tacos de la esquina?" },
      { p: "hasta mañana", m: "see you tomorrow", role: "bye", line: "Descansa bien, hasta mañana." }
    ],
    2: [
      { p: "tanto tiempo", m: "long time no see", role: "greet", line: "¡Híjole, tanto tiempo sin vernos!" },
      { p: "de repente", m: "all of a sudden", role: "flow", line: "De repente se soltó un aguacero tremendo." },
      { p: "al final", m: "in the end", role: "flow", line: "Al final sí alcanzamos mesa afuera." },
      { p: "no manches", m: "no way, really?", role: "react", line: "No manches, ¿en serio te lo encontraste ahí?" },
      { p: "¿me trae otro?", m: "could you bring another?", role: "order", line: "Está buenísima el agua de horchata, ¿me trae otro?" },
      { p: "no te preocupes", m: "do not worry about it", role: "polite", line: "No te preocupes, yo apenas voy llegando." },
      { p: "ahí hablamos", m: "talk to you later", role: "bye", line: "Ya me voy corriendo, ahí hablamos al rato." }
    ],
    3: [
      { p: "¿tienes un segundo?", m: "got a quick second?", role: "greet", line: "Oye, ¿tienes un segundo para ponernos de acuerdo?" },
      { p: "la neta", m: "to be honest", role: "flow", line: "La neta, prefiero caminar porque el tráfico está pesado." },
      { p: "a mi parecer", m: "in my opinion", role: "flow", line: "A mi parecer, ese lugarcito tiene el mejor ambiente." },
      { p: "ni modo", m: "oh well, never mind", role: "react", line: "Se cerró temprano, ni modo, vamos al otro." },
      { p: "pedimos algo al centro", m: "let us share a plate", role: "order", line: "Si quieres, pedimos algo al centro para picar." },
      { p: "te lo agradezco mucho", m: "I really appreciate it", role: "polite", line: "Te lo agradezco mucho, me salvaste el día." },
      { p: "me avisas cuando llegues", m: "text me when home", role: "bye", line: "Vete con cuidado y me avisas cuando llegues." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 12. SPAIN SPANISH (es-ES)
  // ════════════════════════════════════════════════════════════════════════
  "es-ES": {
    0: [
      { p: "hola", m: "hello there", role: "greet", line: "Hola, qué alegría verte." },
      { p: "buenos días", m: "good morning", role: "greet", line: "Buenos días, hace un sol estupendo." },
      { p: "un café, por favor", m: "one coffee please", role: "order", line: "Hola, ponme un café, por favor." },
      { p: "la cuenta, por favor", m: "the bill please", role: "order", line: "Perdone, ¿nos trae la cuenta, por favor?" },
      { p: "muchas gracias", m: "thank you very much", role: "polite", line: "Muchas gracias por todo." },
      { p: "vale", m: "okay, sounds good", role: "react", line: "Vale, quedamos en la plaza a las seis." },
      { p: "perfecto", m: "that is perfect", role: "react", line: "Perfecto, allí nos vemos." },
      { p: "hasta luego", m: "see you later", role: "bye", line: "Buen día, hasta luego." }
    ],
    1: [
      { p: "¿qué tal?", m: "how is it going?", role: "greet", line: "Buenas, ¿qué tal llevas la semana?" },
      { p: "ponme uno", m: "get me one please", role: "order", line: "Qué buena pinta tiene la tortilla, ponme uno." },
      { p: "perdona", m: "excuse me please", role: "polite", line: "Perdona, ¿sabes si el metro está cerca?" },
      { p: "qué guay", m: "how cool is that", role: "react", line: "Qué guay que tengamos terraza libre hoy." },
      { p: "un ratito", m: "a little while", role: "flow", line: "Nos sentamos un ratito a charlar al sol." },
      { p: "por cierto", m: "by the way", role: "flow", line: "Por cierto, ¿has ido ya a la librería nueva?" },
      { p: "hasta mañana", m: "see you tomorrow", role: "bye", line: "Descansa mucho, hasta mañana." }
    ],
    2: [
      { p: "cuánto tiempo", m: "long time no see", role: "greet", line: "¡Hombre, cuánto tiempo sin coincidir!" },
      { p: "de pronto", m: "all of a sudden", role: "flow", line: "De pronto empezó a caer una buena tormenta." },
      { p: "total que", m: "so in the end", role: "flow", line: "Perdimos el autobús, total que vinimos andando." },
      { p: "qué fuerte", m: "how wild is that", role: "react", line: "Qué fuerte que justo estuviéramos en la misma calle." },
      { p: "otro igual, por favor", m: "another same one please", role: "order", line: "Estaba buenísimo, ¿nos pones otro igual, por favor?" },
      { p: "no pasa nada", m: "no problem at all", role: "polite", line: "No pasa nada, yo acabo de llegar ahora mismo." },
      { p: "venga, hablamos", m: "alright, talk soon", role: "bye", line: "Me tengo que marchar, venga, hablamos luego." }
    ],
    3: [
      { p: "¿tienes un momento?", m: "got a quick moment?", role: "greet", line: "Oye, ¿tienes un momento para organizar el finde?" },
      { p: "la verdad es que", m: "to be honest", role: "flow", line: "La verdad es que me apetece un plan tranquilo." },
      { p: "a mí me parece", m: "it seems to me", role: "flow", line: "A mí me parece que andando llegamos antes." },
      { p: "ni hablar", m: "no way at all", role: "react", line: "Ni hablar, esta ronda la invito yo." },
      { p: "pedimos algo para picar", m: "let us order snacks", role: "order", line: "Mientras charlamos, pedimos algo para picar al centro." },
      { p: "te lo agradezco un montón", m: "I really appreciate it", role: "polite", line: "Te lo agradezco un montón, me has salvado." },
      { p: "avísame cuando llegues", m: "text me when home", role: "bye", line: "Buen regreso a casa, avísame cuando llegues." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 13. CANTONESE (zh-HK) — Authentic Traditional Chinese ONLY, NO Jyutping
  // ════════════════════════════════════════════════════════════════════════
  "zh-HK": {
    0: [
      { p: "你好", m: "hello there", role: "greet", line: "你好，好高興見到你。" },
      { p: "早晨", m: "good morning", role: "greet", line: "早晨，今日天氣好舒服。" },
      { p: "一杯咖啡唔該", m: "one coffee please", role: "order", line: "早晨，要一杯咖啡唔該。" },
      { p: "唔該埋單", m: "the bill please", role: "order", line: "夥計，唔該埋單呀。" },
      { p: "多謝晒", m: "thank you very much", role: "polite", line: "多謝晒你幫我手。" },
      { p: "好呀", m: "okay, sounds good", role: "react", line: "好呀，我哋一陣喺門口等。" },
      { p: "唔緊要", m: "it does not matter", role: "react", line: "唔緊要，慢慢嚟唔使急。" },
      { p: "拜拜", m: "goodbye for now", role: "bye", line: "拜拜，返去小心啲。" }
    ],
    1: [
      { p: "最近點呀", m: "how is it going?", role: "greet", line: "喂，最近點呀，忙唔忙？" },
      { p: "要一個", m: "I will take one", role: "order", line: "呢個菠蘿包好香，我要一個。" },
      { p: "唔好意思", m: "excuse me please", role: "polite", line: "唔好意思，請問地鐵站係咪喺前面？" },
      { p: "正呀", m: "that is awesome", role: "react", line: "呢間茶餐廳啲奶茶真係正呀。" },
      { p: "一陣間", m: "a little while", role: "flow", line: "我哋坐低飲杯茶傾一陣間。" },
      { p: "順便", m: "by the way", role: "flow", line: "我落樓買嘢，順便幫你買支水。" },
      { p: "聽日見", m: "see you tomorrow", role: "bye", line: "早啲唞啦，聽日見。" }
    ],
    2: [
      { p: "好耐冇見", m: "long time no see", role: "greet", line: "嘩，好耐冇見，你完全冇變過。" },
      { p: "無啦啦", m: "out of nowhere", role: "flow", line: "頭先仲出太陽，無啦啦落起大雨。" },
      { p: "結果", m: "in the end", role: "flow", line: "搵咗成個鐘，結果條鎖匙喺袋入面。" },
      { p: "唔係啩", m: "no way, really?", role: "react", line: "唔係啩，咁啱喺街撞到佢？" },
      { p: "加多一個", m: "one more please", role: "order", line: "呢個點心好好食，唔該加多一個。" },
      { p: "冇問題", m: "no problem at all", role: "polite", line: "冇問題，遲少少唔緊要嘅。" },
      { p: "遲啲傾", m: "talk to you later", role: "bye", line: "我要開會先，遲啲傾呀。" }
    ],
    3: [
      { p: "得唔得閒", m: "are you free now?", role: "greet", line: "喂，你而家得唔得閒講兩句？" },
      { p: "講真", m: "to be honest", role: "flow", line: "講真，我都係鍾意靜少少嘅地方。" },
      { p: "我覺得", m: "in my opinion", role: "flow", line: "我覺得行過去反而仲快過搭車。" },
      { p: "梗係啦", m: "of course, definitely", role: "react", line: "梗係啦，有好食嘅點會唔叫你。" },
      { p: "我哋叫啲嘢食", m: "let us order some food", role: "order", line: "大家齊人啦，我哋叫啲嘢食慢慢傾。" },
      { p: "真係多謝你", m: "I really appreciate it", role: "polite", line: "今日真係多謝你幫咗我咁多。" },
      { p: "返到屋企講聲", m: "text me when home", role: "bye", line: "夜啦，返到屋企講聲呀。" }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 14. RUSSIAN (ru-RU) — Authentic Cyrillic ONLY, NO Latin
  // ════════════════════════════════════════════════════════════════════════
  "ru-RU": {
    0: [
      { p: "привет", m: "hello there", role: "greet", line: "Привет, очень рад тебя видеть." },
      { p: "доброе утро", m: "good morning", role: "greet", line: "Доброе утро, отличная сегодня погода." },
      { p: "кофе, пожалуйста", m: "one coffee please", role: "order", line: "Мне один кофе, пожалуйста." },
      { p: "счёт, пожалуйста", m: "the bill please", role: "order", line: "Извините, принесите счёт, пожалуйста." },
      { p: "большое спасибо", m: "thank you very much", role: "polite", line: "Большое спасибо за твою помощь." },
      { p: "хорошо", m: "okay, sounds good", role: "react", line: "Хорошо, давай встретимся у входа." },
      { p: "конечно", m: "yes, of course", role: "react", line: "Конечно, проходи и садись." },
      { p: "до встречи", m: "see you soon", role: "bye", line: "Хорошего дня, до встречи." }
    ],
    1: [
      { p: "как дела?", m: "how is it going?", role: "greet", line: "Привет, как дела на этой неделе?" },
      { p: "можно мне", m: "could I have", role: "order", line: "Можно мне вот эту свежую булочку?" },
      { p: "извините", m: "excuse me please", role: "polite", line: "Извините, метро в ту сторону?" },
      { p: "отлично", m: "that sounds great", role: "react", line: "Отлично, тогда увидимся в семь." },
      { p: "на минутку", m: "for a little while", role: "flow", line: "Давай зайдём в парк буквально на минутку." },
      { p: "кстати", m: "by the way", role: "flow", line: "Кстати, ты уже пробовал кофе на углу?" },
      { p: "до завтра", m: "see you tomorrow", role: "bye", line: "Отдыхай хорошо, до завтра." }
    ],
    2: [
      { p: "давно не виделись", m: "long time no see", role: "greet", line: "Ого, давно не виделись, как ты?" },
      { p: "вдруг", m: "all of a sudden", role: "flow", line: "Мы гуляли, и вдруг пошёл сильный дождь." },
      { p: "в итоге", m: "in the end", role: "flow", line: "В итоге мы всё-таки успели на последний поезд." },
      { p: "да ладно", m: "no way, really?", role: "react", line: "Да ладно, вы правда случайно там встретились?" },
      { p: "ещё один, пожалуйста", m: "one more please", role: "order", line: "Очень вкусный чай, можно ещё один, пожалуйста?" },
      { p: "не за что", m: "do not mention it", role: "polite", line: "Не за что, мне совсем не сложно." },
      { p: "спишемся позже", m: "talk to you later", role: "bye", line: "Мне пора бежать, спишемся позже." }
    ],
    3: [
      { p: "есть минутка?", m: "got a quick minute?", role: "greet", line: "Слушай, есть минутка обсудить выходные?" },
      { p: "честно говоря", m: "to be honest", role: "flow", line: "Честно говоря, мне сегодня хочется тихого места." },
      { p: "по-моему", m: "in my opinion", role: "flow", line: "По-моему, пешком мы дойдём намного быстрее." },
      { p: "договорились", m: "deal, sounds good", role: "react", line: "Договорились, тогда я бронирую столик." },
      { p: "давай закажем", m: "let us order something", role: "order", line: "Если голоден, давай закажем что-нибудь на двоих." },
      { p: "огромное спасибо", m: "thanks a million", role: "polite", line: "Огромное спасибо, ты меня очень выручил." },
      { p: "напиши, как доберёшься", m: "text me when home", role: "bye", line: "Уже поздно, напиши, как доберёшься до дома." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 15. DUTCH (nl-NL)
  // ════════════════════════════════════════════════════════════════════════
  "nl-NL": {
    0: [
      { p: "hoi", m: "hello there", role: "greet", line: "Hoi, leuk om je te zien." },
      { p: "goedemorgen", m: "good morning", role: "greet", line: "Goedemorgen, heerlijk weertje vandaag." },
      { p: "een koffie graag", m: "one coffee please", role: "order", line: "Hallo, een koffie graag." },
      { p: "de rekening graag", m: "the bill please", role: "order", line: "Pardon, mogen wij de rekening graag?" },
      { p: "dank je wel", m: "thank you very much", role: "polite", line: "Dank je wel voor je hulp." },
      { p: "prima", m: "okay, sounds good", role: "react", line: "Prima, dan zie ik je op de hoek." },
      { p: "geen probleem", m: "no problem at all", role: "react", line: "Geen probleem, doe maar rustig aan." },
      { p: "tot ziens", m: "see you soon", role: "bye", line: "Fijne dag nog, tot ziens." }
    ],
    1: [
      { p: "alles goed?", m: "how is it going?", role: "greet", line: "Hé, alles goed vandaag?" },
      { p: "mag ik een", m: "could I have one", role: "order", line: "Mag ik een vers broodje erbij?" },
      { p: "sorry, mag ik", m: "excuse me please", role: "polite", line: "Sorry, mag ik vragen waar het station is?" },
      { p: "leuk hoor", m: "how nice is that", role: "react", line: "Leuk hoor, dat terras zit heerlijk in de zon." },
      { p: "eventjes", m: "a little while", role: "flow", line: "Laten we eventjes op het bankje blijven zitten." },
      { p: "trouwens", m: "by the way", role: "flow", line: "Trouwens, heb je die nieuwe bakker al geprobeerd?" },
      { p: "tot morgen", m: "see you tomorrow", role: "bye", line: "Slaap lekker straks, tot morgen." }
    ],
    2: [
      { p: "lang geleden", m: "long time no see", role: "greet", line: "Hé wat leuk, lang geleden zeg!" },
      { p: "opeens", m: "all of a sudden", role: "flow", line: "Opeens begon het keihard te regenen." },
      { p: "uiteindelijk", m: "in the end", role: "flow", line: "Uiteindelijk hebben we de laatste trein gehaald." },
      { p: "echt waar?", m: "are you serious?", role: "react", line: "Echt waar? Liep je hem daar zomaar tegen het lijf?" },
      { p: "nog eentje graag", m: "one more please", role: "order", line: "Die munttee was heerlijk, nog eentje graag." },
      { p: "geeft niks", m: "it does not matter", role: "polite", line: "Geeft niks, ik ben er zelf ook pas net." },
      { p: "we spreken elkaar", m: "talk to you later", role: "bye", line: "Ik moet ervandoor, we spreken elkaar snel." }
    ],
    3: [
      { p: "heb je even?", m: "got a quick minute?", role: "greet", line: "Zeg, heb je even om het weekend te bespreken?" },
      { p: "eerlijk gezegd", m: "to be honest", role: "flow", line: "Eerlijk gezegd heb ik meer zin in een rustige avond." },
      { p: "volgens mij", m: "in my opinion", role: "flow", line: "Volgens mij zijn we op de fiets veel sneller." },
      { p: "afgesproken", m: "deal, sounds good", role: "react", line: "Afgesproken, dan reserveer ik alvast een tafel." },
      { p: "zullen we iets bestellen", m: "shall we order something", role: "order", line: "Zullen we iets bestellen om samen te delen?" },
      { p: "heel erg bedankt", m: "I really appreciate it", role: "polite", line: "Heel erg bedankt dat je me vandaag hielp." },
      { p: "app me even", m: "text me when home", role: "bye", line: "Fiets voorzichtig en app me even als je thuis bent." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 16. TURKISH (tr-TR)
  // ════════════════════════════════════════════════════════════════════════
  "tr-TR": {
    0: [
      { p: "merhaba", m: "hello there", role: "greet", line: "Merhaba, tanıştığımıza memnun oldum." },
      { p: "günaydın", m: "good morning", role: "greet", line: "Günaydın, bugün hava çok güzel." },
      { p: "bir kahve lütfen", m: "one coffee please", role: "order", line: "Orta şekerli bir kahve lütfen." },
      { p: "hesap lütfen", m: "the bill please", role: "order", line: "Pardon, hesap lütfen." },
      { p: "çok teşekkürler", m: "thank you very much", role: "polite", line: "Yardımın için çok teşekkürler." },
      { p: "tamam", m: "okay, sounds good", role: "react", line: "Tamam, köşedeki kafede buluşalım." },
      { p: "tabii ki", m: "yes, of course", role: "react", line: "Tabii ki, hemen geliyorum." },
      { p: "görüşürüz", m: "see you soon", role: "bye", line: "Kendine iyi bak, görüşürüz." }
    ],
    1: [
      { p: "ne haber?", m: "hey, what is up?", role: "greet", line: "Selam, ne haber, nasıl gidiyor?" },
      { p: "bir tane alabilir miyim", m: "could I get one", role: "order", line: "Şu taze simitten bir tane alabilir miyim?" },
      { p: "pardon", m: "excuse me please", role: "polite", line: "Pardon, metro istasyonu bu tarafta mı?" },
      { p: "harika", m: "that sounds great", role: "react", line: "Harika, sahilde yürümek çok iyi gelir." },
      { p: "birazdan", m: "in a little while", role: "flow", line: "Sen otur, ben birazdan yanına geliyorum." },
      { p: "bu arada", m: "by the way", role: "flow", line: "Bu arada yeni açılan fırını denedin mi?" },
      { p: "yarın görüşürüz", m: "see you tomorrow", role: "bye", line: "İyi dinlen, yarın görüşürüz." }
    ],
    2: [
      { p: "uzun zaman oldu", m: "long time no see", role: "greet", line: "Vay canına, görüşmeyeli uzun zaman oldu!" },
      { p: "birdenbire", m: "all of a sudden", role: "flow", line: "Güneş açmıştı ama birdenbire sağanak başladı." },
      { p: "sonunda", m: "in the end", role: "flow", line: "Sonunda son vapura yetişmeyi başardık." },
      { p: "yok artık", m: "no way, really?", role: "react", line: "Yok artık, gerçekten orada mı karşılaştınız?" },
      { p: "bir tane daha lütfen", m: "one more please", role: "order", line: "Bu çay harikaymış, bir tane daha lütfen." },
      { p: "sorun değil", m: "no problem at all", role: "polite", line: "Sorun değil, ben de daha yeni geldim." },
      { p: "sonra konuşuruz", m: "talk to you later", role: "bye", line: "Şimdi toplantıya giriyorum, sonra konuşuruz." }
    ],
    3: [
      { p: "bir dakikan var mı?", m: "got a quick minute?", role: "greet", line: "Selam, hafta sonu için bir dakikan var mı?" },
      { p: "açıkçası", m: "to be honest", role: "flow", line: "Açıkçası bugün sakin bir yerde oturmayı tercih ederim." },
      { p: "bana kalırsa", m: "if you ask me", role: "flow", line: "Bana kalırsa yürüyerek gitmek çok daha keyifli." },
      { p: "kesinlikle", m: "yes, definitely", role: "react", line: "Kesinlikle, ben de tam aynısını düşünüyordum." },
      { p: "bir şeyler söyleyelim", m: "let us order something", role: "order", line: "Acıktıysan ortaya paylaşacak bir şeyler söyleyelim." },
      { p: "çok sağ ol", m: "I really appreciate it", role: "polite", line: "Bugün beni kırmadığın için çok sağ ol." },
      { p: "varınca haber ver", m: "text me when home", role: "bye", line: "Hava karardı, eve varınca haber ver." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 17. ARABIC (ar-SA) — Authentic Arabic script ONLY, NO Latin
  // ════════════════════════════════════════════════════════════════════════
  "ar-SA": {
    0: [
      { p: "أهلاً", m: "hello there", role: "greet", line: "أهلاً، تشرفت بمعرفتك." },
      { p: "صباح الخير", m: "good morning", role: "greet", line: "صباح الخير، الجو لطيف اليوم." },
      { p: "قهوة لو سمحت", m: "one coffee please", role: "order", line: "أبغى قهوة لو سمحت." },
      { p: "الحساب لو سمحت", m: "the bill please", role: "order", line: "يا أخوي، الحساب لو سمحت." },
      { p: "شكراً جزيلاً", m: "thank you very much", role: "polite", line: "شكراً جزيلاً على مساعدتك." },
      { p: "تمام", m: "okay, sounds good", role: "react", line: "تمام، نتقابل عند الباب." },
      { p: "أكيد", m: "yes, of course", role: "react", line: "أكيد، تفضل اجلس هنا." },
      { p: "مع السلامة", m: "goodbye for now", role: "bye", line: "في أمان الله، مع السلامة." }
    ],
    1: [
      { p: "كيف حالك؟", m: "how are you doing?", role: "greet", line: "هلا والله، كيف حالك اليوم؟" },
      { p: "أبغى واحد", m: "I would like one", role: "order", line: "هذا شكله لذيذ، أبغى واحد من فضلك." },
      { p: "لو سمحت", m: "excuse me please", role: "polite", line: "لو سمحت، المحطة من هذا الاتجاه؟" },
      { p: "ممتاز", m: "that sounds great", role: "react", line: "ممتاز، الوقت هذا مناسب جداً لي." },
      { p: "شوي بس", m: "just a little while", role: "flow", line: "خلنا نجلس في الحديقة شوي بس." },
      { p: "على فكرة", m: "by the way", role: "flow", line: "على فكرة، جربت المخبز الجديد اللي في الحي؟" },
      { p: "أشوفك بكرة", m: "see you tomorrow", role: "bye", line: "ارتاح زين، أشوفك بكرة." }
    ],
    2: [
      { p: "من زمان ما شفتك", m: "long time no see", role: "greet", line: "يا هلا، من زمان ما شفتك!" },
      { p: "فجأة", m: "all of a sudden", role: "flow", line: "كنا نتمشى وفجأة نزل مطر قوي." },
      { p: "في النهاية", m: "in the end", role: "flow", line: "في النهاية لحقنا على آخر قطار." },
      { p: "معقولة؟", m: "are you serious?", role: "react", line: "معقولة؟ صادفته هناك بالصدفة؟" },
      { p: "واحد ثاني لو سمحت", m: "one more please", role: "order", line: "الشاي هذا روعة، جيب واحد ثاني لو سمحت." },
      { p: "ما في مشكلة", m: "no problem at all", role: "polite", line: "ما في مشكلة، أنا توي واصل أصلاً." },
      { p: "نتكلم بعدين", m: "talk to you later", role: "bye", line: "لازم أمشي الحين، نتكلم بعدين." }
    ],
    3: [
      { p: "عندك دقيقة؟", m: "got a quick minute?", role: "greet", line: "هلا، عندك دقيقة نرتب لطلعة الويكند؟" },
      { p: "بصراحة", m: "to be honest", role: "flow", line: "بصراحة، أفضل مكان هادي نقدر نسولف فيه." },
      { p: "برأيي", m: "in my opinion", role: "flow", line: "برأيي، نمشي على رجلنا أسرع من الزحمة." },
      { p: "يا سلام", m: "how wonderful is that", role: "react", line: "يا سلام، هذي الفكرة بالضبط اللي كنت أفكر فيها." },
      { p: "خلنا نطلب شي", m: "let us order something", role: "order", line: "إذا جوعان، خلنا نطلب شي خفيف نتشاركه." },
      { p: "الله يعطيك العافية", m: "I really appreciate it", role: "polite", line: "الله يعطيك العافية على وقفتك معي اليوم." },
      { p: "طمني لما توصل", m: "text me when home", role: "bye", line: "درب السلامة، طمني لما توصل البيت." }
    ]
  },

  // ════════════════════════════════════════════════════════════════════════
  // 18. HINDI (hi-IN) — Authentic Devanagari script ONLY, NO Latin
  // ════════════════════════════════════════════════════════════════════════
  "hi-IN": {
    0: [
      { p: "नमस्ते", m: "hello there", role: "greet", line: "नमस्ते, आपसे मिलकर अच्छा लगा।" },
      { p: "सुप्रभात", m: "good morning", role: "greet", line: "सुप्रभात, आज मौसम बहुत सुहावना है।" },
      { p: "एक कॉफी दीजिए", m: "one coffee please", role: "order", line: "भैया, एक कॉफी दीजिए।" },
      { p: "बिल दीजिए", m: "the bill please", role: "order", line: "सुनिए, कृपया हमारा बिल दीजिए।" },
      { p: "बहुत धन्यवाद", m: "thank you very much", role: "polite", line: "आपकी मदद के लिए बहुत धन्यवाद।" },
      { p: "ठीक है", m: "okay, sounds good", role: "react", line: "ठीक है, हम कोने पर मिलते हैं।" },
      { p: "बिल्कुल", m: "yes, of course", role: "react", line: "बिल्कुल, आप आराम से बैठिए।" },
      { p: "फिर मिलते हैं", m: "see you soon", role: "bye", line: "अपना ध्यान रखना, फिर मिलते हैं।" }
    ],
    1: [
      { p: "कैसे हैं आप?", m: "how are you doing?", role: "greet", line: "अरे, कैसे हैं आप आजकल?" },
      { p: "एक यह दीजिए", m: "one of these please", role: "order", line: "यह ताज़ा लग रहा है, एक यह दीजिए।" },
      { p: "माफ़ कीजिए", m: "excuse me please", role: "polite", line: "माफ़ कीजिए, क्या मेट्रो स्टेशन इधर है?" },
      { p: "बहुत बढ़िया", m: "that sounds great", role: "react", line: "बहुत बढ़िया, शाम को वहीं चलेंगे।" },
      { p: "थोड़ी देर", m: "a little while", role: "flow", line: "आओ पार्क में थोड़ी देर बैठते हैं।" },
      { p: "वैसे", m: "by the way", role: "flow", line: "वैसे, क्या तुमने उस नई दुकान की चाय पी?" },
      { p: "कल मिलते हैं", m: "see you tomorrow", role: "bye", line: "अच्छे से आराम करना, कल मिलते हैं।" }
    ],
    2: [
      { p: "बहुत दिन बाद", m: "long time no see", role: "greet", line: "अरे वाह, बहुत दिन बाद दिखे हो!" },
      { p: "अचानक", m: "all of a sudden", role: "flow", line: "धूप खिली थी और अचानक तेज़ बारिश आ गई।" },
      { p: "आख़िरकार", m: "in the end", role: "flow", line: "आख़िरकार हम समय पर आखिरी ट्रेन पकड़ पाए।" },
      { p: "सच में?", m: "are you serious?", role: "react", line: "सच में? तुम उनसे वहीं अचानक मिल गए?" },
      { p: "एक और दीजिए", m: "one more please", role: "order", line: "यह चाय लाजवाब थी, एक और दीजिए।" },
      { p: "कोई बात नहीं", m: "no problem at all", role: "polite", line: "कोई बात नहीं, मैं भी अभी पहुँचा हूँ।" },
      { p: "बाद में बात करते हैं", m: "talk to you later", role: "bye", line: "मुझे अभी निकलना है, बाद में बात करते हैं।" }
    ],
    3: [
      { p: "एक मिनट है?", m: "got a quick minute?", role: "greet", line: "सुनो, क्या तुम्हारे पास एक मिनट है?" },
      { p: "सच कहूँ तो", m: "to be honest", role: "flow", line: "सच कहूँ तो मुझे शांत जगह ज़्यादा पसंद है।" },
      { p: "मेरे हिसाब से", m: "in my opinion", role: "flow", line: "मेरे हिसाब से पैदल चलना ज़्यादा तेज़ रहेगा।" },
      { p: "पक्का", m: "deal, for sure", role: "react", line: "पक्का, शनिवार को शाम छह बजे मिलते हैं।" },
      { p: "कुछ मँगवाते हैं", m: "let us order something", role: "order", line: "भूख लगी है, सबके लिए कुछ मँगवाते हैं।" },
      { p: "दिल से शुक्रिया", m: "I really appreciate it", role: "polite", line: "आज मेरी मदद करने के लिए दिल से शुक्रिया।" },
      { p: "पहुँचकर बताना", m: "text me when home", role: "bye", line: "रात हो गई है, घर पहुँचकर बताना।" }
    ]
  }
};
