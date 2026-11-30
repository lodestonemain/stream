// Language Stream v10 — Story-First "Put It In Your Ear" Immersion Curricula
// Zero grammar lectures, zero metalanguage, zero teacher voice.
// Grammar, subtle tenses, and street idioms are absorbed naturally through vivid stories, scenes, and friend banter.
// Strict invariants:
//   1. EVERY span tagged "en" contains ONLY pure English (never foreign words!).
//   2. ZERO grammar-lecture terms or classroom framing anywhere in spoken spans.

window.LS_CURRICULUM = (function () {
  "use strict";

  const VOICE_PAIRS = {
    "es-AR": { f: "es-AR-ElenaNeural", m: "es-AR-TomasNeural", tag: "es-AR", label: "Argentinian Spanish", scale: "CEFR" },
    "zh-CN": { f: "zh-CN-XiaochenNeural", m: "zh-CN-YunyangNeural", tag: "zh-CN", label: "Mandarin (Putonghua)", scale: "HSK" },
    "sv-SE": { f: "sv-SE-SofieNeural", m: "sv-SE-MattiasNeural", tag: "sv-SE", label: "Swedish", scale: "CEFR" },
  };

  function makeTrack(id, title, focus, vocab, levels) {
    return { id, title, focus, vocab, levels };
  }

  const CHAPTERS = {
    // ════════════════════════════════════════════════════════════════════════
    // ARGENTINIAN SPANISH (es-AR) — Vivid Buenos Aires Stories & Banter
    // ════════════════════════════════════════════════════════════════════════
    "es-AR": [
      {
        id: "es-ch1", num: 1, minProf: 0, title: "Morning in Palermo",
        subtitle: "Corner cafés, runaway dogs & spontaneous plans",
        tracks: [
          makeTrack(
            "1-1",
            "Coffee at the corner table",
            "Story: catching up with a friend over espresso",
            "querés · tenés · podés · venís · tranqui",
            {
              0: [
                ["en", "Picture a quiet Tuesday morning in Palermo. The bakery on the corner just opened, the sidewalk still smells like fresh rain, and your phone buzzes. It's your friend Leo sending a voice note."],
                ["es-AR", "Che, ¿estás despierto? ¿Tenés un rato libre ahora?"],
                ["en", "Hey, are you awake? Do you have a free minute right now? Before you can even type back, another message pops up."],
                ["es-AR", "Si podés salir diez minutos, ¿querés un café en la esquina?"],
                ["en", "If you can step out for ten minutes, do you want a coffee on the corner? You throw on a jacket, grab your keys, and walk down the block. He's already sitting outside under the awning, holding up two pastries."],
                ["es-AR", "Qué bueno que viniste. Sentate, tranqui."],
                ["en", "So good you came. Sit down, take it easy. The waiter comes over with a little silver tray and looks at you."],
                ["es-AR", "Buen día. ¿Qué querés tomar hoy?"],
                ["en", "Good morning. What do you want to drink today? Leo laughs because he already knows your answer before you open your mouth."],
                ["es-AR", "Vos siempre querés lo mismo: un cortado bien caliente y dos medialunas."],
                ["en", "You always want the same thing — a steaming espresso with a splash of milk and two warm croissants. You grin and nod."],
                ["es-AR", "Sí, tal cual. Y vos, ¿tenés mucho laburo hoy?"],
                ["en", "Yeah, spot on. And you, do you have a lot of work today? He sighs, takes a slow sip, and looks out at the trees."],
                ["es-AR", "Más o menos, pero si podés cortar a la tarde, ¿venís a caminar por el parque?"],
                ["en", "More or less, he says, but if you can break away this afternoon, are you coming for a walk in the park?"],
                ["es-AR", "Vos sabés cómo es esto: si tenés ganas, salimos un rato y despejamos la cabeza."],
                ["en", "You know how it goes — if you feel like it, we head out for a bit and clear our heads. No rush, just good coffee and an easy morning."],
              ],
              1: [
                ["en", "Tuesday morning, ten o'clock, and Leo is already texting from the sidewalk cafe downstairs."],
                ["es-AR", "Che, ¿tenés diez minutos? Si podés bajar, ¿querés tomar un café conmigo?"],
                ["en", "You grab your jacket and head down. He's saved the sunny table by the window."],
                ["es-AR", "Qué lindo día se puso, ¿no? Sentate, pedí lo que querés."],
                ["en", "The waiter knows you both by now and leans in with a smile."],
                ["es-AR", "¿Lo de siempre o hoy tenés ganas de probar otra cosa?"],
                ["en", "Leo answers for you while breaking a croissant in half."],
                ["es-AR", "No, dejá, vos querés un cortado en jarrito. Yo te conozco."],
                ["en", "Halfway through the coffee, he remembers there's a street market opening by the plaza later."],
                ["es-AR", "Escuchá, si podés cortar temprano del trabajo, ¿venís conmigo a dar una vuelta?"],
                ["en", "You check your phone — your afternoon is wide open."],
                ["es-AR", "Obvio que voy. Si vos querés, salimos tipo cinco y caminamos tranqui hasta el parque."],
                ["en", "He raises his tiny cup like a toast."],
                ["es-AR", "Listo, entonces nos vemos más tarde. Vos sabés dónde encontrarme."],
              ],
              2: [
                ["es-AR", "Martes a la mañana en Palermo, recién dejó de lloviznar y la vereda brilla con el sol."],
                ["es-AR", "Me suena el celular y es un audio de Leo desde el café de la esquina."],
                ["es-AR", "Che, ¿estás por ahí? Si tenés un rato y podés bajar, ¿querés que tomemos un café rápido?"],
                ["es-AR", "Agarro las llaves, bajo volando y lo encuentro en la mesita de afuera, con el diario abierto."],
                ["es-AR", "Qué grande que viniste, me dice. Sentate tranqui que ya viene el mozo."],
                ["es-AR", "El mozo ni nos pregunta casi: ¿un cortado en jarrito como siempre o hoy querés otra cosa?"],
                ["es-AR", "Lo de siempre, por favor, y dos medialunas de manteca si tenés calentitas."],
                ["es-AR", "Mientras esperamos, Leo me pregunta si tengo mucho lío en la oficina hoy."],
                ["es-AR", "Le digo que más o menos, que a las cinco corto seguro."],
                ["es-AR", "Genial, me contesta. Si podés y tenés ganas, ¿venís conmigo a caminar por los bosques?"],
                ["es-AR", "Vos sabés que después de estar todo el día frente a la pantalla, caminar un rato te cambia el humor."],
                ["es-AR", "Dale, obvio que sí. Vos avisame cuando salís y nos encontramos en la esquina."],
              ],
            }
          ),
          makeTrack(
            "1-2",
            "The runaway dog on Honduras Street",
            "Story: chaos on a rainy walk & a free lunch",
            "vení · pará · mirá · decime · pasame · quedate",
            {
              0: [
                ["en", "So it's pouring rain on a Thursday afternoon, and I'm waiting under the bakery awning when my friend Clara comes jogging up, laughing so hard she can barely catch her breath."],
                ["es-AR", "¡Mirá cómo quedé! No sabés lo que me acaba de pasar."],
                ["en", "Look at the state of me, she says — you have no idea what just happened. I hand her a napkin and pull out a chair."],
                ["es-AR", "Vení, sentate acá. Contame todo."],
                ["en", "Come here, sit down, tell me everything. She shakes out her umbrella and points down Honduras Street."],
                ["es-AR", "Yo venía caminando lo más tranqui y de golpe aparece un perro gigante corriendo solo por la vereda."],
                ["en", "She was walking along totally relaxed when suddenly a giant golden retriever bolts down the sidewalk all by itself, leash dragging behind it."],
                ["es-AR", "Y atrás venía el dueño corriendo en pantuflas, gritando: ¡pará, volvé acá, vení!"],
                ["en", "And right behind him is the owner sprinting in house slippers, yelling stop, come back here, come here! The dog runs straight up to Clara, sits on her sneakers, and refuses to move."],
                ["es-AR", "El perro me miró con una cara de bueno, y yo le dije: quedate quieto, campeón."],
                ["en", "The dog gave her this sweet look, so she told him stay still, buddy, and grabbed the leash. The owner finally catches up, totally out of breath."],
                ["es-AR", "Por favor, pasame la correa. Mil gracias, me salvaste la vida."],
                ["en", "Please pass me the leash, a thousand thanks, you saved my life! And then the guy reaches into his pocket and insists on buying her warm savory pastries right there at the corner shop."],
                ["es-AR", "Decime cuáles te gustan, dale, no me digas que no."],
                ["en", "Tell me which ones you like, come on, don't say no! So Clara puts a warm paper bag on the table between us."],
                ["es-AR", "Mirá, agarrá una de carne y pasame una servilleta. Quedate un rato que todavía llueve fuerte."],
                ["en", "Look, grab a beef one and pass me a napkin. Stay a bit, it's still pouring outside."],
              ],
              1: [
                ["en", "Rain hammering the awning, and Clara shows up drenched, holding a steaming paper bag and laughing."],
                ["es-AR", "Vení, sentate que no vas a creer lo que pasó recién en la esquina."],
                ["en", "A huge dog had slipped out of an open front door and sprinted straight down the block."],
                ["es-AR", "Atrás corría el dueño en ojotas gritando: ¡pará, volvé acá, vení para acá!"],
                ["en", "Instead of running away, the dog skidded to a halt right in front of Clara and leaned against her boots."],
                ["es-AR", "Yo agarré la correa y le dije tranqui: quedate acá conmigo que ya viene tu dueño."],
                ["en", "When the owner finally caught up, he was so grateful he dragged her into the empanada place next door."],
                ["es-AR", "Me dijo: decime qué gustos querés, te invito el almuerzo sí o sí."],
                ["en", "She slides the warm bag across the cafe table toward you."],
                ["es-AR", "Mirá, probá esta de queso y cebolla. Pasame el vaso de agua, por favor."],
                ["en", "Outside, the rain finally starts to lighten up, and the dog walks past the window again — firmly on its leash this time."],
                ["es-AR", "¡Mirá allá! Ahí va nuestro amigo. Quedate diez minutos más que ya para de llover."],
              ],
              2: [
                ["es-AR", "Estaba lloviendo a cántaros por la calle Honduras cuando llega Clara empapada, muerta de risa y con una bolsa calentita en la mano."],
                ["es-AR", "Mirá cómo vine, me dice. Vení, sentate y escuchá esta locura."],
                ["es-AR", "Resulta que venía caminando tranqui con el paraguas y de la nada sale un perro enorme disparado de un edificio."],
                ["es-AR", "Y diez metros atrás venía el dueño corriendo en pantuflas, gritando desesperado: ¡pará, volvé acá, vení!"],
                ["es-AR", "El perro me vio, frenó en seco adelante mío y se me sentó arriba de las zapatillas."],
                ["es-AR", "Yo agarré la correa despacio y le hablé bajito: quedate quieto, gordo, no te vayas."],
                ["es-AR", "Cuando llegó el señor, casi sin aire, me dijo: pasame la correa, por favor, no sabés el susto que me pegué."],
                ["es-AR", "Y no me dejó irme hasta que me compró media docena de empanadas en la esquina."],
                ["es-AR", "Decime cuáles te gustan, dale, me insistió, que hoy comés gratis."],
                ["es-AR", "Así que mirá el festín que tenemos ahora. Agarrá la que quieras y pasame una servilleta."],
                ["es-AR", "Quedate un rato más acá adentro que en cinco minutos sale el sol."],
              ],
            }
          ),
        ],
      },
      {
        id: "es-ch2", num: 2, minProf: 2, title: "Late Night in the City",
        subtitle: "Wrong trains, midnight pizza & stories that went sideways",
        tracks: [
          makeTrack(
            "2-1",
            "The midnight pizza shop on Corrientes",
            "Story: a wild night out after a concert",
            "estaba caminando · de golpe · me crucé · recién · fuimos",
            {
              0: [
                ["en", "There's nothing quite like Corrientes Avenue at midnight after a show lets out. The neon signs are humming, taxis are honking, and everyone is starving."],
                ["es-AR", "Recién salíamos del teatro y teníamos un hambre terrible."],
                ["en", "We had just walked out of the theater and we were starving. We were strolling down the avenue looking for a spot when we saw the glow of the classic standing-room pizza place."],
                ["es-AR", "Estábamos caminando lo más tranqui cuando de golpe sentimos el olor a fugazzeta recién salida del horno."],
                ["en", "We were walking along totally chill when all of a sudden we caught the smell of cheesy onion pizza fresh out of the oven. That was it — no discussion needed."],
                ["es-AR", "Entramos directo a la barra, pedimos dos porciones de muzzarella y una de fugazzeta."],
                ["en", "We went straight to the counter and ordered two slices of mozzarella and one onion slice. While I was reaching for my wallet, someone tapped me on the shoulder."],
                ["es-AR", "Mientras yo buscaba la billetera, alguien me tocó el hombro."],
                ["en", "I turned around, expecting a stranger, and froze — it was my old college friend Diego, who moved to Madrid three years ago."],
                ["es-AR", "¡No te puedo creer! ¿Qué hacés acá? Pensé que seguías en España."],
                ["en", "No way, what are you doing here? I thought you were still in Spain! He was grinning from ear to ear, holding a slice of pizza in one hand and a suitcase in the other."],
                ["es-AR", "Llegué hoy a la tarde. Dejé las valijas en lo de mi hermana y salí directo a buscar pizza de verdad."],
                ["en", "He had literally landed that afternoon, dropped his bags at his sister's place, and went straight out looking for real pizza."],
                ["es-AR", "Nos quedamos charlando en la barra hasta las dos de la mañana, comiendo pizza de parado."],
                ["en", "We ended up standing at the counter talking until two in the morning, eating hot pizza under the buzzing neon lights. Best accidental reunion of the year."],
              ],
              1: [
                ["en", "Midnight on Corrientes Avenue, right after the theater doors burst open."],
                ["es-AR", "Salimos con un hambre feroz y empezamos a caminar buscando dónde comer algo rápido."],
                ["en", "Half a block away, the classic marble counter is packed three rows deep."],
                ["es-AR", "Mientras hacíamos la fila en la caja, sentíamos el calor del horno y el ruido de los platos."],
                ["en", "Just as the guy behind the counter slid two bubbling slices onto our napkins, someone called my name."],
                ["es-AR", "Me di vuelta y me crucé con Diego, que hacía tres años que vivía afuera."],
                ["en", "He had literally just stepped off a plane hours earlier."],
                ["es-AR", "Recién bajé del avión, me dijo. Lo primero que hice fue venir por una porción de muzzarella."],
                ["en", "We grabbed a tiny corner of the counter and caught up on three whole years in two hours."],
                ["es-AR", "Hablamos de todo: del viaje, del barrio, de los amigos que no veíamos hace mil años."],
                ["en", "By the time we walked back out, the avenue was finally quiet and a warm breeze was rolling down the street."],
                ["es-AR", "Qué noches raras y lindas tiene esta ciudad cuando menos te lo esperás."],
              ],
              2: [
                ["es-AR", "El sábado pasado salimos del teatro por avenida Corrientes casi a la medianoche, con un hambre tremendo."],
                ["es-AR", "Estábamos caminando tranqui mirando las vidrieras de las librerías cuando de golpe nos pegó el olor a pizza recién horneada."],
                ["es-AR", "Ni lo pensamos dos veces: nos metimos directo en la pizzería clásica de la esquina, esa donde todo el mundo come de parado."],
                ["es-AR", "El lugar estaba explotado de gente, lleno de ruido, risas y bandejas volando por arriba de la barra."],
                ["es-AR", "Mientras yo sacaba plata para pagar dos de muzza y una fugazzeta, alguien me tocó la espalda."],
                ["es-AR", "Me doy vuelta pensando que molestaba el paso, y era Diego, mi amigo de la facultad que vivía en Madrid."],
                ["es-AR", "Me quedé helado: ¿vos qué hacés acá a esta hora? Pensé que volvías recién en diciembre."],
                ["es-AR", "Se mató de risa y me contó que había llegado esa misma tarde de sorpresa para el cumpleaños de la madre."],
                ["es-AR", "Dejé la mochila en casa, me dijo, y me vine derecho a comer una porción como Dios manda."],
                ["es-AR", "Al final nos quedamos ahí parados charlando hasta las dos y media, pidiendo otra ronda cada media hora."],
                ["es-AR", "A veces los mejores planes de Buenos Aires son los que no armás nunca."],
              ],
            }
          ),
          makeTrack(
            "2-2",
            "The mystery package at my building",
            "Story: a neighbor mix-up that turned into dinner",
            "me lo dejó · te lo juro · se lo di · avísame · ni idea",
            {
              0: [
                ["en", "You ever get home exhausted, open your front door, and find something sitting there that makes zero sense? That happened to me on Wednesday."],
                ["es-AR", "Llegué a casa destruido y había una caja enorme en la puerta."],
                ["en", "I got home wiped out and there was a massive box sitting outside my door. No name on it, just the floor number. I called the building doorman downstairs."],
                ["es-AR", "Hola Jorge, ¿alguien me dejó una caja gigante acá arriba?"],
                ["en", "Hey Jorge, did someone leave a giant box up here for me? He laughs over the intercom."],
                ["es-AR", "Ah sí, me lo dejó un repartidor apurado hace una hora. Me dijo que era para el cuarto B."],
                ["en", "Yeah, a delivery guy in a rush left it with him an hour ago and said it was for 4B. Wait — I live in 4A! I walk across the hallway and knock on 4B."],
                ["es-AR", "Hola, disculpá que moleste. Creo que esto es tuyo, me lo dejaron en mi puerta."],
                ["en", "Hey, sorry to bother you, I think this is yours — they left it at my door. My neighbor Elena opens up, sees the box, and her whole face lights up."],
                ["es-AR", "¡Ay, no sabés cómo te lo agradezco! Lo estaba esperando desde el lunes."],
                ["en", "Oh, you have no idea how much I appreciate this! She'd been waiting for it since Monday. Turns out her mom sent a massive box of homemade caramel cookie sandwiches from up north."],
                ["es-AR", "Mi mamá me lo mandó desde Córdoba. Esperá un segundo que te doy un par."],
                ["en", "Wait one second, let me give you a couple! She disappears into the kitchen and comes back with a plate stacked with chocolate-dipped cookie sandwiches."],
                ["es-AR", "Te lo juro, son los mejores que vas a probar en tu vida. Llevátelos todos."],
                ["en", "I swear to you, they're the best you'll ever taste. Take all of them! I hadn't even learned my neighbor's name in six months, and suddenly we're trading coffee and up north stories in the hallway."],
                ["es-AR", "Cuando quieras tomar unos mates, avísame y pasamos un rato."],
                ["en", "Whenever you want to have some hot herbal tea, let me know and we'll hang out. Best misdelivered package ever."],
              ],
              1: [
                ["en", "I got off the elevator on Wednesday and nearly tripped over a huge cardboard box in front of my door."],
                ["es-AR", "Miré la etiqueta y no tenía nombre, solo un número escrito a las apuradas."],
                ["en", "I called down to the front desk to check if I'd ordered something half-asleep."],
                ["es-AR", "El encargado me dijo: me lo dejó un chico de correo y salió corriendo."],
                ["en", "Turns out it belonged to Elena across the hall. I carried it over and knocked."],
                ["es-AR", "Cuando se lo di, casi se pone a saltar de la alegría. Eran alfajores caseros de la madre."],
                ["en", "Five minutes later she's back at my door holding a warm box of her own."],
                ["es-AR", "Me dijo: te lo juro que no me los puedo comer todos sola, llevate estos para el café."],
                ["en", "Funny how you can live ten feet from someone for half a year and never talk — until one wrong delivery breaks the ice."],
                ["es-AR", "Ahora cada vez que nos cruzamos en el ascensor nos quedamos charlando diez minutos."],
              ],
              2: [
                ["es-AR", "El miércoles llegué tardísimo de trabajar, abrí la puerta del ascensor y me encontré con una caja gigantesca bloqueando mi entrada."],
                ["es-AR", "Yo no había pedido nada, así que bajé el portero y le pregunté al encargado qué era eso."],
                ["es-AR", "Me lo dejó un repartidor medio perdido, me explicó Jorge. Me juró que era para el cuarto piso."],
                ["es-AR", "Me fijé bien y en un costado chiquito decía cuarto B, que es la puerta de enfrente."],
                ["es-AR", "La levanté como pude, toqué el timbre y abrió Elena, mi vecina con la que apenas nos decíamos buen día."],
                ["es-AR", "En cuanto se lo di, se le iluminó la cara: ¡no sabés cuánto te lo agradezco, pensé que se había perdido!"],
                ["es-AR", "Resulta que la madre se lo había mandado desde Córdoba, lleno de alfajores artesanales y dulce de leche casero."],
                ["es-AR", "No me dejó volver con las manos vacías: esperá que te preparo una cajita, te lo juro que son increíbles."],
                ["es-AR", "Cinco minutos después estábamos charlando en el pasillo como si fuéramos amigos de toda la vida."],
                ["es-AR", "Si algún día necesitás algo o querés tomar un café, avísame sin problema, me dijo al despedirse."],
              ],
            }
          ),
        ],
      },
      {
        id: "es-ch3", num: 3, minProf: 3, title: "Weekend Escape Plans",
        subtitle: "Road trips, weather gambles & honest advice from friends",
        tracks: [
          makeTrack(
            "3-1",
            "Should we drive to the coast?",
            "Story: debating a spontaneous weekend road trip",
            "ojalá · aunque llueva · cuando lleguemos · vale la pena · vemos",
            {
              0: [
                ["en", "It's Friday at four in the afternoon, everyone's brain is fried, and our group chat is blowing up about driving down to the beach for the weekend."],
                ["es-AR", "Che, ¿qué hacemos mañana? ¿Salimos temprano para la costa o nos quedamos acá?"],
                ["en", "What are we doing tomorrow? Heading out early for the coast or staying here? The only catch is the forecast looks super sketchy."],
                ["es-AR", "El pronóstico dice que puede llover, pero ojalá que se equivoque."],
                ["en", "The forecast says it might rain, hopefully it's wrong. Carla jumps in with the classic optimistic vote."],
                ["es-AR", "A mí no me importa: aunque llueva un poco, ver el mar siempre vale la pena."],
                ["en", "I don't care, even if it rains a bit, seeing the ocean is always worth it. We can just bring sweaters, hot tea, and a deck of cards."],
                ["es-AR", "Cuando lleguemos allá, buscamos una cabaña con salamandra y cocinamos algo rico."],
                ["en", "When we get there, we'll find a cabin with a woodstove and cook something good. Then Marco chimes in, half joking, half serious."],
                ["es-AR", "Todo muy lindo, pero quiero que alguien maneje la vuelta porque yo siempre me quedo dormido."],
                ["en", "All very nice, he says, but I want someone else to drive back because I always fall asleep. Everyone sends laughing emojis."],
                ["es-AR", "Tranqui, vos cebás los mates a la ida y yo manejo cuando volvamos el domingo."],
                ["en", "Relax, you handle the thermos on the way down and I'll drive when we head back on Sunday. Suddenly nobody cares about the rain anymore."],
                ["es-AR", "Listo, entonces salimos a las siete antes de que se llene la ruta."],
                ["en", "Done — we leave at seven before the highway fills up. Just throw a hoodie in a bag and hope the sun shows up."],
                ["es-AR", "Ojalá que salga el sol, y si no sale, la pasamos genial igual."],
              ],
              1: [
                ["en", "Friday afternoon, four o'clock, and nobody actually wants to sit inside all weekend."],
                ["es-AR", "Tiré la idea en el grupo: ¿y si nos escapamos a la costa aunque esté nublado?"],
                ["en", "Half the chat worried about the rain; the other half was already packing bags."],
                ["es-AR", "Carla dijo: ojalá que despeje el sábado, pero aunque llueva, el ruido del mar te reinicia la cabeza."],
                ["en", "The only real negotiation was who gets stuck driving on Sunday night."],
                ["es-AR", "Marco avisó: yo llevo el auto, pero necesito que alguien maneje cuando volvamos."],
                ["en", "Fair deal. Five minutes later the route was mapped and the bakery stop was non-negotiable."],
                ["es-AR", "Cuando pasemos por el pueblo del medio, frenamos sí o sí a comprar facturas."],
                ["en", "There's something electric about deciding a trip at 4 PM on a Friday with zero overthinking."],
                ["es-AR", "Salimos antes de que amanezca, ponemos música buena y que sea lo que sea."],
              ],
              2: [
                ["es-AR", "Viernes a las cuatro de la tarde, nadie aguantaba un minuto más mirando la computadora, y tiramos la idea loca de irnos a la costa."],
                ["es-AR", "El único tema era el clima, porque todas las aplicaciones anunciaban nubes grises para el sábado."],
                ["es-AR", "Ojalá que le pifien al pronóstico, dijo Carla, pero aunque llueva un poco, prefiero mirar el mar con un buzo que quedarme encerrada en el departamento."],
                ["es-AR", "Tiene toda la razón. Cuando lleguemos allá, prendemos el fuego, hacemos unas pastas caseras y nos olvidamos del teléfono."],
                ["es-AR", "Marco puso una sola condición: llevo el auto encantado, pero quiero que vos manejes a la vuelta el domingo."],
                ["es-AR", "Trato hecho. Vos te encargás del termo y de la música para que el viaje se pase volando."],
                ["es-AR", "Lo único importante es salir bien temprano, antes de que la ruta se llene de tráfico."],
                ["es-AR", "A veces hace falta que alguien diga dale, armemos el bolso y salgamos, sin dar tantas vueltas."],
                ["es-AR", "Ojalá que el domingo salga el sol un rato para caminar por la arena antes de pegar la vuelta."],
              ],
            }
          ),
          makeTrack(
            "3-2",
            "My friend's terrible apartment hunt",
            "Story: hilarious real estate disasters & honest advice",
            "se me cayó · se rompió · ni loco · la verdad · por suerte",
            {
              0: [
                ["en", "Have you ever helped a friend look for an apartment and ended up feeling like you're inside a comedy movie? My buddy Nico dragged me to three viewings yesterday."],
                ["es-AR", "El primer departamento parecía divino en las fotos, pero cuando entramos era una caja de zapatos."],
                ["en", "The first apartment looked gorgeous in the photos, and when we walked in it was literally a shoebox. You could open the fridge from the bed."],
                ["es-AR", "Yo lo miré a Nico y le dije bajito: acá no entrás ni loco."],
                ["en", "I looked at Nico and whispered, no way in hell are you fitting in here. Then we went to the second place, and the real estate agent tried to open the balcony door."],
                ["es-AR", "Apenas tocó el picaporte, se le quedó en la mano. Se rompió entero."],
                ["en", "He barely touched the handle and it came clean off in his hand — broke right off! The guy didn't even blink, just smiled like it was a quirky feature."],
                ["es-AR", "Bueno, dijo el tipo, esto se arregla en cinco minutos, no pasa nada."],
                ["en", "Sure, five minutes, no big deal! On the way down the stairs, Nico tripped and dropped his keys straight through the railing."],
                ["es-AR", "Se me cayeron las llaves al patio de abajo, gritó desesperado."],
                ["en", "My keys fell into the downstairs courtyard! Luckily the ground-floor neighbor tossed them back up laughing. By the third apartment, we had zero hope left."],
                ["es-AR", "Por suerte el tercero tenía un balcón lleno de plantas y entraba un sol espectacular."],
                ["en", "Thankfully the third one had a balcony full of plants and incredible sunlight pouring in. Even the water pressure worked."],
                ["es-AR", "La verdad que después de ese día de locos, nos merecíamos unas cervezas heladas."],
                ["en", "Honestly, after that crazy day, we earned two ice-cold beers. Nico signed the lease this morning."],
              ],
              1: [
                ["en", "Yesterday I tagged along with Nico to tour three apartments — and the first two were pure comedy."],
                ["es-AR", "En el primero casi no podías abrir la puerta del baño sin chocar contra la mesa."],
                ["en", "In the second one, the broker tried to show off the terrace view and accidentally ripped the door handle straight off."],
                ["es-AR", "Se le rompió el picaporte adelante nuestro y el tipo actuó como si fuera lo más normal del mundo."],
                ["en", "Walking out, Nico was laughing so hard his sunglasses slipped right out of his shirt pocket."],
                ["es-AR", "Me dice: se me cayeron los anteojos por la escalera, hoy no es mi día."],
                ["en", "We almost skipped the third viewing just to go get food, and thank goodness we didn't."],
                ["es-AR", "Apenas entramos al tercero, vimos la luz del balcón y dijimos: es este, no busques más."],
                ["en", "He celebrates tonight — and I'm definitely not helping him carry the couch up four flights."],
                ["es-AR", "Yo te ayudo con las cajas livianas, pero el sillón no lo subo ni loco."],
              ],
              2: [
                ["es-AR", "Ayer lo acompañé a Nico a ver departamentos y te juro que parecía una cámara oculta."],
                ["es-AR", "El primero tenía unas fotos increíbles, con lente gran angular, pero en persona era tan chico que te dabas vuelta y tocabas las cuatro paredes."],
                ["es-AR", "Le hice una seña con los ojos: acá no te mudás ni loco, te vas a volver chiflado en una semana."],
                ["es-AR", "En el segundo pasó lo mejor: el de la inmobiliaria quiso abrir la ventana del balcón y se le quedó la manija en la mano."],
                ["es-AR", "Se rompió entera, cayó al piso haciendo un ruido tremendo, y el hombre solo sonrió: detalles menores, se arregla fácil."],
                ["es-AR", "Salimos tentados de risa, y en la escalera a Nico se le resbalaron las llaves de la mano."],
                ["es-AR", "Se me cayeron al patio del primero, dijo agarrándose la cabeza. Por suerte la vecina nos las tiró para arriba."],
                ["es-AR", "Casi cancelamos la tercera visita de puro cansancio, pero fuimos igual."],
                ["es-AR", "Y menos mal: un tercer piso luminoso, silencioso y con un balcón lleno de sol."],
                ["es-AR", "La verdad que valió la pena el paseo. Hoy firmó el contrato y ya invitó el asado de inauguración."],
              ],
            }
          ),
        ],
      },
      {
        id: "es-ch4", num: 4, minProf: 4, title: "Sunday Asado & Street Banter",
        subtitle: "Roast smoke, real idioms & late-afternoon stories",
        tracks: [
          makeTrack(
            "4-1",
            "Don't flake on Sunday",
            "Story: rallying the crew for a rooftop grill",
            "ponerse las pilas · colgarse · buena onda · al pedo · de una",
            {
              0: [
                ["en", "It's Sunday morning, the sky is electric blue, and Bruno is already up on the rooftop terrace lighting the charcoal. The only problem is nobody else is awake yet."],
                ["es-AR", "Dale muchachos, pónganse las pilas que el fuego ya está prendido."],
                ["en", "Come on guys, get moving, the fire's already going! He drops a voice note in the chat aimed directly at Santi, who is famous for disappearing for hours."],
                ["es-AR", "Santi, no te cuelgues como siempre. Traé el hielo que hace calor."],
                ["en", "Santi, don't space out like always — bring the ice, it's hot out. Two minutes later Santi replies, sounding half asleep."],
                ["es-AR", "Pará, che, recién abro los ojos. Ya salgo, de una."],
                ["en", "Hold on, I literally just opened my eyes! I'm heading out right now, count me in. By one o'clock everyone's on the terrace, music playing softly, smoke drifting over the rooftops."],
                ["es-AR", "Qué buena onda este domingo, hacía mil años que no nos juntábamos todos."],
                ["en", "Such a good vibe this Sunday, it's been ages since we all got together. Even the neighbor from the next building leans over the wall to say hi."],
                ["es-AR", "Che, qué olorcito rico viene de allá. ¿Sobró algún choripán?"],
                ["en", "Hey, what an amazing smell coming from over there — any sausage sandwich left? Bruno laughs and waves him over without missing a beat."],
                ["es-AR", "Vení, cruzá por la puerta que acá nunca se hace fuego al pedo."],
                ["en", "Come on over, we never light a fire for nothing! That's the best thing about a Sunday grill — you start with five friends and end up with nine by sunset."],
                ["es-AR", "Al final nos quedamos en la terraza hasta que bajó el sol, charlando de cualquier cosa."],
              ],
              1: [
                ["en", "Ten thirty on a sunny Sunday, and Bruno is already running the grill upstairs."],
                ["es-AR", "Mandó un audio al grupo: pónganse las pilas, muchachos, que a la una comemos."],
                ["en", "Everybody knew who he was really talking to — Santi, the king of losing track of time."],
                ["es-AR", "No te cuelgues con el hielo, le dijo, porque sin algo frío nos derretimos."],
                ["en", "For once in his life, Santi actually showed up early with two bags of ice and a cold drink."],
                ["es-AR", "Entró sonriendo: ¿vieron que cuando quiero, cumplo? De una."],
                ["en", "The whole afternoon melted away in slow motion — smoke, music, and terrible jokes."],
                ["es-AR", "Qué buena onda se arma cuando nadie mira el reloj ni el celular."],
                ["en", "By six o'clock nobody wanted to go home and face Monday."],
                ["es-AR", "La verdad que domingos así te recargan las pilas para toda la semana."],
              ],
              2: [
                ["es-AR", "Domingo de sol pleno en la terraza, y Bruno ya estaba desde las diez peleando con el carbón para prender el fuego."],
                ["es-AR", "A las once se cansó de esperar y mandó un audio al grupo: dale, pónganse las pilas que esto ya está listo."],
                ["es-AR", "Y a vos, Santi, no te cuelgues mirando videos porque nos quedamos sin hielo."],
                ["es-AR", "Para sorpresa de todos, Santi contestó al toque: tranqui, ya salí de casa, llego en diez, de una."],
                ["es-AR", "Al mediodía la terraza estaba llena de música bajita, humo rico y gente charlando por todos lados."],
                ["es-AR", "Incluso se asomó el vecino de al lado a saludar y lo invitamos a comer un choripán."],
                ["es-AR", "Qué buena onda, che, dijo mientras agarraba un vaso. Nunca vi una mesa tan larga en una terraza tan chica."],
                ["es-AR", "Nos quedamos haciendo sobremesa hasta que el cielo se puso violeta, hablando de viajes, fútbol y pavadas."],
                ["es-AR", "No hubo apuro, no hubo planes raros: solo buena compañía y un domingo que no querías que terminara."],
              ],
            }
          ),
        ],
      },
    ],

    // ════════════════════════════════════════════════════════════════════════
    // MANDARIN PUTONGHUA (zh-CN) — Vivid Everyday Stories & City Scenes
    // ════════════════════════════════════════════════════════════════════════
    "zh-CN": [
      {
        id: "zh-ch1", num: 1, minProf: 0, title: "Rainy Night in Shanghai",
        subtitle: "Late-night dumplings, wrong subway exits & warm banter",
        tracks: [
          makeTrack(
            "1-1",
            "Late-night dumplings in the rain",
            "Story: ducking into a tiny neighborhood noodle shop",
            "下雨了 · 进去吧 · 老板 · 慢慢吃 · 挺好吃的",
            {
              0: [
                ["en", "It's almost ten at night, you're walking home down a tree-lined street in Shanghai, and the sky suddenly opens up. You don't have an umbrella."],
                ["zh-CN", "哎呀，下雨了！我们快进去吧。"],
                ["en", "Whoa, it's raining — let's duck inside! Right in front of you is a tiny yellow-lit dumpling shop with steam fogging up the front glass. Your friend pushes the door open."],
                ["zh-CN", "老板，还有位子吗？"],
                ["en", "Boss, do you still have a table? The owner looks up from a massive steaming pot and waves you toward the back corner."],
                ["zh-CN", "有有有，里面请，随便坐。"],
                ["en", "Yes, yes, come on inside, sit wherever you like! You shake the rain off your jacket and drop onto two little wooden stools. It smells incredible in here — ginger, scallion, and sizzling pork."],
                ["zh-CN", "你们想吃点什么？"],
                ["en", "What do you feel like eating? Your friend points straight at the sizzling pan by the counter."],
                ["zh-CN", "来两份生煎包，再来两碗热汤吧。"],
                ["en", "Give us two orders of pan-fried buns and two bowls of hot soup! Three minutes later, the owner sets them down still crackling."],
                ["zh-CN", "小心烫啊，慢慢吃。"],
                ["en", "Careful, it's piping hot — take your time eating! You take one careful bite, the crispy bottom snaps, and the hot broth hits. Your friend grins at your face."],
                ["zh-CN", "怎么样？我没骗你吧，这家挺好吃的。"],
                ["en", "How is it? I didn't lie to you, right? This place is really good! Outside, the rain is still pouring, and suddenly you don't care at all."],
                ["zh-CN", "外面的雨还没停，我们坐一会儿再走吧。"],
                ["en", "The rain outside hasn't stopped yet — let's just sit a little longer before we head out."],
              ],
              1: [
                ["en", "Ten o'clock at night, no umbrella, and a sudden summer downpour traps you both outside a tiny glowing dumpling shop."],
                ["zh-CN", "哎呀，雨越下越大了，先进去躲躲雨吧。"],
                ["en", "Inside, the whole room smells like warm ginger and crispy pan-fried buns."],
                ["zh-CN", "老板笑着说：快进来，里面有空位，先喝点热茶。"],
                ["en", "You order two plates of crispy buns and a couple bowls of hot soup without even checking the menu."],
                ["zh-CN", "不到五分钟，热腾腾的生煎包就端上来了。"],
                ["en", "The owner warns you as he puts the plate down."],
                ["zh-CN", "刚出锅的，小心烫，慢慢吃啊。"],
                ["en", "One bite in, you realize getting caught in the rain was the best thing that happened all week."],
                ["zh-CN", "这家小店真的挺好吃的。外面还在下，我们不着急走。"],
              ],
              2: [
                ["zh-CN", "晚上快十点了，我们正沿着安静的小路往家走，突然间就下起了大雨。"],
                ["zh-CN", "两个人都没带伞，只好赶紧跑进旁边一家亮着暖黄色灯光的小店。"],
                ["zh-CN", "一推开门，满屋子都是葱花和热汤的香味，窗户上全是白白的雾气。"],
                ["zh-CN", "老板正忙着掀锅盖，抬头冲我们喊：里面还有位子，随便坐吧！"],
                ["zh-CN", "我们甩了甩衣服上的雨水，点了一份生煎包，又要了两碗热乎乎的馄饨汤。"],
                ["zh-CN", "老板端上来的时候特意提醒了一句：刚出锅，里面有汤汁，小心烫，慢慢吃。"],
                ["zh-CN", "咬开第一口的时候，底儿脆脆的，汤又鲜又暖，整个人一下子就舒服了。"],
                ["zh-CN", "朋友笑着问我：怎么样，是不是挺好吃的？平时路过你还不信呢。"],
                ["zh-CN", "外面雨声滴滴答答的，屋里暖和又安静，我们干脆又多坐了半个小时才回家。"],
              ],
            }
          ),
          makeTrack(
            "1-2",
            "Wrong subway exit in Jing'an",
            "Story: getting turned around & finding a hidden café",
            "走错了 · 差不多 · 顺便 · 算了 · 挺有意思的",
            {
              0: [
                ["en", "Have you ever come out of a giant subway station completely confident you know where you are — and then realize nothing looks familiar?"],
                ["zh-CN", "等一下，我好像走错了。"],
                ["en", "Wait a second, I think I went the wrong way! I'm on the phone with my friend Xiao Lin, spinning in a slow circle outside Jing'an Temple station."],
                ["zh-CN", "你在哪个出口？我出来接你吧。"],
                ["en", "Which exit are you at? I'll come out and grab you! I squint up at the sign — Exit 8 instead of Exit 2."],
                ["zh-CN", "哈哈，你走反了！不过没关系，走过来差不多十分钟。"],
                ["en", "Haha, you went the exact opposite way — no big deal though, walking over is roughly ten minutes. Just cut through the little alley by the bakery."],
                ["zh-CN", "你顺便帮我买杯冰美式吧，谢谢啦！"],
                ["en", "On the way, grab me an iced Americano too, thanks! So I duck into this quiet side lane I've never seen before, lined with old brick houses and tiny bookstores."],
                ["zh-CN", "这条小路还挺安静的，平时根本不知道。"],
                ["en", "This little lane is actually super peaceful — I never would've known it was here. Halfway down, there's a tiny coffee window with a sleepy orange cat on the counter."],
                ["zh-CN", "本来觉得走错了挺麻烦的，结果发现了一家宝藏咖啡店。"],
                ["en", "At first I thought taking the wrong exit was a hassle, and instead I stumbled onto a hidden gem of a coffee shop. I walk into the restaurant ten minutes late holding two iced coffees."],
                ["zh-CN", "算了，迟到十分钟没事，这杯咖啡看起来挺不错的！"],
                ["en", "Forget it, ten minutes late is nothing — this coffee looks awesome! Honestly, getting lost for ten minutes is sometimes the best way to discover a city."],
              ],
              1: [
                ["en", "I popped out of Exit 8 instead of Exit 2 and immediately realized I was on the wrong side of the neighborhood."],
                ["zh-CN", "给小林打了个电话，她一听就笑了：你走反啦，走过来差不多十分钟。"],
                ["en", "She told me to cut through the back lane and grab two coffees along the way."],
                ["zh-CN", "她说：正好路过那条小路，顺便帮我带一杯冰咖啡吧。"],
                ["en", "That tiny detour turned out to be way better than the main road — quiet trees, a tiny record shop, and a hole-in-the-wall espresso window."],
                ["zh-CN", "柜台上还趴着一只橘猫，晒着太阳一动不动，挺有意思的。"],
                ["en", "When I finally showed up with the drinks, nobody minded that I was late."],
                ["zh-CN", "算了，下次我们干脆直接约在那家小咖啡店门口见面吧。"],
              ],
              2: [
                ["zh-CN", "周末跟朋友约在静安寺附近吃午饭，结果我出地铁的时候低头看手机，直接从八号口走了出来。"],
                ["zh-CN", "抬头一看，周围的街景完全不对，赶紧给小林打电话：完了，我好像走错了。"],
                ["zh-CN", "她在电话里笑个不停：你走反方向了，不过离得不远，走过来差不多十分钟。"],
                ["zh-CN", "还补了一句：反正你要路过那条小弄堂，顺便给我带杯冰美式吧。"],
                ["zh-CN", "我就沿着那条没走过的小路慢慢逛，两边全是老洋房和安安静静的小书店。"],
                ["zh-CN", "走到一半，发现一家只有一扇窗户的小咖啡馆，窗台上还睡着一只胖橘猫。"],
                ["zh-CN", "本来觉得迷路挺烦的，结果反而找到一个这么舒服的地方，挺有意思的。"],
                ["zh-CN", "到了餐厅虽然晚了十分钟，但小林喝了一口咖啡就说：算了，这杯值了，下次带我也去看看那只猫。"],
              ],
            }
          ),
        ],
      },
      {
        id: "zh-ch2", num: 2, minProf: 3, title: "Weekend Life & City Rhythm",
        subtitle: "Morning parks, phone calls & feeling at home",
        tracks: [
          makeTrack(
            "2-1",
            "Morning coffee & the park aunties",
            "Story: an early walk that completely changed my mood",
            "越来越 · 一边…一边 · 听得懂 · 挺舒服的 · 习惯了",
            {
              0: [
                ["en", "I used to hate waking up early, until I accidentally woke up at seven on a Saturday and went for a walk through the neighborhood park."],
                ["zh-CN", "早上七点的公园，比我想象的还热闹。"],
                ["en", "The park at seven in the morning is livelier than I ever imagined. There's a group doing slow tai chi under the trees, two uncles playing chess on a stone bench, and someone practicing saxophone by the pond."],
                ["zh-CN", "我一边喝着热咖啡，一边慢慢往前走，觉得整个人都放松了。"],
                ["en", "Sipping hot coffee while strolling slowly forward, I felt my whole shoulders drop. Two aunties sitting on a bench notice my dog and immediately wave."],
                ["zh-CN", "这只小狗真可爱，它叫什么名字呀？"],
                ["en", "This little dog is so cute, what's its name? Six months ago I would've panicked and just smiled awkwardly — today, I caught every single word."],
                ["zh-CN", "我突然发现，她们聊天我竟然都听得懂了。"],
                ["en", "I suddenly realized I could actually understand everything they were chatting about! We ended up talking for five minutes about dogs, the weather, and where to buy the best peaches."],
                ["zh-CN", "刚开始来的时候觉得节奏太快，现在慢慢习惯了，越来越喜欢这里。"],
                ["en", "When I first got here it felt too fast — now I've gotten used to it and I'm liking it more and more."],
                ["zh-CN", "原来最好的练习不是坐在书桌前，就是早上出门散散步，跟邻居聊几句。"],
                ["en", "Turns out the best practice isn't sitting at a desk — it's just walking out the door in the morning and chatting with your neighbors. Feels really good."],
              ],
              1: [
                ["en", "Seven AM in the neighborhood park is a completely different world from rush hour."],
                ["zh-CN", "大爷们在下象棋，阿姨们在树荫下聊天，空气凉凉的，挺舒服的。"],
                ["en", "I was walking the dog with a paper cup of coffee when two neighbors stopped to say hi."],
                ["zh-CN", "我们一边遛狗一边聊了五分钟，从天气聊到哪家水果店的桃子最甜。"],
                ["en", "Halfway through the chat, it hit me — I wasn't translating in my head anymore."],
                ["zh-CN", "不知不觉，平时听着很快的话，现在大部分都能听得懂了。"],
                ["en", "Now Saturday morning walks are my favorite part of the whole week."],
                ["zh-CN", "习惯了这种节奏以后，真的越来越享受每天早上的这半个小时。"],
              ],
              2: [
                ["zh-CN", "以前周末我总是睡到中午，直到上周六不小心七点就醒了，干脆下楼去公园转转。"],
                ["zh-CN", "没想到早上的公园这么有意思，打太极的、下棋的、遛狗的，到处都是人，但一点都不吵。"],
                ["zh-CN", "我买了一杯热咖啡，一边喝一边沿着小路慢慢走，风吹过来挺舒服的。"],
                ["zh-CN", "路过长椅的时候，两位阿姨看到我的狗特别开心，马上拉着我聊了起来。"],
                ["zh-CN", "换作半年前，我肯定紧张得不知道怎么接话，可那天她们说的话我居然全都听得懂。"],
                ["zh-CN", "她们还热情地告诉我，路口那家小店的桃子最近特别甜，顺路可以买一点。"],
                ["zh-CN", "那一刻突然觉得，自己真的慢慢习惯了这里的生活，而且越来越喜欢这种日常的小瞬间。"],
              ],
            }
          ),
        ],
      },
    ],

    // ════════════════════════════════════════════════════════════════════════
    // SWEDISH (sv-SE) — Stockholm Fika, Rainy Ferries & Dry Humor
    // ════════════════════════════════════════════════════════════════════════
    "sv-SE": [
      {
        id: "sv-ch1", num: 1, minProf: 0, title: "Stockholm in the Rain",
        subtitle: "Warm cinnamon buns, missed ferries & cozy evening plans",
        tracks: [
          makeTrack(
            "1-1",
            "Missing the ferry to Djurgården",
            "Story: laughing in the rain & ducking in for fika",
            "vi hinner · precis · en fika · det gör inget · jättegott",
            {
              0: [
                ["en", "It's Friday afternoon in Stockholm, the harbor wind is freezing, and my friend Erik is convinced we can catch the four-fifteen ferry if we jog."],
                ["sv-SE", "Kom igen, vi hinner! Det är bara två minuter kvar."],
                ["en", "Come on, we'll make it, there's two minutes left! We run down to the pier just in time to watch the ferry pull away ten feet from the dock."],
                ["sv-SE", "Jaha, den gick precis. Typiskt."],
                ["en", "Well, it literally just left — classic! Erik stares at the water for two seconds, then starts laughing and shrugs."],
                ["sv-SE", "Det gör inget. Det kommer en till om tjugo minuter."],
                ["en", "Doesn't matter, another one comes in twenty minutes. Right across the street there's a warm bakery glowing like a lighthouse."],
                ["sv-SE", "Ska vi ta en snabb fika medan vi väntar?"],
                ["en", "Should we grab a quick coffee and pastry while we wait? Inside, it smells like fresh cardamom and roasted coffee. We order two coffees and two warm cinnamon buns."],
                ["sv-SE", "Två bryggkaffe och två kanelbullar, tack."],
                ["en", "We sit by the steamed-up window watching the rain bounce off the harbor, and suddenly missing that boat feels like a gift."],
                ["sv-SE", "Åh, den här bullen är jättegod. Vilken tur att vi missade båten."],
                ["en", "Oh, this bun is so good — what luck that we missed the boat! Honestly, that's Sweden in a nutshell: rush for two minutes, miss the ferry, and immediately turn it into the coziest twenty minutes of your week."],
              ],
              1: [
                ["en", "We sprinted down to Slussen pier in the drizzle — and watched the ferry ramp lift right in front of our noses."],
                ["sv-SE", "Erik bara skrattade och sa: jaha, den gick precis. Det gör inget."],
                ["en", "Instead of standing in the wind, we ducked straight into the bakery across the square."],
                ["sv-SE", "Det luktade nybakat i hela rummet, så vi tog två kaffe och varsin varm kanelbulle."],
                ["en", "By the window, watching the gray harbor light fade, nobody cared about the schedule anymore."],
                ["sv-SE", "Ibland är det faktiskt skönare att missa båten och ta en lugn fika istället."],
              ],
              2: [
                ["sv-SE", "I fredags sprang jag och Erik ner mot kajen vid Slussen för att hinna med båten ut till Djurgården."],
                ["sv-SE", "Vi hinner, ropade han, bara hundra meter kvar! Men precis när vi kom fram drog de upp landgången."],
                ["sv-SE", "Jaha, där gick den, sa han och började skratta i regnet. Det gör inget, nästa går om tjugo minuter."],
                ["sv-SE", "Istället för att stå och frysa gick vi direkt in på det lilla bageriet mittemot."],
                ["sv-SE", "Vi beställde två svarta kaffe och två nygräddade kanelbullar som fortfarande var varma."],
                ["sv-SE", "Vi satte oss vid fönstret och tittade ut över vattnet medan regnet slog mot rutan."],
                ["sv-SE", "Vilken tur att vi missade båten, sa Erik efter första tuggan. Det här var ju mycket bättre."],
              ],
            }
          ),
        ],
      },
    ],
  };

  // Language-isolated story expansion packs (zero cross-language mixing, zero grammar lectures!)
  const EXPANSIONS = {
    "es-AR": [
      {
        title: "Midnight Taxista Stories",
        subtitle: "Wild cab rides & unexpected Buenos Aires wisdom",
        tracks: [
          makeTrack(
            "exp-es-1",
            "The cab driver who knew every shortcut",
            "Story: racing the rain to catch a flight",
            "si hubiéramos salido · ni te preocupes · por suerte · llegamos",
            {
              0: [
                ["en", "It's six in the morning, it's pouring rain, and I'm sitting in the back of a taxi convinced I'm about to miss my flight."],
                ["es-AR", "Si hubiéramos salido diez minutos antes, no estaríamos clavados acá."],
                ["en", "If we'd left ten minutes earlier, we wouldn't be stuck here! The driver, an older guy named Osvaldo listening to quiet tango on the radio, just winks in the rearview mirror."],
                ["es-AR", "Ni te preocupes, pibe. Vos llegás al avión y hasta te sobra tiempo para un café."],
                ["en", "Don't even worry, kid — you're making that plane with time left over for a coffee. He takes a sudden left down a tiny cobblestone street I didn't even know existed."],
                ["es-AR", "Hace treinta años que manejo por acá, me conozco cada esquina de memoria."],
                ["en", "Thirty years driving this city, he knows every corner by heart. Ten minutes later we pop straight out onto the clear highway."],
                ["es-AR", "¿Viste? Por suerte doblamos justo a tiempo. En quince minutos estás en la puerta."],
                ["en", "See? Luckily we turned just in time — fifteen minutes and you're at the gate. He pulled up right on schedule, refused the extra tip, and wished me a great trip."],
                ["es-AR", "Buen viaje, disfrutá mucho y cuando vuelvas me contás."],
              ],
              1: [
                ["en", "Six AM traffic jam in the rain, and I'm already picturing my plane taking off without me."],
                ["es-AR", "Osvaldo me miró por el espejo tranquilo: ni te preocupes, llegamos de sobra."],
                ["en", "He cut through three tiny side streets and skipped twenty minutes of red lights like magic."],
                ["es-AR", "Si hubiéramos seguido por la avenida, todavía estaríamos parados en el mismo lugar."],
                ["en", "We hit the terminal with forty minutes to spare."],
                ["es-AR", "Le agradecí mil veces y me dijo sonriendo: para eso estamos, buen viaje."],
              ],
              2: [
                ["es-AR", "Seis de la mañana, lluvia fuerte y la avenida completamente trabada rumbo al aeropuerto."],
                ["es-AR", "Yo miraba el reloj cada diez segundos pensando que perdía el vuelo seguro."],
                ["es-AR", "El taxista, Osvaldo, iba escuchando radio bajito con una calma envidiable."],
                ["es-AR", "Ni te preocupes, me dijo. Si seguimos por acá no llegamos más, pero yo te saco en cinco minutos."],
                ["es-AR", "Dobló por una callecita empedrada, esquivó tres semáforos y salimos derecho a la autopista despejada."],
                ["es-AR", "Si hubiéramos seguido el mapa del celular, todavía estaríamos mirando las luces rojas."],
                ["es-AR", "Por suerte llegué con tiempo hasta para tomarme un cortado antes de embarcar."],
              ],
            }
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
            "Story: an unplanned summer evening out",
            "正好 · 顺路 · 聊了很久 · 真舒服 · 下次再来",
            {
              0: [
                ["en", "Warm summer night, breeze coming off the river, and we weren't even planning to eat — until we walked right past the smoking skewer stand."],
                ["zh-CN", "哇，好香啊！反正顺路，我们坐下来吃点吧。"],
                ["en", "Whoa, that smells amazing — it's right on the way anyway, let's sit down and grab a bite! We pull up two plastic chairs under the string lights."],
                ["zh-CN", "老板，来几串烤羊肉，再来两瓶冰啤酒。"],
                ["en", "Boss, a few lamb skewers and two ice-cold beers! Ten minutes later, we're laughing over sizzling skewers and cold drinks."],
                ["zh-CN", "这种夏天的晚上，吹着风聊天，真的太舒服了。"],
                ["en", "Summer nights like this — breeze blowing, just talking — nothing beats it. Before we knew it, an hour had vanished."],
                ["zh-CN", "不知不觉都快十二点了，下次我们再来这家吧。"],
              ],
              1: [
                ["en", "We only went out for a quick walk by the river, and ten minutes later we were sitting under yellow string lights."],
                ["zh-CN", "路过烧烤摊的时候闻着太香了，干脆顺路坐下来点了几个串。"],
                ["en", "Cold drinks, warm breeze, and zero rush to look at the clock."],
                ["zh-CN", "两个老朋友聊了很久，不知不觉就快半夜了，真舒服。"],
              ],
              2: [
                ["zh-CN", "夏天的晚上特别适合出门吹吹风，我们本来只是想沿着河边随便走走。"],
                ["zh-CN", "结果路过一家热闹的小烧烤摊，香味一下子把我们俩都勾住了。"],
                ["zh-CN", "反正顺路，干脆坐下来点了几串羊肉和两瓶冰饮料。"],
                ["zh-CN", "微风轻轻吹着，旁边全是聊天和笑声，整个人特别放松。"],
                ["zh-CN", "我们从工作聊到旅行，不知不觉聊了快两个小时，约好下次一定再来。"],
              ],
            }
          ),
        ],
      },
    ],
    "sv-SE": [
      {
        title: "Summer Cabin Weekend",
        subtitle: "Lake swims, late sunsets & slow mornings",
        tracks: [
          makeTrack(
            "exp-sv-1",
            "Midnight sun by the lake",
            "Story: losing track of time when the sky never gets dark",
            "så lugnt · klockan är redan · ska vi bada · helt magiskt",
            {
              0: [
                ["en", "It's eleven thirty at night at a tiny red cabin outside Stockholm, and the sky over the lake is still glowing pale pink."],
                ["sv-SE", "Kolla på himlen, det blir ju aldrig mörkt."],
                ["en", "Look at the sky, it literally never gets dark! You completely lose track of time out here."],
                ["sv-SE", "Vad är klockan egentligen? Oj, den är redan halv tolv."],
                ["en", "What time even is it? Whoa, it's already eleven thirty! My friend kicks off his shoes at the edge of the wooden dock."],
                ["sv-SE", "Ska vi bada en snabbis innan vi går in?"],
                ["en", "Quick swim before we go inside? The lake is freezing for three seconds and then completely magical."],
                ["sv-SE", "Det är så lugnt här ute. Helt magiskt."],
              ],
              1: [
                ["en", "Eleven thirty PM and the sky over the lake still looks like sunset."],
                ["sv-SE", "Vi tappade helt kollen på tiden ute på bryggan."],
                ["en", "One quick jump into the cold water and back up to warm tea on the porch."],
                ["sv-SE", "Så lugnt, så tyst, helt magiskt."],
              ],
              2: [
                ["sv-SE", "Det bästa med svensk sommar är när klockan är halv tolv på kvällen och himlen fortfarande lyser rosa över sjön."],
                ["sv-SE", "Vi satt ute på bryggan i tjocka tröjor och glömde helt bort tiden."],
                ["sv-SE", "Ska vi ta ett snabbt kvällsdopp, frågade han, och fem sekunder senare hoppade vi i."],
                ["sv-SE", "Vattnet var iskallt i början, men efteråt kändes allt så lugnt och helt magiskt."],
              ],
            }
          ),
        ],
      },
    ],
  };

  // Natural 3rd-language bridge moments (story-flavored, never lecture-y!)
  const BRIDGE_LINES = {
    "zh-CN|es-AR": [
      ["en", "Funny how in Buenos Aires a friend would react the exact same way —"],
      ["es-AR", "Tranqui, quedate un rato más que ya para de llover."],
      ["en", "And right here in Shanghai you hear that same warm vibe:"],
      ["zh-CN", "没关系，慢慢来，坐一会儿再走吧。"],
    ],
    "es-AR|zh-CN": [
      ["en", "Funny how in Shanghai a friend would tell you the exact same thing —"],
      ["zh-CN", "慢慢来，别着急，我们聊一会儿吧。"],
      ["en", "And in Buenos Aires it's that same warm rhythm:"],
      ["es-AR", "Tranqui, no hay apuro, quedate un rato más."],
    ],
    "sv-SE|es-AR": [
      ["en", "Same cozy friend vibe as Buenos Aires —"],
      ["es-AR", "No pasa nada, tomamos un café tranqui mientras esperamos."],
      ["en", "And here in Stockholm:"],
      ["sv-SE", "Det gör inget, vi tar en lugn fika medan vi väntar."],
    ],
    "es-AR|sv-SE": [
      ["en", "Same laid-back shrug you'd hear in Stockholm —"],
      ["sv-SE", "Det gör inget, vi tar det lugnt."],
      ["en", "And here in Buenos Aires:"],
      ["es-AR", "Tranqui, no pasa nada, vamos viendo."],
    ],
    "zh-CN|sv-SE": [
      ["en", "Same easygoing vibe you'd hear in Stockholm —"],
      ["sv-SE", "Det gör inget, vi tar en lugn fika."],
      ["en", "And right here in Putonghua:"],
      ["zh-CN", "没关系，我们坐一会儿慢慢聊。"],
    ],
    "sv-SE|zh-CN": [
      ["en", "Same warm rhythm you'd hear in Shanghai —"],
      ["zh-CN", "没关系，慢慢来，先喝点热的吧。"],
      ["en", "And here in Stockholm:"],
      ["sv-SE", "Det gör inget, vi tar en varm kaffe först."],
    ],
  };

  // Universal story-flavored bridge reactions per language (works for ANY target + bridge pair!)
  const BRIDGE_SNIPPETS = {
    "es-AR": {
      light: ["Tranqui, quedate un rato más que ya para de llover."],
      mid: ["Che, qué buena historia. A mí una vez me pasó exactamente lo mismo en Palermo.", "Al final cuando dejás de apurarte, la tarde sale mucho mejor."],
      heavy: ["Esperá, escuchá esta parte que es buenísima.", "En Buenos Aires diríamos lo mismo: tranqui, no pasa nada, vamos viendo.", "Te juro que esas noches improvisadas siempre terminan siendo las mejores."],
    },
    "zh-CN": {
      light: ["没关系，慢慢来，先坐一会儿吧。"],
      mid: ["真巧，我上次在上海也遇到过一模一样的事。", "其实不着急的时候，路上的小风景反而最有意思。"],
      heavy: ["等等，后面这段更有意思。", "换作在上海，朋友肯定也会说：别急，坐下来喝杯热的再走。", "越是没计划的晚上，往往越让人记得清楚。"],
    },
    "sv-SE": {
      light: ["Det gör inget, vi tar det lugnt och väntar lite."],
      mid: ["Så typiskt, precis samma sak hände mig i Stockholm förra veckan.", "Ibland blir det faktiskt mycket bättre när man slutar stressa."],
      heavy: ["Vänta, den här delen är bäst.", "I Sverige säger man bara: det löser sig, vi tar en kaffe så länge.", "De där oplanerade kvällarna är nästan alltid de man minns bäst."],
    },
    "fr-FR": {
      light: ["T'inquiète pas, on prend notre temps, il n'y a pas le feu."],
      mid: ["C'est dingue, il m'est arrivé exactement la même chose à Paris.", "Franchement, quand on arrête de courir, la soirée devient tout de suite meilleure."],
      heavy: ["Attends, écoute la suite, c'est trop bien.", "En français on dirait pareil : laisse tomber, on prend un café tranquille.", "C'est toujours les imprévus qui font les meilleurs souvenirs."],
    },
    "pt-BR": {
      light: ["Relaxa, fica mais um pouco que daqui a pouco a chuva passa."],
      mid: ["Nossa, aconteceu exatamente a mesma coisa comigo em São Paulo.", "No fim das contas, quando a gente desacelera, o dia fica bem melhor."],
      heavy: ["Espera, escuta essa parte agora.", "No Brasil a gente falaria igual: fica tranquilo, vai dar tudo certo.", "Sempre são esses momentos sem roteiro que marcam a gente."],
    },
    "ja-JP": {
      light: ["まあ、大丈夫だよ。少しゆっくりしよう。"],
      mid: ["わかる、僕も前に東京でまったく同じことがあったよ。", "急がないほうが、意外と楽しい発見があるんだよね。"],
      heavy: ["ちょっと待って、ここからが面白いんだよ。", "日本語でも同じ感じだね。まあいいか、とりあえずお茶でも飲もう。", "予定外の出来事って、あとから一番いい思い出になるよね。"],
    },
    "ko-KR": {
      light: ["괜찮아, 천천히 가자. 잠깐 쉬었다 가도 돼."],
      mid: ["진짜 신기하네, 나도 서울에서 똑같은 일을 겪은 적 있어.", "급하게 안 서두르면 오히려 하루가 훨씬 여유로워지더라."],
      heavy: ["잠깐, 이제부터가 진짜 재밌어.", "한국에서도 딱 이렇게 말해. 괜찮아, 일단 따뜻한 커피부터 마시자.", "계획 없이 흘러간 저녁이 결국 제일 오래 기억에 남더라."],
    },
    "it-IT": {
      light: ["Tranquillo, non c'è fretta, restiamo ancora un attimo."],
      mid: ["Incredibile, mi è successa la stessa identica cosa a Milano.", "Alla fine quando rallenti un po', la serata prende tutta un'altra piega."],
      heavy: ["Aspetta, senti adesso cosa succede.", "In italiano diremmo uguale: ma sì, dai, prendiamoci un caffè con calma.", "Sono sempre le serate improvvisate quelle che ricordi con il sorriso."],
    },
    "de-DE": {
      light: ["Kein Stress, wir haben Zeit, bleiben wir noch kurz hier."],
      mid: ["Echt verrückt, mir ist in Berlin genau das Gleiche passiert.", "Wenn man kurz durchatmet, wird der Abend meistens viel entspannter."],
      heavy: ["Warte mal, jetzt kommt der beste Teil.", "Auf Deutsch würden wir genauso sagen: halb so wild, trinken wir erst mal einen Kaffee.", "Am Ende sind genau diese ungeplanten Momente die schönsten."],
    },
  };

  // Expandable Language Catalog (1-click Add Language in Setup, native Azure voices + native scales)
  const LANGUAGE_CATALOG = {
    "fr-FR": {
      f: "fr-FR-DeniseNeural", m: "fr-FR-HenriNeural", tag: "fr-FR", label: "French", scale: "CEFR",
      sampleTitle: "Rainy bakery in Le Marais",
      sampleIntro: "C'est mardi matin, il pleut doucement, et ton ami t'envoie un message depuis la boulangerie du coin.",
      sampleLines: [
        ["fr-FR", "Salut, tu es réveillé ? Tu as dix minutes pour un café ?"],
        ["en", "Hey, are you awake? Got ten minutes for a coffee? You throw on your coat and walk down the block."],
        ["fr-FR", "Viens t'asseoir ici, il reste deux croissants tout chauds."],
        ["en", "Come sit here, there are two warm croissants left. Outside, umbrellas drift past the foggy window."],
        ["fr-FR", "Prends ton temps, on a toute la matinée devant nous."],
      ],
    },
    "pt-BR": {
      f: "pt-BR-FranciscaNeural", m: "pt-BR-AntonioNeural", tag: "pt-BR", label: "Brazilian Portuguese", scale: "CEFR",
      sampleTitle: "Warm cheese bread in Pinheiros",
      sampleIntro: "Chuva fina na rua, cheiro de café passado na hora, e uma mensagem chegando no celular.",
      sampleLines: [
        ["pt-BR", "E aí, tudo bem? Consegue descer rapidinho pra tomar um café?"],
        ["en", "Hey, how's it going? Can you head down quick for a coffee? Five minutes later you're at the corner counter."],
        ["pt-BR", "Senta aí, já pedi dois cafés e pão de queijo quentinho."],
        ["en", "Sit down, I already ordered two coffees and warm cheese bread straight out of the oven."],
        ["pt-BR", "Fica tranquilo, hoje o dia tá leve, sem pressa nenhuma."],
      ],
    },
    "ja-JP": {
      f: "ja-JP-NanamiNeural", m: "ja-JP-KeitaNeural", tag: "ja-JP", label: "Japanese", scale: "JLPT",
      sampleTitle: "Late train & hot ramen in Shimokitazawa",
      sampleIntro: "夜九時、少し肌寒い帰り道。駅の近くで小さなラーメン屋の明かりが見えた。",
      sampleLines: [
        ["ja-JP", "おつかれ！今、駅の近くにいるんだけど、ちょっと食べていかない？"],
        ["en", "Long day! I'm right by the station — want to grab a quick bite before heading home?"],
        ["ja-JP", "ここのスープ、雨の日に飲むと最高なんだよね。"],
        ["en", "The broth at this place hits different on a rainy night. Steam fogs up the wooden counter."],
        ["ja-JP", "急がなくていいよ。ゆっくり温まってから帰ろう。"],
      ],
    },
    "ko-KR": {
      f: "ko-KR-SunHiNeural", m: "ko-KR-InJoonNeural", tag: "ko-KR", label: "Korean", scale: "TOPIK",
      sampleTitle: "Rainy night alley in Seongsu",
      sampleIntro: "갑자기 비가 쏟아져서 골목 안 작은 카페로 뛰어 들어갔다.",
      sampleLines: [
        ["ko-KR", "어, 비 엄청 오네! 일단 여기 들어가서 좀 쉬자."],
        ["en", "Whoa, it's pouring — let's duck in here and catch our breath for a minute!"],
        ["ko-KR", "따뜻한 라떼 두 잔 주세요. 창가 자리 아직 남아 있네."],
        ["en", "Two hot lattes, please. Luckily the window seats are still open."],
        ["ko-KR", "괜찮아, 비 그칠 때까지 천천히 얘기하다 가자."],
      ],
    },
    "it-IT": {
      f: "it-IT-ElsaNeural", m: "it-IT-DiegoNeural", tag: "it-IT", label: "Italian", scale: "CEFR",
      sampleTitle: "Espresso at the corner bar",
      sampleIntro: "Sole tiepido sul marciapiede, tazzine che tintinnano al bancone, e una voce familiare.",
      sampleLines: [
        ["it-IT", "Ehi, che piacere vederti! Prendiamo un caffè al volo?"],
        ["en", "Hey, so good to see you! Want to grab a quick espresso at the bar?"],
        ["it-IT", "Due espressi e due cornetti caldi, per favore."],
        ["en", "Two espressos and two warm pastries, please. Two minutes later we're leaning against the marble counter laughing."],
        ["it-IT", "Dai, resta altri cinque minuti, raccontami com'è andata la settimana."],
      ],
    },
    "de-DE": {
      f: "de-DE-KatjaNeural", m: "de-DE-ConradNeural", tag: "de-DE", label: "German", scale: "CEFR",
      sampleTitle: "Sunday bakery run in Kreuzberg",
      sampleIntro: "Sonntagmorgen, frische Luft auf dem Gehweg, und der Geruch von warmen Brötchen an der Ecke.",
      sampleLines: [
        ["de-DE", "Hey, bist du schon wach? Holen wir uns schnell Kaffee an der Ecke?"],
        ["en", "Hey, are you up already? Want to grab quick coffee around the corner?"],
        ["de-DE", "Setz dich schon mal hin, ich bringe zwei heiße Tassen raus."],
        ["en", "Grab a seat outside, I'll bring two steaming cups out to the bench."],
        ["de-DE", "Kein Stress heute, wir lassen den Morgen einfach ruhig angehen."],
      ],
    },
    "es-MX": {
      f: "es-MX-DaliaNeural", m: "es-MX-JorgeNeural", tag: "es-MX", label: "Mexican Spanish", scale: "CEFR",
      sampleTitle: "Morning chilaquiles in Roma Norte",
      sampleIntro: "Mañana soleada bajo los árboles de la Roma y un mensaje de un amigo con hambre.",
      sampleLines: [
        ["es-MX", "Qué onda, ¿ya despertaste? ¿Vamos por un café y unos chilaquiles?"],
        ["en", "What's up, are you awake yet? Want to grab coffee and breakfast down the street?"],
        ["es-MX", "Pásale, siéntate aquí afuera que el clima está buenísimo."],
        ["en", "Come on in, sit outside here — the weather is unreal this morning."],
        ["es-MX", "Sin prisa, quédate un rato y platícame qué has hecho."],
      ],
    },
    "es-ES": {
      f: "es-ES-ElviraNeural", m: "es-ES-AlvaroNeural", tag: "es-ES", label: "Spanish (Spain)", scale: "CEFR",
      sampleTitle: "Late afternoon terrace in Madrid",
      sampleIntro: "Seis de la tarde en una plaza tranquila y una mesa libre justo al sol.",
      sampleLines: [
        ["es-ES", "Oye, ¿te apetece bajar un rato a la terraza de la esquina?"],
        ["en", "Hey, feel like heading down to the corner patio for a bit?"],
        ["es-ES", "Venga, siéntate que ahora mismo pido algo frío."],
        ["en", "Come on, sit down — I'll order something cold right now."],
        ["es-ES", "Qué a gusto se está aquí, sin mirar el reloj."],
      ],
    },
    "zh-HK": {
      f: "zh-HK-HiuGaaiNeural", m: "zh-HK-WanLungNeural", tag: "zh-HK", label: "Cantonese (HK)", scale: "HSK",
      sampleTitle: "Morning milk tea in Sheung Wan",
      sampleIntro: "朝早九點，茶餐廳入面好熱鬧，空氣入面全部都係奶茶香。",
      sampleLines: [
        ["zh-HK", "早晨呀！不如一齊落樓下飲杯熱奶茶啦。"],
        ["en", "Morning! Let's head downstairs together for a hot milk tea."],
        ["zh-HK", "唔使急，慢慢坐低食個菠蘿油先。"],
        ["en", "No rush at all — sit down and grab a warm pineapple bun first."],
      ],
    },
    "ru-RU": {
      f: "ru-RU-SvetlanaNeural", m: "ru-RU-DmitryNeural", tag: "ru-RU", label: "Russian", scale: "CEFR",
      sampleTitle: "Warm tea on a snowy evening",
      sampleIntro: "За окном тихо идёт снег, а в маленьком кафе на углу тепло и уютно.",
      sampleLines: [
        ["ru-RU", "Привет! Ты рядом? Заходи погреться, я уже заказал горячий чай."],
        ["en", "Hey! Are you nearby? Come warm up, I already ordered hot tea."],
        ["ru-RU", "Садись спокойно, никуда не спешим."],
        ["en", "Sit down and relax — we're in zero rush tonight."],
      ],
    },
    "nl-NL": {
      f: "nl-NL-ColetteNeural", m: "nl-NL-MaartenNeural", tag: "nl-NL", label: "Dutch", scale: "CEFR",
      sampleTitle: "Canal-side coffee in Amsterdam",
      sampleIntro: "De regen is net gestopt en de fietsen glimmen langs de gracht.",
      sampleLines: [
        ["nl-NL", "Hé, heb je tien minuten voor een snelle koffie op de hoek?"],
        ["en", "Hey, got ten minutes for a quick coffee on the corner?"],
        ["nl-NL", "Gezellig, ga lekker zitten, ik haal twee warme koppen."],
        ["en", "Cozy — grab a chair, I'll grab two hot cups."],
      ],
    },
    "tr-TR": {
      f: "tr-TR-EmelNeural", m: "tr-TR-AhmetNeural", tag: "tr-TR", label: "Turkish", scale: "CEFR",
      sampleTitle: "Ferry tea across the Bosphorus",
      sampleIntro: "Vapurda rüzgar serin ama ince belli bardakta çay sıcacık.",
      sampleLines: [
        ["tr-TR", "Selam, yetişebildin mi? Gel yanıma, iki sıcak çay aldım."],
        ["en", "Hey, did you make it? Come sit by me, I got two hot teas."],
        ["tr-TR", "Acele etme, manzaranın tadını çıkaralım."],
        ["en", "No rush — let's just enjoy the view across the water."],
      ],
    },
    "ar-SA": {
      f: "ar-SA-ZariyahNeural", m: "ar-SA-HamedNeural", tag: "ar-SA", label: "Arabic", scale: "CEFR",
      sampleTitle: "Evening cardamom coffee",
      sampleIntro: "مساء هادئ ورائحة القهوة بالهيل تملأ المكان.",
      sampleLines: [
        ["ar-SA", "أهلاً! عندك عشر دقائق نشرب قهوة سوا؟"],
        ["en", "Hey! Do you have ten minutes to grab coffee together?"],
        ["ar-SA", "تفضل اجلس، الجو اليوم رائع وهادئ."],
        ["en", "Come sit down, the evening air feels so calm today."],
      ],
    },
    "hi-IN": {
      f: "hi-IN-SwaraNeural", m: "hi-IN-MadhurNeural", tag: "hi-IN", label: "Hindi", scale: "CEFR",
      sampleTitle: "Monsoon chai at the corner stall",
      sampleIntro: "बाहर हल्की बारिश हो रही है और नुक्कड़ पर अदरक वाली चाय बन रही है।",
      sampleLines: [
        ["hi-IN", "अरे, बारिश शुरू हो गई! चलो गरम चाय पीते हैं।"],
        ["en", "Hey, the rain just started — let's grab some hot ginger chai!"],
        ["hi-IN", "आराम से बैठो, अभी कोई जल्दी नहीं है।"],
        ["en", "Sit back and relax, there's zero hurry right now."],
      ],
    },
  };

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
          `${label} · Starter scene`,
          {
            0: [
              ["en", `Here is your opening scene in ${label}. Sit back and let the rhythm wash over you.`],
              ...baseLines,
              ["en", `Whenever you want more ${label} stories, tap AI Live on the player or queue any topic you like.`],
            ],
            1: [
              ...(spec.sampleIntro ? [[code, spec.sampleIntro]] : []),
              ...baseLines,
            ],
            2: l2,
          }
        ),
      ],
    };
  }

  return { VOICE_PAIRS, CHAPTERS, EXPANSIONS, BRIDGE_LINES, BRIDGE_SNIPPETS, LANGUAGE_CATALOG, buildStarterChapter };
})();

