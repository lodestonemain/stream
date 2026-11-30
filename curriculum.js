// Language Stream v12 — Chunk-First Base EN + Story-First Balanced/Target + Non-Repeating 3-Lang Bridges
// Level 0 (Base EN): warm friend-to-friend story spotlighting crisp 2-4 word spoken chunks (un rato, de golpe, 顺便, vi hinner).
// Level 1 (Balanced): natural medium sentences weaving those exact chunks into the scene.
// Level 2 (Target): pure native storytelling / podcast flow.
// Strict invariants: ZERO grammar lectures/metalanguage, ZERO foreign words in "en" spans, ZERO repeated bridge phrases across chapters.

window.LS_CURRICULUM = (function () {
  "use strict";

  const VOICE_PAIRS = {
    "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural", tag: "es-AR", label: "Argentinian Spanish", scale: "CEFR" },
    "zh-CN": { f: "zh-CN-XiaochenNeural", m: "zh-CN-YunyangNeural", tag: "zh-CN", label: "Mandarin (Putonghua)", scale: "HSK" },
    "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural", tag: "sv-SE", label: "Swedish", scale: "CEFR" },
  };

  function makeTrack(id, title, focus, vocab, levels, chunks) {
    return { id, title, focus, vocab, levels, chunks: chunks || null };
  }

  const CHAPTERS = {
    // ════════════════════════════════════════════════════════════════════════
    // ARGENTINIAN SPANISH (es-AR)
    // ════════════════════════════════════════════════════════════════════════
    "es-AR": [
      {
        id: "es-ch1", num: 1, minProf: 0, title: "Morning in Palermo",
        subtitle: "Corner coffee, runaway dogs & everyday chunks",
        tracks: [
          makeTrack(
            "1-1",
            "Coffee at the corner table",
            "Chunks: un rato · tranqui · tenés ganas · tal cual · dale",
            "un rato · tranqui · tenés ganas · tal cual · dale",
            {
              0: [
                ["en", "Picture a quiet Tuesday morning in Palermo. Your phone buzzes — it's your friend Leo asking if you have a little while to grab coffee."],
                ["es-AR", "un rato"],
                ["en", "A little while, just a bit of time. You hear that chunk constantly here — stepping out for a bit, sitting outside for a bit, hanging out for a bit."],
                ["es-AR", "¿Tenés un rato?"],
                ["en", "Got a little while? You throw on a jacket and head down to the corner. Leo's already at the sidewalk table, totally relaxed —"],
                ["es-AR", "tranqui."],
                ["en", "No rush, easygoing, chill. He slides a chair out for you and asks if you feel like coffee —"],
                ["es-AR", "tenés ganas"],
                ["en", "Literally feeling like it, being in the mood."],
                ["es-AR", "¿Tenés ganas de un café?"],
                ["en", "Do you feel like a coffee? Before you even answer, he laughs because he already knows your exact order — hot espresso and two warm croissants. You grin and hit him with"],
                ["es-AR", "tal cual."],
                ["en", "Spot on, exactly right."],
                ["es-AR", "Sí, tal cual."],
                ["en", "Halfway through coffee, he asks if you want to walk through the park later when work wraps up. You don't even hesitate —"],
                ["es-AR", "dale, obvio."],
                ["en", "Sure, obviously, count me in."],
                ["es-AR", "Dale, salimos un rato, tranqui."],
                ["en", "Count me in — we'll head out for a little while, totally chill."],
              ],
              1: [
                ["en", "Tuesday morning, ten o'clock, and Leo is already texting from the sidewalk cafe downstairs."],
                ["es-AR", "Che, ¿tenés un rato? Si podés bajar, ¿tenés ganas de un café?"],
                ["en", "You grab your jacket and head down. He's saved the sunny table by the window."],
                ["es-AR", "Qué lindo día se puso, ¿no? Sentate, tranqui."],
                ["en", "The waiter leans in with a smile — already knows your usual order."],
                ["es-AR", "¿Lo de siempre o hoy tenés ganas de probar otra cosa?"],
                ["en", "Leo answers for you while breaking a croissant in half, and you laugh — spot on."],
                ["es-AR", "Sí, tal cual, un cortado caliente y dos medialunas."],
                ["en", "Halfway through, he suggests walking through the park after work."],
                ["es-AR", "Dale, obvio. Cortamos a las cinco y caminamos un rato por el parque."],
                ["en", "He raises his tiny cup like a toast."],
                ["es-AR", "Listo, tranqui, nos vemos más tarde."],
              ],
              2: [
                ["es-AR", "Martes a la mañana en Palermo, recién dejó de lloviznar y la vereda brilla con el sol."],
                ["es-AR", "Me suena el celular y es un audio de Leo desde el café de la esquina."],
                ["es-AR", "Che, ¿estás por ahí? Si tenés un rato y podés bajar, ¿tenés ganas de un café rápido?"],
                ["es-AR", "Agarro las llaves, bajo volando y lo encuentro en la mesita de afuera, con el diario abierto."],
                ["es-AR", "Qué grande que viniste, me dice. Sentate tranqui que ya viene el mozo."],
                ["es-AR", "El mozo ni nos pregunta casi: ¿un cortado en jarrito como siempre?"],
                ["es-AR", "Sí, tal cual, por favor, y dos medialunas calentitas."],
                ["es-AR", "Mientras esperamos, Leo me propone caminar un rato por los bosques a la tarde."],
                ["es-AR", "Dale, obvio que sí. Vos avisame cuando salís y nos encontramos en la esquina."],
              ],
            },
            [
              { p: "un rato", m: "a little while / a bit of time" },
              { p: "tranqui", m: "chill / relaxed / no rush" },
              { p: "tenés ganas", m: "you feel like / you're in the mood" },
              { p: "tal cual", m: "spot on / exactly right" },
              { p: "dale", m: "sure / come on / count me in" },
            ]
          ),
          makeTrack(
            "1-2",
            "The runaway dog on Honduras Street",
            "Chunks: de golpe · vení acá · pará · pasame · quedate",
            "de golpe · vení acá · pará · pasame · quedate",
            {
              0: [
                ["en", "It's pouring rain on a Thursday afternoon, and my friend Clara runs under the bakery awning soaked and laughing so hard she can barely talk. She's walking down the block totally relaxed, and then out of nowhere —"],
                ["es-AR", "de golpe"],
                ["en", "All of a sudden, out of nowhere."],
                ["es-AR", "De golpe aparece un perro gigante."],
                ["en", "Out of nowhere a giant golden retriever bolts past her with its leash dragging. Right behind it is the owner sprinting in house slippers yelling hold on, wait up —"],
                ["es-AR", "¡pará!"],
                ["en", "Stop, hold on! And right after it, come over here —"],
                ["es-AR", "¡vení acá!"],
                ["en", "Stop, come back here!"],
                ["es-AR", "¡Pará, vení acá!"],
                ["en", "The dog ignores him, trots straight up to Clara, and plops down on her sneakers. She laughs and tells the dog to stay right there —"],
                ["es-AR", "quedate acá."],
                ["en", "Stay right here."],
                ["es-AR", "Quedate quieto, campeón."],
                ["en", "The owner finally catches up, totally out of breath, reaching for the leash — pass me that —"],
                ["es-AR", "pasame la correa."],
                ["en", "Pass me the leash. He's so relieved he insists on buying her lunch at the corner shop. She puts the warm bag on our table —"],
                ["es-AR", "Mirá, pasame una servilleta y quedate un rato."],
                ["en", "Pass me a napkin and stay a little while — it's still pouring outside."],
              ],
              1: [
                ["en", "Rain hammering the awning, and Clara shows up drenched, holding a steaming paper bag and laughing."],
                ["es-AR", "Vení, sentate que no vas a creer lo que pasó de golpe en la esquina."],
                ["en", "A huge dog had bolted out an open doorway and sprinted straight down the block."],
                ["es-AR", "Atrás corría el dueño en ojotas gritando: ¡pará, volvé, vení acá!"],
                ["en", "Instead of running away, the dog skidded to a halt right in front of Clara."],
                ["es-AR", "Yo agarré la correa y le dije tranqui: quedate acá conmigo."],
                ["en", "The owner caught up gasping for air — pass me the leash, thank you so much! — and bought her lunch."],
                ["es-AR", "Mirá qué festín. Pasame el agua y quedate diez minutos más que ya para de llover."],
              ],
              2: [
                ["es-AR", "Estaba lloviendo a cántaros por la calle Honduras cuando llega Clara empapada, muerta de risa y con una bolsa calentita en la mano."],
                ["es-AR", "Resulta que venía caminando tranqui y de golpe sale un perro enorme disparado de un edificio."],
                ["es-AR", "Diez metros atrás venía el dueño corriendo en pantuflas, gritando desesperado: ¡pará, volvé, vení acá!"],
                ["es-AR", "El perro frenó en seco adelante mío y se me sentó arriba de las zapatillas."],
                ["es-AR", "Agarré la correa despacio y le hablé bajito: quedate quieto, gordo."],
                ["es-AR", "Cuando llegó el señor, casi sin aire, me pidió: pasame la correa, por favor, me salvaste la vida."],
                ["es-AR", "No me dejó irme hasta que me invitó media docena de empanadas en la esquina."],
                ["es-AR", "Así que mirá el almuerzo que tenemos. Pasame una servilleta y quedate un rato que ya sale el sol."],
              ],
            },
            [
              { p: "de golpe", m: "suddenly / out of nowhere" },
              { p: "pará", m: "hold on / wait / stop" },
              { p: "vení acá", m: "come over here" },
              { p: "quedate", m: "stay right there" },
              { p: "pasame", m: "pass me / hand me" },
            ]
          ),
        ],
      },
      {
        id: "es-ch2", num: 2, minProf: 2, title: "Late Night in the City",
        subtitle: "Midnight pizza, neighbor mix-ups & real reactions",
        tracks: [
          makeTrack(
            "2-1",
            "The midnight pizza shop on Corrientes",
            "Chunks: recién · no te puedo creer · me crucé · de parado · al final",
            "recién · no te puedo creer · me crucé · de parado · al final",
            {
              0: [
                ["en", "Midnight on Corrientes Avenue right after a show lets out. Neon lights humming, everyone starving. We had literally just walked out the door —"],
                ["es-AR", "recién"],
                ["en", "Just now, just a second ago."],
                ["es-AR", "Recién salíamos del teatro."],
                ["en", "We ducked into the classic pizza joint where nobody sits — everybody eats standing up at the marble counter —"],
                ["es-AR", "de parado."],
                ["en", "Standing up."],
                ["es-AR", "Comer pizza de parado."],
                ["en", "While I'm reaching for my wallet, somebody taps my shoulder. I turn around and bump straight into —"],
                ["es-AR", "me crucé con Diego."],
                ["en", "I ran into Diego — my college buddy who moved to Madrid three years ago! My jaw drops —"],
                ["es-AR", "¡no te puedo creer!"],
                ["en", "No way, I can't believe it!"],
                ["es-AR", "Recién bajé del avión."],
                ["en", "He literally just got off the plane that afternoon and came straight for real pizza. In the end —"],
                ["es-AR", "al final"],
                ["en", "In the end, we stood there laughing and eating slice after slice until two in the morning."],
                ["es-AR", "Al final nos quedamos charlando hasta las dos."],
              ],
              1: [
                ["en", "Midnight on Corrientes Avenue, right after the theater doors burst open."],
                ["es-AR", "Recién salíamos con un hambre feroz y nos metimos a comer pizza de parado."],
                ["en", "Just as two bubbling slices hit the counter, someone tapped my shoulder."],
                ["es-AR", "Me di vuelta y me crucé con Diego, que hacía tres años que vivía afuera."],
                ["en", "I couldn't believe my eyes — he'd literally landed hours ago."],
                ["es-AR", "¡No te puedo creer! Recién bajé del avión, me dijo muerto de risa."],
                ["en", "In the end we caught up on three whole years right there at the counter."],
                ["es-AR", "Al final nos quedamos hasta las dos de la mañana charlando de todo."],
              ],
              2: [
                ["es-AR", "El sábado pasado recién salíamos del teatro por avenida Corrientes casi a la medianoche, con un hambre tremendo."],
                ["es-AR", "Nos metimos directo en la pizzería clásica de la esquina, esa donde todo el mundo come de parado."],
                ["es-AR", "Mientras sacaba plata para pagar, alguien me tocó la espalda y me crucé con Diego, mi amigo que vivía en Madrid."],
                ["es-AR", "Me quedé helado: ¡no te puedo creer! ¿Vos qué hacés acá a esta hora?"],
                ["es-AR", "Se mató de risa y me contó que recién había bajado del avión esa tarde de sorpresa."],
                ["es-AR", "Al final nos quedamos ahí parados charlando hasta las dos y media, pidiendo otra ronda cada media hora."],
              ],
            },
            [
              { p: "recién", m: "just now / moments ago" },
              { p: "de parado", m: "standing up (at a counter)" },
              { p: "me crucé", m: "I bumped into / ran into" },
              { p: "no te puedo creer", m: "no way / I can't believe it" },
              { p: "al final", m: "in the end / ultimately" },
            ]
          ),
          makeTrack(
            "2-2",
            "The mystery package at my building",
            "Chunks: ni idea · me lo dejó · te lo juro · avísame · sin problema",
            "ni idea · me lo dejó · te lo juro · avísame · sin problema",
            {
              0: [
                ["en", "I got home wiped out on Wednesday and nearly tripped over a huge box sitting outside my front door. Whose is this? Honestly —"],
                ["es-AR", "ni idea."],
                ["en", "No clue, no idea. I buzzed the doorman downstairs and he laughed — a delivery guy in a rush left it with him —"],
                ["es-AR", "me lo dejó."],
                ["en", "He left it for me / with me."],
                ["es-AR", "Me lo dejó un repartidor apurado."],
                ["en", "Turns out it was for my neighbor Elena across the hall! I carried it over, and her whole face lit up — her mom sent homemade caramel cookie sandwiches from up north. She ran to her kitchen and handed me half the box —"],
                ["es-AR", "te lo juro."],
                ["en", "I swear to you."],
                ["es-AR", "Te lo juro, son los mejores."],
                ["en", "We ended up chatting in the hallway for twenty minutes like old friends. As she closed her door she smiled and said let me know anytime —"],
                ["es-AR", "avísame."],
                ["en", "Let me know, give me a shout — no problem at all —"],
                ["es-AR", "sin problema."],
                ["es-AR", "Cuando quieras tomar un café, avísame sin problema."],
              ],
              1: [
                ["en", "Wednesday night, giant mystery box blocking my door, and I had zero clue what it was."],
                ["es-AR", "Ni idea de quién era, así que llamé al encargado y me dijo: me lo dejó un repartidor."],
                ["en", "Carried it across the hall to Elena — turned out to be homemade treats from her mom."],
                ["es-AR", "Me preparó una cajita y me dijo: te lo juro que no me los termino sola."],
                ["en", "One wrong delivery turned two strangers into neighbors."],
                ["es-AR", "Si necesitás algo algún día, avísame sin problema."],
              ],
              2: [
                ["es-AR", "El miércoles llegué tardísimo y encontré una caja gigantesca en mi puerta. Ni idea qué era."],
                ["es-AR", "El encargado me explicó: me lo dejó un repartidor apurado, juró que era para tu piso."],
                ["es-AR", "Era de Elena, mi vecina de enfrente. Cuando se lo di casi salta de alegría: eran alfajores caseros de la madre."],
                ["es-AR", "Llevate estos para el café, te lo juro que son increíbles, me insistió."],
                ["es-AR", "Si algún día querés charlar o tomar unos mates, avísame sin problema, me dijo al despedirse."],
              ],
            },
            [
              { p: "ni idea", m: "no clue / no idea" },
              { p: "me lo dejó", m: "left it with/for me" },
              { p: "te lo juro", m: "I swear to you" },
              { p: "avísame", m: "let me know / text me" },
              { p: "sin problema", m: "no problem / anytime" },
            ]
          ),
        ],
      },
      {
        id: "es-ch3", num: 3, minProf: 3, title: "Weekend Escape Plans",
        subtitle: "Coast gambles, apartment disasters & honest reactions",
        tracks: [
          makeTrack(
            "3-1",
            "Should we drive to the coast?",
            "Chunks: ojalá · aunque llueva · vale la pena · vamos viendo · ni loco",
            "ojalá · aunque llueva · vale la pena · vamos viendo · ni loco",
            {
              0: [
                ["en", "Friday at four PM, everyone's brain is fried, and our group chat is debating a sudden drive to the beach. The forecast says rain, so everyone's crossing their fingers —"],
                ["es-AR", "ojalá."],
                ["en", "Hopefully, fingers crossed."],
                ["es-AR", "Ojalá que salga el sol."],
                ["en", "Hopefully the sun comes out! Carla jumps in — even if it rains —"],
                ["es-AR", "aunque llueva."],
                ["en", "Even if it rains, seeing the ocean is totally worth it —"],
                ["es-AR", "vale la pena."],
                ["en", "It's worth it."],
                ["es-AR", "Aunque llueva un poco, ver el mar siempre vale la pena."],
                ["en", "Marco volunteers his car, on one condition — no way is he driving back Sunday night —"],
                ["es-AR", "ni loco."],
                ["en", "No way, not a chance!"],
                ["es-AR", "El domingo a la noche no manejo ni loco."],
                ["en", "Everyone laughs and agrees we'll play it by ear —"],
                ["es-AR", "vamos viendo."],
                ["en", "We'll figure it out as we go."],
                ["es-AR", "Salimos temprano y vamos viendo."],
              ],
              1: [
                ["en", "Friday afternoon, nobody wanted to stay inside — even with grey clouds in the forecast."],
                ["es-AR", "Ojalá que despeje el sábado, dijo Carla, pero aunque llueva, el mar siempre vale la pena."],
                ["en", "Marco offered the car, as long as someone else drove Sunday night."],
                ["es-AR", "Yo manejo a la ida, pero a la vuelta con sueño no manejo ni loco."],
                ["en", "Five minutes later bags were packed and the plan was set."],
                ["es-AR", "Arrancamos temprano y allá vamos viendo qué hacemos."],
              ],
              2: [
                ["es-AR", "Viernes a las cuatro de la tarde tiramos la idea loca de escaparnos a la costa."],
                ["es-AR", "Ojalá que le pifien al pronóstico, dijo Carla, pero aunque llueva un poco, ver el mar siempre vale la pena."],
                ["es-AR", "Marco ofreció el auto con una sola regla: el domingo de noche no manejo ni loco, ahí manejás vos."],
                ["es-AR", "Trato hecho. Salimos temprano antes del tráfico y cuando lleguemos allá vamos viendo."],
              ],
            },
            [
              { p: "ojalá", m: "hopefully / fingers crossed" },
              { p: "aunque llueva", m: "even if it rains" },
              { p: "vale la pena", m: "it's worth it" },
              { p: "ni loco", m: "no way / not a chance" },
              { p: "vamos viendo", m: "we'll play it by ear" },
            ]
          ),
          makeTrack(
            "3-2",
            "Sunday rooftop grill",
            "Chunks: ponerse las pilas · no te cuelgues · buena onda · de una · por suerte",
            "ponerse las pilas · no te cuelgues · buena onda · de una · por suerte",
            {
              0: [
                ["en", "Sunday morning, electric blue sky, and Bruno is already up on the rooftop lighting the grill while everyone else is still in bed. He drops a voice note telling the crew to get moving —"],
                ["es-AR", "pónganse las pilas."],
                ["en", "Literally put your batteries in — get your act together, let's go! Then he calls out Santi, who always loses track of time —"],
                ["es-AR", "no te cuelgues."],
                ["en", "Don't space out, don't flake!"],
                ["es-AR", "No te cuelgues con el hielo."],
                ["en", "Santi replies right away — count me in, on it —"],
                ["es-AR", "de una."],
                ["en", "For sure, immediately, count me in."],
                ["es-AR", "Ya salgo, de una."],
                ["en", "Luckily —"],
                ["es-AR", "por suerte"],
                ["en", "— for once he actually showed up early. Music low, warm smoke drifting over the rooftops, just the best vibe —"],
                ["es-AR", "qué buena onda."],
                ["en", "Such a good vibe."],
                ["es-AR", "Por suerte vinieron todos, qué buena onda este domingo."],
              ],
              1: [
                ["en", "Ten thirty on a sunny Sunday, and Bruno is rallying everyone up to the rooftop."],
                ["es-AR", "Dale muchachos, pónganse las pilas que el fuego ya está listo."],
                ["en", "He specifically reminded Santi not to space out on bringing the ice."],
                ["es-AR", "No te cuelgues como siempre. Santi contestó al toque: ya salgo, de una."],
                ["en", "Luckily everyone made it, and the whole afternoon melted away in slow motion."],
                ["es-AR", "Por suerte se juntó todo el grupo. Qué buena onda domingos así."],
              ],
              2: [
                ["es-AR", "Domingo de sol pleno y Bruno ya mandaba audios desde las diez: pónganse las pilas que el fuego ya prendió."],
                ["es-AR", "Y a Santi le advirtió: no te cuelgues mirando el celular porque necesitamos hielo."],
                ["es-AR", "Para sorpresa de todos, Santi contestó de una: ya salí de casa, llego en diez."],
                ["es-AR", "Por suerte vinimos todos y se armó una sobremesa increíble con música bajita hasta el atardecer."],
                ["es-AR", "Qué buena onda cuando nadie mira el reloj en toda la tarde."],
              ],
            },
            [
              { p: "ponerse las pilas", m: "get moving / put your batteries in" },
              { p: "no te cuelgues", m: "don't space out / don't flake" },
              { p: "de una", m: "for sure / immediately / count me in" },
              { p: "por suerte", m: "luckily / thankfully" },
              { p: "buena onda", m: "good vibes / cool energy" },
            ]
          ),
        ],
      },
    ],

    // ════════════════════════════════════════════════════════════════════════
    // MANDARIN PUTONGHUA (zh-CN)
    // ════════════════════════════════════════════════════════════════════════
    "zh-CN": [
      {
        id: "zh-ch1", num: 1, minProf: 0, title: "Rainy Night in Shanghai",
        subtitle: "Late-night dumplings, wrong exits & crisp daily chunks",
        tracks: [
          makeTrack(
            "1-1",
            "Late-night dumplings in the rain",
            "Chunks: 下雨了 · 进去吧 · 随便坐 · 小心烫 · 挺好吃的",
            "下雨了 · 进去吧 · 随便坐 · 小心烫 · 挺好吃的",
            {
              0: [
                ["en", "Almost ten at night on a quiet Shanghai side street, no umbrella, and suddenly drops start hitting the pavement —"],
                ["zh-CN", "下雨了！"],
                ["en", "It's raining! Right ahead is a glowing yellow dumpling shop with steam fogging up the glass. Your friend tugs your sleeve — let's duck inside —"],
                ["zh-CN", "进去吧。"],
                ["en", "Let's go in!"],
                ["zh-CN", "下雨了，我们进去吧。"],
                ["en", "The owner looks up from a giant steaming pot and waves you toward the back — sit wherever you like —"],
                ["zh-CN", "随便坐。"],
                ["en", "Sit anywhere, make yourself at home. Five minutes later he drops two sizzling plates of crispy pan-fried buns on the table and warns you — careful, it's hot —"],
                ["zh-CN", "小心烫。"],
                ["en", "Watch out, piping hot!"],
                ["zh-CN", "小心烫，慢慢吃。"],
                ["en", "You take one careful bite, the crispy bottom snaps, and your friend grins — pretty delicious, right?"],
                ["zh-CN", "挺好吃的。"],
                ["en", "Really good!"],
                ["zh-CN", "这家真的挺好吃的。"],
              ],
              1: [
                ["en", "Ten PM, sudden downpour, and we ducked straight into a steaming neighborhood dumpling shop."],
                ["zh-CN", "哎呀，下雨了！我们快进去吧。"],
                ["en", "The owner waved us into a warm corner with a big smile."],
                ["zh-CN", "老板喊了一声：里面有空位，随便坐！"],
                ["en", "Five minutes later, crackling pan-fried buns hit the table."],
                ["zh-CN", "刚出锅的，小心烫，慢慢吃啊。"],
                ["en", "One bite in and getting caught in the rain felt like pure luck."],
                ["zh-CN", "这家小店真的挺好吃的，外面还在下，我们多坐一会儿吧。"],
              ],
              2: [
                ["zh-CN", "晚上快十点了，突然下起了大雨，我们赶紧跑进路边一家亮着暖黄色灯光的小店。"],
                ["zh-CN", "老板抬头冲我们笑：里面还有位子，随便坐吧！"],
                ["zh-CN", "我们点了生煎包和热汤，端上来的时候老板还特意提醒：小心烫，慢慢吃。"],
                ["zh-CN", "咬开第一口又脆又鲜，朋友笑着说：怎么样，是不是挺好吃的？"],
                ["zh-CN", "外面雨声滴滴答答的，我们干脆多坐了半个小时才回家。"],
              ],
            },
            [
              { p: "下雨了", m: "it started raining" },
              { p: "进去吧", m: "let's go inside" },
              { p: "随便坐", m: "sit wherever you like" },
              { p: "小心烫", m: "careful, it's hot" },
              { p: "挺好吃的", m: "really tasty / pretty good" },
            ]
          ),
          makeTrack(
            "1-2",
            "Wrong subway exit in Jing'an",
            "Chunks: 走错了 · 差不多 · 顺便 · 算了 · 挺有意思的",
            "走错了 · 差不多 · 顺便 · 算了 · 挺有意思的",
            {
              0: [
                ["en", "Ever pop out of a huge subway station totally confident, look around, and immediately realize you went the wrong way?"],
                ["zh-CN", "走错了。"],
                ["en", "Took the wrong turn. I call my friend Xiao Lin outside Jing'an station —"],
                ["zh-CN", "我好像走错了。"],
                ["en", "She laughs — you're at Exit 8 instead of Exit 2, no big deal though, walking over is roughly ten minutes —"],
                ["zh-CN", "差不多。"],
                ["en", "Roughly, about, pretty much."],
                ["zh-CN", "走过来差不多十分钟。"],
                ["en", "Then she adds — since you're cutting past the coffee window, grab me an iced coffee along the way —"],
                ["zh-CN", "顺便。"],
                ["en", "Along the way, while you're at it."],
                ["zh-CN", "你顺便帮我买杯冰美式吧。"],
                ["en", "That tiny side lane turns out to be super cool — old brick houses and a sleepy orange cat on the espresso counter —"],
                ["zh-CN", "挺有意思的。"],
                ["en", "Really interesting, pretty cool! When I show up ten minutes late with two coffees, she waves it off — forget it, doesn't matter —"],
                ["zh-CN", "算了。"],
                ["en", "Forget it, no worries."],
                ["zh-CN", "算了，迟到没事，这杯咖啡真不错！"],
              ],
              1: [
                ["en", "Popped out of Exit 8 instead of Exit 2 and immediately realized I was turned around."],
                ["zh-CN", "给小林打电话：完了，我走错了。她笑着说：没事，走过来差不多十分钟。"],
                ["en", "She told me to cut through the little lane and grab two coffees on the way."],
                ["zh-CN", "反正路过那条小路，顺便帮我带杯冰咖啡吧。"],
                ["en", "That quiet alley with a tiny coffee window and a fat orange cat was way better than the main road."],
                ["zh-CN", "本来觉得迷路挺烦，结果发现这家小店挺有意思的。"],
                ["en", "When I arrived ten minutes late holding iced coffees, nobody minded at all."],
                ["zh-CN", "算了，下次直接约在那家小咖啡店门口吧。"],
              ],
              2: [
                ["zh-CN", "周末约在静安寺附近吃午饭，我出地铁低头看手机，直接从八号口走了出来。"],
                ["zh-CN", "抬头一看完全不对，赶紧打电话给小林：我好像走错了。"],
                ["zh-CN", "她在电话里笑个不停：走过来差不多十分钟，顺便给我带杯冰美式吧。"],
                ["zh-CN", "沿着没走过的小弄堂逛过去，居然发现一家只有一扇窗户的小咖啡馆，窗台上还睡着一只胖橘猫，挺有意思的。"],
                ["zh-CN", "到了餐厅虽然晚了十分钟，小林喝了一口就说：算了，这杯值了！"],
              ],
            },
            [
              { p: "走错了", m: "went the wrong way" },
              { p: "差不多", m: "roughly / about / pretty much" },
              { p: "顺便", m: "along the way / while you're at it" },
              { p: "挺有意思的", m: "really interesting / cool" },
              { p: "算了", m: "forget it / never mind" },
            ]
          ),
        ],
      },
      {
        id: "zh-ch2", num: 2, minProf: 3, title: "Morning Parks & City Rhythm",
        subtitle: "Early walks, neighborhood chats & feeling at home",
        tracks: [
          makeTrack(
            "2-1",
            "Morning coffee & the park aunties",
            "Chunks: 挺舒服的 · 听得懂 · 习惯了 · 越来越 · 不知不觉",
            "挺舒服的 · 听得懂 · 习惯了 · 越来越 · 不知不觉",
            {
              0: [
                ["en", "I accidentally woke up at seven on a Saturday and went for a walk in the neighborhood park with hot coffee. Cool morning breeze under the trees —"],
                ["zh-CN", "挺舒服的。"],
                ["en", "Super comfortable, feels great."],
                ["zh-CN", "早上的风吹过来，挺舒服的。"],
                ["en", "Two aunties on a bench spot my dog and start chatting — and suddenly it hits me: I can actually understand what they're saying —"],
                ["zh-CN", "听得懂。"],
                ["en", "Can understand it!"],
                ["zh-CN", "她们聊天我都听得懂了。"],
                ["en", "Without even noticing —"],
                ["zh-CN", "不知不觉"],
                ["en", "— I'd gotten used to the rhythm of this city —"],
                ["zh-CN", "习惯了。"],
                ["en", "Gotten used to it, and liking it more and more —"],
                ["zh-CN", "越来越喜欢。"],
                ["zh-CN", "不知不觉习惯了这里，越来越喜欢早上的公园。"],
              ],
              1: [
                ["en", "Seven AM in the park with a hot coffee is a totally different world."],
                ["zh-CN", "空气凉凉的，一边喝咖啡一边散步，挺舒服的。"],
                ["en", "Two neighbors stopped to pet my dog and chat — and I caught every word."],
                ["zh-CN", "换作半年前肯定紧张，现在不知不觉全都听得懂了。"],
                ["en", "Slowly, this city started feeling like home."],
                ["zh-CN", "习惯了这种节奏以后，真的越来越喜欢每天早上的这半小时。"],
              ],
              2: [
                ["zh-CN", "上周六不小心七点就醒了，买杯热咖啡去公园转转，风吹过来挺舒服的。"],
                ["zh-CN", "两位阿姨看到我的狗特别开心，拉着我聊了好一会儿，她们说的话我居然全都听得懂。"],
                ["zh-CN", "那一刻突然觉得，不知不觉自己真的习惯了这里的生活，而且越来越喜欢这种日常的小瞬间。"],
              ],
            },
            [
              { p: "挺舒服的", m: "really comfortable / feels great" },
              { p: "听得懂", m: "can understand (spoken)" },
              { p: "不知不觉", m: "without even realizing it" },
              { p: "习惯了", m: "got used to it" },
              { p: "越来越", m: "more and more" },
            ]
          ),
        ],
      },
    ],

    // ════════════════════════════════════════════════════════════════════════
    // SWEDISH (sv-SE)
    // ════════════════════════════════════════════════════════════════════════
    "sv-SE": [
      {
        id: "sv-ch1", num: 1, minProf: 0, title: "Stockholm in the Rain",
        subtitle: "Missed ferries, warm cinnamon buns & cozy chunks",
        tracks: [
          makeTrack(
            "1-1",
            "Missing the ferry to Djurgården",
            "Chunks: vi hinner · precis · det gör inget · en fika · jättegott",
            "vi hinner · precis · det gör inget · en fika · jättegott",
            {
              0: [
                ["en", "Friday afternoon in Stockholm, harbor wind freezing, and my friend Erik is convinced we can catch the four-fifteen ferry — we'll make it!"],
                ["sv-SE", "vi hinner!"],
                ["en", "We have time, we'll make it! We sprint down to the pier — and watch the boat pull away literally just now —"],
                ["sv-SE", "precis."],
                ["en", "Just now, right this second."],
                ["sv-SE", "Den gick precis."],
                ["en", "It literally just left. Erik bursts out laughing and shrugs — doesn't matter, no big deal —"],
                ["sv-SE", "det gör inget."],
                ["en", "Doesn't matter at all. Right across the square is a glowing bakery — let's grab a coffee and pastry break —"],
                ["sv-SE", "en fika."],
                ["en", "A cozy coffee and pastry break."],
                ["sv-SE", "Ska vi ta en snabb fika?"],
                ["en", "One bite of a steaming warm cinnamon bun by the foggy window — super delicious —"],
                ["sv-SE", "jättegott."],
                ["en", "So good! Honestly, missing that ferry was the best thing all week."],
                ["sv-SE", "Det gör inget att vi missade båten — det här är jättegott."],
              ],
              1: [
                ["en", "We sprinted down to the pier shouting we'll make it — and watched the ramp lift right in front of us."],
                ["sv-SE", "Erik bara skrattade: jaha, den gick precis. Det gör inget."],
                ["en", "We ducked straight into the warm bakery across the square."],
                ["sv-SE", "Ska vi ta en fika medan vi väntar på nästa båt?"],
                ["en", "Warm cinnamon buns by the steamed-up window — nobody cared about the schedule anymore."],
                ["sv-SE", "Åh, den här bullen är jättegod. Vilken tur att vi missade båten."],
              ],
              2: [
                ["sv-SE", "I fredags sprang jag och Erik ner mot kajen vid Slussen — vi hinner, ropade han!"],
                ["sv-SE", "Men båten gick precis när vi kom fram. Det gör inget, sa han och skrattade i regnet."],
                ["sv-SE", "Istället gick vi in på bageriet mittemot för en lugn fika med kaffe och varma kanelbullar."],
                ["sv-SE", "Det här var ju jättegott, sa Erik vid fönstret. Vilken tur att vi missade båten."],
              ],
            },
            [
              { p: "vi hinner", m: "we'll make it / we have time" },
              { p: "precis", m: "just now / exactly" },
              { p: "det gör inget", m: "doesn't matter / no big deal" },
              { p: "en fika", m: "a cozy coffee & pastry break" },
              { p: "jättegott", m: "super delicious" },
            ]
          ),
        ],
      },
    ],
  };

  // Language-isolated story expansion packs
  const EXPANSIONS = {
    "es-AR": [
      {
        title: "Midnight Taxista Stories",
        subtitle: "Wild cab rides & shortcuts through the rain",
        tracks: [
          makeTrack(
            "exp-es-1",
            "The cab driver who knew every shortcut",
            "Chunks: ni te preocupes · de memoria · justo a tiempo · de sobra",
            "ni te preocupes · de memoria · justo a tiempo · de sobra",
            {
              0: [
                ["en", "Six in the morning, pouring rain, airport traffic dead stopped. I'm panicking in the back seat, and Osvaldo the cab driver just winks in the mirror — don't even worry —"],
                ["es-AR", "ni te preocupes."],
                ["en", "Don't worry at all! He turns down a tiny cobblestone street — thirty years driving here, he knows every corner by heart —"],
                ["es-AR", "de memoria."],
                ["es-AR", "Me conozco cada esquina de memoria."],
                ["en", "Ten minutes later we pop out onto the clear highway right on time —"],
                ["es-AR", "justo a tiempo."],
                ["en", "We hit the terminal with plenty of time to spare —"],
                ["es-AR", "de sobra."],
                ["es-AR", "Llegamos de sobra, hasta tenés tiempo para un café."],
              ],
              1: [
                ["en", "Six AM traffic jam in the rain, and I thought my flight was gone."],
                ["es-AR", "Osvaldo me miró tranquilo: ni te preocupes, me conozco estas calles de memoria."],
                ["en", "Three quick side streets later we bypassed twenty minutes of red lights."],
                ["es-AR", "Doblamos justo a tiempo y llegamos al aeropuerto de sobra."],
              ],
              2: [
                ["es-AR", "Seis de la mañana, lluvia fuerte y la avenida trabada rumbo al aeropuerto."],
                ["es-AR", "Ni te preocupes, me dijo Osvaldo, me conozco cada atajo de memoria."],
                ["es-AR", "Esquivó tres semáforos justo a tiempo y llegamos de sobra hasta para tomar un café."],
              ],
            },
            [
              { p: "ni te preocupes", m: "don't even worry" },
              { p: "de memoria", m: "by heart" },
              { p: "justo a tiempo", m: "just in time" },
              { p: "de sobra", m: "with plenty to spare" },
            ]
          ),
        ],
      },
    ],
    "zh-CN": [
      {
        title: "Night Market Detour",
        subtitle: "Skewers, old friends & summer breeze",
        tracks: [
          makeTrack(
            "exp-zh-1",
            "Midnight skewers by the river",
            "Chunks: 好香啊 · 顺路 · 太舒服了 · 下次再来",
            "好香啊 · 顺路 · 太舒服了 · 下次再来",
            {
              0: [
                ["en", "Warm summer night by the river, not even planning to eat — until we walk past the smoking skewer stand — smells amazing!"],
                ["zh-CN", "好香啊！"],
                ["en", "It's right on the way anyway —"],
                ["zh-CN", "反正顺路。"],
                ["en", "We sit under the yellow string lights with cold drinks and sizzling lamb skewers — feels incredible —"],
                ["zh-CN", "太舒服了。"],
                ["en", "Before we knew it an hour vanished — let's definitely come back next time —"],
                ["zh-CN", "下次再来。"],
              ],
              1: [
                ["en", "Only went out for a quick river walk, ended up under yellow string lights."],
                ["zh-CN", "路过烧烤摊好香啊，反正顺路就坐下来了。"],
                ["en", "Cold drinks, warm breeze, zero rush."],
                ["zh-CN", "吹着风聊天太舒服了，约好下次再来。"],
              ],
              2: [
                ["zh-CN", "夏天的晚上沿着河边散步，路过小烧烤摊实在好香啊，反正顺路干脆坐下来吃点。"],
                ["zh-CN", "吹着微风聊了快两个小时，真的太舒服了，约好下次再来。"],
              ],
            },
            [
              { p: "好香啊", m: "smells amazing!" },
              { p: "顺路", m: "on the way" },
              { p: "太舒服了", m: "feels so good" },
              { p: "下次再来", m: "come back next time" },
            ]
          ),
        ],
      },
    ],
    "sv-SE": [
      {
        title: "Summer Cabin Weekend",
        subtitle: "Lake swims & midnight sun",
        tracks: [
          makeTrack(
            "exp-sv-1",
            "Midnight sun by the lake",
            "Chunks: så lugnt · helt magiskt · ska vi bada",
            "så lugnt · helt magiskt · ska vi bada",
            {
              0: [
                ["en", "Eleven thirty at night by the lake and the sky is still pale pink. So peaceful out here —"],
                ["sv-SE", "så lugnt."],
                ["en", "My friend kicks off his shoes on the dock — should we go for a swim?"],
                ["sv-SE", "ska vi bada?"],
                ["en", "Freezing for three seconds, then totally magical —"],
                ["sv-SE", "helt magiskt."],
              ],
              1: [
                ["en", "Eleven thirty PM and the sky still glows pink."],
                ["sv-SE", "Det är så lugnt ute på bryggan. Ska vi bada en snabbis?"],
                ["en", "One quick jump and warm tea after."],
                ["sv-SE", "Helt magiskt."],
              ],
              2: [
                ["sv-SE", "Klockan är halv tolv men himlen lyser fortfarande rosa över sjön."],
                ["sv-SE", "Så lugnt här ute. Ska vi bada en snabbis? Helt magiskt."],
              ],
            },
            [
              { p: "så lugnt", m: "so peaceful / calm" },
              { p: "ska vi bada", m: "should we swim?" },
              { p: "helt magiskt", m: "totally magical" },
            ]
          ),
        ],
      },
    ],
  };

  // Deep non-repeating pools of bridge lines per language — indexed by chapter+track so Ch 3 NEVER repeats Ch 1!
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
  };

  // Expandable 14-Language Catalog
  const LANGUAGE_CATALOG = {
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
        ["en", "No rush at all — sit down and grab a warm pineapple bun first."],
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
      f: "en-US-Ava:DragonHDLatestNeural", m: "en-US-Andrew:DragonHDLatestNeural", tag: "en-US", label: "English (US)", scale: "CEFR",
      sampleTitle: "Rainy coffee shop in Brooklyn",
      sampleIntro: "It's ten on a rainy morning and your friend waves you over to the corner booth with two warm cups.",
      sampleLines: [
        ["es-AR", "Imaginá una mañana lluviosa en Brooklyn. Un amigo te hace seña desde el café y te dice que pases un rato —"],
        ["en-US", "grab a quick coffee."],
        ["es-AR", "Tomar un café rápido. Te sentás junto a la ventana y él te dice tranqui —"],
        ["en-US", "no rush at all."],
        ["es-AR", "Sin apuro. Al final se quedan charlando toda la mañana —"],
        ["en-US", "totally worth it."],
      ],
    },
  };

  BRIDGE_SNIPPETS["en-US"] = [
    "Honestly, no rush at all — let's grab a quick coffee and wait out the rain.",
    "No way, the exact same thing happened to me last week.",
    "Funny how those unplanned nights always turn out the best.",
    "Totally worth it — glad we didn't overthink it.",
    "Play it by ear, we'll figure it out when we get there.",
    "Good vibes all around — best way to spend an afternoon.",
  ];

  function buildStarterChapter(code, spec) {
    const label = spec.label || code;
    const baseLines = spec.sampleLines || [
      ["en", `Welcome to your live ${label} stream. Tap AI Live on the top bar or queue any topic to generate full native stories.`],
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
      title: spec.sampleTitle || `First Story in ${label}`,
      subtitle: `Story scene · Tap ✦ AI Live for infinite ${label} chapters`,
      tracks: [
        makeTrack(
          "1-1",
          spec.sampleTitle || `First Story in ${label}`,
          `Story: warm neighborhood scene in ${label}`,
          nativeOnly.map(([, t]) => t).slice(0, 4).join(" · ") || `${label} · Starter`,
          {
            0: [
              ...(code === "en-US" ? [] : [["en", `Here is your opening scene in ${label}. Sit back and let the rhythm wash over you.`]]),
              ...baseLines,
              ...(code === "en-US" ? [] : [["en", `Whenever you want more ${label} stories, tap AI Live on the player or queue any topic you like.`]]),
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

  return { VOICE_PAIRS, CHAPTERS, EXPANSIONS, BRIDGE_LINES: {}, BRIDGE_SNIPPETS, LANGUAGE_CATALOG, buildStarterChapter };
})();
