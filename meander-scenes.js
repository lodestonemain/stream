// Language Stream — Meandering Scene World & 18-Language Native Packs (v36)
// Zero rigid flashcard slots, zero colon setups, 100% continuous sensory meandering across all 18 languages.
(function (root) {
  "use strict";

  const VERSION = 36;
  const SCENES = [
  {
    "id": "cafe-window",
    "tods": [
      "early morning",
      "morning",
      "midday",
      "afternoon"
    ],
    "themeHint": "cafe-work",
    "activity": "sitting by the window at the corner cafe",
    "next": [
      "street-bakery",
      "park-bench",
      "rainy-bookstore",
      "neighborhood-market"
    ],
    "vocabSpec": {
      "my_cup": {
        "en": "my cup",
        "role": "core"
      },
      "my_fav_cup": {
        "en": "my favorite cup",
        "role": "core"
      },
      "another_cup": {
        "en": "another cup",
        "role": "core"
      },
      "what_do_i_do": {
        "en": "what do I do",
        "role": "core"
      },
      "another_please": {
        "en": "another cup, please",
        "role": "quote"
      },
      "to_nod": {
        "en": "to nod",
        "role": "bonus"
      },
      "she_turns": {
        "en": "she turns",
        "role": "core"
      },
      "on_the_table": {
        "en": "on the table",
        "role": "core"
      },
      "i_wait": {
        "en": "I wait",
        "role": "core"
      },
      "a_book": {
        "en": "a book",
        "role": "core"
      },
      "green": {
        "en": "green",
        "role": "core"
      },
      "a_computer": {
        "en": "a computer",
        "role": "core"
      },
      "the_window": {
        "en": "the window",
        "role": "core"
      },
      "a_dog": {
        "en": "a dog",
        "role": "core"
      },
      "steam": {
        "en": "steam",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Another cup, please.",
      "It's so calm in here today.",
      "I'll stay just a little longer."
    ],
    "flowSpecs": [
      "I'm sitting right by the window at this little corner cafe and my favorite cup is already empty.",
      "I catch the barista's eye, she gives a quick nod, and turns back toward the espresso machine.",
      "While I wait, I set my cup down on the wooden table and just let my eyes wander around the room.",
      "Over by the plant there is a guy absorbed in a thick book with a green cover, and someone else typing on a laptop.",
      "Outside the glass a small dog trots past on the sidewalk while warm steam curls up behind the counter.",
      "Honestly, mornings like this make me forget whatever rush I thought I was in."
    ],
    "beat0Opens": [
      "I'm tucked into a tiny stool by the glass at {coffeeSpot} in {area} right now, and honestly I didn't even notice how fast {day} {tod} is moving {userMoment}.",
      "You caught me hanging out near the window at {coffeeSpot} here in {city}, just taking a slow breath on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still sitting right here by the window at {coffeeSpot} in {area}, barely moved an inch since we paused.",
      "Back at my little corner spot in {coffeeSpot}, still nursing my caffeine habit here in {city}."
    ],
    "continueOpens": [
      "So yeah, I finally ducked inside {coffeeSpot} here in {area} and grabbed the little seat right next to the glass.",
      "Anyway, I wandered into {coffeeSpot} and claimed my usual corner by the front window."
    ],
    "arcA": [
      [
        {
          "en": "So I look down and realize my cup,"
        },
        {
          "w": "my_cup",
          "swapEn": "my cup"
        },
        {
          "en": "— actually"
        },
        {
          "w": "my_fav_cup"
        },
        {
          "en": "in fact — is already completely empty. I definitely want another one,"
        },
        {
          "w": "another_cup",
          "pause": 200
        },
        {
          "en": "So what do I do,"
        },
        {
          "w": "what_do_i_do"
        },
        {
          "en": "if I want another? I lift"
        },
        {
          "w": "my_cup",
          "raw": true
        },
        {
          "en": "just a little off the saucer and catch the barista's eye in a way that says,"
        },
        {
          "w": "another_please",
          "quote": true,
          "pause": 260
        }
      ],
      [
        {
          "en": "She catches my glance and gives a tiny nod."
        },
        {
          "bonus": "to_nod",
          "intro": "Oh, that's actually a fun word — to nod is",
          "outro": "by the way, even though that's a bit more advanced."
        },
        {
          "en": "Anyway, she gives that little nod and turns,"
        },
        {
          "w": "she_turns"
        },
        {
          "en": "back toward the espresso machine to pull another shot. I set"
        },
        {
          "w": "my_cup",
          "raw": true
        },
        {
          "en": "down on the table,"
        },
        {
          "w": "on_the_table"
        },
        {
          "en": "and just wait,"
        },
        {
          "w": "i_wait",
          "pause": 240
        }
      ],
      [
        {
          "en": "Looking around while I wait, there are a few other people tucked into the corners. One guy over by the plant is reading a book,"
        },
        {
          "w": "a_book",
          "swapEn": "a book"
        },
        {
          "en": "with a dark green cover,"
        },
        {
          "w": "green"
        },
        {
          "en": "and right next to him someone is leaning over a computer,"
        },
        {
          "w": "a_computer"
        },
        {
          "en": "with big headphones on, totally lost in their own world."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "I glance back over toward the counter and a little cloud of steam rises off the machine."
        },
        {
          "bonus": "steam",
          "intro": "Steam is",
          "outro": "by the way — kind of a great sensory word to have sitting in the back of your head."
        },
        {
          "en": "The barista wipes the rim of a fresh mug and sets it right down on the table,"
        },
        {
          "w": "on_the_table",
          "raw": true
        },
        {
          "en": "in front of me."
        }
      ],
      [
        {
          "en": "Right outside the window,"
        },
        {
          "w": "the_window",
          "swapEn": "the window"
        },
        {
          "en": "a scruffy little dog,"
        },
        {
          "w": "a_dog",
          "swapEn": "a dog"
        },
        {
          "en": "trots right past the glass dragging its owner toward the corner trees. The guy reading"
        },
        {
          "w": "a_book",
          "raw": true
        },
        {
          "en": "with the"
        },
        {
          "w": "green",
          "raw": true
        },
        {
          "en": "cover doesn't even blink, just flips another page."
        }
      ],
      [
        {
          "en": "I wrap my fingers around"
        },
        {
          "w": "my_cup",
          "raw": true
        },
        {
          "en": "and just sit there for a second watching the street wake up through"
        },
        {
          "w": "the_window",
          "raw": true
        },
        {
          "en": "while the morning hums along around {area}."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Oh nice, I can hear the espresso wand hissing behind the counter now, so I'm going to stay planted right here by the glass for another minute while that finishes.",
      "next": "cafe-window"
    },
    "exitDrifts": [
      {
        "line": "Alright, last sip done — I can smell warm dough drifting down the block from {bakery}, so let me toss a bill down and stretch my legs outside.",
        "next": "street-bakery"
      },
      {
        "line": "Okay, caffeine officially kicked in — let me step out into the air and cut over toward {park} for a few minutes.",
        "next": "park-bench"
      },
      {
        "line": "Actually, I keep staring at that guy's paperback and now I want to wander into that tiny bookstore two blocks over.",
        "next": "rainy-bookstore"
      }
    ]
  },
  {
    "id": "morning-kitchen",
    "tods": [
      "early morning",
      "morning"
    ],
    "themeHint": "daily-rhythm",
    "activity": "making coffee barefoot in the kitchen",
    "next": [
      "street-bakery",
      "cafe-window",
      "transit-ride"
    ],
    "vocabSpec": {
      "the_kitchen": {
        "en": "the kitchen",
        "role": "core"
      },
      "the_light": {
        "en": "the light",
        "role": "core"
      },
      "hot_water": {
        "en": "hot water",
        "role": "core"
      },
      "to_boil": {
        "en": "to boil",
        "role": "bonus"
      },
      "the_fridge": {
        "en": "the fridge",
        "role": "core"
      },
      "empty": {
        "en": "empty",
        "role": "core"
      },
      "cold_water": {
        "en": "cold water",
        "role": "core"
      },
      "a_lemon": {
        "en": "a lemon",
        "role": "core"
      },
      "a_spoon": {
        "en": "a spoon",
        "role": "core"
      },
      "the_window": {
        "en": "the window",
        "role": "core"
      },
      "the_street": {
        "en": "the street",
        "role": "core"
      },
      "my_keys": {
        "en": "my keys",
        "role": "core"
      },
      "the_door": {
        "en": "the door",
        "role": "core"
      },
      "sleepy": {
        "en": "sleepy",
        "role": "core"
      },
      "to_yawn": {
        "en": "to yawn",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "I need coffee first.",
      "There's nothing in here.",
      "Time to head outside."
    ],
    "flowSpecs": [
      "I'm standing barefoot in the kitchen while the morning light finally slides across the counter.",
      "I put hot water on for coffee and open the fridge hoping something magical appeared overnight.",
      "No luck at all, it's almost completely empty except for cold water and half a lemon.",
      "I stir my mug slowly with a small spoon and lean by the open window listening to the street wake up below.",
      "A neighbor's door clicks shut out in the hallway and a delivery van rumbles past down the block.",
      "Alright, I'm still a tiny bit sleepy, so grabbing my keys and walking out for real breakfast sounds way smarter."
    ],
    "beat0Opens": [
      "I literally just shuffled barefoot into the kitchen here in {area}, half awake on a {day} {tod} {userMoment}.",
      "Just got up over here in {city} — standing by the counter trying to boot my brain up on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still lingering in the kitchen here in {area}, debating whether I have the energy to pour a second mug.",
      "Barely made it two steps past the kitchen counter in {city} since we paused."
    ],
    "continueOpens": [
      "So I wandered back into the kitchen here in {area} while the apartment is still dead quiet.",
      "Anyway, I'm standing by the counter in {area} watching the morning light creep across the tiles."
    ],
    "arcA": [
      [
        {
          "en": "I'm standing in the kitchen,"
        },
        {
          "w": "the_kitchen",
          "swapEn": "the kitchen"
        },
        {
          "en": "watching the morning light,"
        },
        {
          "w": "the_light",
          "swapEn": "the light"
        },
        {
          "en": "hit the counter at that soft angle. First thing I do is heat up some hot water,"
        },
        {
          "w": "hot_water",
          "pause": 200
        },
        {
          "bonus": "to_boil",
          "intro": "By the way, to boil is",
          "outro": "— super handy little verb when you're staring at a kettle half asleep."
        }
      ],
      [
        {
          "en": "While that warms up, I pull open the fridge,"
        },
        {
          "w": "the_fridge",
          "swapEn": "the fridge"
        },
        {
          "en": "hoping breakfast somehow manifested overnight, and nope — basically empty,"
        },
        {
          "w": "empty",
          "pause": 180
        },
        {
          "en": "Just a bottle of cold water,"
        },
        {
          "w": "cold_water"
        },
        {
          "en": "and half a lonely lemon,"
        },
        {
          "w": "a_lemon"
        },
        {
          "en": "sitting on the top shelf."
        }
      ],
      [
        {
          "en": "I grab a little spoon,"
        },
        {
          "w": "a_spoon",
          "swapEn": "a spoon"
        },
        {
          "en": "pour the"
        },
        {
          "w": "hot_water",
          "raw": true
        },
        {
          "en": "into my mug, and walk over to lean by the window,"
        },
        {
          "w": "the_window",
          "swapEn": "the window"
        },
        {
          "en": "still a little sleepy,"
        },
        {
          "w": "sleepy",
          "pause": 220
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "Down on the street,"
        },
        {
          "w": "the_street",
          "swapEn": "the street"
        },
        {
          "en": "you can hear metal shutters rolling up and somebody whistling past the corner. I let out a huge yawn."
        },
        {
          "bonus": "to_yawn",
          "intro": "Oh, to yawn is",
          "outro": "by the way — kind of a funny word once you hear it out loud."
        }
      ],
      [
        {
          "en": "Out in the hallway a neighbor shuts their door,"
        },
        {
          "w": "the_door",
          "swapEn": "the door"
        },
        {
          "en": "way too enthusiastically for this hour. Meanwhile my"
        },
        {
          "w": "the_fridge",
          "raw": true
        },
        {
          "en": "is definitely still"
        },
        {
          "w": "empty",
          "raw": true
        },
        {
          "en": "so I'm not getting out of a bakery run today."
        }
      ],
      [
        {
          "en": "I rinse"
        },
        {
          "w": "a_spoon",
          "raw": true
        },
        {
          "en": "in the sink and spot my keys,"
        },
        {
          "w": "my_keys",
          "swapEn": "my keys"
        },
        {
          "en": "right next to the fruit bowl, which feels like the universe nudging me outside."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Let me lean on the windowsill for one more minute while the steam clears and see what the street looks like before I put shoes on.",
      "next": "morning-kitchen"
    },
    "exitDrifts": [
      {
        "line": "Okay, shoes on, keys in my pocket — I'm heading straight down to {bakery} before the warm trays disappear.",
        "next": "street-bakery"
      },
      {
        "line": "Honestly I'd rather let someone else pull a real shot today, so I'm walking down the block to {coffeeSpot}.",
        "next": "cafe-window"
      },
      {
        "line": "Wait, I just remembered I have to head across town in a bit, let me grab my bag and catch a ride.",
        "next": "transit-ride"
      }
    ]
  },
  {
    "id": "street-bakery",
    "tods": [
      "morning",
      "midday",
      "afternoon"
    ],
    "themeHint": "food-market",
    "activity": "walking down to the corner bakery",
    "next": [
      "cafe-window",
      "park-bench",
      "neighborhood-market"
    ],
    "vocabSpec": {
      "fresh_bread": {
        "en": "fresh bread",
        "role": "core"
      },
      "the_smell": {
        "en": "the smell",
        "role": "core"
      },
      "the_sidewalk": {
        "en": "the sidewalk",
        "role": "core"
      },
      "a_line": {
        "en": "a line",
        "role": "core"
      },
      "behind_glass": {
        "en": "behind the glass",
        "role": "core"
      },
      "warm": {
        "en": "warm",
        "role": "core"
      },
      "sweet": {
        "en": "sweet",
        "role": "core"
      },
      "to_whisper": {
        "en": "to murmur softly",
        "role": "bonus"
      },
      "my_turn": {
        "en": "my turn",
        "role": "core"
      },
      "two_of_these": {
        "en": "two of these",
        "role": "quote"
      },
      "a_paper_bag": {
        "en": "a paper bag",
        "role": "core"
      },
      "a_piece": {
        "en": "a piece",
        "role": "core"
      },
      "crunchy": {
        "en": "crunchy",
        "role": "bonus"
      },
      "the_corner": {
        "en": "the corner",
        "role": "core"
      }
    },
    "quoteSpecs": [
      "Two of these, please.",
      "Are those still warm?",
      "That smells incredible."
    ],
    "flowSpecs": [
      "The second I step onto the sidewalk, the smell of fresh bread from the corner bakery hits me from half a block away.",
      "There is already a short line spilling out the door while everyone cranes their necks to see what is behind the glass.",
      "Ahead of me an older woman chats softly with the baker and points at a tray that just came out warm and golden.",
      "When it's finally my turn, I ask for two of those sweet pastries and they slide them into a brown paper bag.",
      "The bag is still hot against my palm, and I honestly tear off a crunchy corner piece before I even reach the street corner.",
      "Walking back with warm bread in your hand is genuinely one of the best tiny joys of living here."
    ],
    "beat0Opens": [
      "You caught me halfway down the block in {area}, following my nose straight toward {bakery} on a {day} {tod} {userMoment}.",
      "I just stepped outside in {city} because the smell coming out of {bakery} on a {day} {tod} is honestly unfair {userMoment}."
    ],
    "resumeOpens": [
      "Still standing right outside {bakery} in {area}, pretending I'm only going to buy one thing.",
      "Just stepped out of {bakery} in {city} with a warm bag in my hand."
    ],
    "continueOpens": [
      "So I made it out the door and walked down toward {bakery} here in {area}, and yeah, zero regrets.",
      "Anyway, I'm cutting down the sidewalk toward {bakery} right now and {streetVibe} looks so good in this light."
    ],
    "arcA": [
      [
        {
          "en": "I'm not even ten feet onto the sidewalk,"
        },
        {
          "w": "the_sidewalk",
          "swapEn": "the sidewalk"
        },
        {
          "en": "and the smell,"
        },
        {
          "w": "the_smell",
          "swapEn": "the smell"
        },
        {
          "en": "of fresh bread,"
        },
        {
          "w": "fresh_bread",
          "pause": 200
        },
        {
          "en": "hits me like a magnet. There's a little line,"
        },
        {
          "w": "a_line"
        },
        {
          "en": "spilling out the doorway already."
        }
      ],
      [
        {
          "en": "Ahead of me an older neighbor is murmuring softly with the baker."
        },
        {
          "bonus": "to_whisper",
          "intro": "Oh, that's a nice subtle verb — to murmur softly is",
          "outro": "by the way, a little more literary, I just like the sound of it."
        },
        {
          "en": "She's pointing behind the glass,"
        },
        {
          "w": "behind_glass"
        },
        {
          "en": "at a tray that looks still warm,"
        },
        {
          "w": "warm"
        },
        {
          "en": "and slightly sweet,"
        },
        {
          "w": "sweet",
          "pause": 220
        }
      ],
      [
        {
          "en": "When it's finally my turn,"
        },
        {
          "w": "my_turn"
        },
        {
          "en": "I don't even overthink it, I just point at the fresh tray and say,"
        },
        {
          "w": "two_of_these",
          "quote": true,
          "pause": 260
        },
        {
          "en": "They slide them right into a paper bag,"
        },
        {
          "w": "a_paper_bag"
        },
        {
          "en": "and hand it across the counter."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "The second I step back onto"
        },
        {
          "w": "the_sidewalk",
          "raw": true
        },
        {
          "en": "I can feel how"
        },
        {
          "w": "warm",
          "raw": true
        },
        {
          "en": "the bread is inside"
        },
        {
          "w": "a_paper_bag",
          "raw": true
        },
        {
          "en": "against my fingers. Zero self-control — I immediately tear off a little piece,"
        },
        {
          "w": "a_piece",
          "pause": 200
        }
      ],
      [
        {
          "en": "The crust is ridiculously crunchy."
        },
        {
          "bonus": "crunchy",
          "intro": "Crunchy is",
          "outro": "by the way — one of those words that actually sounds like what it means."
        },
        {
          "en": "Honestly"
        },
        {
          "w": "the_smell",
          "raw": true
        },
        {
          "en": "of"
        },
        {
          "w": "fresh_bread",
          "raw": true
        },
        {
          "en": "fixes about eighty percent of my mood automatically."
        }
      ],
      [
        {
          "en": "I'm strolling past the corner,"
        },
        {
          "w": "the_corner",
          "swapEn": "the corner"
        },
        {
          "en": "now, crumbs on my sleeve, debating whether to sit down somewhere sunny with this bag."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Wait, I haven't even peeked inside the bag yet — let me step off to the side of the sidewalk and tear off a warm corner before it cools down.",
      "next": "street-bakery"
    },
    "exitDrifts": [
      {
        "line": "Okay, now I definitely need a coffee to go with this — {coffeeSpot} is literally two doors down.",
        "next": "cafe-window"
      },
      {
        "line": "Too nice out to eat walking — let me carry this warm bag over to {park} and snag a bench under the trees.",
        "next": "park-bench"
      },
      {
        "line": "While I'm already out with a bag in hand, let me drift past the open-air produce stalls down the street.",
        "next": "neighborhood-market"
      }
    ]
  },
  {
    "id": "neighborhood-market",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening"
    ],
    "themeHint": "food-market",
    "activity": "browsing the neighborhood produce stalls",
    "next": [
      "evening-cooking",
      "sunset-walk",
      "park-bench"
    ],
    "vocabSpec": {
      "a_bag": {
        "en": "a bag",
        "role": "core"
      },
      "tomatoes": {
        "en": "tomatoes",
        "role": "core"
      },
      "red": {
        "en": "red",
        "role": "core"
      },
      "ripe": {
        "en": "ripe",
        "role": "bonus"
      },
      "peaches": {
        "en": "peaches",
        "role": "core"
      },
      "a_taste": {
        "en": "a taste",
        "role": "core"
      },
      "fresh": {
        "en": "fresh",
        "role": "core"
      },
      "bread": {
        "en": "bread",
        "role": "core"
      },
      "too_much": {
        "en": "too much",
        "role": "core"
      },
      "i_pay": {
        "en": "I pay",
        "role": "core"
      },
      "heavy": {
        "en": "heavy",
        "role": "core"
      },
      "the_vendor": {
        "en": "the seller",
        "role": "core"
      },
      "a_bunch": {
        "en": "a bunch",
        "role": "core"
      },
      "to_weigh": {
        "en": "to weigh",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "How much is a kilo of these?",
      "These look really ripe.",
      "That's all, thanks."
    ],
    "flowSpecs": [
      "I walked into the neighborhood market with a cloth bag swearing I only needed a couple of ripe red tomatoes.",
      "Of course the seller behind the crates immediately holds out a slice of peach for a taste, and it's ridiculously sweet.",
      "Next thing I know I'm adding fresh herbs, a bunch of greens, and a loaf of crusty bread I definitely didn't plan on.",
      "He weighs everything on the old hanging scale while joking with the person standing behind me.",
      "I pay at the wooden counter, sling the cloth bag back over my shoulder, and realize I bought way too much again.",
      "My arm is getting a workout because the bag is genuinely heavy, which means I'm definitely cooking real food tonight."
    ],
    "beat0Opens": [
      "You caught me weaving between the produce crates here in {area} on a {day} {tod} {userMoment}, trying not to buy three times more than I can carry.",
      "I just wandered into the corner market in {city} for literally two ingredients on a {day} {tod} {userMoment}, and somehow my basket is already overflowing."
    ],
    "resumeOpens": [
      "Still wandering between the fruit stalls here in {area}, trying to remember the one thing I actually came for.",
      "Just paid at the produce counter in {area}, and my tote bag weighs about twice as much as planned."
    ],
    "continueOpens": [
      "So I swung by the neighborhood produce stalls here in {area} and immediately got sidetracked by the fruit crates.",
      "Anyway, I'm standing among the wooden crates in {area} right now, and everything smells like summer herbs and citrus."
    ],
    "arcA": [
      [
        {
          "en": "I walked in with one cloth bag,"
        },
        {
          "w": "a_bag",
          "swapEn": "a bag"
        },
        {
          "en": "swearing I only wanted a few tomatoes,"
        },
        {
          "w": "tomatoes"
        },
        {
          "en": "— nice deep red ones,"
        },
        {
          "w": "red",
          "pause": 200
        },
        {
          "bonus": "ripe",
          "intro": "Oh, ripe is",
          "outro": "by the way — super useful little word when you're gently poking fruit at a stall."
        }
      ],
      [
        {
          "en": "Then the seller,"
        },
        {
          "w": "the_vendor",
          "swapEn": "the seller"
        },
        {
          "en": "notices me eyeing a pyramid of peaches,"
        },
        {
          "w": "peaches"
        },
        {
          "en": "slices one open with a pocket knife, and holds out a tiny taste,"
        },
        {
          "w": "a_taste",
          "pause": 220
        },
        {
          "en": "Honestly, that's how they get me every single time — it's so fresh,"
        },
        {
          "w": "fresh"
        },
        {
          "en": "I immediately cave."
        }
      ],
      [
        {
          "en": "Before I know it, I've tossed in a bunch,"
        },
        {
          "w": "a_bunch"
        },
        {
          "en": "of herbs and some crusty bread,"
        },
        {
          "w": "bread"
        },
        {
          "en": "— way too much,"
        },
        {
          "w": "too_much",
          "pause": 200
        },
        {
          "en": "for one person, as usual."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "He drops my"
        },
        {
          "w": "tomatoes",
          "raw": true
        },
        {
          "en": "and"
        },
        {
          "w": "peaches",
          "raw": true
        },
        {
          "en": "onto the old metal scale to weigh them."
        },
        {
          "bonus": "to_weigh",
          "intro": "To weigh is",
          "outro": "by the way — nice practical verb you hear nonstop around markets."
        }
      ],
      [
        {
          "en": "I pay,"
        },
        {
          "w": "i_pay"
        },
        {
          "en": "at the counter and hoist"
        },
        {
          "w": "a_bag",
          "raw": true
        },
        {
          "en": "onto my shoulder, and wow, it is heavy,"
        },
        {
          "w": "heavy",
          "pause": 220
        },
        {
          "en": "Nothing says I'm staying home to cook like carrying five pounds of produce up the block."
        }
      ],
      [
        {
          "en": "At least everything is"
        },
        {
          "w": "fresh",
          "raw": true
        },
        {
          "en": "and I've got real"
        },
        {
          "w": "bread",
          "raw": true
        },
        {
          "en": "sticking right out the top of the tote like a movie cliché."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Hold on, I still haven't actually stepped up to the scale yet — let me wait behind these two people and see how heavy this haul really got.",
      "next": "neighborhood-market"
    },
    "exitDrifts": [
      {
        "line": "Alright, tote bag packed to the brim — let me haul all this back to my kitchen and start chopping things up.",
        "next": "evening-cooking"
      },
      {
        "line": "Let me take the slow walk home while the light turns golden over {area}, switching this bag from shoulder to shoulder.",
        "next": "sunset-walk"
      },
      {
        "line": "My arm needs a five-minute break already — let me cut through {park} and drop onto a bench for a second.",
        "next": "park-bench"
      }
    ]
  },
  {
    "id": "park-bench",
    "tods": [
      "morning",
      "midday",
      "afternoon"
    ],
    "themeHint": "weather-outdoors",
    "activity": "sitting on a bench under the trees in the park",
    "next": [
      "rainy-bookstore",
      "cafe-window",
      "sunset-walk",
      "corner-hangout"
    ],
    "vocabSpec": {
      "a_bench": {
        "en": "a bench",
        "role": "core"
      },
      "the_trees": {
        "en": "the trees",
        "role": "core"
      },
      "the_wind": {
        "en": "the wind",
        "role": "core"
      },
      "the_grass": {
        "en": "the grass",
        "role": "core"
      },
      "to_rustle": {
        "en": "to rustle",
        "role": "bonus"
      },
      "the_sun": {
        "en": "the sun",
        "role": "core"
      },
      "a_ball": {
        "en": "a ball",
        "role": "core"
      },
      "blue": {
        "en": "blue",
        "role": "core"
      },
      "a_dog": {
        "en": "a dog",
        "role": "core"
      },
      "a_bicycle": {
        "en": "a bicycle",
        "role": "core"
      },
      "the_path": {
        "en": "the path",
        "role": "core"
      },
      "cold_drink": {
        "en": "something cold",
        "role": "core"
      },
      "no_rush": {
        "en": "with no rush",
        "role": "core"
      },
      "a_shadow": {
        "en": "shade",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "What a good day to be outside.",
      "Nobody's in a rush out here.",
      "I love sitting under these trees."
    ],
    "flowSpecs": [
      "I dropped onto an empty wooden bench under the trees over at the park because staying indoors felt wrong today.",
      "A light wind keeps shifting the leaves overhead, throwing little moving patches of sun and shade across the grass.",
      "Over to my left two kids are chasing a bright blue ball while a huge lazy dog refuses to move an inch.",
      "Someone glides past along the gravel path on a bicycle, ringing their little bell just once around the turn.",
      "I stretch my legs out with no rush at all, watching people walk by carrying cold drinks and paperbacks.",
      "Five minutes out here in the open air genuinely resets my whole brain."
    ],
    "beat0Opens": [
      "I just grabbed a sunny wooden seat over at {park} in {area} on a {day} {tod} {userMoment}, because staying inside felt practically illegal.",
      "You caught me sitting under the branches at {park} here in {city}, soaking up a bit of {day} {tod} air {userMoment}."
    ],
    "resumeOpens": [
      "Still sitting on this same bench at {park} in {area}, watching the light shift through the branches.",
      "Barely moved from {park} since we paused — honestly it's way too nice out here to rush."
    ],
    "continueOpens": [
      "So I wandered over to {park} here in {area} and snagged an empty spot right under the branches.",
      "Anyway, I found a quiet corner at {park} and sat down for a minute while {weatherQuirk} drifts through."
    ],
    "arcA": [
      [
        {
          "en": "I dropped onto a wooden bench,"
        },
        {
          "w": "a_bench",
          "swapEn": "a bench"
        },
        {
          "en": "right under the trees,"
        },
        {
          "w": "the_trees",
          "swapEn": "the trees"
        },
        {
          "en": "and the wind,"
        },
        {
          "w": "the_wind"
        },
        {
          "en": "is moving through the branches overhead, throwing patterns across the grass,"
        },
        {
          "w": "the_grass",
          "pause": 220
        },
        {
          "bonus": "to_rustle",
          "intro": "That soft sound leaves make — to rustle is",
          "outro": "by the way, a little poetic, I just love how it rolls off the tongue."
        }
      ],
      [
        {
          "en": "Over to my left, two kids are sprinting after a bright blue ball —"
        },
        {
          "w": "a_ball"
        },
        {
          "en": "in loud neon"
        },
        {
          "w": "blue",
          "pause": 180
        },
        {
          "en": "— while a huge golden dog,"
        },
        {
          "w": "a_dog",
          "swapEn": "a dog"
        },
        {
          "en": "is lying totally flat in the sun,"
        },
        {
          "w": "the_sun"
        },
        {
          "en": "refusing to get involved."
        }
      ],
      [
        {
          "en": "A bicycle,"
        },
        {
          "w": "a_bicycle"
        },
        {
          "en": "coasts past along the path,"
        },
        {
          "w": "the_path"
        },
        {
          "en": "with a quick little bell ring, and for once nobody out here seems to be moving fast — everyone's just drifting with no rush,"
        },
        {
          "w": "no_rush",
          "pause": 240
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "I lean back on"
        },
        {
          "w": "a_bench",
          "raw": true
        },
        {
          "en": "and slide a couple inches into the shade."
        },
        {
          "bonus": "a_shadow",
          "intro": "Shade is",
          "outro": "by the way — essential vocabulary the second the afternoon warms up."
        },
        {
          "en": "Someone jogs past on"
        },
        {
          "w": "the_path",
          "raw": true
        },
        {
          "en": "while another guy strolls by holding something cold,"
        },
        {
          "w": "cold_drink",
          "pause": 200
        }
      ],
      [
        {
          "en": "That lazy"
        },
        {
          "w": "a_dog",
          "raw": true
        },
        {
          "en": "finally lifts one ear when"
        },
        {
          "w": "a_ball",
          "raw": true
        },
        {
          "en": "bounces right past its nose, decides it's not worth the effort, and flops straight back onto"
        },
        {
          "w": "the_grass",
          "raw": true
        },
        {
          "en": "Honestly, role model behavior."
        }
      ],
      [
        {
          "en": "Just sitting under"
        },
        {
          "w": "the_trees",
          "raw": true
        },
        {
          "en": "feeling"
        },
        {
          "w": "the_wind",
          "raw": true
        },
        {
          "en": "for five minutes clears my head faster than anything else."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Actually let me stay on this bench for a couple more minutes and slide over into the shade while the park does its thing.",
      "next": "park-bench"
    },
    "exitDrifts": [
      {
        "line": "Wait, I think a couple stray clouds are rolling in — let me wander over to that tiny secondhand bookstore a block from here.",
        "next": "rainy-bookstore"
      },
      {
        "line": "Okay, stretching my legs worked — let me head back toward {coffeeSpot} for a quick afternoon refill.",
        "next": "cafe-window"
      },
      {
        "line": "The light is starting to slant low through the branches, let me stand up and take the slow walk back through {area}.",
        "next": "sunset-walk"
      }
    ]
  },
  {
    "id": "rainy-bookstore",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening"
    ],
    "themeHint": "around-town",
    "activity": "browsing a tiny secondhand bookstore out of the rain",
    "next": [
      "cafe-window",
      "sunset-walk",
      "transit-ride",
      "corner-hangout"
    ],
    "vocabSpec": {
      "the_rain": {
        "en": "the rain",
        "role": "core"
      },
      "old_books": {
        "en": "old books",
        "role": "core"
      },
      "shelves": {
        "en": "the shelves",
        "role": "core"
      },
      "to_browse": {
        "en": "to browse",
        "role": "bonus"
      },
      "a_novel": {
        "en": "a novel",
        "role": "core"
      },
      "yellow": {
        "en": "yellow",
        "role": "core"
      },
      "a_page": {
        "en": "a page",
        "role": "core"
      },
      "the_middle": {
        "en": "the middle",
        "role": "core"
      },
      "a_cat": {
        "en": "a cat",
        "role": "core"
      },
      "sleeping": {
        "en": "sleeping",
        "role": "core"
      },
      "quiet": {
        "en": "quiet",
        "role": "core"
      },
      "the_roof": {
        "en": "the roof",
        "role": "core"
      },
      "the_door": {
        "en": "the door",
        "role": "core"
      },
      "dust": {
        "en": "dust",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "It smells like old paper in here.",
      "I love rainy afternoons like this.",
      "I'll just look around for a minute."
    ],
    "flowSpecs": [
      "I ducked into this tiny neighborhood bookstore just as light rain started tapping on the roof.",
      "The whole narrow room is packed floor to ceiling with old books and creaky wooden shelves.",
      "I love browsing aimlessly with no list, running my fingers across faded spines until something catches my eye.",
      "I pull down a thin novel with a worn yellow cover and flip straight to a random page right in the middle.",
      "Over in the back corner there is a big shop cat sleeping curled up on top of a stack of magazines.",
      "It's so quiet in here that you can hear every single raindrop hitting the front glass."
    ],
    "beat0Opens": [
      "I just ducked inside this tiny secondhand bookstore near {area} on a {day} {tod} {userMoment}, mostly because the sky looked suspicious.",
      "You caught me tucked between two tall wooden aisles in a little bookshop here in {city} on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still hiding out in this little bookstore in {area}, somehow ended up holding three paperbacks I didn't plan on.",
      "Still wandering the back aisle of this bookshop in {city} while the street outside slows down."
    ],
    "continueOpens": [
      "So I pushed open the wooden door of this little bookshop in {area}, and immediately the city noise dropped to a whisper.",
      "Anyway, I stepped into the corner bookstore here in {area} just to browse for five minutes."
    ],
    "arcA": [
      [
        {
          "en": "Right as I stepped in, the rain,"
        },
        {
          "w": "the_rain",
          "swapEn": "the rain"
        },
        {
          "en": "started lightly tapping on the roof,"
        },
        {
          "w": "the_roof"
        },
        {
          "en": "and the whole tiny place smells like old books,"
        },
        {
          "w": "old_books"
        },
        {
          "en": "and cedar wood. You know how good it feels to just browse with no plan?"
        },
        {
          "bonus": "to_browse",
          "intro": "To browse aimlessly is",
          "outro": "by the way — such a great everyday word once it clicks."
        }
      ],
      [
        {
          "en": "I drift along the shelves,"
        },
        {
          "w": "shelves",
          "swapEn": "the shelves"
        },
        {
          "en": "and pull down a thin novel,"
        },
        {
          "w": "a_novel"
        },
        {
          "en": "with a faded yellow cover,"
        },
        {
          "w": "yellow",
          "pause": 180
        },
        {
          "en": "I always flip straight to a random page,"
        },
        {
          "w": "a_page"
        },
        {
          "en": "somewhere near the middle,"
        },
        {
          "w": "the_middle"
        },
        {
          "en": "just to see if the first sentence hooks me."
        }
      ],
      [
        {
          "en": "It's so quiet,"
        },
        {
          "w": "quiet"
        },
        {
          "en": "back here that I almost didn't notice a huge orange cat,"
        },
        {
          "w": "a_cat"
        },
        {
          "en": "fast asleep — just sleeping,"
        },
        {
          "w": "sleeping",
          "pause": 220
        },
        {
          "en": "right on top of a stack of art magazines."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "A tiny shaft of light hits the top of"
        },
        {
          "w": "shelves",
          "raw": true
        },
        {
          "en": "and you can literally see specks of dust floating in the air."
        },
        {
          "bonus": "dust",
          "intro": "Dust is",
          "outro": "by the way — a little atmospheric, fits a secondhand shop way too well."
        },
        {
          "en": "Meanwhile"
        },
        {
          "w": "a_cat",
          "raw": true
        },
        {
          "en": "twitches one paw while"
        },
        {
          "w": "sleeping",
          "raw": true
        },
        {
          "en": "totally unbothered."
        }
      ],
      [
        {
          "en": "Somebody pushes open the door,"
        },
        {
          "w": "the_door",
          "swapEn": "the door"
        },
        {
          "en": "shakes out a wet umbrella, and brings in the cool scent of"
        },
        {
          "w": "the_rain",
          "raw": true
        },
        {
          "en": "I tuck that"
        },
        {
          "w": "yellow",
          "raw": true
        },
        {
          "en": "paperback back after reading one more"
        },
        {
          "w": "a_page",
          "raw": true
        }
      ],
      [
        {
          "en": "Honestly a"
        },
        {
          "w": "quiet",
          "raw": true
        },
        {
          "en": "room full of"
        },
        {
          "w": "old_books",
          "raw": true
        },
        {
          "en": "is a dangerous place to kill ten minutes because ten always turns into forty."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Actually let me check one last shelf in the back corner before I step back out into the drizzle.",
      "next": "rainy-bookstore"
    },
    "exitDrifts": [
      {
        "line": "Looks like the drizzle eased up — let me step back out and wander down toward {coffeeSpot} for something warm.",
        "next": "cafe-window"
      },
      {
        "line": "Okay, before I buy six books I can't carry, let me step outside and walk back through {area} as the light shifts.",
        "next": "sunset-walk"
      },
      {
        "line": "My phone just buzzed — looks like a friend is grabbing a table nearby, let me head over there.",
        "next": "corner-hangout"
      }
    ]
  },
  {
    "id": "transit-ride",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening"
    ],
    "themeHint": "around-town",
    "activity": "riding across town by the window",
    "next": [
      "neighborhood-market",
      "sunset-walk",
      "corner-hangout",
      "cafe-window"
    ],
    "vocabSpec": {
      "the_train": {
        "en": "the train",
        "role": "core"
      },
      "a_seat": {
        "en": "a seat",
        "role": "core"
      },
      "the_window": {
        "en": "the window",
        "role": "core"
      },
      "the_doors": {
        "en": "the doors",
        "role": "core"
      },
      "the_station": {
        "en": "the station",
        "role": "core"
      },
      "to_sway": {
        "en": "to sway",
        "role": "bonus"
      },
      "outside": {
        "en": "outside",
        "role": "core"
      },
      "a_backpack": {
        "en": "a backpack",
        "role": "core"
      },
      "their_phone": {
        "en": "a phone",
        "role": "core"
      },
      "two_stops": {
        "en": "two stops",
        "role": "core"
      },
      "the_sky": {
        "en": "the sky",
        "role": "core"
      },
      "rooftops": {
        "en": "the rooftops",
        "role": "core"
      },
      "my_stop": {
        "en": "my stop",
        "role": "core"
      },
      "a_bridge": {
        "en": "a bridge",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Two more stops.",
      "I love watching the city go by.",
      "Almost there."
    ],
    "flowSpecs": [
      "I caught the ride across town and somehow lucked into an empty seat right next to the window.",
      "The doors slide shut with a soft chime, we pull away from the station, and the whole car sways slightly around the curve.",
      "Outside the glass the neighborhood drifts past, little balconies, corner shops, and bright laundry lines.",
      "Across the aisle someone is half-asleep leaning on a backpack while another person grins down at a text on their phone.",
      "Only two stops left now as we glide over a wide bridge with the sky opening up above the rooftops.",
      "I tuck my headphones in, stand up near the doors, and wait for my stop."
    ],
    "beat0Opens": [
      "You caught me riding across {city} right now on a {day} {tod} {userMoment}, staring out the glass as the blocks blur past.",
      "I just hopped on transit heading back toward {area} on a {day} {tod} {userMoment}, snagging the exact window spot I wanted."
    ],
    "resumeOpens": [
      "Still rolling along across {city}, only a couple stops away from {area} now.",
      "Still parked by the window watching {city} slide past since we paused."
    ],
    "continueOpens": [
      "So I made it onto the ride heading across {city} just before the doors closed, and actually scored a seat.",
      "Anyway, I'm gliding across town right now watching the neighborhoods change outside the glass."
    ],
    "arcA": [
      [
        {
          "en": "I got lucky on the train,"
        },
        {
          "w": "the_train",
          "swapEn": "the train"
        },
        {
          "en": "and snagged an open seat,"
        },
        {
          "w": "a_seat"
        },
        {
          "en": "right by the window,"
        },
        {
          "w": "the_window",
          "swapEn": "the window"
        },
        {
          "en": "The doors,"
        },
        {
          "w": "the_doors"
        },
        {
          "en": "slide shut with a soft beep and we glide out of the station,"
        },
        {
          "w": "the_station",
          "pause": 220
        }
      ],
      [
        {
          "en": "Right as we hit the first curve, the whole car gives a gentle sway."
        },
        {
          "bonus": "to_sway",
          "intro": "Oh, to sway gently like that is",
          "outro": "by the way — slightly more descriptive word, kinda fun to know."
        },
        {
          "en": "Outside,"
        },
        {
          "w": "outside"
        },
        {
          "en": "the buildings open up and you can see all the rooftops,"
        },
        {
          "w": "rooftops"
        },
        {
          "en": "under the sky,"
        },
        {
          "w": "the_sky",
          "pause": 200
        }
      ],
      [
        {
          "en": "Across the aisle, somebody is hugging a huge backpack,"
        },
        {
          "w": "a_backpack"
        },
        {
          "en": "half-dozing, and the person next to them is smiling at a message on their phone,"
        },
        {
          "w": "their_phone"
        },
        {
          "en": "— always makes me wonder what kind of good news they just got."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "We cross over a wide bridge right now."
        },
        {
          "bonus": "a_bridge",
          "intro": "A bridge is",
          "outro": "by the way — easy one to picture while the view opens up."
        },
        {
          "en": "Looking"
        },
        {
          "w": "outside",
          "raw": true
        },
        {
          "en": "from"
        },
        {
          "w": "the_window",
          "raw": true
        },
        {
          "en": "the light across"
        },
        {
          "w": "the_sky",
          "raw": true
        },
        {
          "en": "makes even regular apartment blocks look cinematic."
        }
      ],
      [
        {
          "en": "Just two stops,"
        },
        {
          "w": "two_stops"
        },
        {
          "en": "left until my stop,"
        },
        {
          "w": "my_stop",
          "pause": 200
        },
        {
          "en": "The person with"
        },
        {
          "w": "a_backpack",
          "raw": true
        },
        {
          "en": "suddenly wakes up, checks the map in mild panic, realizes they're fine, and relaxes back into"
        },
        {
          "w": "a_seat",
          "raw": true
        }
      ],
      [
        {
          "en": "Alright, we're slowing down for"
        },
        {
          "w": "my_stop",
          "raw": true
        },
        {
          "en": "so let me stand up near"
        },
        {
          "w": "the_doors",
          "raw": true
        },
        {
          "en": "before they chime open."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Still got a couple more stops before I hop off, so let me just watch the rooftops roll past for another minute.",
      "next": "transit-ride"
    },
    "exitDrifts": [
      {
        "line": "Just stepped off at my stop — the neighborhood market is right around the corner, let me swing past real quick.",
        "next": "neighborhood-market"
      },
      {
        "line": "Back on solid ground in {area} right as the evening light starts turning warm — let me walk the slow way home.",
        "next": "sunset-walk"
      },
      {
        "line": "Hopped off right near the corner bar where my friend wanted to meet, let me go grab a sidewalk table.",
        "next": "corner-hangout"
      }
    ]
  },
  {
    "id": "sunset-walk",
    "tods": [
      "afternoon",
      "evening"
    ],
    "themeHint": "around-town",
    "activity": "walking home as the streetlights flicker on",
    "next": [
      "evening-cooking",
      "corner-hangout",
      "corner-kiosk",
      "balcony-night"
    ],
    "vocabSpec": {
      "the_sky": {
        "en": "the sky",
        "role": "core"
      },
      "orange": {
        "en": "orange",
        "role": "core"
      },
      "streetlights": {
        "en": "the streetlights",
        "role": "core"
      },
      "the_air": {
        "en": "the air",
        "role": "core"
      },
      "cool": {
        "en": "cool",
        "role": "core"
      },
      "twilight": {
        "en": "twilight",
        "role": "bonus"
      },
      "sidewalk_tables": {
        "en": "the tables outside",
        "role": "core"
      },
      "glasses": {
        "en": "glasses",
        "role": "core"
      },
      "laughing": {
        "en": "laughing",
        "role": "core"
      },
      "a_balcony": {
        "en": "a balcony",
        "role": "core"
      },
      "my_pockets": {
        "en": "my pockets",
        "role": "core"
      },
      "garlic": {
        "en": "garlic",
        "role": "core"
      },
      "my_building": {
        "en": "my building",
        "role": "core"
      },
      "to_flicker": {
        "en": "to glow",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "This is my favorite hour of the day.",
      "The air finally cooled down.",
      "Almost back home."
    ],
    "flowSpecs": [
      "I'm taking the slow way back through the neighborhood right as the sky turns a deep peach-orange.",
      "One by one the streetlights glow to life along the avenue while the evening air finally feels cool.",
      "People are already spilling onto the tables outside, glasses clinking, somebody laughing from a second-floor balcony.",
      "I tuck both hands into my pockets and cut down my favorite quiet side street.",
      "Out of an open kitchen window drifts the smell of toasted garlic and onions, which immediately makes me hungry.",
      "Two more blocks to my building, and honestly twilight in this city never gets old."
    ],
    "beat0Opens": [
      "I'm walking home through {area} right now as the sky shifts colors on a {day} {tod} {userMoment}.",
      "You caught me taking the long scenic loop back through {city} on a {day} {tod} {userMoment}, just as the evening settles in."
    ],
    "resumeOpens": [
      "Still wandering the last couple blocks home in {area} — the streetlights just came on.",
      "Just turned onto my quiet side street in {city}, night air feels way better now."
    ],
    "continueOpens": [
      "So I started walking back through {area} right as the light dropped behind the rooftops.",
      "Anyway, I'm strolling back down the block under {streetVibe} while the whole neighborhood shifts into evening mode."
    ],
    "arcA": [
      [
        {
          "en": "Look up and the sky,"
        },
        {
          "w": "the_sky",
          "swapEn": "the sky"
        },
        {
          "en": "just went that wild peach-orange —"
        },
        {
          "w": "orange"
        },
        {
          "en": "right above the rooflines — and the streetlights,"
        },
        {
          "w": "streetlights"
        },
        {
          "en": "are clicking on one by one down the avenue."
        }
      ],
      [
        {
          "en": "The air,"
        },
        {
          "w": "the_air",
          "swapEn": "the air"
        },
        {
          "en": "finally turned cool,"
        },
        {
          "w": "cool",
          "pause": 200
        },
        {
          "bonus": "twilight",
          "intro": "Oh, twilight — that ten-minute blue-gold hour — is",
          "outro": "by the way, slightly fancy word, fits this exact moment."
        }
      ],
      [
        {
          "en": "Everyone is spilling out onto the tables outside,"
        },
        {
          "w": "sidewalk_tables"
        },
        {
          "en": "with glasses,"
        },
        {
          "w": "glasses"
        },
        {
          "en": "clinking, and somewhere up on a balcony,"
        },
        {
          "w": "a_balcony"
        },
        {
          "en": "somebody is laughing,"
        },
        {
          "w": "laughing",
          "pause": 220
        },
        {
          "en": "so hard it's contagious."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "I tuck both hands into my pockets,"
        },
        {
          "w": "my_pockets"
        },
        {
          "en": "and watch the warm windows start to glow up and down the block."
        },
        {
          "bonus": "to_flicker",
          "intro": "To glow warmly is",
          "outro": "by the way — lovely little verb for evening walks."
        }
      ],
      [
        {
          "en": "Walking past an open ground-floor kitchen, the smell of garlic,"
        },
        {
          "w": "garlic"
        },
        {
          "en": "sizzling in a pan drifts right out into"
        },
        {
          "w": "the_air",
          "raw": true
        },
        {
          "en": "and instantly reminds me I haven't eaten in hours."
        }
      ],
      [
        {
          "en": "Only two blocks left to my building,"
        },
        {
          "w": "my_building"
        },
        {
          "en": "now — honestly walking home under"
        },
        {
          "w": "streetlights",
          "raw": true
        },
        {
          "en": "while"
        },
        {
          "w": "the_sky",
          "raw": true
        },
        {
          "en": "fades to dark blue is the best part of the day."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Still got two quiet blocks before I reach my front steps, so let me take the slow curve down the side street.",
      "next": "sunset-walk"
    },
    "exitDrifts": [
      {
        "line": "Alright, unlocking my front door now — that garlic smell down the block totally won, I'm heading straight into the kitchen.",
        "next": "evening-cooking"
      },
      {
        "line": "Wait, let me duck into the bright little corner shop downstairs real quick for sparkling water before I head up.",
        "next": "corner-kiosk"
      },
      {
        "line": "Made it upstairs and dropped my bag — let me crack the balcony door and breathe in the cool night air for a second.",
        "next": "balcony-night"
      }
    ]
  },
  {
    "id": "evening-cooking",
    "tods": [
      "evening",
      "night"
    ],
    "themeHint": "evening-home",
    "activity": "cooking a simple dinner in the kitchen",
    "next": [
      "balcony-night",
      "late-night-tea",
      "seaside-daydream"
    ],
    "vocabSpec": {
      "music": {
        "en": "music",
        "role": "core"
      },
      "garlic": {
        "en": "garlic",
        "role": "core"
      },
      "onion": {
        "en": "onion",
        "role": "core"
      },
      "olive_oil": {
        "en": "olive oil",
        "role": "core"
      },
      "the_pan": {
        "en": "the pan",
        "role": "core"
      },
      "to_simmer": {
        "en": "to simmer",
        "role": "bonus"
      },
      "the_heat": {
        "en": "the heat",
        "role": "core"
      },
      "salt": {
        "en": "salt",
        "role": "core"
      },
      "a_spoon": {
        "en": "a spoon",
        "role": "core"
      },
      "i_taste": {
        "en": "I taste",
        "role": "core"
      },
      "lemon": {
        "en": "lemon",
        "role": "core"
      },
      "a_bowl": {
        "en": "a bowl",
        "role": "core"
      },
      "warm_food": {
        "en": "warm food",
        "role": "core"
      },
      "a_pinch": {
        "en": "a pinch",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "That already smells amazing.",
      "Just a tiny bit more salt.",
      "Dinner is ready."
    ],
    "flowSpecs": [
      "I put some low music on in the kitchen and started chopping onion and garlic on the wooden board.",
      "Olive oil starts shimmering in the pan, and the second the garlic hits the heat the whole apartment smells like home.",
      "I turn the burner down low so everything can simmer slowly while I rinse a couple of dishes.",
      "I dip a wooden spoon in, taste it carefully, and decide it just needs a small pinch of salt and a squeeze of lemon.",
      "Cooking something simple at home always feels way better than scrolling delivery menus for thirty minutes.",
      "I pull a big bowl down from the shelf, pile in the warm food, and carry it toward the table."
    ],
    "beat0Opens": [
      "I just turned the stove on in my kitchen here in {area} on a {day} {tod} {userMoment}, throwing together {eveningFood} instead of overthinking dinner.",
      "You caught me chopping things up by the stove in {city} on a {day} {tod} {userMoment}, olive oil already warming in the skillet."
    ],
    "resumeOpens": [
      "Dinner is finally simmering away here in {area}, and the whole kitchen smells ten times better than ten minutes ago.",
      "Just pulled the pan off the stove here in {city} — perfect timing."
    ],
    "continueOpens": [
      "So I dropped my bag, washed my hands, and got the stove going here in {area} for a lazy homemade dinner.",
      "Anyway, I'm standing at the cutting board in {area} with a pan heating up and zero regrets about staying in."
    ],
    "arcA": [
      [
        {
          "en": "I put some quiet music,"
        },
        {
          "w": "music",
          "swapEn": "music"
        },
        {
          "en": "on in the background and start chopping onion,"
        },
        {
          "w": "onion"
        },
        {
          "en": "and garlic,"
        },
        {
          "w": "garlic"
        },
        {
          "en": "— honestly chopping vegetables is weirdly great thinking time."
        }
      ],
      [
        {
          "en": "A glug of olive oil,"
        },
        {
          "w": "olive_oil"
        },
        {
          "en": "goes into the pan,"
        },
        {
          "w": "the_pan",
          "swapEn": "the pan"
        },
        {
          "en": "and the second the"
        },
        {
          "w": "garlic",
          "raw": true
        },
        {
          "en": "hits the heat,"
        },
        {
          "w": "the_heat",
          "pause": 200
        },
        {
          "en": "the whole apartment instantly smells like a real home. Now I turn it down to simmer gently."
        },
        {
          "bonus": "to_simmer",
          "intro": "To simmer slowly is",
          "outro": "by the way — one of the best kitchen verbs to have."
        }
      ],
      [
        {
          "en": "I grab a wooden spoon,"
        },
        {
          "w": "a_spoon",
          "swapEn": "a spoon"
        },
        {
          "en": "give it a quick stir, and taste,"
        },
        {
          "w": "i_taste",
          "pause": 220
        },
        {
          "en": "Pretty close — definitely wants a touch of salt,"
        },
        {
          "w": "salt"
        },
        {
          "en": "and a squeeze of lemon,"
        },
        {
          "w": "lemon"
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "I toss in one last pinch of"
        },
        {
          "w": "salt",
          "raw": true
        },
        {
          "en": "between my fingers."
        },
        {
          "bonus": "a_pinch",
          "intro": "A pinch — like a pinch of salt — is",
          "outro": "by the way, super fun little everyday expression."
        },
        {
          "en": "Taste it again with"
        },
        {
          "w": "a_spoon",
          "raw": true
        },
        {
          "en": "— yep, that's the spot."
        }
      ],
      [
        {
          "en": "I click off"
        },
        {
          "w": "the_heat",
          "raw": true
        },
        {
          "en": "pull a deep bowl,"
        },
        {
          "w": "a_bowl"
        },
        {
          "en": "down from the cabinet, and scoop straight from"
        },
        {
          "w": "the_pan",
          "raw": true
        },
        {
          "en": "There's honestly nothing better than simple warm food,"
        },
        {
          "w": "warm_food",
          "pause": 220
        },
        {
          "en": "when you didn't even follow a recipe."
        }
      ],
      [
        {
          "en": "With the"
        },
        {
          "w": "music",
          "raw": true
        },
        {
          "en": "still humming softly, I rinse the cutting board so future-me doesn't hate me tomorrow."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Let me give this two more minutes to bubble down while I taste it one last time and grab a bowl.",
      "next": "evening-cooking"
    },
    "exitDrifts": [
      {
        "line": "Alright, bowl in hand — let me step over to the open balcony door for a minute while the steam cools down.",
        "next": "balcony-night"
      },
      {
        "line": "Dinner handled, pans rinsed — now I'm definitely putting water on for a quiet late-night mug of tea.",
        "next": "late-night-tea"
      },
      {
        "line": "Just noticed that faded coastal postcard taped to my fridge while I was wiping the counter — makes me want to plan a beach weekend.",
        "next": "seaside-daydream"
      }
    ]
  },
  {
    "id": "corner-hangout",
    "tods": [
      "afternoon",
      "evening",
      "night"
    ],
    "themeHint": "friends-plans",
    "activity": "waiting for a friend at a corner sidewalk table",
    "next": [
      "sunset-walk",
      "balcony-night",
      "late-night-tea",
      "corner-kiosk"
    ],
    "vocabSpec": {
      "a_table": {
        "en": "a table",
        "role": "core"
      },
      "a_friend": {
        "en": "a friend",
        "role": "core"
      },
      "late": {
        "en": "late",
        "role": "core"
      },
      "a_drink": {
        "en": "a drink",
        "role": "core"
      },
      "olives": {
        "en": "olives",
        "role": "core"
      },
      "to_toast": {
        "en": "to clink glasses",
        "role": "bonus"
      },
      "next_table": {
        "en": "the next table",
        "role": "core"
      },
      "a_movie": {
        "en": "a movie",
        "role": "core"
      },
      "the_waiter": {
        "en": "the waiter",
        "role": "core"
      },
      "a_tray": {
        "en": "a tray",
        "role": "core"
      },
      "my_phone": {
        "en": "my phone",
        "role": "core"
      },
      "five_minutes": {
        "en": "five minutes",
        "role": "quote"
      },
      "the_chairs": {
        "en": "the chairs",
        "role": "core"
      },
      "to_gesticulate": {
        "en": "to wave hands",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Almost there, five minutes.",
      "Same thing as usual, please.",
      "Good to finally catch up."
    ],
    "flowSpecs": [
      "I grabbed a tiny round table on the corner sidewalk waiting for a friend who is predictably ten minutes late.",
      "I already ordered a cold drink and a little dish of olives to pick at while watching the block.",
      "At the next table over, two people are passionately debating some movie they saw last night.",
      "A waiter weaves effortlessly between the chairs balancing a full tray on one palm without spilling a drop.",
      "Then my phone lights up on the table with the classic text: almost there, five minutes.",
      "Honestly I don't even mind waiting when the street out here is this good for people-watching."
    ],
    "beat0Opens": [
      "I'm sitting outside at a tiny corner spot in {area} on a {day} {tod} {userMoment}, holding down a table for a friend who is always ten minutes behind.",
      "You caught me people-watching from a corner sidewalk seat here in {city} on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still holding down our corner table here in {area} — my friend swears they're turning the corner any second.",
      "Still lounging at the sidewalk table in {city}, somehow half the olives are already gone."
    ],
    "continueOpens": [
      "So I snagged an open sidewalk table on the corner here in {area} before the evening crowd showed up.",
      "Anyway, I settled into a little corner chair outside in {area} waiting for my friend to wander over."
    ],
    "arcA": [
      [
        {
          "en": "I claimed a tiny round table,"
        },
        {
          "w": "a_table",
          "swapEn": "a table"
        },
        {
          "en": "out on the corner waiting for a friend,"
        },
        {
          "w": "a_friend"
        },
        {
          "en": "who is, predictably, a little late,"
        },
        {
          "w": "late",
          "pause": 200
        },
        {
          "en": "So I went ahead and ordered a cold drink,"
        },
        {
          "w": "a_drink"
        },
        {
          "en": "and a small bowl of olives,"
        },
        {
          "w": "olives"
        }
      ],
      [
        {
          "en": "Over at the next table,"
        },
        {
          "w": "next_table"
        },
        {
          "en": "two people are deep in an intense debate about a movie,"
        },
        {
          "w": "a_movie"
        },
        {
          "en": "and one of them just clinked glasses with the other mid-argument."
        },
        {
          "bonus": "to_toast",
          "intro": "To clink glasses or toast is",
          "outro": "by the way — always a solid verb to keep in your pocket."
        }
      ],
      [
        {
          "en": "Meanwhile the waiter,"
        },
        {
          "w": "the_waiter"
        },
        {
          "en": "glides between the chairs,"
        },
        {
          "w": "the_chairs"
        },
        {
          "en": "balancing a loaded tray,"
        },
        {
          "w": "a_tray"
        },
        {
          "en": "on one hand like it's physics magic."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "The guy arguing about"
        },
        {
          "w": "a_movie",
          "raw": true
        },
        {
          "en": "over at"
        },
        {
          "w": "next_table",
          "raw": true
        },
        {
          "en": "is waving both hands around so dramatically he nearly knocks over his water."
        },
        {
          "bonus": "to_gesticulate",
          "intro": "Waving your hands when you talk is",
          "outro": "by the way — a little more advanced, totally fits this neighborhood."
        }
      ],
      [
        {
          "en": "Then my phone,"
        },
        {
          "w": "my_phone",
          "swapEn": "my phone"
        },
        {
          "en": "buzzes right on"
        },
        {
          "w": "a_table",
          "raw": true
        },
        {
          "en": "and of course it's my"
        },
        {
          "w": "a_friend",
          "raw": true
        },
        {
          "en": "sending the universal lie:"
        },
        {
          "w": "five_minutes",
          "quote": true,
          "pause": 260
        }
      ],
      [
        {
          "en": "Which realistically means twelve, so I take another slow sip of"
        },
        {
          "w": "a_drink",
          "raw": true
        },
        {
          "en": "and steal two more"
        },
        {
          "w": "olives",
          "raw": true
        },
        {
          "en": "while the evening breeze drifts down the block."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Still got a few minutes before my friend actually turns the corner, so let me hang out right here and watch the sidewalk theater.",
      "next": "corner-hangout"
    },
    "exitDrifts": [
      {
        "line": "Alright, we wrapped up and split the bill — let me take a slow walk back down the avenue while the night is still mild.",
        "next": "sunset-walk"
      },
      {
        "line": "Made it back up to my apartment after catching up — let me step out onto the balcony for a quiet breath.",
        "next": "balcony-night"
      },
      {
        "line": "Stopped by the corner shop on the walk home to grab sparkling water before turning in.",
        "next": "corner-kiosk"
      }
    ]
  },
  {
    "id": "balcony-night",
    "tods": [
      "evening",
      "night",
      "late night"
    ],
    "themeHint": "weather-outdoors",
    "activity": "leaning out on the balcony in the night air",
    "next": [
      "late-night-tea",
      "seaside-daydream",
      "morning-kitchen"
    ],
    "vocabSpec": {
      "the_balcony": {
        "en": "the balcony",
        "role": "core"
      },
      "a_breeze": {
        "en": "a breeze",
        "role": "core"
      },
      "the_moon": {
        "en": "the moon",
        "role": "core"
      },
      "clouds": {
        "en": "clouds",
        "role": "core"
      },
      "to_linger": {
        "en": "to linger",
        "role": "bonus"
      },
      "across_street": {
        "en": "across the street",
        "role": "core"
      },
      "a_window": {
        "en": "a window",
        "role": "core"
      },
      "warm_light": {
        "en": "warm light",
        "role": "core"
      },
      "far_away": {
        "en": "far away",
        "role": "core"
      },
      "the_plants": {
        "en": "the plants",
        "role": "core"
      },
      "the_dark": {
        "en": "the dark",
        "role": "core"
      },
      "quiet": {
        "en": "quiet",
        "role": "core"
      },
      "stars": {
        "en": "stars",
        "role": "core"
      },
      "silence": {
        "en": "stillness",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "The night air feels so good.",
      "Look how quiet the block got.",
      "One more minute out here."
    ],
    "flowSpecs": [
      "I stepped out onto the balcony now that the city has finally dropped to a low evening hum.",
      "A soft breeze brushes across the railing while the moon peeks out behind a few thin clouds.",
      "Across the street one kitchen window is glowing with warm light while somebody cooks a late supper.",
      "Far away down the avenue you can hear a single scooter fade out into the dark.",
      "The little potted plants along the ledge sway slightly, and it's quiet enough to notice the stillness.",
      "Moments like this make me want to linger out here for five extra minutes before heading inside."
    ],
    "beat0Opens": [
      "I just cracked the glass door and stepped out onto the balcony here in {area} on a {day} {tod} {userMoment}, listening to {city} wind down.",
      "You caught me leaning on the railing overlooking the street in {city} on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still leaning out by the railing here in {area} — the street below barely has a car going by now.",
      "Still soaking up the night breeze over {city} since we left off."
    ],
    "continueOpens": [
      "So I stepped out onto the little balcony here in {area}, and the whole block feels like it exhaled.",
      "Anyway, I pushed the window wide open here in {area} to let {weatherQuirk} drift inside."
    ],
    "arcA": [
      [
        {
          "en": "Out here on the balcony,"
        },
        {
          "w": "the_balcony",
          "swapEn": "the balcony"
        },
        {
          "en": "there's a soft breeze,"
        },
        {
          "w": "a_breeze"
        },
        {
          "en": "brushing past, and the moon,"
        },
        {
          "w": "the_moon"
        },
        {
          "en": "is half-hiding behind a couple thin clouds,"
        },
        {
          "w": "clouds",
          "pause": 220
        }
      ],
      [
        {
          "en": "It's one of those nights where you just want to linger a few extra minutes."
        },
        {
          "bonus": "to_linger",
          "intro": "To linger or stay a bit longer is",
          "outro": "by the way — feels like the exact verb for this hour."
        },
        {
          "en": "Across the street,"
        },
        {
          "w": "across_street"
        },
        {
          "en": "a single window,"
        },
        {
          "w": "a_window"
        },
        {
          "en": "is glowing with warm light,"
        },
        {
          "w": "warm_light",
          "pause": 200
        },
        {
          "en": "— somebody's either cooking super late or reading in bed."
        }
      ],
      [
        {
          "en": "Far away,"
        },
        {
          "w": "far_away"
        },
        {
          "en": "a scooter hums and fades into the dark,"
        },
        {
          "w": "the_dark"
        },
        {
          "en": "and the plants,"
        },
        {
          "w": "the_plants"
        },
        {
          "en": "along the railing nod gently in the wind."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "It's genuinely quiet,"
        },
        {
          "w": "quiet"
        },
        {
          "en": "enough right now that you notice the stillness between sounds."
        },
        {
          "bonus": "silence",
          "intro": "That deep stillness is",
          "outro": "by the way — kind of grounding just to say out loud."
        }
      ],
      [
        {
          "en": "If you squint past the rooftops you can just make out a couple faint stars,"
        },
        {
          "w": "stars"
        },
        {
          "en": "above"
        },
        {
          "w": "the_moon",
          "raw": true
        },
        {
          "en": "while that"
        },
        {
          "w": "a_window",
          "raw": true
        },
        {
          "en": "over"
        },
        {
          "w": "across_street",
          "raw": true
        },
        {
          "en": "finally clicks off."
        }
      ],
      [
        {
          "en": "One last deep breath of"
        },
        {
          "w": "a_breeze",
          "raw": true
        },
        {
          "en": "out on"
        },
        {
          "w": "the_balcony",
          "raw": true
        },
        {
          "en": "before I slide the glass shut."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Honestly it's too peaceful to go back inside yet — let me stand out here for one more minute while the block goes completely still.",
      "next": "balcony-night"
    },
    "exitDrifts": [
      {
        "line": "Okay, getting slightly chilly out here — let me head back into the kitchen and put water on for a warm mug of tea.",
        "next": "late-night-tea"
      },
      {
        "line": "Looking at the moon up there just reminded me of that quiet beach weekend I keep daydreaming about.",
        "next": "seaside-daydream"
      },
      {
        "line": "Alright, stepping back inside and setting my coffee mug out on the counter so tomorrow morning me actually has a fighting chance.",
        "next": "morning-kitchen"
      }
    ]
  },
  {
    "id": "late-night-tea",
    "tods": [
      "evening",
      "night",
      "late night"
    ],
    "themeHint": "evening-home",
    "activity": "making a quiet mug of herbal tea late at night",
    "next": [
      "balcony-night",
      "seaside-daydream",
      "morning-kitchen"
    ],
    "vocabSpec": {
      "tea": {
        "en": "tea",
        "role": "core"
      },
      "a_mug": {
        "en": "a big mug",
        "role": "core"
      },
      "my_hands": {
        "en": "my hands",
        "role": "core"
      },
      "warmth": {
        "en": "warmth",
        "role": "core"
      },
      "to_unwind": {
        "en": "to unwind",
        "role": "bonus"
      },
      "the_couch": {
        "en": "the couch",
        "role": "core"
      },
      "my_shoes": {
        "en": "my shoes",
        "role": "core"
      },
      "the_lamp": {
        "en": "the lamp",
        "role": "core"
      },
      "soft": {
        "en": "soft",
        "role": "core"
      },
      "a_blanket": {
        "en": "a blanket",
        "role": "core"
      },
      "tomorrow": {
        "en": "tomorrow",
        "role": "core"
      },
      "slowly": {
        "en": "slowly",
        "role": "core"
      },
      "tired": {
        "en": "tired",
        "role": "core"
      },
      "to_steep": {
        "en": "to steep",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "That tastes so calming.",
      "Tomorrow can wait.",
      "Finally time to unwind."
    ],
    "flowSpecs": [
      "I'm heating water one last time in the quiet kitchen and dropping herbal tea into my favorite big mug.",
      "I let it steep for a couple minutes and wrap both hands around the ceramic just for the warmth.",
      "I carry it over to the couch, kick off my shoes, and switch off the overhead light leaving just one soft lamp.",
      "Pulling a blanket over my knees, I sip slowly and feel the whole day finally start to unwind.",
      "My eyes feel a little tired now, the good kind of tired after actually living a full day.",
      "Whatever is on the list for tomorrow can wait until the morning light shows up."
    ],
    "beat0Opens": [
      "You're up late too — I'm just steeping a mug of herbal tea in my kitchen in {area} on a {day} {tod} {userMoment}.",
      "I just sank onto the couch with a steaming mug here in {city} on a {day} {tod} {userMoment}, letting the whole day catch up."
    ],
    "resumeOpens": [
      "Still curled up on the couch here in {area} — my tea finally cooled down enough to actually drink.",
      "Still hanging out with my mug in {city} while the street outside is totally quiet."
    ],
    "continueOpens": [
      "So I boiled water one last time here in {area} and carried a hot mug over to the living room.",
      "Anyway, lights are turned down low now and I'm officially claiming the couch for the rest of the night."
    ],
    "arcA": [
      [
        {
          "en": "I drop a bag of herbal tea,"
        },
        {
          "w": "tea",
          "swapEn": "tea"
        },
        {
          "en": "into a big mug,"
        },
        {
          "w": "a_mug"
        },
        {
          "en": "and let it steep for a minute."
        },
        {
          "bonus": "to_steep",
          "intro": "To steep tea is",
          "outro": "by the way — super cozy little kitchen verb."
        },
        {
          "en": "Then I wrap both of my hands,"
        },
        {
          "w": "my_hands"
        },
        {
          "en": "right around the ceramic just for the warmth,"
        },
        {
          "w": "warmth",
          "pause": 220
        }
      ],
      [
        {
          "en": "I carry"
        },
        {
          "w": "a_mug",
          "raw": true
        },
        {
          "en": "over to the couch,"
        },
        {
          "w": "the_couch",
          "swapEn": "the couch"
        },
        {
          "en": "kick off my shoes,"
        },
        {
          "w": "my_shoes"
        },
        {
          "en": "and click on just the small corner lamp,"
        },
        {
          "w": "the_lamp"
        },
        {
          "en": "so the room goes nice and soft,"
        },
        {
          "w": "soft",
          "pause": 200
        }
      ],
      [
        {
          "en": "Honestly this is my favorite way to unwind after a long day."
        },
        {
          "bonus": "to_unwind",
          "intro": "To unwind or decompress is",
          "outro": "by the way — a little higher level, totally worth knowing."
        },
        {
          "en": "I pull up a blanket,"
        },
        {
          "w": "a_blanket"
        },
        {
          "en": "and sip slowly,"
        },
        {
          "w": "slowly",
          "pause": 220
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "Halfway through"
        },
        {
          "w": "tea",
          "raw": true
        },
        {
          "en": "I start feeling that good kind of tired,"
        },
        {
          "w": "tired"
        },
        {
          "en": "where your shoulders finally drop two inches without you even realizing they were up."
        }
      ],
      [
        {
          "en": "I think briefly about everything on my list for tomorrow,"
        },
        {
          "w": "tomorrow"
        },
        {
          "en": "and then immediately decide"
        },
        {
          "w": "tomorrow",
          "raw": true
        },
        {
          "en": "can figure itself out after coffee."
        }
      ],
      [
        {
          "en": "Sitting here under"
        },
        {
          "w": "a_blanket",
          "raw": true
        },
        {
          "en": "on"
        },
        {
          "w": "the_couch",
          "raw": true
        },
        {
          "en": "by the glow of"
        },
        {
          "w": "the_lamp",
          "raw": true
        },
        {
          "en": "makes the whole apartment feel like a tiny sanctuary."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Still got half a mug left, so I'm not moving an inch off this couch while it cools down.",
      "next": "late-night-tea"
    },
    "exitDrifts": [
      {
        "line": "Let me crack the balcony door for thirty seconds of cool night air before I turn in.",
        "next": "balcony-night"
      },
      {
        "line": "Sitting here half-asleep, my brain immediately drifts to daydreaming about waking up near the ocean instead of an alarm.",
        "next": "seaside-daydream"
      },
      {
        "line": "Let me walk this empty mug back into the kitchen and set everything up for tomorrow morning.",
        "next": "morning-kitchen"
      }
    ]
  },
  {
    "id": "seaside-daydream",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening",
      "night"
    ],
    "themeHint": "sea-travel",
    "activity": "daydreaming about a weekend escape to the coast",
    "next": [
      "cafe-window",
      "park-bench",
      "sunset-walk",
      "late-night-tea"
    ],
    "vocabSpec": {
      "the_coast": {
        "en": "the coast",
        "role": "core"
      },
      "the_sea": {
        "en": "the sea",
        "role": "core"
      },
      "the_water": {
        "en": "the water",
        "role": "core"
      },
      "warm_sand": {
        "en": "warm sand",
        "role": "core"
      },
      "the_waves": {
        "en": "the waves",
        "role": "core"
      },
      "the_tide": {
        "en": "the tide",
        "role": "bonus"
      },
      "the_rocks": {
        "en": "the rocks",
        "role": "core"
      },
      "a_boat": {
        "en": "a boat",
        "role": "core"
      },
      "white": {
        "en": "white",
        "role": "core"
      },
      "far_out": {
        "en": "far out",
        "role": "core"
      },
      "barefoot": {
        "en": "barefoot",
        "role": "core"
      },
      "salt_air": {
        "en": "salty air",
        "role": "core"
      },
      "a_weekend": {
        "en": "a weekend",
        "role": "core"
      },
      "the_horizon": {
        "en": "the horizon",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "I really need a weekend by the sea.",
      "Listen to those waves.",
      "Zero alarms tomorrow."
    ],
    "flowSpecs": [
      "I just caught sight of a faded coastal postcard on my wall and immediately started daydreaming about escaping to the coast.",
      "You know that moment when you can smell the salty air before you even catch sight of the sea?",
      "Walking barefoot over warm sand while small waves roll in and the tide creeps up toward the rocks.",
      "Far out near the horizon a single tiny white boat drifts along without a hurry in the world.",
      "Just dipping your feet into the cool water for a weekend with zero emails and zero morning alarms.",
      "Honestly I might actually look up train tickets out of town once I finish my day here."
    ],
    "beat0Opens": [
      "Funny enough, I'm staring at a faded beach postcard on my wall here in {area} on a {day} {tod} {userMoment}, completely daydreaming about skipping town.",
      "You caught my brain wandering way outside {city} on a {day} {tod} {userMoment}, plotting a spontaneous trip to the water."
    ],
    "resumeOpens": [
      "Still mentally halfway to the ocean from my apartment in {area} — definitely need a change of scenery soon.",
      "Still daydreaming about salt air and sand over here in {city} since we paused."
    ],
    "continueOpens": [
      "So my brain completely drifted off for a second, imagining taking a weekend out near the water.",
      "Anyway, staring out over {area} just put me in total coastal daydream mode."
    ],
    "arcA": [
      [
        {
          "en": "I keep thinking about taking a weekend,"
        },
        {
          "w": "a_weekend"
        },
        {
          "en": "out by the coast,"
        },
        {
          "w": "the_coast",
          "swapEn": "the coast"
        },
        {
          "en": "You know that moment when you smell the salty air,"
        },
        {
          "w": "salt_air"
        },
        {
          "en": "before you even see the sea,"
        },
        {
          "w": "the_sea",
          "pause": 220
        }
      ],
      [
        {
          "en": "Just walking barefoot,"
        },
        {
          "w": "barefoot"
        },
        {
          "en": "across warm sand,"
        },
        {
          "w": "warm_sand"
        },
        {
          "en": "while small waves,"
        },
        {
          "w": "the_waves"
        },
        {
          "en": "roll in and the tide creeps up."
        },
        {
          "bonus": "the_tide",
          "intro": "Oh, the tide is",
          "outro": "by the way — slightly more advanced word, weirdly satisfying to know."
        }
      ],
      [
        {
          "en": "Finding a quiet spot over by the rocks,"
        },
        {
          "w": "the_rocks"
        },
        {
          "en": "and just watching a tiny white boat —"
        },
        {
          "w": "a_boat"
        },
        {
          "en": "bright"
        },
        {
          "w": "white"
        },
        {
          "en": "— drifting far out,"
        },
        {
          "w": "far_out",
          "pause": 220
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "Out along the horizon, the sky and"
        },
        {
          "w": "the_water",
          "swapEn": "the water"
        },
        {
          "en": "basically blur into one pale stripe."
        },
        {
          "bonus": "the_horizon",
          "intro": "The horizon is",
          "outro": "by the way — easy to remember and great for travel stories."
        }
      ],
      [
        {
          "en": "Just sitting near"
        },
        {
          "w": "the_rocks",
          "raw": true
        },
        {
          "en": "listening to"
        },
        {
          "w": "the_waves",
          "raw": true
        },
        {
          "en": "with your feet in"
        },
        {
          "w": "warm_sand",
          "raw": true
        },
        {
          "en": "and zero notifications buzzing in your pocket."
        }
      ],
      [
        {
          "en": "Okay, back to reality in {city} — though seriously, a quick"
        },
        {
          "w": "a_weekend",
          "raw": true
        },
        {
          "en": "by"
        },
        {
          "w": "the_sea",
          "raw": true
        },
        {
          "en": "might be happening sooner than later."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Let me stay in that beach daydream for one more minute before real life in {city} pulls me back.",
      "next": "seaside-daydream"
    },
    "exitDrifts": [
      {
        "line": "Alright, snapping back to {area} — let me walk down to {coffeeSpot} and pretend I'm at a seaside patio.",
        "next": "cafe-window"
      },
      {
        "line": "Can't teleport to the beach right now, so {park} under the trees is the next best thing.",
        "next": "park-bench"
      },
      {
        "line": "Okay, back to the living room — let me put a mug of tea on instead.",
        "next": "late-night-tea"
      }
    ]
  },
  {
    "id": "corner-kiosk",
    "tods": [
      "afternoon",
      "evening",
      "night"
    ],
    "themeHint": "food-market",
    "activity": "ducking into the bright little corner shop",
    "next": [
      "sunset-walk",
      "balcony-night",
      "late-night-tea",
      "park-bench"
    ],
    "vocabSpec": {
      "corner_shop": {
        "en": "the corner shop",
        "role": "core"
      },
      "sparkling_water": {
        "en": "sparkling water",
        "role": "core"
      },
      "something_sweet": {
        "en": "something sweet",
        "role": "core"
      },
      "a_bell": {
        "en": "a bell",
        "role": "core"
      },
      "cold_bottles": {
        "en": "cold bottles",
        "role": "core"
      },
      "a_craving": {
        "en": "a craving",
        "role": "bonus"
      },
      "chocolate": {
        "en": "chocolate",
        "role": "core"
      },
      "dark": {
        "en": "dark",
        "role": "core"
      },
      "the_cashier": {
        "en": "the cashier",
        "role": "core"
      },
      "my_card": {
        "en": "my card",
        "role": "core"
      },
      "a_receipt": {
        "en": "a receipt",
        "role": "core"
      },
      "night_air": {
        "en": "the cool air",
        "role": "core"
      },
      "the_counter": {
        "en": "the counter",
        "role": "core"
      },
      "to_hum": {
        "en": "to hum",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Just these two things.",
      "No receipt needed, thanks.",
      "Have a good night."
    ],
    "flowSpecs": [
      "I ducked into the bright little corner shop down the block because a random craving hit out of nowhere.",
      "A tiny bell chimes over the doorway and the tall cooler along the back wall hums softly.",
      "I pull out a bottle of sparkling water from the rows of cold bottles and wander down the snack aisle.",
      "I definitely came in for water, yet somehow a bar of dark chocolate ends up in my hand too.",
      "At the counter the cashier gives a tired friendly smile, I tap my card, and wave off the receipt.",
      "Stepping back out into the cool night air with cold water and chocolate feels like a tiny victory."
    ],
    "beat0Opens": [
      "I just popped into the bright little corner shop down the block in {area} on a {day} {tod} {userMoment}, chasing a totally random snack craving.",
      "You caught me standing in front of the glowing drink cooler at the little shop near {area} on a {day} {tod} {userMoment}."
    ],
    "resumeOpens": [
      "Still pacing the tiny snack aisle here in {area}, way too indecisive over chocolate bars.",
      "Just stepped out of the corner shop in {city} with cold water and chocolate in hand."
    ],
    "continueOpens": [
      "So I ducked into the bright little corner shop downstairs in {area} for two minutes before heading up.",
      "Anyway, I pushed into the neighborhood shop on the corner because I suddenly wanted something cold and fizzy."
    ],
    "arcA": [
      [
        {
          "en": "I ducked into the corner shop,"
        },
        {
          "w": "corner_shop",
          "swapEn": "the corner shop"
        },
        {
          "en": "and a tiny bell,"
        },
        {
          "w": "a_bell"
        },
        {
          "en": "chimes above the door. Honestly I got hit by a totally random craving out of nowhere."
        },
        {
          "bonus": "a_craving",
          "intro": "A sudden craving is",
          "outro": "by the way — awesome everyday word you'll use constantly."
        }
      ],
      [
        {
          "en": "Along the back wall, rows of cold bottles,"
        },
        {
          "w": "cold_bottles"
        },
        {
          "en": "glow behind the glass. I reach in for sparkling water,"
        },
        {
          "w": "sparkling_water"
        },
        {
          "en": "— and then immediately drift down the snack shelf looking for something sweet,"
        },
        {
          "w": "something_sweet",
          "pause": 200
        }
      ],
      [
        {
          "en": "I spot a bar of dark chocolate —"
        },
        {
          "w": "chocolate"
        },
        {
          "en": "the extra"
        },
        {
          "w": "dark"
        },
        {
          "en": "kind — and carry both up to the counter,"
        },
        {
          "w": "the_counter",
          "pause": 220
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "The cooler behind me keeps humming away in the quiet shop."
        },
        {
          "bonus": "to_hum",
          "intro": "To hum softly like a fridge or a tune is",
          "outro": "by the way — neat little sound word."
        },
        {
          "en": "The cashier,"
        },
        {
          "w": "the_cashier"
        },
        {
          "en": "rings up my"
        },
        {
          "w": "sparkling_water",
          "raw": true
        },
        {
          "en": "and"
        },
        {
          "w": "chocolate",
          "raw": true
        },
        {
          "en": "with a sleepy grin."
        }
      ],
      [
        {
          "en": "I tap my card,"
        },
        {
          "w": "my_card"
        },
        {
          "en": "say I don't need a receipt,"
        },
        {
          "w": "a_receipt"
        },
        {
          "en": "and push back out under"
        },
        {
          "w": "a_bell",
          "raw": true
        },
        {
          "en": "into the cool air,"
        },
        {
          "w": "night_air",
          "pause": 220
        }
      ],
      [
        {
          "en": "Honestly, five minutes in"
        },
        {
          "w": "corner_shop",
          "raw": true
        },
        {
          "en": "always cures a late slump faster than anything."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Still standing in front of the register waiting my turn behind one guy buying batteries, give me a second.",
      "next": "corner-kiosk"
    },
    "exitDrifts": [
      {
        "line": "Got my water and chocolate — let me take a quick breather out on the balcony once I get upstairs.",
        "next": "balcony-night"
      },
      {
        "line": "Back out on the sidewalk, let me take the slow curve around the block while the night air feels this good.",
        "next": "sunset-walk"
      },
      {
        "line": "Headed straight back inside now — dark chocolate plus a hot mug of tea on the couch is elite.",
        "next": "late-night-tea"
      }
    ]
  },
  {
    "id": "desk-break",
    "tods": [
      "morning",
      "midday",
      "afternoon"
    ],
    "themeHint": "cafe-work",
    "activity": "taking a breather at the desk by the window",
    "next": [
      "cafe-window",
      "park-bench",
      "street-bakery",
      "neighborhood-market"
    ],
    "vocabSpec": {
      "my_desk": {
        "en": "my desk",
        "role": "core"
      },
      "the_screen": {
        "en": "the screen",
        "role": "core"
      },
      "a_notebook": {
        "en": "a notebook",
        "role": "core"
      },
      "a_pen": {
        "en": "a pen",
        "role": "core"
      },
      "my_chair": {
        "en": "my chair",
        "role": "core"
      },
      "to_stretch": {
        "en": "to stretch",
        "role": "bonus"
      },
      "a_glass": {
        "en": "a glass of water",
        "role": "core"
      },
      "the_clock": {
        "en": "the clock",
        "role": "core"
      },
      "a_message": {
        "en": "a message",
        "role": "core"
      },
      "a_bird": {
        "en": "a bird",
        "role": "core"
      },
      "outside": {
        "en": "outside",
        "role": "core"
      },
      "a_break": {
        "en": "a short break",
        "role": "core"
      },
      "my_jacket": {
        "en": "my jacket",
        "role": "core"
      },
      "to_procrastinate": {
        "en": "to put things off",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "I need a quick break.",
      "I've been staring at this too long.",
      "Time for some fresh air."
    ],
    "flowSpecs": [
      "I'm sitting at my desk staring at way too many open tabs on the screen, pretending I'm about to clear my inbox.",
      "Next to my keyboard sits an open notebook, a blue pen, and a half-empty glass of water.",
      "I push my chair back to stretch my shoulders and glance up at the clock — somehow two hours vanished.",
      "My phone lights up with a quick message, and right outside the window a tiny bird lands on the ledge.",
      "Honestly, staring at pixels turns my brain into soup, so taking a short break feels completely justified.",
      "Let me grab my jacket off the back of the chair and step outside for ten minutes."
    ],
    "beat0Opens": [
      "Honestly thanks for the distraction — I was staring at twenty open tabs at my desk here in {area} on a {day} {tod} {userMoment}.",
      "You caught me leaning back from my laptop in {city} on a {day} {tod} {userMoment}, trying to remember what I even opened this document for."
    ],
    "resumeOpens": [
      "Still at my desk in {area}, and somehow my to-do list got longer while you were away.",
      "Back at the desk here in {city}, definitely ready to look away from the screen for a bit."
    ],
    "continueOpens": [
      "So I sat down at my desk here in {area}, answered exactly two emails, and immediately got distracted by the window.",
      "Anyway, I'm leaning back in my chair by the window taking a breather from the screen."
    ],
    "arcA": [
      [
        {
          "en": "I'm parked at my desk,"
        },
        {
          "w": "my_desk",
          "swapEn": "my desk"
        },
        {
          "en": "staring at the screen,"
        },
        {
          "w": "the_screen"
        },
        {
          "en": "with an open notebook,"
        },
        {
          "w": "a_notebook"
        },
        {
          "en": "and a pen,"
        },
        {
          "w": "a_pen"
        },
        {
          "en": "doing basically nothing useful. I push my chair,"
        },
        {
          "w": "my_chair"
        },
        {
          "en": "back to stretch."
        },
        {
          "bonus": "to_stretch",
          "intro": "To stretch your arms or legs is",
          "outro": "by the way — super handy everyday verb."
        }
      ],
      [
        {
          "en": "I take a sip from a glass of water,"
        },
        {
          "w": "a_glass"
        },
        {
          "en": "and glance at the clock,"
        },
        {
          "w": "the_clock"
        },
        {
          "en": "— how did half the afternoon already disappear? Classic putting things off."
        },
        {
          "bonus": "to_procrastinate",
          "intro": "To put things off or procrastinate is",
          "outro": "by the way, definitely one I use way too often."
        }
      ],
      [
        {
          "en": "Just then a message,"
        },
        {
          "w": "a_message"
        },
        {
          "en": "pops up on the corner of"
        },
        {
          "w": "the_screen",
          "raw": true
        },
        {
          "en": "and right outside,"
        },
        {
          "w": "outside"
        },
        {
          "en": "a tiny bird,"
        },
        {
          "w": "a_bird"
        },
        {
          "en": "hops straight onto the windowsill like it's judging my productivity."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "That little"
        },
        {
          "w": "a_bird",
          "raw": true
        },
        {
          "en": "tilts its head, decides I'm boring, and takes off back over the street. Honestly it's right — I need a short break,"
        },
        {
          "w": "a_break",
          "pause": 220
        }
      ],
      [
        {
          "en": "I cap"
        },
        {
          "w": "a_pen",
          "raw": true
        },
        {
          "en": "shut"
        },
        {
          "w": "a_notebook",
          "raw": true
        },
        {
          "en": "and pull my jacket,"
        },
        {
          "w": "my_jacket"
        },
        {
          "en": "off the back of"
        },
        {
          "w": "my_chair",
          "raw": true
        }
      ],
      [
        {
          "en": "Leaving"
        },
        {
          "w": "my_desk",
          "raw": true
        },
        {
          "en": "for fifteen minutes always saves me an hour of staring blankly at"
        },
        {
          "w": "the_screen",
          "raw": true
        }
      ]
    ],
    "lingerDrift": {
      "line": "Let me scribble down one last reminder in my notebook before I actually stand up and escape this desk.",
      "next": "desk-break"
    },
    "exitDrifts": [
      {
        "line": "Laptop shut — I'm walking down the block to {coffeeSpot} for a change of scenery.",
        "next": "cafe-window"
      },
      {
        "line": "I need real trees and daylight — let me loop over to {park} for ten minutes.",
        "next": "park-bench"
      },
      {
        "line": "Suddenly starving — let me walk down to {bakery} and grab something warm.",
        "next": "street-bakery"
      }
    ]
  },
  {
    "id": "rain-awning",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening"
    ],
    "themeHint": "weather-outdoors",
    "activity": "waiting out a sudden downpour under a shop awning",
    "next": [
      "cafe-window",
      "rainy-bookstore",
      "transit-ride",
      "sunset-walk"
    ],
    "vocabSpec": {
      "sudden_rain": {
        "en": "sudden rain",
        "role": "core"
      },
      "an_umbrella": {
        "en": "an umbrella",
        "role": "core"
      },
      "puddles": {
        "en": "puddles",
        "role": "core"
      },
      "wet_street": {
        "en": "the wet street",
        "role": "core"
      },
      "to_pour": {
        "en": "to pour down",
        "role": "bonus"
      },
      "a_stranger": {
        "en": "a stranger",
        "role": "core"
      },
      "a_smile": {
        "en": "a smile",
        "role": "core"
      },
      "red_coat": {
        "en": "a red coat",
        "role": "core"
      },
      "cars": {
        "en": "the cars",
        "role": "core"
      },
      "footprints": {
        "en": "wet shoes",
        "role": "core"
      },
      "clouds": {
        "en": "dark clouds",
        "role": "core"
      },
      "clearing_up": {
        "en": "clearing up",
        "role": "core"
      },
      "fresh_air": {
        "en": "fresh air",
        "role": "core"
      },
      "a_reflection": {
        "en": "a reflection",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Of course I forgot my umbrella.",
      "It'll pass in five minutes.",
      "Look how shiny the street looks."
    ],
    "flowSpecs": [
      "I got caught out on the block by sudden rain with no umbrella, so I'm standing tucked under a dry shop awning.",
      "It is really pouring down now, turning the wet street into a mirror full of puddles and bright car reflections.",
      "Next to me a stranger shakes out their sleeve and we trade that universal little half-smile about the weather.",
      "Somebody sprints across the crosswalk in a bright red coat trying to save their shoes from the curb.",
      "Up above, the dark clouds are already splitting slightly along the edge — it looks like it's clearing up fast.",
      "Honestly the fresh air right after a quick city shower smells incredible."
    ],
    "beat0Opens": [
      "Well, this was unexpected — I just ducked under a dry storefront awning here in {area} on a {day} {tod} {userMoment}, watching the sky open up.",
      "You caught me waiting out a sudden shower under a shop overhang in {city} on a {day} {tod} {userMoment}, naturally with zero umbrella."
    ],
    "resumeOpens": [
      "Still tucked under this awning in {area} — looks like the rain is finally losing steam.",
      "Still dry under the overhang here in {city}, watching the puddles shrink."
    ],
    "continueOpens": [
      "So of course the second I stepped out in {area}, the sky opened up and chased me under the nearest awning.",
      "Anyway, I'm taking shelter under a striped shop canopy right now watching the sidewalk turn shiny."
    ],
    "arcA": [
      [
        {
          "en": "Out of nowhere we got hit with sudden rain,"
        },
        {
          "w": "sudden_rain"
        },
        {
          "en": "and naturally I left home without an umbrella,"
        },
        {
          "w": "an_umbrella",
          "pause": 200
        },
        {
          "en": "Right now it's genuinely pouring down."
        },
        {
          "bonus": "to_pour",
          "intro": "When rain really pours down like this, that verb is",
          "outro": "by the way — way more vivid than just saying it's raining."
        }
      ],
      [
        {
          "en": "Big puddles,"
        },
        {
          "w": "puddles"
        },
        {
          "en": "are already forming along the wet street,"
        },
        {
          "w": "wet_street"
        },
        {
          "en": "as the cars,"
        },
        {
          "w": "cars"
        },
        {
          "en": "hiss past through the spray. Standing right beside me under the canopy, a stranger,"
        },
        {
          "w": "a_stranger"
        },
        {
          "en": "looks up at the sky and gives me a dry little smile,"
        },
        {
          "w": "a_smile",
          "pause": 220
        }
      ],
      [
        {
          "en": "Across the street someone dashes for the corner in a bright red coat,"
        },
        {
          "w": "red_coat"
        },
        {
          "en": "leaping over the curb to avoid wet shoes,"
        },
        {
          "w": "footprints"
        },
        {
          "en": "— honestly impressive athleticism."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "Look down at"
        },
        {
          "w": "puddles",
          "raw": true
        },
        {
          "en": "and every neon sign has a shaky reflection dancing across the pavement."
        },
        {
          "bonus": "a_reflection",
          "intro": "A reflection is",
          "outro": "by the way — nice visual word when the whole street turns glossy."
        }
      ],
      [
        {
          "en": "Up above, the dark clouds,"
        },
        {
          "w": "clouds"
        },
        {
          "en": "are already breaking open on the far side — it's clearing up,"
        },
        {
          "w": "clearing_up",
          "pause": 200
        },
        {
          "en": "and that clean fresh air,"
        },
        {
          "w": "fresh_air"
        },
        {
          "en": "after a quick shower hits so nicely."
        }
      ],
      [
        {
          "en": "The"
        },
        {
          "w": "a_stranger",
          "raw": true
        },
        {
          "en": "next to me tests the air with one hand, gives another quick"
        },
        {
          "w": "a_smile",
          "raw": true
        },
        {
          "en": "and steps back out onto"
        },
        {
          "w": "wet_street",
          "raw": true
        }
      ]
    ],
    "lingerDrift": {
      "line": "Give it sixty more seconds under this dry awning — I can literally see blue sky sneaking past the dark clouds now.",
      "next": "rain-awning"
    },
    "exitDrifts": [
      {
        "line": "Down to a few stray drops now — let me duck into {coffeeSpot} around the corner and warm up.",
        "next": "cafe-window"
      },
      {
        "line": "Actually that tiny secondhand bookstore is literally two doorways down, perfect post-rain move.",
        "next": "rainy-bookstore"
      },
      {
        "line": "Rain's stopped and the wet sidewalks are glowing under the lamps — let me walk the rest of the way home.",
        "next": "sunset-walk"
      }
    ]
  },
  {
    "id": "laundry-fold",
    "tods": [
      "morning",
      "midday",
      "afternoon",
      "evening"
    ],
    "themeHint": "daily-rhythm",
    "activity": "folding warm laundry by the window at home",
    "next": [
      "morning-kitchen",
      "evening-cooking",
      "cafe-window",
      "late-night-tea"
    ],
    "vocabSpec": {
      "clean_clothes": {
        "en": "clean clothes",
        "role": "core"
      },
      "a_shirt": {
        "en": "a shirt",
        "role": "core"
      },
      "warm": {
        "en": "warm",
        "role": "core"
      },
      "socks": {
        "en": "socks",
        "role": "core"
      },
      "to_fold": {
        "en": "to fold",
        "role": "bonus"
      },
      "a_sweater": {
        "en": "a sweater",
        "role": "core"
      },
      "gray": {
        "en": "gray",
        "role": "core"
      },
      "the_bed": {
        "en": "the bed",
        "role": "core"
      },
      "a_song": {
        "en": "a song",
        "role": "core"
      },
      "the_radio": {
        "en": "the speaker",
        "role": "core"
      },
      "the_closet": {
        "en": "the closet",
        "role": "core"
      },
      "one_missing": {
        "en": "always one missing",
        "role": "core"
      },
      "tidy": {
        "en": "neat",
        "role": "core"
      },
      "wrinkled": {
        "en": "wrinkled",
        "role": "bonus"
      }
    },
    "quoteSpecs": [
      "Where did the other sock go?",
      "Everything smells so clean.",
      "Okay, that actually feels good."
    ],
    "flowSpecs": [
      "I finally dumped a mountain of warm clean clothes onto the bed and promised myself I'd fold them right away.",
      "There is a good song drifting out of the little speaker across the room while I shake out a soft gray sweater.",
      "I stack up every shirt neatly, try to smooth out the wrinkled collars, and carry the first pile over to the closet.",
      "Then comes the universal mystery of sorting socks — somehow there is always one missing at the bottom of the basket.",
      "Still, getting everything neat and put away takes ten minutes and makes the whole room breathe easier.",
      "Alright, basket empty, which officially earns me a break."
    ],
    "beat0Opens": [
      "I'm tackling a giant pile of warm laundry on my bed here in {area} on a {day} {tod} {userMoment}, trying to fold it before it turns into permanent furniture.",
      "You caught me doing the least glamorous errand of the week at home in {city} on a {day} {tod} {userMoment}, sorting clean laundry with music on."
    ],
    "resumeOpens": [
      "Still working through this laundry pile here in {area} — down to the mysterious single socks now.",
      "Almost done folding everything here in {city}, actually looks kind of respectable."
    ],
    "continueOpens": [
      "So I came back inside in {area} and finally pulled the warm laundry out before it got completely creased.",
      "Anyway, I'm standing by the bed folding clothes with a good playlist keeping me company."
    ],
    "arcA": [
      [
        {
          "en": "I just dumped a warm pile of clean clothes,"
        },
        {
          "w": "clean_clothes"
        },
        {
          "en": "right onto the bed,"
        },
        {
          "w": "the_bed"
        },
        {
          "en": "before I lose motivation to fold them."
        },
        {
          "bonus": "to_fold",
          "intro": "To fold clothes is",
          "outro": "by the way — super practical home verb."
        },
        {
          "en": "First up is a soft shirt,"
        },
        {
          "w": "a_shirt"
        },
        {
          "en": "still slightly warm,"
        },
        {
          "w": "warm",
          "pause": 200
        }
      ],
      [
        {
          "en": "A great old song,"
        },
        {
          "w": "a_song"
        },
        {
          "en": "comes on over the speaker,"
        },
        {
          "w": "the_radio"
        },
        {
          "en": "while I shake out my favorite gray sweater —"
        },
        {
          "w": "a_sweater"
        },
        {
          "en": "faded"
        },
        {
          "w": "gray"
        },
        {
          "en": "— and smooth the sleeves out flat."
        }
      ],
      [
        {
          "en": "Then I hit the pile of socks,"
        },
        {
          "w": "socks"
        },
        {
          "en": "and of course, true to the laws of physics, there is always one missing,"
        },
        {
          "w": "one_missing",
          "pause": 240
        },
        {
          "en": "I genuinely think washing machines eat them for fuel."
        }
      ]
    ],
    "arcB": [
      [
        {
          "en": "One"
        },
        {
          "w": "a_shirt",
          "raw": true
        },
        {
          "en": "at the bottom came out a tiny bit wrinkled."
        },
        {
          "bonus": "wrinkled",
          "intro": "Wrinkled is",
          "outro": "by the way — funny descriptive word that's great when you're packing or getting dressed."
        },
        {
          "en": "Give it two hard shakes and call it good enough."
        }
      ],
      [
        {
          "en": "I carry the stacks over to the closet,"
        },
        {
          "w": "the_closet"
        },
        {
          "en": "tuck"
        },
        {
          "w": "a_sweater",
          "raw": true
        },
        {
          "en": "onto the shelf, and step back — the whole room suddenly looks neat,"
        },
        {
          "w": "tidy",
          "pause": 220
        }
      ],
      [
        {
          "en": "Wild how ten minutes of putting away"
        },
        {
          "w": "clean_clothes",
          "raw": true
        },
        {
          "en": "while listening to"
        },
        {
          "w": "a_song",
          "raw": true
        },
        {
          "en": "makes you feel like you have your entire life sorted out."
        }
      ]
    ],
    "lingerDrift": {
      "line": "Just a couple more shirts and that last orphaned sock left on the bed — let me finish the stack.",
      "next": "laundry-fold"
    },
    "exitDrifts": [
      {
        "line": "Basket empty, room tidy — I definitely earned a walk down to {coffeeSpot} now.",
        "next": "cafe-window"
      },
      {
        "line": "Okay, chores done — time to head into the kitchen and figure out something warm to eat.",
        "next": "evening-cooking"
      },
      {
        "line": "Done and put away — let me boil water for a quiet mug of tea and claim the couch.",
        "next": "late-night-tea"
      }
    ]
  }
];
  const BY_ID = Object.create(null);
  for (const s of SCENES) BY_ID[s.id] = s;

  const PACKS = {
  "es-AR": {
    "cafe-window": {
      "w": {
        "my_cup": "mi taza",
        "my_fav_cup": "mi taza favorita",
        "another_cup": "otra taza",
        "what_do_i_do": "¿qué hago?",
        "another_please": "otra taza, por favor",
        "to_nod": "asentir",
        "she_turns": "se da vuelta",
        "on_the_table": "en la mesa",
        "i_wait": "espero",
        "a_book": "un libro",
        "green": "verde",
        "a_computer": "una computadora",
        "the_window": "la ventana",
        "a_dog": "un perro",
        "steam": "vapor"
      },
      "quotes": [
        "¿Me traés otra taza, por favor?",
        "Qué tranquilo está acá hoy.",
        "Me quedo un ratito más."
      ],
      "flow": [
        "Estoy sentado justo al lado de la ventana en este cafecito de la esquina y mi taza favorita ya está vacía.",
        "Me cruzo con la mirada de la chica de la barra, asiente rápido y se da vuelta hacia la máquina de espresso.",
        "Mientras espero, apoyo mi taza en la mesa de madera y dejo que la vista pasee un poco por el salón.",
        "Cerca de la planta hay un pibe metido en un libro grueso de tapa verde, y alguien más escribiendo en la computadora.",
        "Del otro lado del vidrio pasa un perrito trotando por la vereda mientras sube vapor calentito detrás de la barra.",
        "La verdad que mañanas así me hacen olvidar cualquier apuro que creía tener."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "la cocina",
        "the_light": "la luz",
        "hot_water": "agua caliente",
        "to_boil": "hervir",
        "the_fridge": "la heladera",
        "empty": "vacía",
        "cold_water": "agua fría",
        "a_lemon": "un limón",
        "a_spoon": "una cuchara",
        "the_window": "la ventana",
        "the_street": "la calle",
        "my_keys": "mis llaves",
        "the_door": "la puerta",
        "sleepy": "medio dormido",
        "to_yawn": "bostezar"
      },
      "quotes": [
        "Primero necesito café.",
        "No hay nada acá adentro.",
        "Hora de salir afuera."
      ],
      "flow": [
        "Estoy parado descalzo en la cocina mientras la luz de la mañana por fin empieza a correr por la mesada.",
        "Pongo agua caliente para el café y abro la heladera con la esperanza de que haya aparecido algo mágico durante la noche.",
        "Cero suerte, está casi completamente vacía, salvo por agua fría y medio limón.",
        "Revuelvo despacio el café con una cuchara chica y me apoyo en la ventana abierta escuchando cómo se despierta la calle abajo.",
        "En el pasillo se cierra la puerta de un vecino y por la cuadra pasa retumbando una camioneta de reparto.",
        "Bueno, sigo un poquito dormido, así que agarrar mis llaves y salir a desayunar de verdad parece bastante más inteligente."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pan fresco",
        "the_smell": "el olor",
        "the_sidewalk": "la vereda",
        "a_line": "una fila",
        "behind_glass": "detrás del vidrio",
        "warm": "calentito",
        "sweet": "dulce",
        "to_whisper": "murmurar",
        "my_turn": "mi turno",
        "two_of_these": "dos de estas",
        "a_paper_bag": "una bolsa de papel",
        "a_piece": "un pedazo",
        "crunchy": "crocante",
        "the_corner": "la esquina"
      },
      "quotes": [
        "Dos de estas, por favor.",
        "¿Todavía están calentitas?",
        "Qué olor increíble."
      ],
      "flow": [
        "Apenas pongo un pie en la vereda, el olor a pan fresco de la panadería de la esquina me llega desde media cuadra.",
        "Ya hay una fila cortita que sale hasta la puerta mientras todos estiran el cuello para ver qué quedó detrás del vidrio.",
        "Adelante mío una señora charla bajito con el panadero y señala una fuente que acaba de salir dorada y calentita.",
        "Cuando por fin llega mi turno, pido dos de esas facturas dulces y me las guardan en una bolsa de papel madera.",
        "La bolsa todavía quema un poco en la mano, y la verdad que le arranco un pedacito crocante antes siquiera de llegar a la esquina.",
        "Volver caminando con pan calentito en la mano es de verdad uno de los mejores gustitos de vivir acá."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "una bolsa",
        "tomatoes": "tomates",
        "red": "rojos",
        "ripe": "maduro",
        "peaches": "duraznos",
        "a_taste": "una probadita",
        "fresh": "fresco",
        "bread": "pan",
        "too_much": "demasiado",
        "i_pay": "pago",
        "heavy": "pesada",
        "the_vendor": "el vendedor",
        "a_bunch": "un atado",
        "to_weigh": "pesar"
      },
      "quotes": [
        "¿Cuánto está el kilo de estos?",
        "Se ven re maduros.",
        "Nada más, gracias."
      ],
      "flow": [
        "Entré a la verdulería del barrio con una bolsa de tela jurando que solo necesitaba un par de tomates bien rojos y maduros.",
        "Obvio que el verdulero atrás de los cajones enseguida me alcanza un gajo de durazno para probar, y está increíblemente dulce.",
        "Cuando me quiero acordar ya sumé hierbas frescas, un atado de hojas verdes y un pan casero que ni tenía en mente.",
        "Pesa todo en la balanza vieja mientras tira algún chiste con la persona que está atrás mío.",
        "Pago en el mostrador de madera, me cuelgo la bolsa de tela al hombro y me doy cuenta de que otra vez compré demasiado.",
        "El brazo me queda haciendo fuerza porque la bolsa está re pesada, lo que significa que esta noche cocino en serio."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "un banco",
        "the_trees": "los árboles",
        "the_wind": "el viento",
        "the_grass": "el pasto",
        "to_rustle": "susurrar",
        "the_sun": "el sol",
        "a_ball": "una pelota",
        "blue": "azul",
        "a_dog": "un perro",
        "a_bicycle": "una bicicleta",
        "the_path": "el sendero",
        "cold_drink": "algo fresco",
        "no_rush": "sin apuro",
        "a_shadow": "sombra"
      },
      "quotes": [
        "Qué lindo día para estar afuera.",
        "Acá nadie tiene apuro.",
        "Me encanta sentarme abajo de estos árboles."
      ],
      "flow": [
        "Me tiré en un banco de madera libre abajo de los árboles en la plaza porque quedarse encerrado hoy parecía un desperdicio.",
        "Un viento suave mueve las hojas arriba, dibujando manchitas cambiantes de sol y sombra sobre el pasto.",
        "A mi izquierda dos chicos corren atrás de una pelota azul brillante mientras un perro enorme y fiaca ni se inmuta.",
        "Alguien pasa deslizando en bicicleta por el sendero de grava y toca el timbrecito una sola vez al doblar.",
        "Estiro las piernas sin ningún apuro, mirando pasar a la gente con algo fresco en la mano y libros de bolsillo.",
        "Cinco minutos acá al aire libre la verdad que me resetean la cabeza por completo."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "la lluvia",
        "old_books": "libros viejos",
        "shelves": "los estantes",
        "to_browse": "chusmear",
        "a_novel": "una novela",
        "yellow": "amarillo",
        "a_page": "una página",
        "the_middle": "el medio",
        "a_cat": "un gato",
        "sleeping": "durmiendo",
        "quiet": "tranquilo",
        "the_roof": "el techo",
        "the_door": "la puerta",
        "dust": "polvo"
      },
      "quotes": [
        "Qué olor a papel viejo hay acá.",
        "Me encantan las tardes de lluvia así.",
        "Voy a chusmear un minutito nomás."
      ],
      "flow": [
        "Me metí en esta librería chiquita de usados del barrio justo cuando la lluvia empezó a golpear suave contra el techo.",
        "Todo el local angosto está lleno del piso al techo de libros viejos y estantes de madera que crujen un poco.",
        "Me encanta chusmear sin rumbo y sin lista, pasando los dedos por lomos gastados hasta que algo me llama la atención.",
        "Saco una novela finita de tapa amarilla gastada y la abro de una en una página cualquiera por el medio.",
        "Allá en el rincón del fondo hay un gato grandote del local durmiendo hecho un ovillo arriba de una pila de revistas.",
        "Está tan tranquilo acá adentro que escuchás cada gotita de lluvia pegando en la vidriera."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "el tren",
        "a_seat": "un asiento",
        "the_window": "la ventanilla",
        "the_doors": "las puertas",
        "the_station": "la estación",
        "to_sway": "balancearse",
        "outside": "afuera",
        "a_backpack": "una mochila",
        "their_phone": "un celular",
        "two_stops": "dos paradas",
        "the_sky": "el cielo",
        "rooftops": "los techos",
        "my_stop": "mi parada",
        "a_bridge": "un puente"
      },
      "quotes": [
        "Dos paradas más.",
        "Me encanta mirar pasar la ciudad.",
        "Ya casi llego."
      ],
      "flow": [
        "Me tomé el tren para cruzar la ciudad y de pura suerte agarré un asiento libre justo contra la ventanilla.",
        "Las puertas se cierran con un pitido suave, salimos de la estación y todo el vagón se balancea un poquito en la curva.",
        "Afuera del vidrio va pasando el barrio: balcones chiquitos, negocios de esquina y ropa colgada de colores.",
        "Del otro lado del pasillo alguien va medio dormido apoyado en una mochila mientras otra persona sonríe mirando un mensaje en el celular.",
        "Ya faltan solo dos paradas mientras cruzamos un puente ancho y el cielo se abre grande arriba de los techos.",
        "Me pongo los auriculares, me paro cerca de las puertas y espero mi parada."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "el cielo",
        "orange": "naranja",
        "streetlights": "los faroles",
        "the_air": "el aire",
        "cool": "fresco",
        "twilight": "el crepúsculo",
        "sidewalk_tables": "las mesas de afuera",
        "glasses": "copas",
        "laughing": "riendo",
        "a_balcony": "un balcón",
        "my_pockets": "mis bolsillos",
        "garlic": "ajo",
        "my_building": "mi edificio",
        "to_flicker": "brillar"
      },
      "quotes": [
        "Esta es mi hora preferida del día.",
        "Por fin refrescó el aire.",
        "Ya casi llego a casa."
      ],
      "flow": [
        "Vuelvo caminando despacio por el barrio justo cuando el cielo se pone de un naranja durazno bien intenso.",
        "Uno por uno se van prendiendo los faroles por toda la avenida mientras el aire de la tarde por fin se siente fresco.",
        "La gente ya se desborda en las mesas de afuera, chocan las copas y alguien se tienta riendo desde un balcón del segundo piso.",
        "Meto las dos manos en mis bolsillos y agarro por mi callecita tranquila preferida.",
        "De una ventana de cocina abierta sale olor a ajo y cebolla dorándose, y enseguida me agarra hambre.",
        "Dos cuadras más hasta mi edificio, y la verdad que el crepúsculo en esta ciudad no cansa nunca."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "música",
        "garlic": "ajo",
        "onion": "cebolla",
        "olive_oil": "aceite de oliva",
        "the_pan": "la sartén",
        "to_simmer": "cocinar a fuego lento",
        "the_heat": "el fuego",
        "salt": "sal",
        "a_spoon": "una cuchara",
        "i_taste": "pruebo",
        "lemon": "limón",
        "a_bowl": "un bol",
        "warm_food": "comida calentita",
        "a_pinch": "una pizca"
      },
      "quotes": [
        "Esto ya tiene un olor increíble.",
        "Solo una pizquita más de sal.",
        "Ya está la cena."
      ],
      "flow": [
        "Puse un poco de música bajita en la cocina y me puse a picar cebolla y ajo en la tabla de madera.",
        "El aceite de oliva empieza a brillar en la sartén, y apenas el ajo toca el fuego todo el departamento huele a casa.",
        "Bajo la hornalla al mínimo para que se cocine a fuego lento mientras enjuago un par de cosas en la bacha.",
        "Meto una cuchara de madera, pruebo despacito y veo que solo le falta una pizca de sal y un chorrito de limón.",
        "Cocinar algo simple en casa siempre se siente mucho mejor que pasar media hora mirando aplicaciones de delivery.",
        "Bajo un bol grande de la alacena, sirvo la comida calentita y la llevo directo a la mesa."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "una mesa",
        "a_friend": "un amigo",
        "late": "tarde",
        "a_drink": "un trago",
        "olives": "aceitunas",
        "to_toast": "brindar",
        "next_table": "la mesa de al lado",
        "a_movie": "una película",
        "the_waiter": "el mozo",
        "a_tray": "una bandeja",
        "my_phone": "mi celular",
        "five_minutes": "cinco minutos",
        "the_chairs": "las sillas",
        "to_gesticulate": "gesticular"
      },
      "quotes": [
        "Ya estoy llegando, cinco minutos.",
        "Lo mismo de siempre, por favor.",
        "Qué bueno ponerse al día por fin."
      ],
      "flow": [
        "Agarré una mesita redonda en la vereda de la esquina esperando a un amigo que, como siempre, llega diez minutos tarde.",
        "Ya pedí un trago bien frío y un platito de aceitunas para ir picando mientras miro el movimiento de la cuadra.",
        "En la mesa de al lado dos personas debaten con toda la pasión sobre una película que vieron anoche.",
        "El mozo esquiva las sillas con total naturalidad haciendo equilibrio con una bandeja llena en una sola mano sin volcar una gota.",
        "Justo se ilumina mi celular arriba de la mesa con el clásico mensaje: ya casi llego, cinco minutos.",
        "La verdad ni me molesta esperar cuando la calle acá afuera está tan buena para mirar pasar a la gente."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "el balcón",
        "a_breeze": "una brisa",
        "the_moon": "la luna",
        "clouds": "nubes",
        "to_linger": "quedarse un ratito más",
        "across_street": "del otro lado de la calle",
        "a_window": "una ventana",
        "warm_light": "luz cálida",
        "far_away": "lejos",
        "the_plants": "las plantas",
        "the_dark": "la oscuridad",
        "quiet": "tranquilo",
        "stars": "estrellas",
        "silence": "quietud"
      },
      "quotes": [
        "Qué lindo está el aire de la noche.",
        "Mirá qué tranquila quedó la cuadra.",
        "Un minutito más acá afuera."
      ],
      "flow": [
        "Salí al balcón ahora que la ciudad por fin bajó el volumen a un murmullo nocturno suave.",
        "Una brisa liviana roza la baranda mientras la luna se asoma atrás de unas nubes finitas.",
        "Del otro lado de la calle una sola ventana de cocina brilla con luz cálida mientras alguien se prepara algo tarde.",
        "Lejos, por la avenida, se escucha una motito que se va perdiendo en la oscuridad.",
        "Las macetas con plantas en el borde se mueven apenas, y está todo tan tranquilo que se siente la quietud.",
        "Momentos así te dan ganas de quedarte cinco minutitos más acá afuera antes de entrar."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "té",
        "a_mug": "una taza grande",
        "my_hands": "mis manos",
        "warmth": "el calorcito",
        "to_unwind": "desenchufarse",
        "the_couch": "el sillón",
        "my_shoes": "mis zapatos",
        "the_lamp": "la lámpara",
        "soft": "suave",
        "a_blanket": "una frazada",
        "tomorrow": "mañana",
        "slowly": "despacio",
        "tired": "cansado",
        "to_steep": "dejar reposar"
      },
      "quotes": [
        "Qué calmante que es esto.",
        "Mañana puede esperar.",
        "Por fin hora de desenchufarse."
      ],
      "flow": [
        "Pongo a calentar agua una última vez en la cocina tranquila y preparo un té de hierbas en mi taza grande favorita.",
        "Lo dejo reposar un par de minutos y rodeo la cerámica con las dos manos solo para sentir el calorcito.",
        "Lo llevo hasta el sillón, me saco las zapatillas y apago la luz del techo para dejar solo una lámpara suave.",
        "Me tapo las rodillas con una frazada, voy tomando despacio y siento cómo todo el día por fin empieza a aflojar.",
        "Ya me pesan un poco los ojos, pero es ese cansancio lindo después de haber aprovechado bien el día.",
        "Todo lo que haya pendiente para mañana puede esperar hasta que salga la luz del sol."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "la costa",
        "the_sea": "el mar",
        "the_water": "el agua",
        "warm_sand": "arena tibia",
        "the_waves": "las olas",
        "the_tide": "la marea",
        "the_rocks": "las rocas",
        "a_boat": "un bote",
        "white": "blanco",
        "far_out": "allá lejos",
        "barefoot": "descalzo",
        "salt_air": "aire salado",
        "a_weekend": "un fin de semana",
        "the_horizon": "el horizonte"
      },
      "quotes": [
        "Necesito urgente un finde en el mar.",
        "Escuchá esas olas.",
        "Mañana cero alarmas."
      ],
      "flow": [
        "Justo miré una postal gastada de la playa que tengo en la pared y enseguida me puse a fantasear con escaparme a la costa.",
        "¿Viste ese momento cuando sentís el olor del aire salado antes siquiera de llegar a ver el mar?",
        "Caminar descalzo por la arena tibia mientras llegan olas chiquitas y la marea va subiendo hacia las rocas.",
        "Allá lejos, cerca del horizonte, flota un solo bote blanco diminuto sin ningún apuro en el mundo.",
        "Meter los pies en el agua fresca todo un fin de semana, sin mails y sin alarmas a la mañana.",
        "La verdad que capaz miro pasajes de tren para irme de la ciudad apenas termine el día acá."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "el kiosco",
        "sparkling_water": "agua con gas",
        "something_sweet": "algo dulce",
        "a_bell": "una campanita",
        "cold_bottles": "botellas frías",
        "a_craving": "un antojo",
        "chocolate": "chocolate",
        "dark": "amargo",
        "the_cashier": "el cajero",
        "my_card": "mi tarjeta",
        "a_receipt": "un ticket",
        "night_air": "el aire fresco",
        "the_counter": "el mostrador",
        "to_hum": "zumbar"
      },
      "quotes": [
        "Solo estas dos cosas.",
        "No hace falta el ticket, gracias.",
        "Buenas noches."
      ],
      "flow": [
        "Me metí en el kiosco iluminado de la esquina porque me agarró un antojo de la nada.",
        "Suena una campanita arriba de la puerta y la heladera alta del fondo zumba bajito.",
        "Saco una botella de agua con gas de las filas de botellas frías y doy una vueltita por las golosinas.",
        "Había entrado solo por agua, pero de alguna manera igual me termina en la mano una barrita de chocolate amargo.",
        "En el mostrador el chico del kiosco me sonríe cansado pero buena onda, apoyo mi tarjeta y le digo que no hace falta ticket.",
        "Salir de vuelta al aire fresco de la noche con agua fría y chocolate se siente como una mini victoria."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mi escritorio",
        "the_screen": "la pantalla",
        "a_notebook": "un cuaderno",
        "a_pen": "una birome",
        "my_chair": "mi silla",
        "to_stretch": "estirarse",
        "a_glass": "un vaso de agua",
        "the_clock": "el reloj",
        "a_message": "un mensaje",
        "a_bird": "un pájaro",
        "outside": "afuera",
        "a_break": "un descanso corto",
        "my_jacket": "mi campera",
        "to_procrastinate": "postergar"
      },
      "quotes": [
        "Necesito un descanso rápido.",
        "Hace demasiado que estoy mirando esto.",
        "Hora de tomar un poco de aire fresco."
      ],
      "flow": [
        "Estoy en mi escritorio mirando demasiadas pestañas abiertas en la pantalla, haciendo de cuenta que ya pongo al día los mails.",
        "Al lado del teclado tengo un cuaderno abierto, una birome azul y un vaso de agua por la mitad.",
        "Empujo mi silla para atrás para estirar los hombros y miro el reloj: no sé cómo se esfumaron dos horas.",
        "Se prende mi celular con un mensaje rápido, y justo afuera de la ventana se posa un pajarito en el borde.",
        "La verdad que mirar píxeles me deja la cabeza quemada, así que tomarme un descanso corto está más que justificado.",
        "Agarro mi campera del respaldo de la silla y salgo afuera diez minutitos."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "lluvia repentina",
        "an_umbrella": "un paraguas",
        "puddles": "charcos",
        "wet_street": "la calle mojada",
        "to_pour": "diluviar",
        "a_stranger": "un desconocido",
        "a_smile": "una sonrisa",
        "red_coat": "un tapado rojo",
        "cars": "los autos",
        "footprints": "zapatos mojados",
        "clouds": "nubes oscuras",
        "clearing_up": "se está despejando",
        "fresh_air": "aire fresco",
        "a_reflection": "un reflejo"
      },
      "quotes": [
        "Obvio que me olvidé el paraguas.",
        "En cinco minutos pasa.",
        "Mirá cómo brilla la calle."
      ],
      "flow": [
        "Me agarró una lluvia repentina en plena cuadra y sin paraguas, así que estoy refugiado abajo de un toldo seco.",
        "Ahora sí está diluviando, convirtiendo la calle mojada en un espejo lleno de charcos y reflejos brillantes de los autos.",
        "Al lado mío un desconocido se sacude la manga y cruzamos esa media sonrisa universal de resignación por el clima.",
        "Alguien cruza corriendo la esquina con un tapado rojo llamativo tratando de salvar los zapatos del agua del cordón.",
        "Arriba las nubes oscuras ya se empiezan a abrir un poquito por el borde; parece que se está despejando rápido.",
        "La verdad que el aire fresco justo después de un chaparrón de ciudad tiene un olor increíble."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "ropa limpia",
        "a_shirt": "una camisa",
        "warm": "calentita",
        "socks": "medias",
        "to_fold": "doblar",
        "a_sweater": "un pulóver",
        "gray": "gris",
        "the_bed": "la cama",
        "a_song": "una canción",
        "the_radio": "el parlante",
        "the_closet": "el ropero",
        "one_missing": "siempre falta una",
        "tidy": "ordenado",
        "wrinkled": "arrugado"
      },
      "quotes": [
        "¿Dónde quedó la otra media?",
        "Todo tiene un olor a limpio increíble.",
        "Bueno, la verdad que se siente bien."
      ],
      "flow": [
        "Por fin tiré una montaña de ropa limpia calentita arriba de la cama y me prometí doblarla enseguida.",
        "Suena una buena canción desde el parlante chiquito del otro lado del cuarto mientras sacudo un pulóver gris suave.",
        "Apilo cada camisa bien prolija, trato de alisar los cuellos arrugados y llevo la primera pila al ropero.",
        "Después llega el misterio universal de juntar las medias: no sé cómo, pero siempre falta una en el fondo del canasto.",
        "Igual, dejar todo ordenado y guardado lleva diez minutos y hace que el cuarto entero respire mejor.",
        "Listo, canasto vacío, así que oficialmente me gané un descanso."
      ]
    }
  },
  "es-MX": {
    "cafe-window": {
      "w": {
        "my_cup": "mi taza",
        "my_fav_cup": "mi taza favorita",
        "another_cup": "otra taza",
        "what_do_i_do": "¿qué hago?",
        "another_please": "otra taza, por favor",
        "to_nod": "asentir",
        "she_turns": "se voltea",
        "on_the_table": "en la mesa",
        "i_wait": "espero",
        "a_book": "un libro",
        "green": "verde",
        "a_computer": "una computadora",
        "the_window": "la ventana",
        "a_dog": "un perro",
        "steam": "vapor"
      },
      "quotes": [
        "Otra taza, por favor.",
        "Qué tranquilo está acá hoy.",
        "Me quedo un ratito más."
      ],
      "flow": [
        "Estoy sentado justo junto a la ventana en este cafecito de la esquina y mi taza favorita ya quedó vacía.",
        "Cruzo la mirada con la barista, asiente rápido y se voltea de nuevo hacia la máquina de espresso.",
        "Mientras espero, dejo mi taza en la mesa de madera y nomás me pongo a pasear la vista por el lugar.",
        "Por la planta hay un chavo clavado en un libro grueso de portada verde, y alguien más tecleando en su computadora.",
        "Afuera del vidrio pasa un perrito trotando por la banqueta mientras sube vapor calientito detrás de la barra.",
        "La verdad, mañanas así hacen que se me olvide cualquier prisa que traía hace un rato."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "la cocina",
        "the_light": "la luz",
        "hot_water": "agua caliente",
        "to_boil": "hervir",
        "the_fridge": "el refri",
        "empty": "vacío",
        "cold_water": "agua fría",
        "a_lemon": "un limón",
        "a_spoon": "una cuchara",
        "the_window": "la ventana",
        "the_street": "la calle",
        "my_keys": "mis llaves",
        "the_door": "la puerta",
        "sleepy": "con sueño",
        "to_yawn": "bostezar"
      },
      "quotes": [
        "Primero necesito café.",
        "No hay nada aquí adentro.",
        "Ya toca salir a la calle."
      ],
      "flow": [
        "Estoy parado descalzo en la cocina mientras la luz de la mañana por fin se desliza sobre la barra.",
        "Pongo agua caliente para el café y abro el refri esperando que mágicamente haya aparecido algo durante la noche.",
        "Nada de suerte, está casi completamente vacío, salvo por agua fría y medio limón.",
        "Muevo mi taza despacito con una cuchara chica y me asomo por la ventana abierta escuchando cómo despierta la calle abajo.",
        "En el pasillo se cierra la puerta de un vecino y por la cuadra pasa zumbando una camioneta de reparto.",
        "Bueno, todavía traigo un poquito de sueño, así que agarrar mis llaves y salir ahorita por un desayuno en forma suena mucho mejor."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pan recién horneado",
        "the_smell": "el olor",
        "the_sidewalk": "la banqueta",
        "a_line": "una fila",
        "behind_glass": "detrás del vidrio",
        "warm": "calientito",
        "sweet": "dulce",
        "to_whisper": "murmurar",
        "my_turn": "mi turno",
        "two_of_these": "dos de estos",
        "a_paper_bag": "una bolsa de papel",
        "a_piece": "un pedazo",
        "crunchy": "crujiente",
        "the_corner": "la esquina"
      },
      "quotes": [
        "Me da dos de estos, por favor.",
        "¿Todavía están calientitos?",
        "Qué rico huele."
      ],
      "flow": [
        "En cuanto piso la banqueta, el olor a pan recién horneado de la panadería de la esquina me llega desde media cuadra.",
        "Ya hay una fila cortita saliendo por la puerta mientras todos estiran el cuello para ver qué hay detrás del vidrio.",
        "Delante de mí una señora platica bajito con el panadero y señala una charola que acaba de salir dorada y calientita.",
        "Cuando por fin llega mi turno, pido dos de esos panes dulces y me los acomodan en una bolsa de papel café.",
        "La bolsa todavía se siente calientita en la mano, y la verdad le arranco un pedacito crujiente antes siquiera de llegar a la esquina.",
        "Regresar caminando con pan calientito en la mano es de verdad uno de los pequeños lujos de vivir acá."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "una bolsa",
        "tomatoes": "jitomates",
        "red": "rojos",
        "ripe": "maduro",
        "peaches": "duraznos",
        "a_taste": "una probadita",
        "fresh": "fresco",
        "bread": "pan",
        "too_much": "demasiado",
        "i_pay": "pago",
        "heavy": "pesada",
        "the_vendor": "el vendedor",
        "a_bunch": "un manojo",
        "to_weigh": "pesar"
      },
      "quotes": [
        "¿A cómo el kilo de estos?",
        "Estos se ven bien maduros.",
        "Sería todo, gracias."
      ],
      "flow": [
        "Entré al mercadito del barrio con una bolsa de tela jurando que nomás necesitaba un par de jitomates bien rojos y maduros.",
        "Claro que el señor del puesto enseguida me ofrece una rebanada de durazno para probar, y está buenísimo de dulce.",
        "Para cuando me doy cuenta ya eché hierbas frescas, un manojo de hojas verdes y un pan crujiente que ni traía en la lista.",
        "Pesa todo en la báscula colgada de siempre mientras bromea con la persona que está formada detrás de mí.",
        "Pago en el mostrador de madera, me echo la bolsa de tela al hombro y me doy cuenta de que otra vez compré demasiado.",
        "El brazo ya está haciendo ejercicio porque la bolsa está bien pesada, señal de que hoy sí cocino en forma."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "una banca",
        "the_trees": "los árboles",
        "the_wind": "el viento",
        "the_grass": "el pasto",
        "to_rustle": "susurrar",
        "the_sun": "el sol",
        "a_ball": "una pelota",
        "blue": "azul",
        "a_dog": "un perro",
        "a_bicycle": "una bicicleta",
        "the_path": "el caminito",
        "cold_drink": "algo frío",
        "no_rush": "sin prisa",
        "a_shadow": "sombra"
      },
      "quotes": [
        "Qué buen día para estar afuera.",
        "Aquí nadie anda con prisa.",
        "Me encanta sentarme bajo estos árboles."
      ],
      "flow": [
        "Me dejé caer en una banca de madera vacía bajo los árboles del parque porque quedarse encerrado hoy no tenía sentido.",
        "Un viento ligero mueve las hojas arriba, dibujando manchitas de sol y sombra que se mueven por el pasto.",
        "A mi izquierda dos niños corretean una pelota azul brillante mientras un perro enorme y flojísimo ni mueve una pata.",
        "Alguien pasa rodando en bicicleta por el caminito de grava y suena su timbrecito una sola vez al dar la vuelta.",
        "Estiro las piernas sin nada de prisa, viendo pasar a la gente con algo frío en la mano y libros de bolsillo.",
        "Cinco minutos acá afuera al aire libre de verdad me despejan por completo la cabeza."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "la lluvia",
        "old_books": "libros viejos",
        "shelves": "los estantes",
        "to_browse": "hojear",
        "a_novel": "una novela",
        "yellow": "amarillo",
        "a_page": "una página",
        "the_middle": "la mitad",
        "a_cat": "un gato",
        "sleeping": "durmiendo",
        "quiet": "tranquilo",
        "the_roof": "el techo",
        "the_door": "la puerta",
        "dust": "polvo"
      },
      "quotes": [
        "Huele a papel viejo aquí adentro.",
        "Me encantan las tardes lluviosas así.",
        "Nomás voy a dar una vuelta un minutito."
      ],
      "flow": [
        "Me metí a esta pequeña librería de viejo de la colonia justo cuando empezó a caer una lluvia ligera sobre el techo.",
        "Todo el local angosto está lleno de piso a techo de libros viejos y estantes de madera que rechinan poquito.",
        "Me encanta hojear sin rumbo y sin lista, pasando los dedos por los lomos gastados hasta que algo me llama la atención.",
        "Bajo una novela delgadita de portada amarilla desgastada y la abro de golpe en una página cualquiera a la mitad.",
        "Allá en el rincón de atrás hay un gato grandote de la librería durmiendo hecho bolita encima de una pila de revistas.",
        "Está tan tranquilo aquí adentro que se escucha cada gota pegando en el vidrio de la entrada."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "el tren",
        "a_seat": "un asiento",
        "the_window": "la ventana",
        "the_doors": "las puertas",
        "the_station": "la estación",
        "to_sway": "balancearse",
        "outside": "afuera",
        "a_backpack": "una mochila",
        "their_phone": "un celular",
        "two_stops": "dos estaciones",
        "the_sky": "el cielo",
        "rooftops": "las azoteas",
        "my_stop": "mi estación",
        "a_bridge": "un puente"
      },
      "quotes": [
        "Dos estaciones más.",
        "Me encanta ver pasar la ciudad.",
        "Ya casi llego."
      ],
      "flow": [
        "Alcancé el tren para cruzar la ciudad y de pura suerte me tocó un asiento libre pegadito a la ventana.",
        "Las puertas se cierran con un sonido suave, salimos de la estación y todo el vagón se balancea poquito en la curva.",
        "Afuera del vidrio va pasando la colonia: balconcitos, tienditas de esquina y tendederos llenos de ropa de colores.",
        "Al otro lado del pasillo alguien va medio dormido recargado en una mochila mientras otra persona sonríe viendo un mensaje en su celular.",
        "Ya nomás faltan dos estaciones mientras pasamos por un puente ancho y el cielo se abre por encima de las azoteas.",
        "Me acomodo los audífonos, me pongo de pie cerca de las puertas y espero mi estación."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "el cielo",
        "orange": "anaranjado",
        "streetlights": "los faroles",
        "the_air": "el aire",
        "cool": "fresco",
        "twilight": "el crepúsculo",
        "sidewalk_tables": "las mesas de afuera",
        "glasses": "copas",
        "laughing": "riendo",
        "a_balcony": "un balcón",
        "my_pockets": "mis bolsillos",
        "garlic": "ajo",
        "my_building": "mi edificio",
        "to_flicker": "brillar"
      },
      "quotes": [
        "Esta es mi hora favorita del día.",
        "Por fin se refrescó el aire.",
        "Ya casi llego a casa."
      ],
      "flow": [
        "Vengo caminando despacio de regreso por la colonia justo cuando el cielo se tiñe de un anaranjado durazno bien profundo.",
        "Uno tras otro se van prendiendo los faroles a lo largo de la avenida mientras el aire de la tarde por fin se siente fresco.",
        "La gente ya se junta en las mesas de afuera, se escuchan las copas y alguien se ríe con ganas desde un balcón del segundo piso.",
        "Meto las dos manos en mis bolsillos y tomo mi calle tranquila favorita para cortar camino.",
        "De una ventana de cocina abierta sale el olor de ajo y cebolla dorándose, y de inmediato me abre el apetito.",
        "Dos cuadras más para llegar a mi edificio, y la verdad el crepúsculo en esta ciudad nunca pasa de moda."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "música",
        "garlic": "ajo",
        "onion": "cebolla",
        "olive_oil": "aceite de oliva",
        "the_pan": "el sartén",
        "to_simmer": "cocinar a fuego lento",
        "the_heat": "el fuego",
        "salt": "sal",
        "a_spoon": "una cuchara",
        "i_taste": "pruebo",
        "lemon": "limón",
        "a_bowl": "un tazón",
        "warm_food": "comida calientita",
        "a_pinch": "una pizca"
      },
      "quotes": [
        "Esto ya huele increíble.",
        "Nomás una pizquita más de sal.",
        "Ya está lista la cena."
      ],
      "flow": [
        "Puse música bajita en la cocina y empecé a picar cebolla y ajo en la tabla de madera.",
        "El aceite de oliva empieza a brillar en el sartén, y en cuanto el ajo toca el fuego todo el depa huele a hogar.",
        "Le bajo a la lumbre para que todo se cocine a fuego lento mientras enjuago un par de trastes.",
        "Meto una cuchara de madera, lo pruebo con cuidado y decido que nomás le falta una pizca de sal y un chorrito de limón.",
        "Cocinar algo sencillo en casa siempre se siente mucho mejor que estar media hora viendo menús a domicilio.",
        "Bajo un tazón grande del mueble, sirvo la comida calientita y me la llevo hacia la mesa."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "una mesa",
        "a_friend": "un amigo",
        "late": "tarde",
        "a_drink": "una bebida",
        "olives": "aceitunas",
        "to_toast": "brindar",
        "next_table": "la mesa de al lado",
        "a_movie": "una película",
        "the_waiter": "el mesero",
        "a_tray": "una charola",
        "my_phone": "mi celular",
        "five_minutes": "cinco minutos",
        "the_chairs": "las sillas",
        "to_gesticulate": "gesticular"
      },
      "quotes": [
        "Ahorita llego, cinco minutos.",
        "Lo de siempre, por favor.",
        "Qué gusto ponernos al día por fin."
      ],
      "flow": [
        "Aparté una mesita redonda en la banqueta de la esquina esperando a un amigo que, como siempre, viene diez minutos tarde.",
        "Ya pedí una bebida fría y un platito de aceitunas para ir picando mientras veo pasar la vida por la cuadra.",
        "En la mesa de al lado dos personas debaten con toda la intensidad sobre una película que vieron anoche.",
        "El mesero se mueve sin esfuerzo entre las sillas cargando una charola llena en una mano sin tirar ni una gota.",
        "En eso se ilumina mi celular en la mesa con el mensaje clásico: ya casi llego, cinco minutos.",
        "La verdad ni me molesta esperar ahorita cuando la calle aquí afuera está tan buena para ver pasar a la gente."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "el balcón",
        "a_breeze": "una brisa",
        "the_moon": "la luna",
        "clouds": "nubes",
        "to_linger": "quedarse un ratito",
        "across_street": "cruzando la calle",
        "a_window": "una ventana",
        "warm_light": "luz cálida",
        "far_away": "a lo lejos",
        "the_plants": "las plantas",
        "the_dark": "la oscuridad",
        "quiet": "tranquilo",
        "stars": "estrellas",
        "silence": "quietud"
      },
      "quotes": [
        "Qué rico se siente el aire de la noche.",
        "Mira qué tranquila se quedó la cuadra.",
        "Un minutito más aquí afuera."
      ],
      "flow": [
        "Salí al balcón ahora que la ciudad por fin bajó el ritmo a un murmullo suave de noche.",
        "Una brisa ligera roza el barandal mientras la luna se asoma detrás de unas cuantas nubes delgadas.",
        "Cruzando la calle una sola ventana de cocina brilla con luz cálida mientras alguien se prepara una cena tarde.",
        "A lo lejos por la avenida se escucha una motoneta alejándose hasta perderse en la oscuridad.",
        "Las macetitas con plantas en la orilla se mueven poquito, y está tan tranquilo que se nota la quietud.",
        "Momentos así me dan ganas de quedarme aquí afuera cinco minutitos extra antes de meterme."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "té",
        "a_mug": "una taza grande",
        "my_hands": "mis manos",
        "warmth": "el calorcito",
        "to_unwind": "relajarse",
        "the_couch": "el sillón",
        "my_shoes": "mis zapatos",
        "the_lamp": "la lámpara",
        "soft": "suave",
        "a_blanket": "una cobija",
        "tomorrow": "mañana",
        "slowly": "despacito",
        "tired": "cansado",
        "to_steep": "dejar reposar"
      },
      "quotes": [
        "Qué rico y relajante sabe esto.",
        "Mañana puede esperar.",
        "Por fin toca relajarse."
      ],
      "flow": [
        "Estoy calentando agua por última vez en la cocina silenciosa y pongo un té de hierbas en mi taza grande favorita.",
        "Lo dejo reposar un par de minutos y rodeo la cerámica con las dos manos nomás por el calorcito.",
        "Me lo llevo al sillón, me quito los zapatos y apago la luz principal dejando prendida solo una lámpara suave.",
        "Me tapo las rodillas con una cobija, tomo despacito y siento cómo todo el día por fin empieza a soltarse.",
        "Ya siento los ojos un poco cansados, pero de ese cansancio rico después de vivir un día completo.",
        "Todo lo que quede pendiente para mañana puede esperar hasta que salga la luz del día."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "la costa",
        "the_sea": "el mar",
        "the_water": "el agua",
        "warm_sand": "arena tibia",
        "the_waves": "las olas",
        "the_tide": "la marea",
        "the_rocks": "las rocas",
        "a_boat": "un bote",
        "white": "blanco",
        "far_out": "a lo lejos",
        "barefoot": "descalzo",
        "salt_air": "aire salado",
        "a_weekend": "un fin de semana",
        "the_horizon": "el horizonte"
      },
      "quotes": [
        "De verdad necesito un fin de semana en el mar.",
        "Escucha esas olas.",
        "Cero alarmas mañana."
      ],
      "flow": [
        "Acabo de voltear a ver una postal gastada de la playa en mi pared y de inmediato me puse a soñar con escaparme a la costa.",
        "¿Conoces ese momento en que ya hueles el aire salado antes siquiera de alcanzar a ver el mar?",
        "Caminar descalzo sobre la arena tibia mientras llegan olas pequeñas y la marea sube poco a poco hacia las rocas.",
        "A lo lejos, cerca del horizonte, flota un botecito blanco sin ninguna prisa en el mundo.",
        "Nomás meter los pies en el agua fresca todo un fin de semana, sin correos y sin alarmas temprano.",
        "La verdad igual ahorita que acabe mi día aquí me pongo a buscar boletos para escaparme de la ciudad."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "la tiendita",
        "sparkling_water": "agua mineral",
        "something_sweet": "algo dulce",
        "a_bell": "una campanita",
        "cold_bottles": "botellas frías",
        "a_craving": "un antojo",
        "chocolate": "chocolate",
        "dark": "amargo",
        "the_cashier": "el cajero",
        "my_card": "mi tarjeta",
        "a_receipt": "un recibo",
        "night_air": "el aire fresco",
        "the_counter": "el mostrador",
        "to_hum": "zumbar"
      },
      "quotes": [
        "Nomás estas dos cosas.",
        "No necesito recibo, gracias.",
        "Que pase buena noche."
      ],
      "flow": [
        "Me metí a la tiendita iluminada de la esquina porque me dio un antojo de la nada.",
        "Suena una campanita encima de la puerta y el refrigerador alto del fondo zumba bajito.",
        "Saco un agua mineral de las filas de botellas frías y me doy una vuelta por el pasillo de dulces.",
        "Definitivamente entré solo por agua, pero quién sabe cómo terminó en mi mano una barra de chocolate amargo.",
        "En el mostrador el cajero me regala una sonrisa cansada pero amable, paso mi tarjeta y le digo que sin recibo.",
        "Salir de regreso al aire fresco de la noche con agua fría y chocolate se siente como una pequeña victoria."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mi escritorio",
        "the_screen": "la pantalla",
        "a_notebook": "una libreta",
        "a_pen": "una pluma",
        "my_chair": "mi silla",
        "to_stretch": "estirarse",
        "a_glass": "un vaso de agua",
        "the_clock": "el reloj",
        "a_message": "un mensaje",
        "a_bird": "un pájaro",
        "outside": "afuera",
        "a_break": "un descansito",
        "my_jacket": "mi chamarra",
        "to_procrastinate": "posponer"
      },
      "quotes": [
        "Necesito un descansito rápido.",
        "Ya llevo demasiado tiempo viendo esto.",
        "Hora de salir por aire fresco."
      ],
      "flow": [
        "Estoy en mi escritorio viendo demasiadas pestañas abiertas en la pantalla, fingiendo que ahorita mismo vacío mi correo.",
        "Junto al teclado tengo una libreta abierta, una pluma azul y un vaso de agua a la mitad.",
        "Hago mi silla para atrás para estirar los hombros y volteo al reloj: quién sabe cómo se volaron dos horas.",
        "Se enciende mi celular con un mensaje rápido, y justo afuera de la ventana se posa un pajarito en la orilla.",
        "La verdad que ver píxeles tanto rato me fríe el cerebro, así que tomarme un descansito está más que justificado.",
        "Déjame agarrar mi chamarra del respaldo de la silla y salir diez minutitos afuera."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "lluvia repentina",
        "an_umbrella": "un paraguas",
        "puddles": "charcos",
        "wet_street": "la calle mojada",
        "to_pour": "llover a cántaros",
        "a_stranger": "un desconocido",
        "a_smile": "una sonrisa",
        "red_coat": "un abrigo rojo",
        "cars": "los carros",
        "footprints": "zapatos mojados",
        "clouds": "nubes oscuras",
        "clearing_up": "se está despejando",
        "fresh_air": "aire fresco",
        "a_reflection": "un reflejo"
      },
      "quotes": [
        "Claro que olvidé mi paraguas.",
        "En cinco minutos se pasa.",
        "Mira qué brillosa se ve la calle."
      ],
      "flow": [
        "Me agarró una lluvia repentina a media cuadra sin paraguas, así que me quedé resguardado debajo de un toldo seco.",
        "Ahorita sí está lloviendo a cántaros, convirtiendo la calle mojada en un espejo lleno de charcos y reflejos brillantes de los carros.",
        "A mi lado un desconocido se sacude la manga y cruzamos esa media sonrisa universal por el aguacero.",
        "Alguien corre por el paso peatonal con un abrigo rojo llamativo tratando de salvar los zapatos al brincar la banqueta.",
        "Arriba las nubes oscuras ya se empiezan a abrir un poquito por la orilla; se ve que se está despejando rápido.",
        "La verdad que el aire fresco justo después de un aguacero en la ciudad huele delicioso."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "ropa limpia",
        "a_shirt": "una camisa",
        "warm": "calientita",
        "socks": "calcetines",
        "to_fold": "doblar",
        "a_sweater": "un suéter",
        "gray": "gris",
        "the_bed": "la cama",
        "a_song": "una canción",
        "the_radio": "la bocina",
        "the_closet": "el clóset",
        "one_missing": "siempre falta uno",
        "tidy": "ordenado",
        "wrinkled": "arrugado"
      },
      "quotes": [
        "¿Dónde quedó el otro calcetín?",
        "Todo huele tan limpio.",
        "Bueno, la verdad sí se siente bien."
      ],
      "flow": [
        "Por fin vacié una montaña de ropa limpia calientita sobre la cama y me prometí doblarla ahorita mismo.",
        "Suena una buena canción desde la bocina chiquita al otro lado del cuarto mientras sacudo un suéter gris suavecito.",
        "Acomodo cada camisa bien parejita, trato de alisar los cuellos arrugados y llevo la primera pila al clóset.",
        "Luego viene el misterio universal de emparejar los calcetines: quién sabe cómo, pero siempre falta uno al fondo del cesto.",
        "Aun así, dejar todo ordenado y guardado toma diez minutos y hace que el cuarto entero se sienta más ligero.",
        "Listo, cesto vacío, con eso ya me gané un descanso oficial."
      ]
    }
  },
  "es-ES": {
    "cafe-window": {
      "w": {
        "my_cup": "mi taza",
        "my_fav_cup": "mi taza favorita",
        "another_cup": "otra taza",
        "what_do_i_do": "¿qué hago?",
        "another_please": "otra taza, por favor",
        "to_nod": "asentir",
        "she_turns": "se da la vuelta",
        "on_the_table": "en la mesa",
        "i_wait": "espero",
        "a_book": "un libro",
        "green": "verde",
        "a_computer": "un ordenador",
        "the_window": "la ventana",
        "a_dog": "un perro",
        "steam": "vapor"
      },
      "quotes": [
        "¿Me pones otra taza, por favor?",
        "Qué tranquilidad hay aquí hoy.",
        "Me quedo un rato más."
      ],
      "flow": [
        "Estoy sentado justo junto a la ventana en esta cafetería de la esquina y mi taza favorita ya está vacía.",
        "Cruzo la mirada con la camarera de la barra, asiente rápido y se da la vuelta hacia la máquina de café.",
        "Mientras espero, apoyo mi taza en la mesa de madera y dejo que la mirada se pierda un poco por el local.",
        "Junto a la planta hay un chico absorto en un libro grueso de portada verde, y otra persona tecleando en un ordenador.",
        "Al otro lado del cristal pasa un perrito trotando por la acera mientras sube vapor calentito detrás de la barra.",
        "La verdad es que mañanas así me hacen olvidar cualquier prisa que pensaba que tenía."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "la cocina",
        "the_light": "la luz",
        "hot_water": "agua caliente",
        "to_boil": "hervir",
        "the_fridge": "la nevera",
        "empty": "vacía",
        "cold_water": "agua fría",
        "a_lemon": "un limón",
        "a_spoon": "una cuchara",
        "the_window": "la ventana",
        "the_street": "la calle",
        "my_keys": "mis llaves",
        "the_door": "la puerta",
        "sleepy": "adormilado",
        "to_yawn": "bostezar"
      },
      "quotes": [
        "Primero necesito un café.",
        "Aquí no hay nada.",
        "Toca salir a la calle."
      ],
      "flow": [
        "Estoy descalzo en la cocina mientras la luz de la mañana por fin se cuela sobre la encimera.",
        "Pongo agua caliente para el café y abro la nevera con la ilusión de que haya aparecido algo mágico durante la noche.",
        "Ni de broma, está prácticamente vacía, salvo por agua fría y medio limón.",
        "Remuevo mi taza despacio con una cucharilla y me asomo a la ventana abierta escuchando cómo se despierta la calle abajo.",
        "En el rellano se oye cerrarse la puerta de un vecino y calle abajo pasa retumbando una furgoneta de reparto.",
        "Vale, todavía estoy un poco adormilado, así que coger mis llaves y bajar a desayunar en condiciones parece bastante mejor idea."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pan recién hecho",
        "the_smell": "el olor",
        "the_sidewalk": "la acera",
        "a_line": "una cola",
        "behind_glass": "detrás del cristal",
        "warm": "calentito",
        "sweet": "dulce",
        "to_whisper": "murmurar",
        "my_turn": "mi turno",
        "two_of_these": "dos de estos",
        "a_paper_bag": "una bolsa de papel",
        "a_piece": "un trozo",
        "crunchy": "crujiente",
        "the_corner": "la esquina"
      },
      "quotes": [
        "Ponme dos de estos, por favor.",
        "¿Todavía están calentitos?",
        "Qué bien huele esto."
      ],
      "flow": [
        "En cuanto piso la acera, el olor a pan recién hecho de la panadería de la esquina me llega desde mitad de la calle.",
        "Ya hay una pequeña cola saliendo por la puerta mientras todo el mundo estira el cuello para ver qué queda detrás del cristal.",
        "Delante de mí una vecina mayor charla bajito con el panadero y señala una bandeja que acaba de salir dorada y calentita.",
        "Cuando por fin me toca el turno, pido dos de esos bollos dulces y me los meten en una bolsa de papel marrón.",
        "La bolsa todavía quema en la palma, y la verdad es que arranco un trozo crujiente antes siquiera de llegar a la esquina.",
        "Volver a casa con pan calentito en la mano es de verdad uno de los pequeños placeres de vivir aquí."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "una bolsa",
        "tomatoes": "tomates",
        "red": "rojos",
        "ripe": "maduro",
        "peaches": "melocotones",
        "a_taste": "un bocado",
        "fresh": "fresco",
        "bread": "pan",
        "too_much": "demasiado",
        "i_pay": "pago",
        "heavy": "pesada",
        "the_vendor": "el vendedor",
        "a_bunch": "un manojo",
        "to_weigh": "pesar"
      },
      "quotes": [
        "¿A cuánto está el kilo de estos?",
        "Estos se ven muy maduros.",
        "Eso es todo, gracias."
      ],
      "flow": [
        "He entrado al mercado del barrio con una bolsa de tela jurando que solo necesitaba un par de tomates rojos y maduros.",
        "Claro que el frutero detrás de las cajas enseguida me ofrece un gajo de melocotón para probar, y está dulce a más no poder.",
        "Cuando me quiero dar cuenta ya he añadido hierbas frescas, un manojo de hojas verdes y una barra de pan crujiente que ni pensaba comprar.",
        "Lo pesa todo en la báscula antigua mientras bromea con la persona que espera detrás de mí.",
        "Pago en el mostrador de madera, me cuelgo la bolsa de tela al hombro y compruebo que otra vez he comprado demasiado.",
        "El brazo me va haciendo pesas porque la bolsa está realmente pesada, así que esta noche toca cocinar de verdad."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "un banco",
        "the_trees": "los árboles",
        "the_wind": "el viento",
        "the_grass": "el césped",
        "to_rustle": "susurrar",
        "the_sun": "el sol",
        "a_ball": "una pelota",
        "blue": "azul",
        "a_dog": "un perro",
        "a_bicycle": "una bicicleta",
        "the_path": "el camino",
        "cold_drink": "algo fresquito",
        "no_rush": "sin prisa",
        "a_shadow": "sombra"
      },
      "quotes": [
        "Qué buen día hace para estar fuera.",
        "Aquí nadie tiene prisa.",
        "Me encanta sentarme debajo de estos árboles."
      ],
      "flow": [
        "Me he dejado caer en un banco de madera libre debajo de los árboles del parque porque quedarse en casa hoy parecía un delito.",
        "Un viento suave mueve las hojas arriba, dibujando manchas cambiantes de sol y sombra sobre el césped.",
        "A mi izquierda dos niños persiguen una pelota azul llamativa mientras un perro enorme y perezoso no mueve ni un dedo.",
        "Alguien pasa deslizándose en bicicleta por el camino de grava y toca el timbre una sola vez al tomar la curva.",
        "Estiro las piernas sin ninguna prisa, viendo pasar a la gente con algo fresquito en la mano y libros de bolsillo.",
        "Cinco minutos aquí al aire libre la verdad es que me despejan la cabeza por completo."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "la lluvia",
        "old_books": "libros viejos",
        "shelves": "las estanterías",
        "to_browse": "curiosear",
        "a_novel": "una novela",
        "yellow": "amarillo",
        "a_page": "una página",
        "the_middle": "la mitad",
        "a_cat": "un gato",
        "sleeping": "durmiendo",
        "quiet": "tranquilo",
        "the_roof": "el techo",
        "the_door": "la puerta",
        "dust": "polvo"
      },
      "quotes": [
        "Huele a papel antiguo aquí dentro.",
        "Me encantan estas tardes de lluvia.",
        "Solo voy a echar un vistazo un rato."
      ],
      "flow": [
        "Me he metido en esta pequeña librería de segunda mano del barrio justo cuando empezaba a repiquetear la lluvia en el techo.",
        "Todo el local estrecho está repleto del suelo al techo de libros viejos y estanterías de madera que crujen un poco.",
        "Me encanta curiosear sin rumbo y sin lista, pasando los dedos por lomos gastados hasta que algo me llama la atención.",
        "Cojo una novela finita de portada amarilla desgastada y abro directamente una página al azar por la mitad.",
        "En el rincón del fondo hay un gato enorme de la tienda durmiendo hecho un ovillo encima de una pila de revistas.",
        "Está todo tan tranquilo aquí dentro que se oye cada gota golpeando el cristal del escaparate."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "el tren",
        "a_seat": "un asiento",
        "the_window": "la ventanilla",
        "the_doors": "las puertas",
        "the_station": "la estación",
        "to_sway": "balancearse",
        "outside": "fuera",
        "a_backpack": "una mochila",
        "their_phone": "un móvil",
        "two_stops": "dos paradas",
        "the_sky": "el cielo",
        "rooftops": "los tejados",
        "my_stop": "mi parada",
        "a_bridge": "un puente"
      },
      "quotes": [
        "Dos paradas más.",
        "Me encanta ver pasar la ciudad.",
        "Ya casi estoy."
      ],
      "flow": [
        "He cogido el tren para cruzar la ciudad y de pura suerte he pillado un asiento libre pegado a la ventanilla.",
        "Las puertas se cierran con un pitido suave, salimos de la estación y todo el vagón se balancea ligeramente en la curva.",
        "Fuera del cristal va desfilando el barrio: balcones pequeños, tiendas de esquina y cuerdas con ropa tendida de colores.",
        "Al otro lado del pasillo alguien va medio dormido apoyado en una mochila mientras otra persona sonríe mirando un mensaje en el móvil.",
        "Ya solo quedan dos paradas mientras cruzamos un puente ancho y el cielo se abre por encima de los tejados.",
        "Me pongo los auriculares, me levanto hacia las puertas y espero mi parada."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "el cielo",
        "orange": "naranja",
        "streetlights": "las farolas",
        "the_air": "el aire",
        "cool": "fresco",
        "twilight": "el crepúsculo",
        "sidewalk_tables": "las mesas de la terraza",
        "glasses": "copas",
        "laughing": "riendo",
        "a_balcony": "un balcón",
        "my_pockets": "mis bolsillos",
        "garlic": "ajo",
        "my_building": "mi edificio",
        "to_flicker": "brillar"
      },
      "quotes": [
        "Esta es mi hora favorita del día.",
        "Por fin ha refrescado el aire.",
        "Ya casi en casa."
      ],
      "flow": [
        "Vuelvo dando un paseo lento por el barrio justo cuando el cielo se tiñe de un naranja melocotón intenso.",
        "Una a una se van encendiendo las farolas a lo largo de la avenida mientras el aire de la tarde por fin se nota fresco.",
        "La gente ya llena las mesas de la terraza, suenan las copas y alguien se ríe a carcajadas desde un balcón del segundo piso.",
        "Meto las dos manos en mis bolsillos y atajo por mi callejuela tranquila favorita.",
        "De una ventana de cocina abierta sale el olor a ajo y cebolla dorándose, que me abre el apetito al instante.",
        "Dos calles más hasta mi edificio, y la verdad es que el crepúsculo en esta ciudad no cansa nunca."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "música",
        "garlic": "ajo",
        "onion": "cebolla",
        "olive_oil": "aceite de oliva",
        "the_pan": "la sartén",
        "to_simmer": "cocer a fuego lento",
        "the_heat": "el fuego",
        "salt": "sal",
        "a_spoon": "una cuchara",
        "i_taste": "pruebo",
        "lemon": "limón",
        "a_bowl": "un cuenco",
        "warm_food": "comida calentita",
        "a_pinch": "una pizca"
      },
      "quotes": [
        "Esto ya huele de maravilla.",
        "Solo una pizca más de sal.",
        "La cena está lista."
      ],
      "flow": [
        "He puesto algo de música bajita en la cocina y me he puesto a picar cebolla y ajo en la tabla de madera.",
        "El aceite de oliva empieza a brillar en la sartén, y en cuanto el ajo toca el fuego todo el piso huele a hogar.",
        "Bajo el fuego al mínimo para que todo se cueza a fuego lento mientras aclaro un par de cacharros.",
        "Meto una cuchara de madera, lo pruebo con cuidado y decido que solo pide una pizca de sal y un chorrito de limón.",
        "Cocinar algo sencillo en casa siempre sienta mucho mejor que tirarse media hora mirando cartas de comida a domicilio.",
        "Cojo un cuenco grande del estante, sirvo la comida calentita y me lo llevo a la mesa."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "una mesa",
        "a_friend": "un amigo",
        "late": "tarde",
        "a_drink": "una copa",
        "olives": "aceitunas",
        "to_toast": "brindar",
        "next_table": "la mesa de al lado",
        "a_movie": "una película",
        "the_waiter": "el camarero",
        "a_tray": "una bandeja",
        "my_phone": "mi móvil",
        "five_minutes": "cinco minutos",
        "the_chairs": "las sillas",
        "to_gesticulate": "gesticular"
      },
      "quotes": [
        "Ya casi estoy, cinco minutos.",
        "Lo de siempre, por favor.",
        "Qué ganas de ponernos al día por fin."
      ],
      "flow": [
        "He pillado una mesita redonda en la terraza de la esquina esperando a un amigo que, como era de esperar, llega diez minutos tarde.",
        "Ya me he pedido algo frío y un platito de aceitunas para ir picando mientras miro pasar la tarde por la calle.",
        "En la mesa de al lado dos personas debaten apasionadamente sobre una película que vieron anoche.",
        "El camarero sortea las sillas sin esfuerzo equilibrando una bandeja llena en una palma sin derramar ni una gota.",
        "Justo se enciende mi móvil encima de la mesa con el mensaje de siempre: ya casi llego, cinco minutos.",
        "La verdad es que ni me importa esperar un rato cuando la terraza está tan bien para ver pasar a la gente."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "el balcón",
        "a_breeze": "una brisa",
        "the_moon": "la luna",
        "clouds": "nubes",
        "to_linger": "quedarse un rato más",
        "across_street": "al otro lado de la calle",
        "a_window": "una ventana",
        "warm_light": "luz cálida",
        "far_away": "lejos",
        "the_plants": "las plantas",
        "the_dark": "la oscuridad",
        "quiet": "tranquilo",
        "stars": "estrellas",
        "silence": "quietud"
      },
      "quotes": [
        "Qué bien sienta el aire de la noche.",
        "Mira qué tranquila se ha quedado la calle.",
        "Un minuto más aquí fuera."
      ],
      "flow": [
        "He salido al balcón ahora que la ciudad por fin ha bajado a un murmullo nocturno suave.",
        "Una brisa ligera roza la barandilla mientras la luna asoma detrás de unas cuantas nubes finas.",
        "Al otro lado de la calle una ventana de cocina brilla con luz cálida mientras alguien se prepara una cena tardía.",
        "Lejos, avenida abajo, se oye una moto alejarse hasta perderse en la oscuridad.",
        "Las macetas con plantas en el alféizar se mecen un poco, y está todo tan tranquilo que se nota la quietud.",
        "Ratos así dan ganas de quedarse cinco minutos más aquí fuera antes de volver adentro."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "té",
        "a_mug": "una taza grande",
        "my_hands": "mis manos",
        "warmth": "el calor",
        "to_unwind": "desconectar",
        "the_couch": "el sofá",
        "my_shoes": "mis zapatos",
        "the_lamp": "la lámpara",
        "soft": "suave",
        "a_blanket": "una manta",
        "tomorrow": "mañana",
        "slowly": "despacio",
        "tired": "cansado",
        "to_steep": "infusionar"
      },
      "quotes": [
        "Qué relajante sabe esto.",
        "Lo de mañana puede esperar.",
        "Por fin toca desconectar."
      ],
      "flow": [
        "Caliento agua una última vez en la cocina en silencio y echo una infusión de hierbas en mi taza grande favorita.",
        "La dejo infusionar un par de minutos y rodeo la cerámica con ambas manos solo por el calor.",
        "Me la llevo al sofá, me quito los zapatos y apago la luz del techo dejando encendida únicamente una lámpara suave.",
        "Me echo una manta sobre las rodillas, doy sorbos despacio y noto cómo el día entero empieza por fin a desconectar.",
        "Ya me pesan un poco los ojos, de ese cansancio bueno que queda después de aprovechar bien el día.",
        "Lo que haya en la lista para mañana puede esperar hasta que asome la luz del amanecer."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "la costa",
        "the_sea": "el mar",
        "the_water": "el agua",
        "warm_sand": "arena calentita",
        "the_waves": "las olas",
        "the_tide": "la marea",
        "the_rocks": "las rocas",
        "a_boat": "un barco",
        "white": "blanco",
        "far_out": "mar adentro",
        "barefoot": "descalzo",
        "salt_air": "aire salado",
        "a_weekend": "un fin de semana",
        "the_horizon": "el horizonte"
      },
      "quotes": [
        "Necesito de verdad un finde junto al mar.",
        "Escucha esas olas.",
        "Mañana nada de despertador."
      ],
      "flow": [
        "Acabo de fijarme en una postal gastada de la playa en la pared y enseguida me he puesto a soñar con escaparme a la costa.",
        "¿Sabes ese momento en el que hueles el aire salado antes siquiera de divisar el mar?",
        "Caminar descalzo por la arena calentita mientras rompen olas pequeñas y la marea va subiendo hacia las rocas.",
        "Mar adentro, cerca del horizonte, flota un diminuto barco blanco sin la menor prisa del mundo.",
        "Solo meter los pies en el agua fresca todo un fin de semana, con cero correos y cero alarmas por la mañana.",
        "La verdad es que igual busco billetes de tren para salir de la ciudad en cuanto termine mi día aquí."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "la tienda de la esquina",
        "sparkling_water": "agua con gas",
        "something_sweet": "algo dulce",
        "a_bell": "una campanita",
        "cold_bottles": "botellas frías",
        "a_craving": "un antojo",
        "chocolate": "chocolate",
        "dark": "negro",
        "the_cashier": "el cajero",
        "my_card": "mi tarjeta",
        "a_receipt": "un recibo",
        "night_air": "el aire fresco",
        "the_counter": "el mostrador",
        "to_hum": "zumbar"
      },
      "quotes": [
        "Solo estas dos cosas.",
        "No hace falta recibo, gracias.",
        "Buenas noches."
      ],
      "flow": [
        "Me he metido un momento en la tienda de la esquina bien iluminada porque me ha entrado un antojo de repente.",
        "Suena una campanita encima de la puerta y la nevera alta del fondo zumba bajito.",
        "Cojo una botella de agua con gas de las filas de botellas frías y me doy una vuelta por el pasillo de dulces.",
        "Está claro que venía solo a por agua, pero de alguna forma también acaba en mi mano una tableta de chocolate negro.",
        "En el mostrador el cajero me dedica una sonrisa cansada pero amable, acerco mi tarjeta y le digo que sin recibo.",
        "Salir de nuevo al aire fresco de la noche con agua fría y chocolate sabe a pequeña victoria."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mi escritorio",
        "the_screen": "la pantalla",
        "a_notebook": "un cuaderno",
        "a_pen": "un boli",
        "my_chair": "mi silla",
        "to_stretch": "estirarse",
        "a_glass": "un vaso de agua",
        "the_clock": "el reloj",
        "a_message": "un mensaje",
        "a_bird": "un pájaro",
        "outside": "fuera",
        "a_break": "un descanso breve",
        "my_jacket": "mi chaqueta",
        "to_procrastinate": "procrastinar"
      },
      "quotes": [
        "Necesito un descanso rápido.",
        "Llevo demasiado rato mirando esto.",
        "Toca salir a tomar un poco el aire."
      ],
      "flow": [
        "Estoy en mi escritorio mirando demasiadas pestañas abiertas en la pantalla, haciendo ver que ya voy a vaciar el correo.",
        "Al lado del teclado hay un cuaderno abierto, un boli azul y un vaso de agua a medio terminar.",
        "Empujo mi silla hacia atrás para estirar los hombros y miro el reloj: no sé cómo han volado dos horas.",
        "Se enciende mi móvil con un mensaje rápido, y justo fuera de la ventana se posa un pajarito en el alféizar.",
        "La verdad es que mirar píxeles tanto rato me deja la cabeza espesa, así que tomarme un descanso breve está más que justificado.",
        "Cojo mi chaqueta del respaldo de la silla y salgo fuera diez minutos."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "lluvia repentina",
        "an_umbrella": "un paraguas",
        "puddles": "charcos",
        "wet_street": "la calle mojada",
        "to_pour": "diluviar",
        "a_stranger": "un desconocido",
        "a_smile": "una sonrisa",
        "red_coat": "un abrigo rojo",
        "cars": "los coches",
        "footprints": "zapatos mojados",
        "clouds": "nubes oscuras",
        "clearing_up": "está escampando",
        "fresh_air": "aire fresco",
        "a_reflection": "un reflejo"
      },
      "quotes": [
        "Claro, justo hoy me dejo el paraguas.",
        "Esto en cinco minutos pasa.",
        "Mira cómo brilla la calle."
      ],
      "flow": [
        "Me ha pillado una lluvia repentina a mitad de calle y sin paraguas, así que estoy resguardado bajo el toldo seco de una tienda.",
        "Ahora sí está diluviando, convirtiendo la calle mojada en un espejo lleno de charcos y reflejos brillantes de los coches.",
        "A mi lado un desconocido se sacude la manga y compartimos esa media sonrisa universal por el tiempo.",
        "Alguien cruza corriendo el paso de cebra con un abrigo rojo llamativo intentando salvar los zapatos al saltar el bordillo.",
        "Arriba las nubes oscuras ya se están abriendo un poco por el borde; parece que está escampando rápido.",
        "La verdad es que el aire fresco justo después de un chaparrón en la ciudad huele de maravilla."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "ropa limpia",
        "a_shirt": "una camisa",
        "warm": "calentita",
        "socks": "calcetines",
        "to_fold": "doblar",
        "a_sweater": "un jersey",
        "gray": "gris",
        "the_bed": "la cama",
        "a_song": "una canción",
        "the_radio": "el altavoz",
        "the_closet": "el armario",
        "one_missing": "siempre falta uno",
        "tidy": "ordenado",
        "wrinkled": "arrugado"
      },
      "quotes": [
        "¿Dónde se ha metido el otro calcetín?",
        "Todo huele a limpio que da gusto.",
        "Vale, la verdad es que sienta bien."
      ],
      "flow": [
        "Por fin he volcado una montaña de ropa limpia calentita encima de la cama prometiéndome doblarla al momento.",
        "Suena una buena canción por el altavoz pequeño al otro lado del cuarto mientras sacudo un jersey gris suave.",
        "Apilo cada camisa bien doblada, intento alisar los cuellos arrugados y llevo el primer montón al armario.",
        "Luego llega el misterio universal de emparejar los calcetines: no sé cómo, pero siempre falta uno al fondo de la cesta.",
        "Aun así, dejarlo todo ordenado y guardado lleva diez minutos y hace que la habitación entera respire mejor.",
        "Vale, cesta vacía, con lo que oficialmente me he ganado un descanso."
      ]
    }
  },
  "fr-FR": {
    "cafe-window": {
      "w": {
        "my_cup": "ma tasse",
        "my_fav_cup": "ma tasse préférée",
        "another_cup": "une autre tasse",
        "what_do_i_do": "qu'est-ce que je fais",
        "another_please": "une autre tasse, s'il vous plaît",
        "to_nod": "hocher la tête",
        "she_turns": "elle se retourne",
        "on_the_table": "sur la table",
        "i_wait": "j'attends",
        "a_book": "un livre",
        "green": "vert",
        "a_computer": "un ordinateur",
        "the_window": "la fenêtre",
        "a_dog": "un chien",
        "steam": "la vapeur"
      },
      "quotes": [
        "Une autre tasse, s'il vous plaît.",
        "C'est tellement calme ici aujourd'hui.",
        "Allez, je reste encore un petit moment."
      ],
      "flow": [
        "Me voilà juste au bord de la fenêtre, dans ce petit café du coin, et ma tasse préférée est déjà vide.",
        "Je croise le regard de la barista, elle hoche brièvement la tête et se retourne vers la machine à espresso.",
        "Pendant que j'attends, je pose ma tasse sur la table en bois et je laisse simplement mon regard traîner dans la salle.",
        "Près de la plante, il y a un gars plongé dans un gros livre à la couverture verte, et juste à côté quelqu'un qui tape sur son ordi.",
        "Dehors, derrière la vitre, un petit chien trottine sur le trottoir tandis que la vapeur chaude monte derrière le comptoir.",
        "Franchement, des matins pareils, ça fait vite oublier pourquoi on se croyait si pressé."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "la cuisine",
        "the_light": "la lumière",
        "hot_water": "eau chaude",
        "to_boil": "bouillir",
        "the_fridge": "le frigo",
        "empty": "vide",
        "cold_water": "eau froide",
        "a_lemon": "un citron",
        "a_spoon": "une cuillère",
        "the_window": "la fenêtre",
        "the_street": "la rue",
        "my_keys": "mes clés",
        "the_door": "la porte",
        "sleepy": "ensommeillé",
        "to_yawn": "bâiller"
      },
      "quotes": [
        "D'abord, un café.",
        "Il n'y a vraiment plus rien là-dedans.",
        "Bon, il est temps de sortir."
      ],
      "flow": [
        "Je traîne pieds nus dans la cuisine pendant que la lumière du matin finit enfin par glisser sur le plan de travail.",
        "Je mets de l'eau chaude à bouillir pour le café et j'ouvre le frigo en espérant qu'un miracle se soit produit cette nuit.",
        "Raté, il est quasiment vide, à part une bouteille d'eau froide et un demi-citron qui traîne tout seul.",
        "Je remue doucement ma tasse avec une petite cuillère et je m'accoude à la fenêtre ouverte pour écouter la rue qui se réveille en bas.",
        "Dans le couloir, la porte d'un voisin claque doucement et une camionnette de livraison passe un peu plus loin dans la rue.",
        "Bon, j'ai encore un peu sommeil, donc prendre mes clés et descendre chercher un vrai petit-déjeuner, c'est clairement la meilleure idée."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pain frais",
        "the_smell": "l'odeur",
        "the_sidewalk": "le trottoir",
        "a_line": "une file",
        "behind_glass": "derrière la vitrine",
        "warm": "chaud",
        "sweet": "sucré",
        "to_whisper": "murmurer",
        "my_turn": "mon tour",
        "two_of_these": "deux comme ça",
        "a_paper_bag": "un sac en papier",
        "a_piece": "un morceau",
        "crunchy": "croustillant",
        "the_corner": "le coin"
      },
      "quotes": [
        "Deux comme ça, s'il vous plaît.",
        "Ils sont encore chauds ?",
        "Oh là là, qu'est-ce que ça sent bon."
      ],
      "flow": [
        "À peine le pied posé sur le trottoir, l'odeur du pain frais de la boulangerie du coin m'attrape à cinquante mètres.",
        "Il y a déjà une petite file qui déborde sur le pas de la porte pendant que tout le monde guette ce qu'il reste derrière la vitrine.",
        "Devant moi, une dame du quartier discute à voix basse avec la boulangère en montrant une plaque tout juste sortie du four, encore chaude et bien dorée.",
        "Quand c'est enfin mon tour, je demande deux viennoiseries bien sucrées et on me les glisse aussitôt dans un sac en papier.",
        "Le sac est encore tout chaud contre ma paume et, franchement, je craque pour un morceau bien croustillant avant même d'arriver au coin de la rue.",
        "Rentrer à pied avec du pain chaud dans la main, c'est vraiment un des meilleurs petits plaisirs du quotidien ici."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "un sac",
        "tomatoes": "tomates",
        "red": "rouge",
        "ripe": "mûr",
        "peaches": "pêches",
        "a_taste": "une bouchée",
        "fresh": "frais",
        "bread": "pain",
        "too_much": "trop",
        "i_pay": "je paie",
        "heavy": "lourd",
        "the_vendor": "le marchand",
        "a_bunch": "un bouquet",
        "to_weigh": "peser"
      },
      "quotes": [
        "Elles sont à combien le kilo, celles-là ?",
        "Elles ont l'air super mûres.",
        "Ce sera tout, merci."
      ],
      "flow": [
        "J'arrive au marché du quartier avec mon sac en toile en jurant que je viens juste prendre deux ou trois tomates bien rouges et bien mûres.",
        "Évidemment, le marchand derrière ses cagettes me tend tout de suite un quartier de pêche pour goûter, et elle est incroyablement sucrée.",
        "La seconde d'après, j'ajoute des herbes fraîches, un beau bouquet de persil et un pain de campagne bien croûtant que je n'avais pas du tout prévu.",
        "Il pèse tout ça sur sa vieille balance suspendue tout en blaguant avec la personne juste derrière moi.",
        "Je paie au comptoir en bois, je repasse le sac sur l'épaule et je me rends compte que j'ai encore acheté beaucoup trop de choses.",
        "Ça fait les bras tellement le sac est lourd, mais au moins, ce soir, je cuisine pour de vrai."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "un banc",
        "the_trees": "les arbres",
        "the_wind": "le vent",
        "the_grass": "l'herbe",
        "to_rustle": "bruire",
        "the_sun": "le soleil",
        "a_ball": "un ballon",
        "blue": "bleu",
        "a_dog": "un chien",
        "a_bicycle": "un vélo",
        "the_path": "le chemin",
        "cold_drink": "quelque chose de frais",
        "no_rush": "sans se presser",
        "a_shadow": "l'ombre"
      },
      "quotes": [
        "Quel temps magnifique pour être dehors.",
        "Personne n'est pressé par ici.",
        "J'adore m'installer sous ces arbres."
      ],
      "flow": [
        "Je me pose sur un banc en bois libre, sous les arbres du square, parce que rester à l'intérieur aujourd'hui aurait été un crime.",
        "Un petit vent léger fait bouger les feuilles au-dessus de ma tête et dessine des taches de soleil et d'ombre sur l'herbe.",
        "À ma gauche, deux gamins courent après un ballon bleu vif pendant qu'un gros chien paresseux refuse de bouger d'un millimètre.",
        "Quelqu'un file sur le chemin en gravier à vélo en donnant un tout petit coup de sonnette au virage.",
        "J'étire les jambes tranquillement, sans me presser, en regardant passer les gens avec quelque chose de frais ou un livre de poche à la main.",
        "Cinq minutes dehors à prendre l'air comme ça, et ça remet tout de suite les idées en place."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "la pluie",
        "old_books": "vieux livres",
        "shelves": "les étagères",
        "to_browse": "bouquiner",
        "a_novel": "un roman",
        "yellow": "jaune",
        "a_page": "une page",
        "the_middle": "le milieu",
        "a_cat": "un chat",
        "sleeping": "en train de dormir",
        "quiet": "calme",
        "the_roof": "le toit",
        "the_door": "la porte",
        "dust": "la poussière"
      },
      "quotes": [
        "Ça sent tellement le vieux papier ici.",
        "J'adore les après-midis de pluie comme ça.",
        "Je jette juste un œil deux minutes."
      ],
      "flow": [
        "J'ai filé dans cette minuscule librairie d'occasion du quartier pile au moment où une petite pluie commençait à tapoter sur le toit.",
        "La pièce toute étroite est remplie du sol au plafond de vieux livres et d'étagères en bois qui craquent un peu.",
        "J'adore bouquiner comme ça sans idée précise, en passant les doigts sur les tranches un peu fanées jusqu'à ce qu'un titre m'accroche.",
        "Je sors un petit roman à la couverture jaune usée et je l'ouvre directement sur une page au hasard, en plein milieu.",
        "Tout au fond, dans le coin, le gros chat de la boutique est en train de dormir en boule sur une pile de magazines.",
        "C'est tellement calme ici qu'on entend chaque goutte de pluie frapper contre la vitrine de l'entrée."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "le train",
        "a_seat": "une place",
        "the_window": "la fenêtre",
        "the_doors": "les portes",
        "the_station": "la station",
        "to_sway": "tanguer",
        "outside": "dehors",
        "a_backpack": "un sac à dos",
        "their_phone": "un téléphone",
        "two_stops": "deux arrêts",
        "the_sky": "le ciel",
        "rooftops": "les toits",
        "my_stop": "mon arrêt",
        "a_bridge": "un pont"
      },
      "quotes": [
        "Plus que deux arrêts.",
        "J'adore regarder la ville défiler.",
        "On y est presque."
      ],
      "flow": [
        "J'ai attrapé le train pour traverser la ville et, coup de chance, j'ai trouvé une place libre juste contre la fenêtre.",
        "Les portes coulissent avec un petit bip doux, on quitte la station et toute la rame tangue légèrement dans la courbe.",
        "Dehors, derrière la vitre, les quartiers défilent : les petits balcons, les commerces d'angle et les fils à linge colorés.",
        "En face, quelqu'un somnole à moitié appuyé sur son sac à dos pendant qu'à côté une autre personne sourit devant un message sur son téléphone.",
        "Plus que deux arrêts alors qu'on glisse sur un grand pont et que le ciel s'ouvre largement au-dessus des toits.",
        "Je remets mes écouteurs, je me lève près des portes et j'attends tranquillement mon arrêt."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "le ciel",
        "orange": "orange",
        "streetlights": "les lampadaires",
        "the_air": "l'air",
        "cool": "frais",
        "twilight": "le crépuscule",
        "sidewalk_tables": "les tables en terrasse",
        "glasses": "verres",
        "laughing": "en train de rire",
        "a_balcony": "un balcon",
        "my_pockets": "mes poches",
        "garlic": "ail",
        "my_building": "mon immeuble",
        "to_flicker": "luire"
      },
      "quotes": [
        "C'est vraiment mon heure préférée de la journée.",
        "L'air s'est enfin rafraîchi.",
        "J'arrive presque à la maison."
      ],
      "flow": [
        "Je rentre tranquillement par les petites rues du quartier pile au moment où le ciel vire à un orange pêche profond.",
        "Un par un, les lampadaires s'allument le long de l'avenue pendant que l'air du soir devient enfin frais.",
        "Les gens débordent déjà sur les tables en terrasse, on entend les verres qui tintent et quelqu'un en train de rire depuis un balcon au deuxième.",
        "Je glisse les deux mains dans mes poches et je coupe par ma petite rue calme préférée.",
        "D'une fenêtre de cuisine ouverte s'échappe une odeur d'ail et d'oignons revenus à la poêle qui me donne faim sur le coup.",
        "Plus que deux rues avant mon immeuble et, franchement, le crépuscule dans cette ville, on ne s'en lasse jamais."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "musique",
        "garlic": "ail",
        "onion": "oignon",
        "olive_oil": "huile d'olive",
        "the_pan": "la poêle",
        "to_simmer": "mijoter",
        "the_heat": "le feu",
        "salt": "sel",
        "a_spoon": "une cuillère",
        "i_taste": "je goûte",
        "lemon": "citron",
        "a_bowl": "un bol",
        "warm_food": "un plat chaud",
        "a_pinch": "une pincée"
      },
      "quotes": [
        "Ça sent déjà trop bon.",
        "Juste une petite pincée de sel en plus.",
        "À table, c'est prêt."
      ],
      "flow": [
        "J'ai mis un peu de musique en fond dans la cuisine et j'ai commencé à couper de l'oignon et de l'ail sur la planche en bois.",
        "L'huile d'olive commence à frémir dans la poêle et, dès que l'ail touche le feu, tout l'appartement sent bon la maison.",
        "Je baisse le feu au minimum pour laisser tout ça mijoter doucement pendant que je rince deux ou trois assiettes.",
        "Je plonge une cuillère en bois, je goûte avec attention et je me dis qu'il manque juste une petite pincée de sel et un trait de citron.",
        "Se préparer un truc simple à la maison, ça fait quand même toujours plus plaisir que de faire défiler des menus de livraison pendant une demi-heure.",
        "Je prends un grand bol sur l'étagère, je sers ce bon plat chaud et j'apporte le tout à table."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "une table",
        "a_friend": "un ami",
        "late": "en retard",
        "a_drink": "un verre",
        "olives": "olives",
        "to_toast": "trinquer",
        "next_table": "la table d'à côté",
        "a_movie": "un film",
        "the_waiter": "le serveur",
        "a_tray": "un plateau",
        "my_phone": "mon téléphone",
        "five_minutes": "cinq minutes",
        "the_chairs": "les chaises",
        "to_gesticulate": "gesticuler"
      },
      "quotes": [
        "J'arrive, cinq minutes.",
        "La même chose que d'habitude, s'il vous plaît.",
        "Ça fait trop plaisir de te revoir."
      ],
      "flow": [
        "J'ai pris une toute petite table ronde sur le trottoir au coin de la rue en attendant un ami qui a, comme toujours, dix bonnes minutes de retard.",
        "J'ai déjà commandé un verre bien frais et une petite coupelle d'olives à grignoter en regardant passer le quartier.",
        "À la table d'à côté, deux personnes débattent avec passion d'un film qu'elles ont vu hier soir.",
        "Le serveur se faufile sans effort entre les chaises en tenant un plateau plein sur une seule main sans renverser une goutte.",
        "Et là, mon téléphone s'allume sur la table avec le grand classique : j'arrive, cinq minutes.",
        "Honnêtement, ça ne me dérange même pas d'attendre quand le spectacle de la rue est aussi sympa à observer."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "le balcon",
        "a_breeze": "une brise",
        "the_moon": "la lune",
        "clouds": "nuages",
        "to_linger": "s'attarder",
        "across_street": "en face",
        "a_window": "une fenêtre",
        "warm_light": "lumière chaude",
        "far_away": "au loin",
        "the_plants": "les plantes",
        "the_dark": "le noir",
        "quiet": "calme",
        "stars": "étoiles",
        "silence": "la quiétude"
      },
      "quotes": [
        "L'air de la nuit fait tellement de bien.",
        "Regarde comme la rue est devenue calme.",
        "Encore une petite minute dehors."
      ],
      "flow": [
        "Je sors prendre l'air sur le balcon maintenant que la ville est enfin retombée dans un petit ronronnement du soir.",
        "Une brise douce effleure la rambarde pendant que la lune pointe le bout de son nez derrière quelques nuages fins.",
        "Juste en face, une fenêtre de cuisine éclaire la nuit d'une lumière chaude où quelqu'un prépare un dîner tardif.",
        "Au loin, sur l'avenue, on entend un scooter isolé qui disparaît peu à peu dans le noir.",
        "Les petites plantes en pot le long du rebord bougent à peine, et c'est assez calme pour vraiment savourer cette quiétude.",
        "Dans des moments comme ça, on a juste envie de s'attarder cinq minutes de plus dehors avant de rentrer."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "thé",
        "a_mug": "une grande tasse",
        "my_hands": "mes mains",
        "warmth": "la chaleur",
        "to_unwind": "décompresser",
        "the_couch": "le canapé",
        "my_shoes": "mes chaussures",
        "the_lamp": "la lampe",
        "soft": "doux",
        "a_blanket": "une couverture",
        "tomorrow": "demain",
        "slowly": "doucement",
        "tired": "fatigué",
        "to_steep": "laisser infuser"
      },
      "quotes": [
        "Ça fait un bien fou, cette tisane.",
        "Demain attendra bien.",
        "Enfin le moment de décompresser."
      ],
      "flow": [
        "Je fais chauffer de l'eau une dernière fois dans la cuisine silencieuse pour me préparer une tisane dans ma grande tasse préférée.",
        "Je laisse infuser deux petites minutes et j'enroule mes mains autour de la céramique rien que pour profiter de la chaleur.",
        "J'emporte ma tasse sur le canapé, j'enlève mes chaussures et j'éteins le plafonnier pour ne garder que la petite lampe à lumière douce.",
        "Avec une couverture sur les genoux, je bois doucement par petites gorgées en sentant toute la journée enfin retomber.",
        "Mes yeux commencent à fatiguer un peu, mais cette bonne fatigue qui vient après une journée bien remplie.",
        "Tout ce qui reste sur la liste pour demain attendra très bien le retour du soleil."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "la côte",
        "the_sea": "la mer",
        "the_water": "l'eau",
        "warm_sand": "sable chaud",
        "the_waves": "les vagues",
        "the_tide": "la marée",
        "the_rocks": "les rochers",
        "a_boat": "un bateau",
        "white": "blanc",
        "far_out": "au large",
        "barefoot": "pieds nus",
        "salt_air": "air salé",
        "a_weekend": "un week-end",
        "the_horizon": "l'horizon"
      },
      "quotes": [
        "J'ai vraiment besoin d'un week-end à la mer.",
        "Écoute le bruit des vagues.",
        "Zéro réveil demain."
      ],
      "flow": [
        "Mon regard vient de tomber sur une vieille carte postale un peu délavée sur le mur et, direct, je me mets à rêver d'une escapade sur la côte.",
        "Tu vois ce moment précis où tu sens déjà l'air salé avant même d'apercevoir la mer ?",
        "Marcher pieds nus sur le sable chaud pendant que les petites vagues roulent et que la marée remonte doucement vers les rochers.",
        "Tout au large, près de l'horizon, un tout petit bateau blanc glisse tranquillement sans la moindre urgence.",
        "Juste tremper les pieds dans l'eau fraîche le temps d'un week-end, sans mails et sans réveil le matin.",
        "Franchement, je crois que je vais vraiment regarder les billets de train dès que j'aurai fini ma journée."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "l'épicerie du coin",
        "sparkling_water": "eau pétillante",
        "something_sweet": "quelque chose de sucré",
        "a_bell": "une clochette",
        "cold_bottles": "bouteilles fraîches",
        "a_craving": "une fringale",
        "chocolate": "chocolat",
        "dark": "noir",
        "the_cashier": "le caissier",
        "my_card": "ma carte",
        "a_receipt": "un ticket",
        "night_air": "l'air frais",
        "the_counter": "le comptoir",
        "to_hum": "ronronner"
      },
      "quotes": [
        "Juste ces deux articles, merci.",
        "Pas besoin de ticket, merci.",
        "Bonne soirée !"
      ],
      "flow": [
        "Je passe vite fait à l'épicerie du coin, toute éclairée en bas de la rue, à cause d'une fringale sortie de nulle part.",
        "Une petite clochette tinte au-dessus de la porte et la grande vitrine réfrigérée au fond ronronne doucement.",
        "J'attrape une bouteille d'eau pétillante parmi les rangées de bouteilles fraîches, puis je fais un petit détour par le rayon gourmandises.",
        "À la base, je venais juste pour de l'eau, et pourtant une tablette de chocolat noir finit quand même dans ma main.",
        "Au comptoir, le caissier me fait un sourire un peu fatigué mais sympa, je passe ma carte sans contact et je laisse tomber le ticket.",
        "Ressortir dans l'air frais du soir avec mon eau bien fraîche et mon chocolat, ça a tout d'une petite victoire."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mon bureau",
        "the_screen": "l'écran",
        "a_notebook": "un carnet",
        "a_pen": "un stylo",
        "my_chair": "ma chaise",
        "to_stretch": "s'étirer",
        "a_glass": "un verre d'eau",
        "the_clock": "l'horloge",
        "a_message": "un message",
        "a_bird": "un oiseau",
        "outside": "dehors",
        "a_break": "une petite pause",
        "my_jacket": "ma veste",
        "to_procrastinate": "remettre à plus tard"
      },
      "quotes": [
        "J'ai besoin d'une petite pause.",
        "Je fixe cet écran depuis beaucoup trop longtemps.",
        "Allez, un peu d'air frais."
      ],
      "flow": [
        "Je suis devant mon bureau à fixer beaucoup trop d'onglets ouverts sur l'écran, en faisant semblant de vider ma boîte mail.",
        "À côté du clavier traînent un carnet ouvert, un stylo bleu et un verre d'eau à moitié vide.",
        "Je recule ma chaise pour m'étirer les épaules et je lève les yeux vers l'horloge : deux heures viennent de filer sans que je comprenne comment.",
        "Mon téléphone s'allume avec un petit message et, juste dehors, un petit oiseau vient se poser sur le rebord de la fenêtre.",
        "Franchement, rester les yeux collés aux pixels me transforme le cerveau en compote, donc prendre une petite pause est largement mérité.",
        "J'attrape ma veste sur le dossier de la chaise et je descends prendre l'air dix minutes."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "une averse",
        "an_umbrella": "un parapluie",
        "puddles": "flaques d'eau",
        "wet_street": "la rue mouillée",
        "to_pour": "pleuvoir à verse",
        "a_stranger": "un inconnu",
        "a_smile": "un sourire",
        "red_coat": "un manteau rouge",
        "cars": "les voitures",
        "footprints": "chaussures mouillées",
        "clouds": "nuages sombres",
        "clearing_up": "ça s'éclaircit",
        "fresh_air": "air frais",
        "a_reflection": "un reflet"
      },
      "quotes": [
        "Évidemment, j'ai oublié mon parapluie.",
        "Ça va passer dans cinq minutes.",
        "Regarde comme la rue brille."
      ],
      "flow": [
        "Une averse surprise vient de me tomber dessus en pleine rue sans parapluie, du coup je m'abrite au sec sous l'auvent d'une boutique.",
        "Il pleut vraiment à verse maintenant, et la rue mouillée devient un vrai miroir plein de flaques d'eau et de reflets de phares.",
        "Juste à côté de moi, un inconnu secoue sa manche et on échange ce petit sourire complice qu'on a tous face à la météo.",
        "Quelqu'un traverse en courant dans un manteau rouge vif en essayant de sauver ses chaussures de la bordure du trottoir.",
        "Là-haut, les nuages sombres commencent déjà à se fendre sur le bord : on dirait bien que ça s'éclaircit vite.",
        "Franchement, l'air frais juste après une petite averse en ville, ça sent incroyablement bon."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "linge propre",
        "a_shirt": "une chemise",
        "warm": "chaude",
        "socks": "chaussettes",
        "to_fold": "plier",
        "a_sweater": "un pull",
        "gray": "gris",
        "the_bed": "le lit",
        "a_song": "une chanson",
        "the_radio": "l'enceinte",
        "the_closet": "le placard",
        "one_missing": "il en manque toujours une",
        "tidy": "bien rangé",
        "wrinkled": "froissé"
      },
      "quotes": [
        "Mais où est passée l'autre chaussette ?",
        "Tout sent tellement le propre.",
        "Bon, en fait, ça fait du bien."
      ],
      "flow": [
        "J'ai enfin renversé toute une montagne de linge propre encore chaud sur le lit en me promettant de tout plier dans la foulée.",
        "Une super chanson sort de la petite enceinte de l'autre côté de la pièce pendant que je secoue un pull gris tout doux.",
        "J'empile chaque chemise proprement, j'essaie de défroisser un peu les cols froissés et je range la première pile dans le placard.",
        "Et puis arrive le grand mystère universel des chaussettes : au fond du panier, il en manque toujours une.",
        "N'empêche, tout remettre en ordre et voir la pièce bien rangée, ça prend dix minutes et on respire tout de suite mieux.",
        "Allez, panier vide, j'ai officiellement gagné le droit de souffler un coup."
      ]
    }
  },
  "it-IT": {
    "cafe-window": {
      "w": {
        "my_cup": "la mia tazza",
        "my_fav_cup": "la mia tazza preferita",
        "another_cup": "un'altra tazza",
        "what_do_i_do": "che faccio",
        "another_please": "un'altra tazza, per favore",
        "to_nod": "annuire",
        "she_turns": "si gira",
        "on_the_table": "sul tavolo",
        "i_wait": "aspetto",
        "a_book": "un libro",
        "green": "verde",
        "a_computer": "un computer",
        "the_window": "la finestra",
        "a_dog": "un cane",
        "steam": "il vapore"
      },
      "quotes": [
        "Un'altra tazza, per favore.",
        "Che pace c'è qui dentro oggi.",
        "Dai, resto ancora un pochino."
      ],
      "flow": [
        "Sto qui proprio vicino alla finestra di questo piccolo bar all'angolo, e la mia tazza preferita è già vuota.",
        "Incrocio lo sguardo della barista, lei annuisce con un piccolo cenno e si gira subito verso la macchina dell'espresso.",
        "Mentre aspetto, appoggio la mia tazza sul tavolo di legno e lascio vagare lo sguardo per la sala.",
        "Vicino alla pianta c'è un ragazzo immerso in un libro spesso con la copertina verde, e accanto qualcuno che scrive sul computer.",
        "Fuori dalla finestra un cagnolino trotterella sul marciapiede mentre dietro al bancone sale un po' di vapore caldo.",
        "Onestamente, mattine così ti fanno proprio dimenticare tutta la fretta che pensavi di avere."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "la cucina",
        "the_light": "la luce",
        "hot_water": "acqua calda",
        "to_boil": "bollire",
        "the_fridge": "il frigo",
        "empty": "vuoto",
        "cold_water": "acqua fredda",
        "a_lemon": "un limone",
        "a_spoon": "un cucchiaino",
        "the_window": "la finestra",
        "the_street": "la strada",
        "my_keys": "le mie chiavi",
        "the_door": "la porta",
        "sleepy": "assonnato",
        "to_yawn": "sbadigliare"
      },
      "quotes": [
        "Prima di tutto mi serve un caffè.",
        "Qui dentro non c'è proprio niente.",
        "Vabbè, meglio uscire."
      ],
      "flow": [
        "Me ne sto a piedi nudi in cucina mentre la luce del mattino finalmente scivola piano sul ripiano.",
        "Metto su l'acqua calda per il caffè e apro il frigo sperando che durante la notte sia apparso qualcosa per magia.",
        "Niente da fare, è praticamente vuoto, a parte una bottiglia d'acqua fredda e mezzo limone dimenticato lì.",
        "Giro piano la tazza con un cucchiaino e mi affaccio alla finestra aperta per ascoltare la strada che si sveglia qui sotto.",
        "Sul pianerottolo si chiude la porta di un vicino e giù in fondo passa il furgone delle consegne.",
        "Dai, ho ancora un po' di sonno, quindi prendere le mie chiavi e scendere a fare una colazione come si deve è decisamente l'idea migliore."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pane fresco",
        "the_smell": "il profumo",
        "the_sidewalk": "il marciapiede",
        "a_line": "una fila",
        "behind_glass": "dietro il vetro",
        "warm": "caldo",
        "sweet": "dolce",
        "to_whisper": "sussurrare",
        "my_turn": "il mio turno",
        "two_of_these": "due di questi",
        "a_paper_bag": "un sacchetto di carta",
        "a_piece": "un pezzo",
        "crunchy": "croccante",
        "the_corner": "l'angolo"
      },
      "quotes": [
        "Due di questi, per favore.",
        "Sono ancora caldi?",
        "Mamma mia, che profumo incredibile."
      ],
      "flow": [
        "Appena metto piede sul marciapiede, il profumo del pane fresco del forno all'angolo mi arriva dritto da metà isolato.",
        "C'è già una piccola fila che sbuca fuori dalla porta mentre tutti allungano il collo per spiare cosa c'è dietro il vetro.",
        "Davanti a me una signora del quartiere chiacchiera sottovoce con il fornaio e indica una teglia appena sfornata, ancora calda e dorata.",
        "Quando finalmente arriva il mio turno, chiedo due di quei dolci appena fatti e me li infilano subito in un sacchetto di carta.",
        "Il sacchetto scotta ancora contro il palmo e, sinceramente, strappo un pezzo bello croccante prima ancora di arrivare all'angolo.",
        "Tornare a casa a piedi con il pane caldo in mano è davvero una delle piccole gioie più belle del vivere qui."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "una borsa",
        "tomatoes": "pomodori",
        "red": "rosso",
        "ripe": "maturo",
        "peaches": "pesche",
        "a_taste": "un assaggio",
        "fresh": "fresco",
        "bread": "pane",
        "too_much": "troppo",
        "i_pay": "pago",
        "heavy": "pesante",
        "the_vendor": "il venditore",
        "a_bunch": "un mazzetto",
        "to_weigh": "pesare"
      },
      "quotes": [
        "Quanto vengono al chilo questi?",
        "Questi sembrano proprio maturi.",
        "Tutto qui, grazie mille."
      ],
      "flow": [
        "Faccio un salto al mercato di quartiere con la mia borsa di tela giurando che mi servono solo due pomodori belli rossi e maturi.",
        "Ovviamente il venditore dietro alle cassette mi porge subito una fettina di pesca per un assaggio, ed è di una dolcezza assurda.",
        "Un secondo dopo sto già aggiungendo erbe aromatiche, un mazzetto di verdure fresche e una pagnotta di pane casereccio che non avevo proprio in programma.",
        "Lui pesa tutto sulla vecchia bilancia appesa mentre scherza con la persona in fila dietro di me.",
        "Pago al banco di legno, mi rimetto la borsa in spalla e mi accorgo che, tanto per cambiare, ho comprato troppo.",
        "Mi sto facendo i muscoli perché la borsa è davvero pesante, il che vuol dire che stasera si cucina sul serio."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "una panchina",
        "the_trees": "gli alberi",
        "the_wind": "il vento",
        "the_grass": "l'erba",
        "to_rustle": "frusciare",
        "the_sun": "il sole",
        "a_ball": "una palla",
        "blue": "blu",
        "a_dog": "un cane",
        "a_bicycle": "una bici",
        "the_path": "il vialetto",
        "cold_drink": "qualcosa di fresco",
        "no_rush": "senza fretta",
        "a_shadow": "l'ombra"
      },
      "quotes": [
        "Che giornata stupenda per stare fuori.",
        "Qui fuori non ha fretta nessuno.",
        "Quanto mi piace stare sotto questi alberi."
      ],
      "flow": [
        "Mi butto su una panchina di legno libera sotto gli alberi del parco, perché restare in casa oggi sarebbe stato un peccato.",
        "Un vento leggero fa frusciare le foglie sopra la testa e disegna sull'erba macchie di sole e d'ombra che si muovono piano.",
        "Alla mia sinistra due ragazzini inseguono una palla blu acceso, mentre un cane enorme e pigro non ha nessuna intenzione di spostarsi di un centimetro.",
        "Qualcuno scivola via lungo il vialetto di ghiaia in bici, dando un solo colpetto di campanello prima della curva.",
        "Allungo le gambe senza fretta, guardando la gente che passeggia con qualcosa di fresco o un libro tascabile in mano.",
        "Cinque minuti all'aria aperta così e mi si rimette davvero a posto la testa."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "la pioggia",
        "old_books": "vecchi libri",
        "shelves": "gli scaffali",
        "to_browse": "curiosare",
        "a_novel": "un romanzo",
        "yellow": "giallo",
        "a_page": "una pagina",
        "the_middle": "la metà",
        "a_cat": "un gatto",
        "sleeping": "dormendo",
        "quiet": "silenzioso",
        "the_roof": "il tetto",
        "the_door": "la porta",
        "dust": "la polvere"
      },
      "quotes": [
        "Che buon odore di carta vecchia qui dentro.",
        "Adoro i pomeriggi di pioggia così.",
        "Do solo un'occhiata un minuto."
      ],
      "flow": [
        "Mi infilo in questa minuscola libreria dell'usato di quartiere proprio mentre la pioggia leggera comincia a ticchettare sul tetto.",
        "Tutta la stanzetta stretta è piena dal pavimento al soffitto di vecchi libri e scaffali di legno che scricchiolano un po'.",
        "Adoro curiosare così senza meta, facendo scorrere le dita sulle coste scolorite finché non mi salta all'occhio qualcosa.",
        "Tiro fuori un piccolo romanzo con la copertina gialla un po' consumata e lo apro dritto su una pagina a caso verso la metà.",
        "Laggiù nell'angolo in fondo c'è il gattone della libreria che sta dormendo tutto raggomitolato sopra una pila di riviste.",
        "È talmente silenzioso qui dentro che si sente ogni singola goccia di pioggia battere sulla vetrina davanti."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "il treno",
        "a_seat": "un posto",
        "the_window": "il finestrino",
        "the_doors": "le porte",
        "the_station": "la stazione",
        "to_sway": "dondolare",
        "outside": "fuori",
        "a_backpack": "uno zaino",
        "their_phone": "un telefono",
        "two_stops": "due fermate",
        "the_sky": "il cielo",
        "rooftops": "i tetti",
        "my_stop": "la mia fermata",
        "a_bridge": "un ponte"
      },
      "quotes": [
        "Ancora due fermate.",
        "Mi piace troppo guardare la città che scorre.",
        "Ci siamo quasi."
      ],
      "flow": [
        "Ho preso il treno per attraversare la città e, colpo di fortuna, ho trovato un posto libero proprio accanto al finestrino.",
        "Le porte si chiudono con un segnale leggero, ripartiamo dalla stazione e tutto il vagone dondola dolcemente in curva.",
        "Fuori dal finestrino il quartiere scorre via: piccoli balconi, negozi d'angolo e fili di panni stesi colorati.",
        "Dall'altra parte del corridoio qualcuno sonnecchia appoggiato allo zaino, mentre un'altra persona sorride leggendo un messaggio sul telefono.",
        "Mancano solo due fermate mentre passiamo su un ponte largo e il cielo si apre tutto sopra i tetti.",
        "Metto le cuffiette, mi alzo vicino alle porte e aspetto con calma la mia fermata."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "il cielo",
        "orange": "arancione",
        "streetlights": "i lampioni",
        "the_air": "l'aria",
        "cool": "fresca",
        "twilight": "il crepuscolo",
        "sidewalk_tables": "i tavolini fuori",
        "glasses": "bicchieri",
        "laughing": "ridendo",
        "a_balcony": "un balcone",
        "my_pockets": "le mie tasche",
        "garlic": "aglio",
        "my_building": "il mio palazzo",
        "to_flicker": "luccicare"
      },
      "quotes": [
        "Questa è la mia ora preferita della giornata.",
        "Finalmente l'aria si è rinfrescata.",
        "Sono quasi a casa."
      ],
      "flow": [
        "Me la prendo comoda tornando verso casa attraverso il quartiere, proprio mentre il cielo diventa di un arancione pesca intenso.",
        "Uno dopo l'altro i lampioni si accendono lungo il viale mentre l'aria della sera finalmente si fa fresca.",
        "La gente già si riversa ai tavolini fuori, si sentono tintinnare i bicchieri e qualcuno che sta ridendo da un balcone al secondo piano.",
        "Infilo tutte e due le mani nelle mie tasche e taglio per la mia stradina tranquilla preferita.",
        "Da una finestra di cucina aperta arriva un profumo d'aglio e cipolla in padella che mi fa venire fame all'istante.",
        "Mancano solo due isolati al mio palazzo e, sinceramente, il crepuscolo in questa città non stanca mai."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "musica",
        "garlic": "aglio",
        "onion": "cipolla",
        "olive_oil": "olio d'oliva",
        "the_pan": "la padella",
        "to_simmer": "sobbollire",
        "the_heat": "il fuoco",
        "salt": "sale",
        "a_spoon": "un cucchiaio",
        "i_taste": "assaggio",
        "lemon": "limone",
        "a_bowl": "una ciotola",
        "warm_food": "un piatto caldo",
        "a_pinch": "un pizzico"
      },
      "quotes": [
        "Che profumo pazzesco già adesso.",
        "Solo un pizzichino di sale in più.",
        "La cena è pronta."
      ],
      "flow": [
        "Metto un po' di musica bassa in cucina e comincio a tagliare cipolla e aglio sul tagliere di legno.",
        "L'olio d'oliva inizia a scaldarsi nella padella e, appena l'aglio sente il fuoco, tutta casa profuma subito di buono.",
        "Abbasso il fuoco al minimo così tutto può sobbollire con calma mentre sciacquo al volo due piatti.",
        "Immergo un cucchiaio di legno, assaggio con attenzione e decido che manca solo un pizzico di sale e una spruzzata di limone.",
        "Cucinare qualcosa di semplice a casa dà sempre molta più soddisfazione che stare mezz'ora a scorrere i menu delle consegne.",
        "Prendo una bella ciotola dalla credenza, ci verso dentro questo piatto caldo e porto tutto a tavola."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "un tavolino",
        "a_friend": "un amico",
        "late": "in ritardo",
        "a_drink": "un bicchiere",
        "olives": "olive",
        "to_toast": "brindare",
        "next_table": "il tavolo accanto",
        "a_movie": "un film",
        "the_waiter": "il cameriere",
        "a_tray": "un vassoio",
        "my_phone": "il mio telefono",
        "five_minutes": "cinque minuti",
        "the_chairs": "le sedie",
        "to_gesticulate": "gesticolare"
      },
      "quotes": [
        "Arrivo subito, cinque minuti.",
        "Il solito, per favore.",
        "Che bello rivedersi finalmente."
      ],
      "flow": [
        "Ho bloccato un piccolo tavolino rotondo sul marciapiede all'angolo mentre aspetto un amico che, puntualmente, ha dieci minuti di ritardo.",
        "Intanto ho già ordinato un bicchiere di qualcosa di fresco e una ciotolina di olive da sgranocchiare guardando la strada.",
        "Al tavolo accanto due persone stanno discutendo con passione di un film che hanno visto ieri sera.",
        "Il cameriere passa agile tra le sedie tenendo in equilibrio un vassoio carico su una mano sola senza versare una goccia.",
        "Poi il mio telefono si illumina sul tavolo con il messaggio più classico del mondo: arrivo, cinque minuti.",
        "Ma alla fine non mi pesa neanche aspettare quando la strada qui fuori è così bella da osservare."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "il balcone",
        "a_breeze": "una brezza",
        "the_moon": "la luna",
        "clouds": "nuvole",
        "to_linger": "trattenersi",
        "across_street": "di fronte",
        "a_window": "una finestra",
        "warm_light": "luce calda",
        "far_away": "in lontananza",
        "the_plants": "le piante",
        "the_dark": "il buio",
        "quiet": "tranquillo",
        "stars": "stelle",
        "silence": "la quiete"
      },
      "quotes": [
        "Quanto fa bene l'aria della notte.",
        "Guarda che silenzio c'è in strada adesso.",
        "Ancora un minutino qui fuori."
      ],
      "flow": [
        "Esco un attimo sul balcone adesso che la città si è finalmente spenta in un brusio basso da sera tardi.",
        "Una brezza leggera sfiora la ringhiera mentre la luna sbuca appena dietro un paio di nuvole sottili.",
        "Di fronte, una sola finestra di cucina brilla di luce calda mentre qualcuno prepara una cena tardissima.",
        "In lontananza, giù lungo il viale, si sente un motorino solitario sparire piano nel buio.",
        "Le piccole piante in vaso sul davanzale dondolano appena, ed è tutto così tranquillo che ti accorgi davvero della quiete.",
        "Momenti così ti fanno proprio venire voglia di trattenerti altri cinque minuti qui fuori prima di rientrare."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "tè",
        "a_mug": "una tazza grande",
        "my_hands": "le mie mani",
        "warmth": "il calore",
        "to_unwind": "staccare la spina",
        "the_couch": "il divano",
        "my_shoes": "le mie scarpe",
        "the_lamp": "la lampada",
        "soft": "soffusa",
        "a_blanket": "una coperta",
        "tomorrow": "domani",
        "slowly": "lentamente",
        "tired": "stanco",
        "to_steep": "lasciare in infusione"
      },
      "quotes": [
        "Questa tisana rimette proprio al mondo.",
        "Domani può aspettare.",
        "Finalmente si stacca la spina."
      ],
      "flow": [
        "Scaldo l'acqua un'ultima volta nella cucina silenziosa e metto una tisana nella mia tazza grande preferita.",
        "La lascio in infusione un paio di minuti e stringo tutte e due le mani intorno alla ceramica solo per godermi il calore.",
        "La porto sul divano, tolgo le scarpe e spengo la luce centrale lasciando accesa soltanto una lampada dalla luce soffusa.",
        "Tiro una coperta sulle ginocchia, sorseggio lentamente e sento finalmente tutta la giornata che inizia a sciogliersi.",
        "Gli occhi adesso sono un po' pesanti, ma di quella stanchezza buona che arriva dopo una giornata vissuta davvero.",
        "Qualunque cosa ci sia in programma per domani può benissimo aspettare la luce del mattino."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "la costa",
        "the_sea": "il mare",
        "the_water": "l'acqua",
        "warm_sand": "sabbia calda",
        "the_waves": "le onde",
        "the_tide": "la marea",
        "the_rocks": "gli scogli",
        "a_boat": "una barca",
        "white": "bianca",
        "far_out": "al largo",
        "barefoot": "a piedi nudi",
        "salt_air": "aria salmastra",
        "a_weekend": "un fine settimana",
        "the_horizon": "l'orizzonte"
      },
      "quotes": [
        "Mi serve proprio un fine settimana al mare.",
        "Senti il rumore di quelle onde.",
        "Domani zero sveglie."
      ],
      "flow": [
        "Ho appena posato lo sguardo su una vecchia cartolina scolorita sul muro e subito la testa è partita a sognare una fuga sulla costa.",
        "Hai presente quel momento in cui senti già l'aria salmastra prima ancora di vedere il mare?",
        "Camminare a piedi nudi sulla sabbia calda mentre arrivano le piccole onde e la marea sale piano verso gli scogli.",
        "Laggiù al largo, vicino all'orizzonte, una minuscola barca bianca scivola via senza la minima fretta.",
        "Basterebbe mettere i piedi nell'acqua fresca per un fine settimana, zero email e zero sveglie la mattina.",
        "Sinceramente, mi sa che stasera controllo davvero gli orari dei treni appena finisco la giornata."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "il negozietto all'angolo",
        "sparkling_water": "acqua frizzante",
        "something_sweet": "qualcosa di dolce",
        "a_bell": "un campanello",
        "cold_bottles": "bottiglie fredde",
        "a_craving": "uno sfizio",
        "chocolate": "cioccolato",
        "dark": "fondente",
        "the_cashier": "il cassiere",
        "my_card": "la mia carta",
        "a_receipt": "uno scontrino",
        "night_air": "l'aria fresca",
        "the_counter": "il bancone",
        "to_hum": "ronzare"
      },
      "quotes": [
        "Solo queste due cose, grazie.",
        "Lo scontrino non mi serve, grazie.",
        "Buona serata!"
      ],
      "flow": [
        "Faccio un salto veloce nel negozietto all'angolo, tutto illuminato giù per la via, perché mi è venuto uno sfizio dal nulla.",
        "Un piccolo campanello suona sopra la porta e il grande frigo in fondo alla parete continua a ronzare piano.",
        "Prendo una bottiglia d'acqua frizzante tra le file di bottiglie fredde e poi passo distrattamente davanti allo scaffale degli snack.",
        "All'inizio entravo davvero solo per l'acqua, eppure una tavoletta di cioccolato fondente finisce lo stesso tra le mie mani.",
        "Al bancone il cassiere mi fa un sorriso un po' stanco ma gentile, appoggio la carta e lascio stare lo scontrino.",
        "Tornare fuori nell'aria fresca della sera con l'acqua gelata e il cioccolato sembra quasi una piccola vittoria."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "la mia scrivania",
        "the_screen": "lo schermo",
        "a_notebook": "un quaderno",
        "a_pen": "una penna",
        "my_chair": "la mia sedia",
        "to_stretch": "stiracchiarsi",
        "a_glass": "un bicchiere d'acqua",
        "the_clock": "l'orologio",
        "a_message": "un messaggio",
        "a_bird": "un uccellino",
        "outside": "fuori",
        "a_break": "una piccola pausa",
        "my_jacket": "la mia giacca",
        "to_procrastinate": "rimandare"
      },
      "quotes": [
        "Mi serve proprio una piccola pausa.",
        "È troppo tempo che fisso questo schermo.",
        "Dai, un po' d'aria fresca."
      ],
      "flow": [
        "Sto alla mia scrivania a fissare troppe schede aperte sullo schermo, facendo finta di star per svuotare la posta.",
        "Accanto alla tastiera ci sono un quaderno aperto, una penna blu e un bicchiere d'acqua ormai mezzo vuoto.",
        "Spingo indietro la sedia per stiracchiarmi le spalle e butto un occhio sull'orologio: in qualche modo sono sparite due ore.",
        "Il telefono si illumina con un messaggio veloce e, proprio fuori dalla finestra, un uccellino si posa sul davanzale.",
        "Onestamente, fissare i pixel mi manda in pappa il cervello, quindi una piccola pausa ci sta proprio tutta.",
        "Prendo la mia giacca dallo schienale della sedia e scendo fuori per dieci minuti."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "un acquazzone",
        "an_umbrella": "un ombrello",
        "puddles": "pozzanghere",
        "wet_street": "la strada bagnata",
        "to_pour": "diluviare",
        "a_stranger": "uno sconosciuto",
        "a_smile": "un sorriso",
        "red_coat": "un cappotto rosso",
        "cars": "le macchine",
        "footprints": "scarpe bagnate",
        "clouds": "nuvole scure",
        "clearing_up": "si sta schiarendo",
        "fresh_air": "aria fresca",
        "a_reflection": "un riflesso"
      },
      "quotes": [
        "Ovviamente ho dimenticato l'ombrello.",
        "In cinque minuti passa.",
        "Guarda quanto brilla la strada."
      ],
      "flow": [
        "Mi becco un acquazzone improvviso per strada senza ombrello, così mi riparo all'asciutto sotto la tenda di un negozio.",
        "Adesso sta davvero diluviando e la strada bagnata diventa uno specchio pieno di pozzanghere e di riflessi delle macchine.",
        "Accanto a me uno sconosciuto si scrolla la manica e ci scambiamo quel mezzo sorriso universale sul tempo.",
        "Qualcuno attraversa di corsa sulle strisce con un cappotto rosso acceso cercando di salvare le scarpe dal marciapiede.",
        "Su in cielo le nuvole scure si stanno già aprendo un po' sul bordo: sembra proprio che si stia schiarendo in fretta.",
        "Sinceramente, l'aria fresca subito dopo un temporale estivo in città ha un profumo pazzesco."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "panni puliti",
        "a_shirt": "una camicia",
        "warm": "calda",
        "socks": "calzini",
        "to_fold": "piegare",
        "a_sweater": "un maglione",
        "gray": "grigio",
        "the_bed": "il letto",
        "a_song": "una canzone",
        "the_radio": "la cassa",
        "the_closet": "l'armadio",
        "one_missing": "ne manca sempre uno",
        "tidy": "in ordine",
        "wrinkled": "stropicciato"
      },
      "quotes": [
        "Ma dov'è finito l'altro calzino?",
        "Che profumo di pulito che ha tutto.",
        "Dai, in effetti dà soddisfazione."
      ],
      "flow": [
        "Ho finalmente rovesciato una montagna di panni puliti ancora caldi sul letto, promettendomi di piegarli subito.",
        "Dalla piccola cassa dall'altra parte della stanza arriva una bella canzone mentre scuoto un maglione grigio morbidissimo.",
        "Impilo bene ogni camicia, cerco di sistemare i colletti un po' stropicciati e porto la prima pila nell'armadio.",
        "Poi arriva il mistero universale dei calzini: sul fondo della cesta ne manca sempre uno.",
        "Però rimettere tutto in ordine ci mette dieci minuti e fa subito respirare meglio tutta la stanza.",
        "Perfetto, cesta vuota: adesso la pausa me la sono proprio guadagnata."
      ]
    }
  },
  "pt-BR": {
    "cafe-window": {
      "w": {
        "my_cup": "minha xícara",
        "my_fav_cup": "minha xícara preferida",
        "another_cup": "outra xícara",
        "what_do_i_do": "o que eu faço",
        "another_please": "mais uma xícara, por favor",
        "to_nod": "assentir",
        "she_turns": "ela se vira",
        "on_the_table": "na mesa",
        "i_wait": "eu espero",
        "a_book": "um livro",
        "green": "verde",
        "a_computer": "um computador",
        "the_window": "a janela",
        "a_dog": "um cachorro",
        "steam": "o vapor"
      },
      "quotes": [
        "Mais uma xícara, por favor.",
        "Tá tão calmo aqui hoje.",
        "Vou ficar só mais um pouquinho."
      ],
      "flow": [
        "Tô aqui bem do lado da janela nesse cafezinho de esquina, e minha xícara preferida já tá vazia.",
        "Cruzo o olhar com a barista, ela faz um sinalzinho rápido com a cabeça e já se vira pra máquina de espresso.",
        "Enquanto eu espero, apoio minha xícara na mesa de madeira e deixo o olhar passear pelo salão.",
        "Perto da planta tem um cara mergulhado num livro grosso de capa verde, e logo ao lado alguém digitando no computador.",
        "Lá fora, além do vidro, um cachorro pequeno passa trotando na calçada enquanto um vapor quentinho sobe atrás do balcão.",
        "Sinceramente, manhãs assim fazem a gente esquecer qualquer pressa que achava que tinha."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "a cozinha",
        "the_light": "a luz",
        "hot_water": "água quente",
        "to_boil": "ferver",
        "the_fridge": "a geladeira",
        "empty": "vazia",
        "cold_water": "água gelada",
        "a_lemon": "um limão",
        "a_spoon": "uma colherinha",
        "the_window": "a janela",
        "the_street": "a rua",
        "my_keys": "minhas chaves",
        "the_door": "a porta",
        "sleepy": "com sono",
        "to_yawn": "bocejar"
      },
      "quotes": [
        "Primeiro eu preciso de um café.",
        "Não tem absolutamente nada aqui dentro.",
        "Bora dar um pulo lá fora."
      ],
      "flow": [
        "Tô aqui de pé descalço na cozinha enquanto a luz da manhã finalmente começa a deslizar pela bancada.",
        "Boto água quente pra ferver pro café e abro a geladeira na esperança de ter aparecido alguma mágica durante a noite.",
        "Nada feito, tá quase totalmente vazia, só com uma garrafa de água gelada e meio limão esquecido.",
        "Mexo minha caneca bem devagar com uma colherinha e me apoio na janela aberta ouvindo a rua acordar lá embaixo.",
        "No corredor, a porta de um vizinho bate de leve e uma van de entregas passa roncando lá na esquina.",
        "Bom, ainda tô com um pouquinho de sono, então pegar minhas chaves e descer pra tomar um café da manhã de verdade é uma ideia bem melhor."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "pão fresco",
        "the_smell": "o cheiro",
        "the_sidewalk": "a calçada",
        "a_line": "uma fila",
        "behind_glass": "atrás do vidro",
        "warm": "quentinho",
        "sweet": "doce",
        "to_whisper": "sussurrar",
        "my_turn": "minha vez",
        "two_of_these": "dois desses",
        "a_paper_bag": "um saco de papel",
        "a_piece": "um pedaço",
        "crunchy": "crocante",
        "the_corner": "a esquina"
      },
      "quotes": [
        "Dois desses, por favor.",
        "Esses aí ainda tão quentinhos?",
        "Nossa, que cheiro maravilhoso."
      ],
      "flow": [
        "No segundo em que piso na calçada, o cheiro de pão fresco da padaria da esquina já me pega lá do meio do quarteirão.",
        "Já tem uma fila curtinha saindo pra fora da porta enquanto todo mundo espia pra ver o que tem atrás do vidro.",
        "Na minha frente, uma senhora do bairro conversa baixinho com o padeiro e aponta pra uma assadeira que acabou de sair quentinha e dourada.",
        "Quando finalmente chega a minha vez, peço dois daqueles doces e eles já colocam tudo num saco de papel pardo.",
        "O saquinho ainda tá bem quente na palma da mão e, falando sério, eu já arranco um pedaço bem crocante antes mesmo de chegar na esquina.",
        "Voltar andando com pão quentinho na mão é, de verdade, uma das melhores alegrias simples de morar aqui."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "uma sacola",
        "tomatoes": "tomates",
        "red": "vermelho",
        "ripe": "maduro",
        "peaches": "pêssegos",
        "a_taste": "uma provinha",
        "fresh": "fresco",
        "bread": "pão",
        "too_much": "demais",
        "i_pay": "eu pago",
        "heavy": "pesada",
        "the_vendor": "o feirante",
        "a_bunch": "um maço",
        "to_weigh": "pesar"
      },
      "quotes": [
        "Tá quanto o quilo desses aqui?",
        "Esses aqui tão com uma cara ótima, bem maduros.",
        "É só isso mesmo, valeu!"
      ],
      "flow": [
        "Entrei na feira do bairro com uma sacola de pano jurando que eu só precisava de uns dois tomates bem vermelhos e maduros.",
        "Claro que o feirante atrás das caixas já me estende logo uma fatia de pêssego pra uma provinha, e tá absurdamente doce.",
        "Quando vejo, já tô colocando ervas frescas, um maço de folhas verdes e um pão de casca crocante que eu nem tinha planejado levar.",
        "Ele pesa tudo naquela balança antiga pendurada enquanto brinca com a pessoa que tá atrás de mim na fila.",
        "Eu pago ali no balcão de madeira, jogo a sacola no ombro e percebo que comprei coisa demais de novo.",
        "Meu braço vai até malhar porque a sacola tá pesada de verdade, sinal de que hoje à noite vai ter comida caseira caprichada."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "um banco",
        "the_trees": "as árvores",
        "the_wind": "o vento",
        "the_grass": "a grama",
        "to_rustle": "farfalhar",
        "the_sun": "o sol",
        "a_ball": "uma bola",
        "blue": "azul",
        "a_dog": "um cachorro",
        "a_bicycle": "uma bicicleta",
        "the_path": "o caminho",
        "cold_drink": "alguma coisa gelada",
        "no_rush": "sem pressa",
        "a_shadow": "a sombra"
      },
      "quotes": [
        "Que dia bom pra ficar lá fora.",
        "Aqui fora ninguém tá com pressa.",
        "Adoro sentar debaixo dessas árvores."
      ],
      "flow": [
        "Me joguei num banco de madeira vazio debaixo das árvores da praça porque ficar dentro de casa hoje parecia até pecado.",
        "Um vento gostoso fica mexendo as folhas lá em cima e espalhando manchas de sol e sombra pela grama.",
        "À minha esquerda, duas crianças correm atrás de uma bola azul vibrante enquanto um cachorro enorme e preguiçoso se recusa a mover um centímetro.",
        "Alguém passa deslizando de bicicleta pelo caminho de terra, dando só um toquinho na campainha antes da curva.",
        "Estico as pernas sem pressa nenhuma, vendo o pessoal passar com alguma coisa gelada na mão ou um livro de bolso.",
        "Cinco minutinhos aqui fora tomando um ar já dão um reset completo na minha cabeça."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "a chuva",
        "old_books": "livros antigos",
        "shelves": "as estantes",
        "to_browse": "garimpar",
        "a_novel": "um romance",
        "yellow": "amarelo",
        "a_page": "uma página",
        "the_middle": "o meio",
        "a_cat": "um gato",
        "sleeping": "dormindo",
        "quiet": "silencioso",
        "the_roof": "o telhado",
        "the_door": "a porta",
        "dust": "a poeira"
      },
      "quotes": [
        "Que cheirinho de papel antigo aqui dentro.",
        "Adoro tardes de chuva assim.",
        "Vou só dar uma olhadinha rapidinho."
      ],
      "flow": [
        "Entrei nesse sebo minúsculo aqui do bairro bem na hora em que uma chuva fininha começou a tamborilar no telhado.",
        "O espaço estreitinho é todo forrado do chão ao teto de livros antigos e estantes de madeira que rangem um pouco.",
        "Eu amo garimpar assim sem lista nenhuma, passando os dedos pelas lombadas gastas até algum título chamar atenção.",
        "Puxo um romance fininho de capa amarela meio desbotada e abro direto numa página aleatória bem no meio.",
        "Lá no cantinho do fundo tem um gato enorme da loja dormindo todo enrolado em cima de uma pilha de revistas.",
        "É tão silencioso aqui dentro que dá pra ouvir cada gota de chuva batendo no vidro da entrada."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "o trem",
        "a_seat": "um lugar",
        "the_window": "a janela",
        "the_doors": "as portas",
        "the_station": "a estação",
        "to_sway": "balançar",
        "outside": "lá fora",
        "a_backpack": "uma mochila",
        "their_phone": "um celular",
        "two_stops": "duas paradas",
        "the_sky": "o céu",
        "rooftops": "os telhados",
        "my_stop": "minha parada",
        "a_bridge": "uma ponte"
      },
      "quotes": [
        "Só mais duas paradas.",
        "Adoro ficar vendo a cidade passar.",
        "Tô quase chegando."
      ],
      "flow": [
        "Peguei o trem pra atravessar a cidade e ainda dei sorte de conseguir um lugar vazio bem colado na janela.",
        "As portas deslizam com um sinal suave, a gente sai da estação e o vagão inteiro balança de leve na curva.",
        "Lá fora, além do vidro, o bairro vai passando: varandinhas, lojinhas de esquina e varais cheios de roupa colorida.",
        "Do outro lado do corredor tem alguém cochilando apoiado numa mochila enquanto outra pessoa sorri olhando uma mensagem no celular.",
        "Agora faltam só duas paradas enquanto a gente desliza por uma ponte larga e o céu se abre lá em cima dos telhados.",
        "Coloco meus fones, levanto pra ficar perto das portas e espero de boa a minha parada."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "o céu",
        "orange": "laranja",
        "streetlights": "os postes de luz",
        "the_air": "o ar",
        "cool": "fresco",
        "twilight": "o crepúsculo",
        "sidewalk_tables": "as mesas na calçada",
        "glasses": "copos",
        "laughing": "rindo",
        "a_balcony": "uma varanda",
        "my_pockets": "meus bolsos",
        "garlic": "alho",
        "my_building": "meu prédio",
        "to_flicker": "cintilar"
      },
      "quotes": [
        "Essa é a minha hora preferida do dia.",
        "Finalmente o ar deu uma refrescada.",
        "Já tô quase em casa."
      ],
      "flow": [
        "Tô voltando pelo caminho mais longo pelo bairro bem na hora em que o céu fica num tom laranja pêssego lindo.",
        "Um por um, os postes de luz vão acendendo pela avenida enquanto o ar do fim de tarde finalmente fica fresco.",
        "O pessoal já tá ocupando as mesas na calçada, copos batendo e alguém rindo alto lá de uma varanda no segundo andar.",
        "Coloco as duas mãos nos meus bolsos e corto caminho pela minha ruazinha tranquila preferida.",
        "De uma janela de cozinha aberta vem aquele cheiro de alho e cebola dourando na panela que me dá fome na hora.",
        "Faltam só duas quadras pro meu prédio e, na boa, o crepúsculo nessa cidade nunca perde a graça."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "música",
        "garlic": "alho",
        "onion": "cebola",
        "olive_oil": "azeite",
        "the_pan": "a frigideira",
        "to_simmer": "cozinhar em fogo baixo",
        "the_heat": "o fogo",
        "salt": "sal",
        "a_spoon": "uma colher",
        "i_taste": "eu provo",
        "lemon": "limão",
        "a_bowl": "uma tigela",
        "warm_food": "comida quentinha",
        "a_pinch": "uma pitada"
      },
      "quotes": [
        "Nossa, isso aqui já tá com um cheiro incrível.",
        "Só mais uma pitadinha de sal.",
        "O jantar tá pronto."
      ],
      "flow": [
        "Coloquei uma música baixinha tocando na cozinha e comecei a picar cebola e alho na tábua de madeira.",
        "O azeite já tá brilhando na frigideira e, no segundo em que o alho encosta no fogo, o apartamento inteiro fica com cheiro de casa.",
        "Abaixo o fogo bem devagar pra tudo cozinhar em fogo baixo enquanto eu passo uma água em dois pratos na pia.",
        "Pego uma colher de pau, provo com calma e decido que só falta uma pitada de sal e umas gotinhas de limão.",
        "Fazer uma comida simples em casa sempre dá muito mais gosto do que ficar meia hora rolando aplicativo de entrega.",
        "Puxo uma tigela grande da prateleira, sirvo essa comida quentinha e levo tudo lá pra mesa."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "uma mesa",
        "a_friend": "um amigo",
        "late": "atrasado",
        "a_drink": "uma bebida",
        "olives": "azeitonas",
        "to_toast": "brindar",
        "next_table": "a mesa do lado",
        "a_movie": "um filme",
        "the_waiter": "o garçom",
        "a_tray": "uma bandeja",
        "my_phone": "meu celular",
        "five_minutes": "cinco minutinhos",
        "the_chairs": "as cadeiras",
        "to_gesticulate": "gesticular"
      },
      "quotes": [
        "Tô quase aí, cinco minutinhos.",
        "O mesmo de sempre, por favor.",
        "Bom demais botar o papo em dia."
      ],
      "flow": [
        "Já garanti uma mesa redondinha na calçada da esquina esperando um amigo que, como sempre, atrasou uns dez minutos.",
        "Já pedi logo uma bebida bem gelada e uma porçãozinha de azeitonas pra ir beliscando enquanto observo o movimento.",
        "Na mesa do lado, duas pessoas tão debatendo com toda emoção algum filme que viram ontem à noite.",
        "O garçom vai desviando das cadeiras sem esforço nenhum, equilibrando uma bandeja cheia numa mão só sem derramar uma gota.",
        "Aí meu celular acende em cima da mesa com a mensagem clássica de sempre: tô quase aí, cinco minutinhos.",
        "Sinceramente, nem ligo de esperar quando a rua aqui fora tá boa desse jeito pra ficar vendo o pessoal passar."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "a varanda",
        "a_breeze": "uma brisa",
        "the_moon": "a lua",
        "clouds": "nuvens",
        "to_linger": "se demorar",
        "across_street": "do outro lado da rua",
        "a_window": "uma janela",
        "warm_light": "luz quente",
        "far_away": "lá longe",
        "the_plants": "as plantas",
        "the_dark": "o escuro",
        "quiet": "tranquilo",
        "stars": "estrelas",
        "silence": "a quietude"
      },
      "quotes": [
        "O ar da noite tá uma delícia.",
        "Olha como a rua ficou quietinha.",
        "Só mais um minutinho aqui fora."
      ],
      "flow": [
        "Vim aqui pra varanda agora que a cidade finalmente baixou o volume e virou só um murmúrio suave de noite.",
        "Uma brisa levinha passa pela grade enquanto a lua aparece atrás de umas nuvens bem fininhas.",
        "Do outro lado da rua, uma janela de cozinha brilha com uma luz quente enquanto alguém faz um jantar tarde.",
        "Lá longe, na avenida, dá pra ouvir uma moto solitária sumindo aos poucos no escuro.",
        "As plantinhas nos vasos na mureta balançam de leve, e tá tudo tão tranquilo que dá até pra sentir a quietude.",
        "Momentos assim dão vontade de se demorar mais uns cinco minutos aqui fora antes de voltar pra dentro."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "chá",
        "a_mug": "uma caneca grande",
        "my_hands": "minhas mãos",
        "warmth": "o calor",
        "to_unwind": "desacelerar",
        "the_couch": "o sofá",
        "my_shoes": "meus sapatos",
        "the_lamp": "o abajur",
        "soft": "suave",
        "a_blanket": "uma manta",
        "tomorrow": "amanhã",
        "slowly": "devagar",
        "tired": "cansado",
        "to_steep": "deixar em infusão"
      },
      "quotes": [
        "Esse chá dá uma calma tão boa.",
        "Amanhã pode esperar.",
        "Finalmente hora de desacelerar."
      ],
      "flow": [
        "Tô esquentando água pela última vez na cozinha silenciosa pra fazer um chá de ervas na minha caneca grande preferida.",
        "Deixo em infusão por uns dois minutinhos e abraço a cerâmica com as duas mãos só pra sentir o calor.",
        "Levo a caneca pro sofá, tiro os sapatos e apago a luz do teto deixando só o abajur aceso com aquela luz suave.",
        "Puxo uma manta pros joelhos, tomo bem devagar e sinto o dia inteiro finalmente começar a desacelerar.",
        "Meus olhos já tão ficando meio pesados, aquele cansaço bom de quem viveu um dia inteiro de verdade.",
        "Tudo o que ficou na lista pra amanhã pode muito bem esperar a luz do dia aparecer."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "o litoral",
        "the_sea": "o mar",
        "the_water": "a água",
        "warm_sand": "areia quente",
        "the_waves": "as ondas",
        "the_tide": "a maré",
        "the_rocks": "as pedras",
        "a_boat": "um barco",
        "white": "branco",
        "far_out": "lá longe",
        "barefoot": "descalço",
        "salt_air": "maresia",
        "a_weekend": "um fim de semana",
        "the_horizon": "o horizonte"
      },
      "quotes": [
        "Tô precisando muito de um fim de semana no mar.",
        "Escuta o barulho dessas ondas.",
        "Amanhã sem nenhum despertador."
      ],
      "flow": [
        "Bati o olho num cartão-postal antigo e meio desbotado na minha parede e já comecei a viajar pensando em fugir pro litoral.",
        "Sabe aquele momento em que você já sente o cheiro da maresia antes mesmo de conseguir ver o mar?",
        "Andar de pé descalço na areia quente enquanto umas ondas pequenininhas quebram e a maré sobe devagar perto das pedras.",
        "Lá longe, perto do horizonte, um barquinho branco vai deslizando sem nenhuma pressa no mundo.",
        "Só molhar os pés na água fresca num fim de semana sem e-mail e sem despertador de manhã.",
        "Na moral, acho que vou mesmo pesquisar umas passagens assim que eu terminar o meu dia por aqui."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "o mercadinho da esquina",
        "sparkling_water": "água com gás",
        "something_sweet": "alguma coisa doce",
        "a_bell": "um sininho",
        "cold_bottles": "garrafas geladas",
        "a_craving": "uma vontade repentina",
        "chocolate": "chocolate",
        "dark": "amargo",
        "the_cashier": "o caixa",
        "my_card": "meu cartão",
        "a_receipt": "uma notinha",
        "night_air": "o ar fresco",
        "the_counter": "o balcão",
        "to_hum": "zumbir"
      },
      "quotes": [
        "Só essas duas coisinhas mesmo.",
        "Não precisa da notinha não, valeu.",
        "Boa noite!"
      ],
      "flow": [
        "Dei um pulo no mercadinho da esquina, todo iluminado aqui embaixo, porque bateu uma vontade repentina do nada.",
        "Um sininho toca em cima da porta e a geladeira alta lá no fundo fica zumbindo baixinho.",
        "Pego uma água com gás nas fileiras de garrafas geladas e acabo dando uma voltinha pela prateleira de besteiras.",
        "Eu juro que entrei só pela água, mas de algum jeito uma barra de chocolate amargo veio parar na minha mão também.",
        "No balcão, o caixa dá um sorriso meio cansado mas simpático, eu encosto meu cartão e dispenso a notinha.",
        "Voltar pro ar fresco da noite com água gelada e chocolate parece até uma pequena vitória."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "minha escrivaninha",
        "the_screen": "a tela",
        "a_notebook": "um caderno",
        "a_pen": "uma caneta",
        "my_chair": "minha cadeira",
        "to_stretch": "se espreguiçar",
        "a_glass": "um copo d'água",
        "the_clock": "o relógio",
        "a_message": "uma mensagem",
        "a_bird": "um passarinho",
        "outside": "lá fora",
        "a_break": "uma pausa rápida",
        "my_jacket": "meu casaco",
        "to_procrastinate": "deixar pra depois"
      },
      "quotes": [
        "Preciso de uma pausa rápida.",
        "Já tô olhando pra isso aqui há tempo demais.",
        "Hora de tomar um ar fresco."
      ],
      "flow": [
        "Tô aqui na minha escrivaninha encarando abas demais abertas na tela, fingindo que vou limpar a caixa de entrada agora.",
        "Do lado do teclado tem um caderno aberto, uma caneta azul e um copo d'água pela metade.",
        "Empurro minha cadeira pra trás pra me espreguiçar e olho pro relógio: de algum jeito, duas horas evaporaram.",
        "Meu celular acende com uma mensagem rápida e, bem lá fora na janela, um passarinho pousa no parapeito.",
        "Na real, ficar encarando pixel derrete o cérebro, então tirar uma pausa rápida tá mais do que merecido.",
        "Deixa eu pegar meu casaco no encosto da cadeira e descer lá fora por uns dez minutinhos."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "uma pancada de chuva",
        "an_umbrella": "um guarda-chuva",
        "puddles": "poças d'água",
        "wet_street": "a rua molhada",
        "to_pour": "desabar",
        "a_stranger": "um desconhecido",
        "a_smile": "um sorriso",
        "red_coat": "um casaco vermelho",
        "cars": "os carros",
        "footprints": "sapatos molhados",
        "clouds": "nuvens escuras",
        "clearing_up": "está clareando",
        "fresh_air": "ar fresco",
        "a_reflection": "um reflexo"
      },
      "quotes": [
        "Claro que eu esqueci meu guarda-chuva.",
        "Em cinco minutinhos isso passa.",
        "Olha como a rua ficou brilhando."
      ],
      "flow": [
        "Levei uma pancada de chuva no meio da rua sem guarda-chuva nenhum, então parei no seco debaixo do toldo de uma loja.",
        "Agora tá desabando de verdade, transformando a rua molhada num espelho cheio de poças d'água e reflexos dos carros.",
        "Do meu lado, um desconhecido sacode a manga da camisa e a gente troca aquele sorrisinho universal sobre o tempo.",
        "Alguém sai correndo na faixa com um casaco vermelho vibrante tentando salvar os sapatos na beira da calçada.",
        "Lá no alto, as nuvens escuras já tão se abrindo num cantinho — parece que já tá clareando rápido.",
        "Sinceramente, o ar fresco logo depois de uma chuva rápida na cidade tem um cheiro maravilhoso."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "roupa limpa",
        "a_shirt": "uma camisa",
        "warm": "quentinha",
        "socks": "meias",
        "to_fold": "dobrar",
        "a_sweater": "um suéter",
        "gray": "cinza",
        "the_bed": "a cama",
        "a_song": "uma música",
        "the_radio": "a caixinha de som",
        "the_closet": "o guarda-roupa",
        "one_missing": "sempre falta uma",
        "tidy": "arrumado",
        "wrinkled": "amassado"
      },
      "quotes": [
        "Onde foi parar a outra meia?",
        "Tudo tá com um cheirinho tão bom de limpo.",
        "Beleza, isso aqui dá uma sensação boa mesmo."
      ],
      "flow": [
        "Finalmente despejei uma montanha de roupa limpa quentinha na cama e me prometi que ia dobrar tudo na hora.",
        "Tem uma música boa saindo da caixinha de som do outro lado do quarto enquanto eu sacudo um suéter cinza macio.",
        "Vou empilhando cada camisa direitinho, tento ajeitar as golas meio amassadas e levo a primeira pilha pro guarda-roupa.",
        "Aí chega o mistério universal de separar as meias: no fundo do cesto sempre falta uma.",
        "Mesmo assim, deixar tudo arrumado e guardado leva dez minutos e faz o quarto inteiro parecer mais leve.",
        "Pronto, cesto vazio — agora eu mereço oficialmente uma pausa."
      ]
    }
  },
  "de-DE": {
    "cafe-window": {
      "w": {
        "my_cup": "meine Tasse",
        "my_fav_cup": "meine Lieblingstasse",
        "another_cup": "noch eine Tasse",
        "what_do_i_do": "was mache ich",
        "another_please": "noch eine Tasse, bitte",
        "to_nod": "nicken",
        "she_turns": "sie dreht sich um",
        "on_the_table": "auf dem Tisch",
        "i_wait": "ich warte",
        "a_book": "ein Buch",
        "green": "grün",
        "a_computer": "ein Computer",
        "the_window": "das Fenster",
        "a_dog": "ein Hund",
        "steam": "Dampf"
      },
      "quotes": [
        "Noch eine Tasse, bitte.",
        "Hier drin ist es heute echt entspannt.",
        "Ich bleibe einfach noch ein bisschen sitzen."
      ],
      "flow": [
        "Ich sitze direkt am Fenster in diesem kleinen Eckcafé im Kiez und meine Lieblingstasse ist schon wieder leer.",
        "Ich fange kurz den Blick der Barista auf, sie nickt mir zu und dreht sich gleich wieder zur Espressomaschine um.",
        "Während ich warte, stelle ich meine Tasse auf dem Holztisch ab und lasse einfach den Blick durch den Laden wandern.",
        "Drüben neben der Pflanze ist ein Typ total in ein dickes Buch mit grünem Einband vertieft, und daneben tippt jemand am Laptop.",
        "Draußen vor der Scheibe trottet ein kleiner Hund über den Bürgersteig, während hinter der Theke warmer Dampf aufsteigt.",
        "Ehrlich, an solchen Morgen vergesse ich komplett, welche Eile ich eigentlich zu haben dachte."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "die Küche",
        "the_light": "das Licht",
        "hot_water": "heißes Wasser",
        "to_boil": "kochen",
        "the_fridge": "der Kühlschrank",
        "empty": "leer",
        "cold_water": "kaltes Wasser",
        "a_lemon": "eine Zitrone",
        "a_spoon": "ein Löffel",
        "the_window": "das Fenster",
        "the_street": "die Straße",
        "my_keys": "meine Schlüssel",
        "the_door": "die Tür",
        "sleepy": "müde",
        "to_yawn": "gähnen"
      },
      "quotes": [
        "Erst mal brauche ich Kaffee.",
        "Hier ist ja echt gar nichts drin.",
        "Zeit, mal rauszugehen."
      ],
      "flow": [
        "Ich stehe barfuß in der Küche, während das Morgenlicht endlich langsam über die Arbeitsplatte wandert.",
        "Ich setze heißes Wasser für den Kaffee auf und mache den Kühlschrank auf, in der leisen Hoffnung, dass über Nacht wie durch Zauberhand was aufgetaucht ist.",
        "Pustekuchen, der ist mal wieder fast komplett leer — bis auf kaltes Wasser und eine halbe Zitrone.",
        "Ich rühre meine Tasse langsam mit einem kleinen Löffel um, lehne mich ans offene Fenster und höre zu, wie die Straße unten langsam wach wird.",
        "Draußen im Hausflur fällt die Tür von einem Nachbarn ins Schloss und unten rumpelt ein Lieferwagen durch den Kiez.",
        "Okay, ich bin noch ein kleines bisschen müde, aber mir einfach meine Schlüssel zu schnappen und mir draußen ein richtiges Frühstück zu holen, klingt echt schlauer."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "frisches Brot",
        "the_smell": "der Geruch",
        "the_sidewalk": "der Bürgersteig",
        "a_line": "eine Schlange",
        "behind_glass": "hinter der Scheibe",
        "warm": "warm",
        "sweet": "süß",
        "to_whisper": "leise murmeln",
        "my_turn": "ich bin dran",
        "two_of_these": "zwei davon, bitte",
        "a_paper_bag": "eine Papiertüte",
        "a_piece": "ein Stück",
        "crunchy": "knusprig",
        "the_corner": "die Ecke"
      },
      "quotes": [
        "Zwei davon, bitte.",
        "Sind die noch warm?",
        "Das riecht ja unfassbar gut."
      ],
      "flow": [
        "Kaum setze ich einen Fuß auf den Bürgersteig, weht mir schon aus der halben Straße Entfernung der Geruch von frischem Brot vom Bäcker um die Ecke entgegen.",
        "Vor der Tür steht schon eine kleine Schlange und alle recken ein bisschen den Hals, um zu sehen, was noch hinter der Scheibe liegt.",
        "Vor mir quatscht eine ältere Dame ganz leise mit dem Bäcker und zeigt auf ein Blech, das gerade erst warm und goldbraun aus dem Ofen kam.",
        "Als ich endlich dran bin, bestelle ich zwei von diesen süßen Teilchen und bekomme sie direkt in eine braune Papiertüte geschoben.",
        "Die Tüte ist noch richtig warm in meiner Hand, und ganz ehrlich, ich reiße mir schon ein knuspriges Stück ab, bevor ich überhaupt die nächste Ecke erreiche.",
        "Mit warmem Brot in der Hand wieder nach Hause zu schlendern ist echt eine der schönsten kleinen Freuden, wenn man hier wohnt."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "ein Beutel",
        "tomatoes": "Tomaten",
        "red": "rot",
        "ripe": "reif",
        "peaches": "Pfirsiche",
        "a_taste": "eine Kostprobe",
        "fresh": "frisch",
        "bread": "Brot",
        "too_much": "zu viel",
        "i_pay": "ich bezahle",
        "heavy": "schwer",
        "the_vendor": "der Verkäufer",
        "a_bunch": "ein Bund",
        "to_weigh": "wiegen"
      },
      "quotes": [
        "Was kostet ein Kilo davon?",
        "Die sehen richtig reif aus.",
        "Das wär's dann, danke."
      ],
      "flow": [
        "Ich bin mit meinem Stoffbeutel über den Wochenmarkt geschlendert und habe mir fest vorgenommen, wirklich nur ein paar reife rote Tomaten zu holen.",
        "Natürlich hält mir der Verkäufer hinter den Kisten sofort eine Scheibe Pfirsich als Kostprobe hin, und die ist einfach absurd süß.",
        "Zwei Minuten später landen auch noch frische Kräuter, ein dickes Bund Grünzeug und ein knuspriges Brot im Beutel, das überhaupt nicht auf dem Plan stand.",
        "Er wiegt alles auf der alten Hängewaage ab und macht nebenbei noch ein paar lockere Sprüche mit der Person hinter mir.",
        "Ich bezahle am Holzstand, werfe mir den Beutel wieder über die Schulter und merke sofort, dass ich schon wieder viel zu viel eingekauft habe.",
        "Mein Arm kriegt auf dem Rückweg ein echtes Workout, weil der Beutel richtig schwer ist — immerhin heißt das, heute Abend wird ordentlich gekocht."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "eine Bank",
        "the_trees": "die Bäume",
        "the_wind": "der Wind",
        "the_grass": "das Gras",
        "to_rustle": "rascheln",
        "the_sun": "die Sonne",
        "a_ball": "ein Ball",
        "blue": "blau",
        "a_dog": "ein Hund",
        "a_bicycle": "ein Fahrrad",
        "the_path": "der Weg",
        "cold_drink": "etwas Kaltes",
        "no_rush": "ohne Eile",
        "a_shadow": "Schatten"
      },
      "quotes": [
        "Was für ein guter Tag für draußen.",
        "Hier draußen hat echt niemand Stress.",
        "Ich liebe es, unter diesen Bäumen zu sitzen."
      ],
      "flow": [
        "Ich habe mich im Park auf eine freie Holzbank unter den Bäumen fallen lassen, weil es sich heute einfach falsch angefühlt hat, drinnen zu bleiben.",
        "Ein leichter Wind raschelt oben durch die Blätter und wirft kleine wandernde Flecken aus Sonne und Schatten aufs Gras.",
        "Links von mir jagen zwei Kinder einem knallblauen Ball hinterher, während ein riesiger fauler Hund sich keinen Millimeter bewegt.",
        "Jemand rollt auf dem Fahrrad über den Kiesweg an mir vorbei und klingelt vor der Kurve einmal kurz.",
        "Ich strecke ganz ohne Eile die Beine aus und schaue den Leuten zu, wie sie mit etwas Kaltem zu trinken und Taschenbüchern vorbeispazieren.",
        "Fünf Minuten hier draußen an der frischen Luft räumen mir echt jedes Mal den ganzen Kopf frei."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "der Regen",
        "old_books": "alte Bücher",
        "shelves": "die Regale",
        "to_browse": "stöbern",
        "a_novel": "ein Roman",
        "yellow": "gelb",
        "a_page": "eine Seite",
        "the_middle": "die Mitte",
        "a_cat": "eine Katze",
        "sleeping": "am Schlafen",
        "quiet": "ruhig",
        "the_roof": "das Dach",
        "the_door": "die Tür",
        "dust": "Staub"
      },
      "quotes": [
        "Hier drin riecht es so gut nach altem Papier.",
        "Ich liebe solche regnerischen Nachmittage.",
        "Ich schaue mich nur mal kurz um."
      ],
      "flow": [
        "Ich bin gerade noch rechtzeitig in dieses winzige Antiquariat im Kiez gehuscht, als der erste leichte Regen aufs Dach zu prasseln begann.",
        "Der ganze schmale Raum ist vom Boden bis zur Decke voll mit alten Büchern und leicht knarzenden Holzregalen.",
        "Ich liebe es, ganz ohne Plan zu stöbern und mit den Fingern über verblasste Buchrücken zu fahren, bis irgendwas hängen bleibt.",
        "Ich ziehe einen dünnen Roman mit abgenutztem gelbem Umschlag heraus und schlage einfach irgendwo mittendrin eine zufällige Seite auf.",
        "Ganz hinten in der Ecke liegt eine große Ladenkatze zusammengerollt auf einem Stapel Zeitschriften und ist tief am Schlafen.",
        "Es ist hier drin so wunderbar ruhig, dass man jeden einzelnen Regentropfen an der Schaufensterscheibe hört."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "die Bahn",
        "a_seat": "ein Sitzplatz",
        "the_window": "das Fenster",
        "the_doors": "die Türen",
        "the_station": "der Bahnhof",
        "to_sway": "schaukeln",
        "outside": "draußen",
        "a_backpack": "ein Rucksack",
        "their_phone": "ein Handy",
        "two_stops": "zwei Stationen",
        "the_sky": "der Himmel",
        "rooftops": "die Dächer",
        "my_stop": "meine Haltestelle",
        "a_bridge": "eine Brücke"
      },
      "quotes": [
        "Noch zwei Stationen.",
        "Ich gucke so gern einfach aus dem Fenster.",
        "Gleich sind wir da."
      ],
      "flow": [
        "Ich habe die Bahn quer durch die Stadt gerade noch erwischt und irgendwie sogar einen freien Sitzplatz direkt am Fenster abbekommen.",
        "Die Türen gleiten mit einem leisen Piepton zu, wir rollen aus dem Bahnhof und der ganze Wagen schaukelt sanft in die Kurve.",
        "Draußen vor dem Fenster zieht das Viertel vorbei — kleine Balkone, Eckläden und bunte Wäsche auf den Leinen.",
        "Auf der anderen Seite vom Gang döst jemand an einen Rucksack gelehnt vor sich hin, während daneben jemand über eine Nachricht auf dem Handy grinst.",
        "Nur noch zwei Stationen, während wir über eine breite Brücke gleiten und sich über den Dächern der ganze Himmel öffnet.",
        "Ich packe meine Kopfhörer weg, stehe schon mal bei den Türen auf und warte auf meine Haltestelle."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "der Himmel",
        "orange": "orange",
        "streetlights": "die Straßenlaternen",
        "the_air": "die Luft",
        "cool": "kühl",
        "twilight": "die Dämmerung",
        "sidewalk_tables": "die Tische draußen",
        "glasses": "Gläser",
        "laughing": "am Lachen",
        "a_balcony": "ein Balkon",
        "my_pockets": "meine Taschen",
        "garlic": "Knoblauch",
        "my_building": "mein Haus",
        "to_flicker": "leuchten"
      },
      "quotes": [
        "Das ist echt meine liebste Tageszeit.",
        "Endlich hat sich die Luft abgekühlt.",
        "Gleich bin ich zu Hause."
      ],
      "flow": [
        "Ich nehme den gemütlichen Heimweg durch den Kiez, genau in dem Moment, in dem der Himmel sich tief pfirsichorange färbt.",
        "Nach und nach leuchten die Straßenlaternen entlang der Straße auf, während die Abendluft endlich angenehm kühl wird.",
        "Vor den Lokalen füllen sich schon die Tische draußen, Gläser klirren und oben auf einem Balkon im zweiten Stock ist jemand herzhaft am Lachen.",
        "Ich stecke beide Hände tief in meine Taschen und biege in meine ruhige Lieblingsseitenstraße ab.",
        "Aus einem offenen Küchenfenster weht der Duft von angebratenem Knoblauch und Zwiebeln herunter, wovon ich sofort Hunger bekomme.",
        "Noch zwei Blocks bis zu meinem Haus — und ganz ehrlich, die Dämmerung in dieser Stadt wird einfach nie langweilig."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "Musik",
        "garlic": "Knoblauch",
        "onion": "Zwiebel",
        "olive_oil": "Olivenöl",
        "the_pan": "die Pfanne",
        "to_simmer": "köcheln",
        "the_heat": "die Hitze",
        "salt": "Salz",
        "a_spoon": "ein Löffel",
        "i_taste": "ich probiere",
        "lemon": "Zitrone",
        "a_bowl": "eine Schüssel",
        "warm_food": "warmes Essen",
        "a_pinch": "eine Prise"
      },
      "quotes": [
        "Das riecht jetzt schon mega gut.",
        "Nur noch eine kleine Prise Salz.",
        "Essen ist fertig."
      ],
      "flow": [
        "Ich habe mir in der Küche leise Musik angemacht und angefangen, auf dem Holzbrett Zwiebel und Knoblauch kleinzuschneiden.",
        "Das Olivenöl flimmert schon in der Pfanne, und in dem Moment, in dem der Knoblauch auf die Hitze trifft, riecht die ganze Wohnung nach Zuhause.",
        "Ich drehe die Platte runter, damit alles langsam vor sich hin köcheln kann, während ich schnell ein paar Teller abspüle.",
        "Ich tunke einen Holzlöffel rein, probiere vorsichtig und finde, da fehlen nur noch eine kleine Prise Salz und ein Spritzer Zitrone.",
        "Abends einfach selbst was Kleines zu kochen fühlt sich immer so viel besser an, als eine halbe Stunde durch Lieferdienste zu scrollen.",
        "Ich hole mir eine große Schüssel aus dem Regal, schöpfe das warme Essen hinein und trage sie rüber an den Tisch."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "ein Tisch",
        "a_friend": "ein Freund",
        "late": "zu spät",
        "a_drink": "ein Getränk",
        "olives": "Oliven",
        "to_toast": "anstoßen",
        "next_table": "der Nachbartisch",
        "a_movie": "ein Film",
        "the_waiter": "der Kellner",
        "a_tray": "ein Tablett",
        "my_phone": "mein Handy",
        "five_minutes": "fünf Minuten",
        "the_chairs": "die Stühle",
        "to_gesticulate": "gestikulieren"
      },
      "quotes": [
        "Bin gleich da, fünf Minuten.",
        "Einmal das Übliche, bitte.",
        "Schön, dass wir endlich mal wieder quatschen."
      ],
      "flow": [
        "Ich habe mir an der Ecke draußen einen kleinen runden Tisch geschnappt und warte auf einen Freund, der wie immer zehn Minuten zu spät dran ist.",
        "Ich habe mir schon mal ein kaltes Getränk und ein Schälchen Oliven zum Knabbern bestellt, während ich das Treiben auf der Straße beobachte.",
        "Am Nachbartisch diskutieren zwei Leute total leidenschaftlich über irgendeinen Film, den sie gestern Abend gesehen haben.",
        "Ein Kellner schlängelt sich völlig mühelos zwischen den Stühlen durch und balanciert ein volles Tablett auf einer Hand, ohne einen Tropfen zu verschütten.",
        "Da leuchtet mein Handy auf dem Tisch auf mit der absoluten Klassiker-Nachricht: Bin gleich da, fünf Minuten.",
        "Ganz ehrlich, mich stört das Warten kein bisschen, wenn man hier draußen so gut Leute gucken kann."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "der Balkon",
        "a_breeze": "eine Brise",
        "the_moon": "der Mond",
        "clouds": "Wolken",
        "to_linger": "verweilen",
        "across_street": "auf der anderen Straßenseite",
        "a_window": "ein Fenster",
        "warm_light": "warmes Licht",
        "far_away": "weit weg",
        "the_plants": "die Pflanzen",
        "the_dark": "die Dunkelheit",
        "quiet": "ruhig",
        "stars": "Sterne",
        "silence": "die Stille"
      },
      "quotes": [
        "Die Nachtluft tut echt gut.",
        "Guck mal, wie still die Straße geworden ist.",
        "Nur noch eine Minute hier draußen."
      ],
      "flow": [
        "Ich bin noch mal kurz auf den Balkon rausgetreten, jetzt wo die Stadt endlich in dieses leise abendliche Grundrauschen gefallen ist.",
        "Eine sanfte Brise streicht übers Geländer, während der Mond hinter ein paar dünnen Wolken hervorschaut.",
        "Auf der anderen Straßenseite leuchtet noch ein einzelnes Küchenfenster in warmem Licht — da kocht wohl noch jemand ein spätes Abendessen.",
        "Weit weg die Straße runter hört man einen einzelnen Roller langsam in der Dunkelheit verschwinden.",
        "Die kleinen Topfpflanzen auf dem Sims wiegen sich leicht im Wind, und es ist ruhig genug, dass man die Stille richtig spürt.",
        "Bei solchen Momenten will man einfach noch fünf Minuten länger hier draußen verweilen, bevor man wieder reingeht."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "Tee",
        "a_mug": "ein großer Becher",
        "my_hands": "meine Hände",
        "warmth": "Wärme",
        "to_unwind": "runterkommen",
        "the_couch": "die Couch",
        "my_shoes": "meine Schuhe",
        "the_lamp": "die Lampe",
        "soft": "weich",
        "a_blanket": "eine Decke",
        "tomorrow": "morgen",
        "slowly": "langsam",
        "tired": "müde",
        "to_steep": "ziehen lassen"
      },
      "quotes": [
        "Der schmeckt richtig beruhigend.",
        "Morgen kann warten.",
        "Endlich Zeit zum Runterkommen."
      ],
      "flow": [
        "Ich mache ein letztes Mal Wasser in der stillen Küche heiß und werfe Kräutertee in meinen großen Lieblingsbecher.",
        "Ich lasse ihn ein paar Minuten ziehen und lege einfach beide Hände um die Keramik, nur für die Wärme.",
        "Ich nehme ihn mit rüber zur Couch, streife meine Schuhe ab und mache das Deckenlicht aus, sodass nur noch die eine kleine Lampe weiches Licht gibt.",
        "Mit einer Decke über den Knien trinke ich ganz langsam und merke, wie der ganze Tag endlich abfällt und ich runterkomme.",
        "Meine Augen fühlen sich langsam ein bisschen müde an — diese gute Art von Müdigkeit, wenn man den Tag wirklich ausgekostet hat.",
        "Alles, was für morgen auf der Liste steht, kann echt warten, bis es wieder hell wird."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "die Küste",
        "the_sea": "das Meer",
        "the_water": "das Wasser",
        "warm_sand": "warmer Sand",
        "the_waves": "die Wellen",
        "the_tide": "die Flut",
        "the_rocks": "die Felsen",
        "a_boat": "ein Boot",
        "white": "weiß",
        "far_out": "weit draußen",
        "barefoot": "barfuß",
        "salt_air": "salzige Luft",
        "a_weekend": "ein Wochenende",
        "the_horizon": "der Horizont"
      },
      "quotes": [
        "Ich brauche echt mal ein Wochenende am Meer.",
        "Hör dir mal diese Wellen an.",
        "Morgen null Wecker."
      ],
      "flow": [
        "Mein Blick ist gerade an einer alten Postkarte von der Küste an meiner Wand hängen geblieben und zack, bin ich gedanklich schon auf dem Weg ans Meer.",
        "Kennst du diesen Moment, wenn man die salzige Luft schon riecht, noch bevor man das Wasser überhaupt sieht?",
        "Barfuß über warmen Sand laufen, während kleine Wellen reinrollen und die Flut langsam bis an die Felsen kriecht.",
        "Weit draußen am Horizont treibt ein einziges kleines weißes Boot vorbei, komplett ohne Eile.",
        "Einfach mal ein Wochenende lang die Füße ins kühle Wasser halten — ohne Mails und ohne einen einzigen Wecker morgens.",
        "Ganz ehrlich, vielleicht schaue ich nachher echt mal nach Zugtickets raus aus der Stadt, sobald ich hier fertig bin."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "der Späti",
        "sparkling_water": "Sprudelwasser",
        "something_sweet": "etwas Süßes",
        "a_bell": "eine Klingel",
        "cold_bottles": "kalte Flaschen",
        "a_craving": "Heißhunger",
        "chocolate": "Schokolade",
        "dark": "dunkel",
        "the_cashier": "der Kassierer",
        "my_card": "meine Karte",
        "a_receipt": "ein Kassenbon",
        "night_air": "die kühle Luft",
        "the_counter": "die Kasse",
        "to_hum": "summen"
      },
      "quotes": [
        "Nur die zwei Sachen.",
        "Brauche keinen Bon, danke.",
        "Schönen Abend noch."
      ],
      "flow": [
        "Ich bin noch schnell in den hell erleuchteten Späti unten im Kiez gehuscht, weil mich aus dem Nichts so ein leichter Heißhunger gepackt hat.",
        "Über der Tür bimmelt eine kleine Klingel und der große Kühlschrank hinten an der Wand summt leise vor sich hin.",
        "Ich ziehe mir eine Flasche Sprudelwasser aus den Reihen kalter Flaschen und schlendere noch kurz durch den Süßigkeitengang.",
        "Eigentlich wollte ich ja nur Wasser holen, aber irgendwie landet dann doch noch eine Tafel dunkle Schokolade in meiner Hand.",
        "An der Kasse lächelt der Kassierer müde, aber nett, ich halte kurz meine Karte drauf und winke beim Kassenbon ab.",
        "Mit kaltem Sprudel und Schokolade wieder in die kühle Nachtluft rauszutreten fühlt sich jedes Mal wie ein kleiner Sieg an."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mein Schreibtisch",
        "the_screen": "der Bildschirm",
        "a_notebook": "ein Notizbuch",
        "a_pen": "ein Stift",
        "my_chair": "mein Stuhl",
        "to_stretch": "sich strecken",
        "a_glass": "ein Glas Wasser",
        "the_clock": "die Uhr",
        "a_message": "eine Nachricht",
        "a_bird": "ein Vogel",
        "outside": "draußen",
        "a_break": "eine kurze Pause",
        "my_jacket": "meine Jacke",
        "to_procrastinate": "aufschieben"
      },
      "quotes": [
        "Ich brauche mal kurz eine Pause.",
        "Ich starre da schon viel zu lange drauf.",
        "Zeit für ein bisschen frische Luft."
      ],
      "flow": [
        "Ich sitze an meinem Schreibtisch, starre auf viel zu viele offene Tabs auf dem Bildschirm und tue so, als würde ich gleich mein Postfach aufräumen.",
        "Neben meiner Tastatur liegen ein offenes Notizbuch, ein blauer Stift und ein halb leeres Glas Wasser.",
        "Ich schiebe meinen Stuhl zurück, strecke mir mal die Schultern und schaue auf die Uhr — irgendwie sind schon wieder zwei Stunden weg.",
        "Auf dem Handy poppt eine kurze Nachricht auf, und genau draußen vorm Fenster landet ein kleiner Vogel auf dem Sims.",
        "Ehrlich, stundenlang auf Pixel zu starren macht meinen Kopf komplett matschig, da ist eine kurze Pause echt mehr als verdient.",
        "Ich schnappe mir einfach meine Jacke von der Stuhllehne und gehe mal für zehn Minuten vor die Tür."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "plötzlicher Regen",
        "an_umbrella": "ein Regenschirm",
        "puddles": "Pfützen",
        "wet_street": "die nasse Straße",
        "to_pour": "schütten",
        "a_stranger": "ein Fremder",
        "a_smile": "ein Lächeln",
        "red_coat": "ein roter Mantel",
        "cars": "die Autos",
        "footprints": "nasse Schuhe",
        "clouds": "dunkle Wolken",
        "clearing_up": "es klart auf",
        "fresh_air": "frische Luft",
        "a_reflection": "eine Spiegelung"
      },
      "quotes": [
        "Klar, natürlich habe ich meinen Schirm vergessen.",
        "In fünf Minuten ist das wieder vorbei.",
        "Schau mal, wie die Straße glänzt."
      ],
      "flow": [
        "Mich hat hier im Kiez gerade ein plötzlicher Regenschauer ohne Regenschirm erwischt, also habe ich mich schnell unter eine trockene Ladenmarkise gestellt.",
        "Jetzt schüttet es wirklich wie aus Eimern und verwandelt die nasse Straße in einen Spiegel voller Pfützen und heller Autospiegelungen.",
        "Neben mir schüttelt ein Fremder seinen Ärmel aus und wir tauschen dieses typische kurze Wetterlächeln aus.",
        "Irgendjemand sprintet in einem knallroten Mantel über den Zebrastreifen und versucht, seine Schuhe vorm Bordstein zu retten.",
        "Oben am Himmel reißen die dunklen Wolken am Rand schon wieder etwas auf — sieht ganz danach aus, als würde es schnell aufklaren.",
        "Und ganz ehrlich, diese frische Luft direkt nach einem kurzen Stadtschauer riecht einfach unschlagbar gut."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "saubere Wäsche",
        "a_shirt": "ein Hemd",
        "warm": "warm",
        "socks": "Socken",
        "to_fold": "zusammenlegen",
        "a_sweater": "ein Pulli",
        "gray": "grau",
        "the_bed": "das Bett",
        "a_song": "ein Lied",
        "the_radio": "der Lautsprecher",
        "the_closet": "der Schrank",
        "one_missing": "immer fehlt eine",
        "tidy": "ordentlich",
        "wrinkled": "zerknittert"
      },
      "quotes": [
        "Wo ist denn die andere Socke hin?",
        "Alles riecht so schön frisch.",
        "Okay, das fühlt sich echt gut an."
      ],
      "flow": [
        "Ich habe endlich den ganzen Berg warmer, sauberer Wäsche aufs Bett gekippt und mir fest versprochen, sie diesmal sofort zusammenzulegen.",
        "Aus dem kleinen Lautsprecher quer durchs Zimmer läuft ein gutes Lied, während ich meinen weichen grauen Pulli ausschüttle.",
        "Ich lege jedes Hemd ordentlich aufeinander, streiche die zerknitterten Kragen etwas glatt und trage den ersten Stapel rüber zum Schrank.",
        "Dann kommt das große ewige Rätsel beim Sockensortieren — irgendwie fehlt am Boden vom Wäschekorb einfach immer eine.",
        "Trotzdem, in zehn Minuten ist alles ordentlich weggeräumt und das ganze Zimmer wirkt sofort viel luftiger.",
        "So, Korb leer — damit habe ich mir offiziell eine kleine Pause verdient."
      ]
    }
  },
  "nl-NL": {
    "cafe-window": {
      "w": {
        "my_cup": "mijn kopje",
        "my_fav_cup": "mijn favoriete kopje",
        "another_cup": "nog een kopje",
        "what_do_i_do": "wat doe ik",
        "another_please": "nog een kopje, alsjeblieft",
        "to_nod": "knikken",
        "she_turns": "ze draait zich om",
        "on_the_table": "op tafel",
        "i_wait": "ik wacht",
        "a_book": "een boek",
        "green": "groen",
        "a_computer": "een computer",
        "the_window": "het raam",
        "a_dog": "een hond",
        "steam": "stoom"
      },
      "quotes": [
        "Mag ik er nog eentje, alsjeblieft?",
        "Wat is het hier lekker rustig vandaag.",
        "Ik blijf gewoon nog heel even zitten."
      ],
      "flow": [
        "Ik zit lekker aan het raam bij dat kleine hoekcafé in de buurt en mijn favoriete kopje is nu al leeg.",
        "Ik zoek even oogcontact met de barista, ze knikt kort en draait zich meteen weer om naar de espressomachine.",
        "Terwijl ik wacht, zet ik mijn kopje neer op de houten tafel en laat ik mijn blik wat door de zaak dwalen.",
        "Daar bij de plant zit een jongen helemaal verdiept in een dik boek met een groene kaft, en iemand anders zit op een laptop te tikken.",
        "Buiten langs het raam dribbelt een klein hondje over de stoep terwijl er achter de bar warme stoom omhoog kringelt.",
        "Eerlijk, op dit soort ochtenden vergeet ik meteen waar ik ook alweer haast mee had."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "de keuken",
        "the_light": "het licht",
        "hot_water": "heet water",
        "to_boil": "koken",
        "the_fridge": "de koelkast",
        "empty": "leeg",
        "cold_water": "koud water",
        "a_lemon": "een citroen",
        "a_spoon": "een lepel",
        "the_window": "het raam",
        "the_street": "de straat",
        "my_keys": "mijn sleutels",
        "the_door": "de deur",
        "sleepy": "slaperig",
        "to_yawn": "gapen"
      },
      "quotes": [
        "Eerst maar even koffie.",
        "Er zit echt helemaal niks in.",
        "Tijd om naar buiten te gaan."
      ],
      "flow": [
        "Ik sta op blote voeten in de keuken terwijl het ochtendlicht eindelijk langzaam over het aanrecht glijdt.",
        "Ik zet heet water op voor de koffie en trek de koelkast open in de hoop dat er vannacht op magische wijze iets verschenen is.",
        "Helaas, hij is bijna helemaal leeg op wat koud water en een halve citroen na.",
        "Ik roer langzaam met een klein lepeltje door mijn mok en leun bij het open raam om de straat beneden wakker te horen worden.",
        "Op de gang valt de deur van een buurman dicht en verderop in de straat rammelt er een bestelbusje voorbij.",
        "Goed, ik ben nog een tikkeltje slaperig, dus gewoon mijn sleutels pakken en buiten echt ontbijt halen klinkt een stuk slimmer."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "vers brood",
        "the_smell": "de geur",
        "the_sidewalk": "de stoep",
        "a_line": "een rij",
        "behind_glass": "achter het glas",
        "warm": "warm",
        "sweet": "zoet",
        "to_whisper": "zachtjes mompelen",
        "my_turn": "mijn beurt",
        "two_of_these": "twee van deze, alsjeblieft",
        "a_paper_bag": "een papieren zak",
        "a_piece": "een stukje",
        "crunchy": "knapperig",
        "the_corner": "de hoek"
      },
      "quotes": [
        "Twee van deze, alsjeblieft.",
        "Zijn die nog warm?",
        "Wat ruikt dat heerlijk."
      ],
      "flow": [
        "Zodra ik een stap op de stoep zet, komt de geur van vers brood van de bakker op de hoek me al vanaf halverwege de straat tegemoet.",
        "Er staat al een klein rijtje tot buiten de deur en iedereen rekt zijn nek uit om te zien wat er nog achter het glas ligt.",
        "Voor me kletst een oudere vrouw zachtjes met de bakker en wijst naar een plaat die net warm en goudbruin uit de oven komt.",
        "Als ik eindelijk aan de beurt ben, vraag ik om twee van die zoete broodjes en schuiven ze die in een bruine papieren zak.",
        "De zak voelt nog lekker warm aan in mijn hand, en eerlijk gezegd scheur ik er al een knapperig hoekje af nog voor ik de straathoek bereik.",
        "Teruglopen met warm brood in je hand is echt een van de fijnste kleine geluksmomentjes van hier wonen."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "een tas",
        "tomatoes": "tomaten",
        "red": "rood",
        "ripe": "rijp",
        "peaches": "perziken",
        "a_taste": "een proefhapje",
        "fresh": "vers",
        "bread": "brood",
        "too_much": "te veel",
        "i_pay": "ik reken af",
        "heavy": "zwaar",
        "the_vendor": "de verkoper",
        "a_bunch": "een bosje",
        "to_weigh": "wegen"
      },
      "quotes": [
        "Hoeveel kost een kilo hiervan?",
        "Deze zien er echt goed rijp uit.",
        "Dat was het, dank je wel."
      ],
      "flow": [
        "Ik liep de buurtmarkt op met een linnen tas en zwoer dat ik echt alleen maar een paar rijpe rode tomaten nodig had.",
        "Natuurlijk steekt de verkoper achter de kratten meteen een stukje perzik uit als proefhapje, en die is belachelijk zoet.",
        "Voor ik het weet gooi ik er ook nog verse kruiden, een bosje groen en een knapperig brood bij dat totaal niet op mijn lijstje stond.",
        "Hij weegt alles af op de oude hangweegschaal terwijl hij gezellig grapjes maakt met degene achter me.",
        "Ik reken af bij de houten kraam, gooi de tas weer over mijn schouder en besef dat ik weer veel te veel heb gekocht.",
        "Mijn arm krijgt er een flinke workout van want de tas is serieus zwaar, wat betekent dat ik vanavond echt lekker ga koken."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "een bankje",
        "the_trees": "de bomen",
        "the_wind": "de wind",
        "the_grass": "het gras",
        "to_rustle": "ruisen",
        "the_sun": "de zon",
        "a_ball": "een bal",
        "blue": "blauw",
        "a_dog": "een hond",
        "a_bicycle": "een fiets",
        "the_path": "het pad",
        "cold_drink": "iets kouds",
        "no_rush": "zonder haast",
        "a_shadow": "schaduw"
      },
      "quotes": [
        "Wat een heerlijke dag om buiten te zijn.",
        "Niemand heeft hier enige haast.",
        "Ik zit zo graag onder deze bomen."
      ],
      "flow": [
        "Ik ben in het park op een vrij houten bankje onder de bomen geploft, want binnenblijven voelde vandaag echt zonde.",
        "Een zacht windje laat de bladeren boven me ruisen en strooit steeds bewegende vlekjes zon en schaduw over het gras.",
        "Links van me rennen twee kinderen achter een felblauwe bal aan, terwijl een grote luie hond het vertikt om ook maar één poot te verzetten.",
        "Iemand glijdt op een fiets langs over het grindpad en geeft één kort belletje bij de bocht.",
        "Ik strek mijn benen helemaal zonder haast uit en kijk hoe mensen voorbij slenteren met iets kouds te drinken en een boek onder hun arm.",
        "Vijf minuten hier buiten in de frisse lucht zetten mijn hele hoofd meteen weer op nul."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "de regen",
        "old_books": "oude boeken",
        "shelves": "de planken",
        "to_browse": "snuffelen",
        "a_novel": "een roman",
        "yellow": "geel",
        "a_page": "een bladzijde",
        "the_middle": "het midden",
        "a_cat": "een kat",
        "sleeping": "aan het slapen",
        "quiet": "rustig",
        "the_roof": "het dak",
        "the_door": "de deur",
        "dust": "stof"
      },
      "quotes": [
        "Het ruikt hier echt naar oud papier.",
        "Ik ben dol op dit soort regenachtige middagen.",
        "Ik kijk alleen even rond."
      ],
      "flow": [
        "Ik dook net op tijd dit kleine tweedehands boekwinkeltje in de buurt binnen toen de eerste regen zachtjes op het dak begon te tikken.",
        "Het hele smalle zaakje staat van vloer tot plafond vol met oude boeken en licht krakende houten planken.",
        "Ik vind het heerlijk om zonder plan rond te snuffelen en met mijn vingers langs verkleurde ruggen te gaan tot er iets uitspringt.",
        "Ik trek een dunne roman met een versleten gele kaft uit de kast en sla hem zomaar ergens in het midden open op een willekeurige bladzijde.",
        "Achterin de hoek ligt een grote winkelkat opgerold boven op een stapel tijdschriften heerlijk aan het slapen.",
        "Het is hier binnen zo lekker rustig dat je letterlijk elke regendruppel tegen de winkelruit hoort tikken."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "de trein",
        "a_seat": "een zitplek",
        "the_window": "het raam",
        "the_doors": "de deuren",
        "the_station": "het station",
        "to_sway": "schommelen",
        "outside": "buiten",
        "a_backpack": "een rugzak",
        "their_phone": "een telefoon",
        "two_stops": "twee haltes",
        "the_sky": "de lucht",
        "rooftops": "de daken",
        "my_stop": "mijn halte",
        "a_bridge": "een brug"
      },
      "quotes": [
        "Nog twee haltes.",
        "Ik vind het heerlijk om de stad voorbij te zien glijden.",
        "We zijn er bijna."
      ],
      "flow": [
        "Ik heb de trein dwars door de stad gepakt en had op de een of andere manier mazzel met een vrije zitplek precies bij het raam.",
        "De deuren schuiven dicht met een zacht piepje, we rijden het station uit en de hele coupé schommelt lichtjes mee in de bocht.",
        "Buiten het raam glijdt de wijk voorbij — kleine balkonnetjes, buurtwinkeltjes en kleurrijke waslijnen.",
        "Aan de overkant van het gangpad zit iemand half te doezelen tegen een rugzak aan, terwijl iemand anders zit te grijnzen om een appje op zijn telefoon.",
        "Nog maar twee haltes nu we over een brede brug rijden en de lucht zich wijd opent boven alle daken.",
        "Ik stop mijn oortjes weg, loop alvast naar de deuren en wacht op mijn halte."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "de lucht",
        "orange": "oranje",
        "streetlights": "de lantaarnpalen",
        "the_air": "de lucht",
        "cool": "koel",
        "twilight": "de schemering",
        "sidewalk_tables": "de tafeltjes buiten",
        "glasses": "glazen",
        "laughing": "aan het lachen",
        "a_balcony": "een balkon",
        "my_pockets": "mijn zakken",
        "garlic": "knoflook",
        "my_building": "mijn gebouw",
        "to_flicker": "gloeien"
      },
      "quotes": [
        "Dit is echt mijn favoriete uur van de dag.",
        "De lucht is eindelijk wat afgekoeld.",
        "Bijna weer thuis."
      ],
      "flow": [
        "Ik loop lekker op mijn gemak terug door de buurt precies op het moment dat de lucht diep perzikoranje kleurt.",
        "Een voor een springen de lantaarnpalen langs de straat aan en begint de avondlucht eindelijk wat koel aan te voelen.",
        "Mensen stromen al lekker uit naar de tafeltjes buiten, glazen klinken en hoog op een balkon is iemand aanstekelijk aan het lachen.",
        "Ik steek allebei mijn handen in mijn zakken en sla mijn favoriete rustige zijstraatje in.",
        "Uit een open keukenraam zweeft de geur van gebakken knoflook en ui naar buiten, waardoor ik op slag trek krijg.",
        "Nog twee blokken naar mijn gebouw — en eerlijk, die schemering in deze stad verveelt echt nooit."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "muziek",
        "garlic": "knoflook",
        "onion": "ui",
        "olive_oil": "olijfolie",
        "the_pan": "de pan",
        "to_simmer": "sudderen",
        "the_heat": "het vuur",
        "salt": "zout",
        "a_spoon": "een lepel",
        "i_taste": "ik proef",
        "lemon": "citroen",
        "a_bowl": "een kom",
        "warm_food": "warm eten",
        "a_pinch": "een snufje"
      },
      "quotes": [
        "Dat ruikt nu al geweldig.",
        "Nog maar een klein snufje zout.",
        "Het eten is klaar."
      ],
      "flow": [
        "Ik heb een rustig muziekje opgezet in de keuken en ben begonnen met ui en knoflook snijden op de houten plank.",
        "De olijfolie begint te glanzen in de pan, en zodra de knoflook het vuur raakt ruikt het hele appartement meteen naar thuis.",
        "Ik zet het vuur laag zodat alles rustig kan sudderen terwijl ik alvast wat afwas afspoel.",
        "Ik doop er een houten lepel in, proef voorzichtig en bedenk dat er nog net een klein snufje zout en een kneepje citroen bij mag.",
        "Gewoon thuis iets simpels koken voelt altijd zoveel beter dan een halfuur lang bezorgmenu's doorspitten.",
        "Ik pak een grote kom van de plank, schep het warme eten erin en loop ermee naar de tafel."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "een tafeltje",
        "a_friend": "een vriend",
        "late": "te laat",
        "a_drink": "een drankje",
        "olives": "olijven",
        "to_toast": "proosten",
        "next_table": "het tafeltje naast me",
        "a_movie": "een film",
        "the_waiter": "de ober",
        "a_tray": "een dienblad",
        "my_phone": "mijn telefoon",
        "five_minutes": "vijf minuutjes",
        "the_chairs": "de stoelen",
        "to_gesticulate": "gesticuleren"
      },
      "quotes": [
        "Ik ben er bijna, vijf minuutjes.",
        "Doe maar hetzelfde als altijd, alsjeblieft.",
        "Zo fijn om weer even bij te kletsen."
      ],
      "flow": [
        "Ik heb een klein rond tafeltje op het hoekterras veroverd terwijl ik wacht op een vriend die zoals altijd tien minuten te laat is.",
        "Ik heb alvast een koud drankje en een schaaltje olijven besteld om wat van te snoepen terwijl ik de straat bekijk.",
        "Aan het tafeltje naast me zijn twee mensen heel fanatiek een film aan het bespreken die ze gisteravond hebben gezien.",
        "Een ober slalomt zonder enige moeite tussen de stoelen door met een vol dienblad op één hand zonder ook maar een druppel te morsen.",
        "Dan licht mijn telefoon op tafel op met het klassieke berichtje: Ik ben er bijna, vijf minuutjes.",
        "Eerlijk gezegd vind ik wachten helemaal niet erg als je hier buiten zo gezellig mensen kunt kijken."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "het balkon",
        "a_breeze": "een briesje",
        "the_moon": "de maan",
        "clouds": "wolken",
        "to_linger": "blijven hangen",
        "across_street": "aan de overkant",
        "a_window": "een raam",
        "warm_light": "warm licht",
        "far_away": "ver weg",
        "the_plants": "de planten",
        "the_dark": "het donker",
        "quiet": "stil",
        "stars": "sterren",
        "silence": "de stilte"
      },
      "quotes": [
        "Die avondlucht voelt zo lekker aan.",
        "Kijk eens hoe stil de straat is geworden.",
        "Nog één minuutje hier buiten."
      ],
      "flow": [
        "Ik ben nog even het balkon op gestapt nu de stad eindelijk is teruggezakt naar een zacht avondgeruis.",
        "Een licht briesje strijkt langs de reling terwijl de maan even tussen een paar dunne wolken door piept.",
        "Aan de overkant straalt er nog één keukenraam met warm licht waar iemand waarschijnlijk een late hap staat te koken.",
        "Ver weg verderop in de straat hoor je een enkele scooter langzaam oplossen in het donker.",
        "De kleine potplanten langs de rand bewegen nauwelijks, en het is zo stil dat de stilte bijna tastbaar wordt.",
        "Op dit soort momenten wil ik gewoon nog vijf minuutjes extra blijven hangen voor ik weer naar binnen ga."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "thee",
        "a_mug": "een grote mok",
        "my_hands": "mijn handen",
        "warmth": "warmte",
        "to_unwind": "tot rust komen",
        "the_couch": "de bank",
        "my_shoes": "mijn schoenen",
        "the_lamp": "de lamp",
        "soft": "zacht",
        "a_blanket": "een dekentje",
        "tomorrow": "morgen",
        "slowly": "langzaam",
        "tired": "moe",
        "to_steep": "laten trekken"
      },
      "quotes": [
        "Dat smaakt heerlijk rustgevend.",
        "Morgen komt wel weer.",
        "Eindelijk even tot rust komen."
      ],
      "flow": [
        "Ik zet nog één laatste keer water op in de stille keuken en laat wat kruidenthee in mijn favoriete grote mok zakken.",
        "Ik laat het een paar minuutjes trekken en sla allebei mijn handen om het aardewerk heen, puur voor de warmte.",
        "Ik loop ermee naar de bank, schop mijn schoenen uit en klik het felle plafondlicht uit zodat alleen die ene zachte lamp nog brandt.",
        "Met een dekentje over mijn knieën neem ik langzaam kleine slokjes en voel ik de hele dag eindelijk van me afglijden.",
        "Mijn ogen worden nu een beetje moe — die fijne soort moeheid na een dag waarop je echt geleefd hebt.",
        "Alles wat er nog op het lijstje staat voor morgen kan lekker wachten tot het weer licht wordt."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "de kust",
        "the_sea": "de zee",
        "the_water": "het water",
        "warm_sand": "warm zand",
        "the_waves": "de golven",
        "the_tide": "het getij",
        "the_rocks": "de rotsen",
        "a_boat": "een bootje",
        "white": "wit",
        "far_out": "ver weg op zee",
        "barefoot": "op blote voeten",
        "salt_air": "zoute lucht",
        "a_weekend": "een weekendje",
        "the_horizon": "de horizon"
      },
      "quotes": [
        "Ik ben echt toe aan een weekendje aan zee.",
        "Luister eens naar die golven.",
        "Morgen helemaal geen wekker."
      ],
      "flow": [
        "Mijn blik viel net op een oude ansichtkaart van de kust aan mijn muur en meteen zat ik weg te dromen over lekker uitwaaien aan zee.",
        "Ken je dat moment waarop je de zoute lucht al ruikt nog voordat je de zee überhaupt kunt zien?",
        "Op blote voeten over warm zand lopen terwijl kleine golven binnenrollen en het getij langzaam naar de rotsen kruipt.",
        "Ver weg bij de horizon dobbert één piepklein wit bootje zonder ook maar enige haast.",
        "Gewoon een weekendje met je voeten in het koele water, zonder mailtjes en zonder één enkele wekker 's ochtends.",
        "Eerlijk, misschien kijk ik straks echt even naar treinkaartjes de stad uit zodra mijn dag hier erop zit."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "de avondwinkel",
        "sparkling_water": "bruisend water",
        "something_sweet": "iets zoets",
        "a_bell": "een belletje",
        "cold_bottles": "koude flesjes",
        "a_craving": "lekkere trek",
        "chocolate": "chocolade",
        "dark": "puur",
        "the_cashier": "de kassamedewerker",
        "my_card": "mijn pinpas",
        "a_receipt": "een bonnetje",
        "night_air": "de koele lucht",
        "the_counter": "de kassa",
        "to_hum": "zoemen"
      },
      "quotes": [
        "Alleen deze twee dingetjes.",
        "Bonnetje hoeft niet, hoor, bedankt.",
        "Fijne avond nog."
      ],
      "flow": [
        "Ik ben nog even snel de felverlichte avondwinkel verderop in de straat binnengedoken omdat ik uit het niets lekkere trek kreeg.",
        "Boven de deur rinkelt een klein belletje en de hoge koelkast achter in de zaak staat zachtjes te zoemen.",
        "Ik pak een flesje bruisend water uit de rijen koude flesjes en slenter toch nog even door het snoeppad.",
        "Ik kwam echt alleen voor water, maar op de een of andere manier ligt er opeens ook een reep pure chocolade in mijn hand.",
        "Bij de kassa geeft de kassamedewerker een vermoeide maar vriendelijke glimlach, ik tik mijn pinpas ertegenaan en wuif het bonnetje weg.",
        "Met koud water en chocolade weer de koele avondlucht in stappen voelt toch altijd als een kleine overwinning."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mijn bureau",
        "the_screen": "het scherm",
        "a_notebook": "een notitieboekje",
        "a_pen": "een pen",
        "my_chair": "mijn stoel",
        "to_stretch": "je uitrekken",
        "a_glass": "een glas water",
        "the_clock": "de klok",
        "a_message": "een berichtje",
        "a_bird": "een vogel",
        "outside": "buiten",
        "a_break": "een korte pauze",
        "my_jacket": "mijn jas",
        "to_procrastinate": "uitstellen"
      },
      "quotes": [
        "Ik heb echt even pauze nodig.",
        "Ik zit hier al veel te lang naar te staren.",
        "Tijd voor wat frisse lucht."
      ],
      "flow": [
        "Ik zit aan mijn bureau naar veel te veel open tabbladen op het scherm te staren terwijl ik doe alsof ik zo mijn inbox ga leegmaken.",
        "Naast mijn toetsenbord liggen een open notitieboekje, een blauwe pen en een halfleeg glas water.",
        "Ik duw mijn stoel achteruit om mijn schouders even uit te rekken en kijk op de klok — op de een of andere manier zijn er alweer twee uur verdwenen.",
        "Mijn telefoon licht op met een kort berichtje, en precies buiten het raam landt er een klein vogeltje op de vensterbank.",
        "Eerlijk, van eindeloos naar pixels turen wordt mijn brein helemaal pap, dus een korte pauze is echt volledig terecht.",
        "Ik gris mijn jas van de rugleuning en stap gewoon even tien minuten naar buiten."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "plotselinge regen",
        "an_umbrella": "een paraplu",
        "puddles": "plassen",
        "wet_street": "de natte straat",
        "to_pour": "gieten",
        "a_stranger": "een onbekende",
        "a_smile": "een glimlach",
        "red_coat": "een rode jas",
        "cars": "de auto's",
        "footprints": "natte schoenen",
        "clouds": "donkere wolken",
        "clearing_up": "het klaart op",
        "fresh_air": "frisse lucht",
        "a_reflection": "een weerspiegeling"
      },
      "quotes": [
        "Natuurlijk ben ik mijn paraplu weer vergeten.",
        "Over vijf minuten is het weer droog.",
        "Kijk hoe mooi de straat glanst."
      ],
      "flow": [
        "Ik werd net op straat overvallen door plotselinge regen zonder paraplu, dus ik sta nu lekker droog te schuilen onder een winkelmarkies.",
        "Het giet nu echt flink door, waardoor de natte straat verandert in een spiegel vol plassen en felle weerspiegelingen van de auto's.",
        "Naast me schudt een onbekende zijn mouw uit en we wisselen dat typische kleine Nederlandse weerglimlachje uit.",
        "Iemand sprint in een felrode jas het zebrapad over in een poging zijn schoenen droog te houden bij de stoeprand.",
        "Boven ons breken de donkere wolken langs de rand al een beetje open — het lijkt erop dat het snel weer opklaart.",
        "En eerlijk, die frisse lucht meteen na een korte stadsbui ruikt echt heerlijk."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "schone kleren",
        "a_shirt": "een overhemd",
        "warm": "warm",
        "socks": "sokken",
        "to_fold": "opvouwen",
        "a_sweater": "een trui",
        "gray": "grijs",
        "the_bed": "het bed",
        "a_song": "een liedje",
        "the_radio": "de speaker",
        "the_closet": "de kast",
        "one_missing": "altijd eentje kwijt",
        "tidy": "netjes",
        "wrinkled": "gekreukeld"
      },
      "quotes": [
        "Waar is die andere sok nou weer gebleven?",
        "Alles ruikt zo lekker fris.",
        "Oké, dit voelt eigenlijk best goed."
      ],
      "flow": [
        "Ik heb eindelijk een hele berg warme, schone kleren op bed gegooid en mezelf beloofd dat ik ze nu echt meteen ga opvouwen.",
        "Uit de kleine speaker aan de andere kant van de kamer klinkt een goed liedje terwijl ik een zachte grijze trui uitschud.",
        "Ik leg elk overhemd netjes op elkaar, probeer de gekreukelde kragen wat glad te strijken en breng de eerste stapel naar de kast.",
        "En dan komt het eeuwige mysterie van de sokken uitzoeken — op de een of andere manier ben je er onderin de mand altijd eentje kwijt.",
        "Toch duurt alles netjes opruimen maar tien minuten en meteen voelt de hele kamer een stuk rustiger aan.",
        "Zo, wasmand leeg — daarmee heb ik officieel wel weer een pauze verdiend."
      ]
    }
  },
  "sv-SE": {
    "cafe-window": {
      "w": {
        "my_cup": "min kopp",
        "my_fav_cup": "min favoritkopp",
        "another_cup": "en kopp till",
        "what_do_i_do": "vad gör jag",
        "another_please": "en påtår, tack",
        "to_nod": "nicka",
        "she_turns": "hon vänder sig om",
        "on_the_table": "på bordet",
        "i_wait": "jag väntar",
        "a_book": "en bok",
        "green": "grön",
        "a_computer": "en dator",
        "the_window": "fönstret",
        "a_dog": "en hund",
        "steam": "ånga"
      },
      "quotes": [
        "En påtår, tack.",
        "Så lugnt och mysigt det är här inne idag.",
        "Jag sitter kvar en liten stund till."
      ],
      "flow": [
        "Jag sitter precis vid fönstret på det lilla hörnfiket här i kvarteret och min favoritkopp är redan tom.",
        "Jag får ögonkontakt med baristan, hon nickar lite lätt och vänder sig om mot kaffemaskinen för en påtår.",
        "Medan jag väntar ställer jag ner koppen på träbordet och låter bara blicken glida runt i lokalen.",
        "Borta vid växten sitter en kille helt försjunken i en tjock bok med grönt omslag, och intill knattrar någon på en laptop.",
        "Utanför rutan trippar en liten hund förbi på trottoaren samtidigt som varm ånga stiger upp bakom disken.",
        "Alltså, sådana här lugna fikamorgnar får mig helt att glömma vad jag ens trodde att jag hade bråttom till."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "köket",
        "the_light": "ljuset",
        "hot_water": "varmt vatten",
        "to_boil": "koka",
        "the_fridge": "kylskåpet",
        "empty": "tomt",
        "cold_water": "kallt vatten",
        "a_lemon": "en citron",
        "a_spoon": "en sked",
        "the_window": "fönstret",
        "the_street": "gatan",
        "my_keys": "mina nycklar",
        "the_door": "dörren",
        "sleepy": "sömnig",
        "to_yawn": "gäspa"
      },
      "quotes": [
        "Jag måste ha kaffe först.",
        "Det finns ju ingenting här inne.",
        "Dags att gå ut."
      ],
      "flow": [
        "Jag står barfota i köket medan morgonljuset äntligen sakta glider in över bänken.",
        "Jag sätter på varmt vatten till kaffet och öppnar kylskåpet i hopp om att något magiskt har dykt upp under natten.",
        "Ingen tur alls — det är nästan helt tomt förutom kallt vatten och en halv citron.",
        "Jag rör sakta om i muggen med en liten sked, lutar mig mot det öppna fönstret och lyssnar på hur gatan nedanför vaknar till liv.",
        "Ute i trapphuset slår en grannes dörr igen och en liten budbil rullar förbi nere i kvarteret.",
        "Okej, jag är fortfarande lite sömnig, så att bara greppa mina nycklar och gå ut för en ordentlig frukost låter bra mycket smartare."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "färskt bröd",
        "the_smell": "doften",
        "the_sidewalk": "trottoaren",
        "a_line": "en kö",
        "behind_glass": "bakom glaset",
        "warm": "varm",
        "sweet": "söt",
        "to_whisper": "mumla tyst",
        "my_turn": "min tur",
        "two_of_these": "två sådana, tack",
        "a_paper_bag": "en papperspåse",
        "a_piece": "en bit",
        "crunchy": "krispig",
        "the_corner": "hörnet"
      },
      "quotes": [
        "Två sådana här, tack.",
        "Är de fortfarande varma?",
        "Vad otroligt gott det doftar."
      ],
      "flow": [
        "I samma sekund som jag kliver ut på trottoaren når doften av färskt bröd från det lilla hörnbageriet mig redan ett halvt kvarter bort.",
        "Det är redan en liten kö som spiller ut genom dörren medan alla sträcker på halsen för att se vad som ligger bakom glaset.",
        "Framför mig småpratar en äldre kvinna lågmält med bagaren och pekar på en plåt som precis kommit ut varm och gyllene.",
        "När det äntligen blir min tur ber jag om två nybakade kardemummabullar och de lägger ner dem i en brun papperspåse.",
        "Påsen är fortfarande varm mot handflatan, och ärligt talat bryter jag av en krispig liten bit innan jag ens hunnit fram till hörnet.",
        "Att promenera hem med varmt bröd och nybakat fikabröd i handen är verkligen en av de finaste små vardagslyxerna här."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "en kasse",
        "tomatoes": "tomater",
        "red": "röda",
        "ripe": "mogen",
        "peaches": "persikor",
        "a_taste": "ett smakprov",
        "fresh": "färskt",
        "bread": "bröd",
        "too_much": "för mycket",
        "i_pay": "jag betalar",
        "heavy": "tung",
        "the_vendor": "försäljaren",
        "a_bunch": "ett knippe",
        "to_weigh": "väga"
      },
      "quotes": [
        "Vad kostar ett kilo av de här?",
        "De här ser riktigt mogna ut.",
        "Det var allt, tack."
      ],
      "flow": [
        "Jag gick in på torgmarknaden i kvarteret med en tygkasse och svor på att jag bara skulle ha ett par mogna röda tomater.",
        "Självklart räcker försäljaren bakom lådorna genast fram en klyfta persika som smakprov, och den är löjligt söt.",
        "Innan jag vet ordet av har jag lagt till färska örter, ett knippe grönt och en limpa knaprigt bröd som absolut inte var planerad.",
        "Han väger alltsammans på den gamla hängvågen medan han skämtar med personen i kön bakom mig.",
        "Jag betalar vid trädisken, slänger upp tygkassen över axeln och inser att jag har handlat alldeles för mycket igen.",
        "Armen får sig ett ordentligt pass för kassen är verkligen tung, vilket betyder att det helt klart blir riktig lagad mat ikväll."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "en bänk",
        "the_trees": "träden",
        "the_wind": "vinden",
        "the_grass": "gräset",
        "to_rustle": "prassla",
        "the_sun": "solen",
        "a_ball": "en boll",
        "blue": "blå",
        "a_dog": "en hund",
        "a_bicycle": "en cykel",
        "the_path": "stigen",
        "cold_drink": "något kallt",
        "no_rush": "ingen stress",
        "a_shadow": "skugga"
      },
      "quotes": [
        "Vilken fantastisk dag att vara ute.",
        "Ingen har bråttom här ute.",
        "Jag älskar att sitta under de här träden."
      ],
      "flow": [
        "Jag slog mig ner på en ledig träbänk under träden i parken eftersom det bara kändes fel att stanna inne idag.",
        "En lätt vind prasslar i löven ovanför och kastar små skiftande fläckar av sol och skugga över gräset.",
        "Till vänster om mig jagar två barn en klarblå boll medan en stor lat hund totalvägrar att röra en fena.",
        "Någon glider förbi längs grusgången på cykel och plingar en enda liten gång i kurvan.",
        "Jag sträcker ut benen helt utan stress och tittar på folk som strosar förbi med något kallt i handen och en pocketbok under armen.",
        "Fem minuter här ute i friska luften nollställer verkligen hela hjärnan."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "regnet",
        "old_books": "gamla böcker",
        "shelves": "hyllorna",
        "to_browse": "kika runt",
        "a_novel": "en roman",
        "yellow": "gul",
        "a_page": "en sida",
        "the_middle": "mitten",
        "a_cat": "en katt",
        "sleeping": "sover",
        "quiet": "tyst",
        "the_roof": "taket",
        "the_door": "dörren",
        "dust": "damm"
      },
      "quotes": [
        "Det doftar gammalt papper här inne.",
        "Jag älskar sådana här regniga eftermiddagar.",
        "Jag ska bara kika runt en liten stund."
      ],
      "flow": [
        "Jag slank in i det lilla antikvariatet i kvarteret precis när ett lätt regn började smattra mot taket.",
        "Hela det smala rummet är fyllt från golv till tak med gamla böcker och lätt knarrande trähyllor.",
        "Jag älskar att bara kika runt utan någon lista och dra fingrarna längs blekta bokryggar tills något fångar blicken.",
        "Jag plockar ut en tunn roman med slitet gult omslag och slår upp en helt slumpmässig sida precis i mitten.",
        "Längst in i hörnet ligger en stor butikskatt hopkurad ovanpå en trave tidningar och sover helt ostört.",
        "Det är så skönt tyst här inne att man hör varenda liten regndroppe som träffar skyltfönstret."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "tåget",
        "a_seat": "en sittplats",
        "the_window": "fönstret",
        "the_doors": "dörrarna",
        "the_station": "stationen",
        "to_sway": "gunga",
        "outside": "utanför",
        "a_backpack": "en ryggsäck",
        "their_phone": "en mobil",
        "two_stops": "två stationer",
        "the_sky": "himlen",
        "rooftops": "taken",
        "my_stop": "min hållplats",
        "a_bridge": "en bro"
      },
      "quotes": [
        "Två stationer kvar.",
        "Jag älskar att se stan glida förbi utanför.",
        "Snart framme."
      ],
      "flow": [
        "Jag hann precis med tåget tvärs över stan och lyckades på något sätt knipa en ledig sittplats precis vid fönstret.",
        "Dörrarna glider igen med ett mjukt litet pling, vi rullar ut från stationen och hela vagnen gungar lätt i kurvan.",
        "Utanför rutan glider kvarteren förbi — små balkonger, hörnaffärer och färgglada tvättlinor.",
        "Tvärs över mittgången halvsover någon lutad mot en ryggsäck medan någon annan ler ner mot ett sms på mobilen.",
        "Bara två stationer kvar nu när vi glider ut över en bred bro och hela himlen öppnar sig över taken.",
        "Jag plockar ur hörlurarna, reser mig framme vid dörrarna och väntar in min hållplats."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "himlen",
        "orange": "orange",
        "streetlights": "gatlyktorna",
        "the_air": "luften",
        "cool": "sval",
        "twilight": "skymningen",
        "sidewalk_tables": "borden utomhus",
        "glasses": "glas",
        "laughing": "skrattar",
        "a_balcony": "en balkong",
        "my_pockets": "mina fickor",
        "garlic": "vitlök",
        "my_building": "mitt hus",
        "to_flicker": "glöda"
      },
      "quotes": [
        "Det här är min absoluta favoritstund på dagen.",
        "Äntligen har luften svalnat lite.",
        "Nästan hemma nu."
      ],
      "flow": [
        "Jag tar den lugna vägen hem genom kvarteret precis när himlen skiftar till varm persikoorange.",
        "En efter en börjar gatlyktorna glöda längs gatan medan kvällsluften äntligen känns lagom sval.",
        "Folk sitter redan ute vid borden på uteserveringarna, glas klirrar och någon skrattar högt från en balkong på andra våningen.",
        "Jag sticker ner båda händerna i fickorna och sneddar in på min lugna lilla favoritgata.",
        "Ut genom ett öppet köksfönster sprider sig doften av fräst vitlök och lök, så jag blir hungrig på sekunden.",
        "Två kvarter till så är jag hemma vid mitt hus — och ärligt talat, skymningen i den här stan tröttnar man aldrig på."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "musik",
        "garlic": "vitlök",
        "onion": "lök",
        "olive_oil": "olivolja",
        "the_pan": "pannan",
        "to_simmer": "puttra",
        "the_heat": "värmen",
        "salt": "salt",
        "a_spoon": "en sked",
        "i_taste": "jag smakar",
        "lemon": "citron",
        "a_bowl": "en skål",
        "warm_food": "varm mat",
        "a_pinch": "en nypa"
      },
      "quotes": [
        "Det doftar redan hur gott som helst.",
        "Bara en liten nypa salt till.",
        "Maten är klar."
      ],
      "flow": [
        "Jag satte på lite skön låg musik i köket och började hacka lök och vitlök på skärbrädan.",
        "Olivoljan börjar skimra i pannan, och i samma sekund vitlöken möter värmen doftar hela lägenheten som hemma.",
        "Jag drar ner plattan på svag värme så allt får stå och puttra sakta medan jag sköljer av lite disk.",
        "Jag doppar ner en träsked, smakar försiktigt och känner att det bara behövs en liten nypa salt och en skvätt citron.",
        "Att slänga ihop något enkelt hemma känns alltid så mycket bättre än att skrolla hämtmatsmenyer i en halvtimme.",
        "Jag plockar ner en stor skål från hyllan, öser upp den varma maten och bär med den bort till bordet."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "ett bord",
        "a_friend": "en kompis",
        "late": "sen",
        "a_drink": "något att dricka",
        "olives": "oliver",
        "to_toast": "skåla",
        "next_table": "bordet bredvid",
        "a_movie": "en film",
        "the_waiter": "servitören",
        "a_tray": "en bricka",
        "my_phone": "min mobil",
        "five_minutes": "fem minuter",
        "the_chairs": "stolarna",
        "to_gesticulate": "gestikulera"
      },
      "quotes": [
        "Är strax där, fem minuter.",
        "Samma som vanligt, tack.",
        "Så kul att äntligen hinna ses och prata ikapp."
      ],
      "flow": [
        "Jag knep ett litet runt bord på hörnet utomhus medan jag väntar på en kompis som traditionsenligt är tio minuter sen.",
        "Jag har redan beställt in något kallt att dricka och en liten skål oliver att plocka i medan jag håller koll på gatan.",
        "Vid bordet bredvid sitter två personer och diskuterar någon film de såg igår kväll med full inlevelse.",
        "En servitör kryssar helt obehindrat mellan stolarna och balanserar en full bricka på ena handen utan att spilla en droppe.",
        "Då tänds mobilen på bordet med det klassiska meddelandet: Är strax där, fem minuter.",
        "Ärligt talat har jag inget emot att vänta när utsikten över kvarteret är så här bra för att spana på folk."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "balkongen",
        "a_breeze": "en bris",
        "the_moon": "månen",
        "clouds": "moln",
        "to_linger": "dröja sig kvar",
        "across_street": "tvärs över gatan",
        "a_window": "ett fönster",
        "warm_light": "varmt ljus",
        "far_away": "långt borta",
        "the_plants": "växterna",
        "the_dark": "mörkret",
        "quiet": "tyst",
        "stars": "stjärnor",
        "silence": "stillheten"
      },
      "quotes": [
        "Kvällsluften känns så skön.",
        "Titta vad tyst det blev på gatan.",
        "En liten minut till här ute."
      ],
      "flow": [
        "Jag klev ut på balkongen nu när stan äntligen har sjunkit ner i ett lågt stillsamt kvällsbrus.",
        "En mjuk bris sveper förbi räcket medan månen kikar fram bakom några tunna moln.",
        "Tvärs över gatan lyser ett ensamt köksfönster med varmt ljus där någon lagar en sen kvällsmat.",
        "Långt borta längs gatan hör man en ensam moped sakta tona bort i mörkret.",
        "De små krukväxterna längs kanten rör sig knappt, och det är tillräckligt tyst för att man verkligen ska känna stillheten.",
        "Sådana här stunder får mig alltid att vilja dröja mig kvar fem minuter extra här ute innan jag går in."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "te",
        "a_mug": "en stor mugg",
        "my_hands": "mina händer",
        "warmth": "värme",
        "to_unwind": "varva ner",
        "the_couch": "soffan",
        "my_shoes": "mina skor",
        "the_lamp": "lampan",
        "soft": "mjukt",
        "a_blanket": "en filt",
        "tomorrow": "imorgon",
        "slowly": "långsamt",
        "tired": "trött",
        "to_steep": "låta dra"
      },
      "quotes": [
        "Det där smakar så lugnande.",
        "Imorgon får vänta.",
        "Äntligen dags att varva ner."
      ],
      "flow": [
        "Jag värmer vatten en sista gång i det tysta köket och lägger ner örtte i min stora favoritmugg.",
        "Jag låter det dra i ett par minuter och kupar båda händerna runt keramiken bara för den sköna värmen.",
        "Jag bär med den bort till soffan, sparkar av mig skorna och släcker taklampan så bara en liten lampa med mjukt sken är kvar.",
        "Med en filt uppdragen över knäna smuttar jag långsamt och känner hur hela dagen äntligen börjar varva ner.",
        "Ögonen känns lite trötta nu — den där fina sortens trötthet när man faktiskt har hunnit leva en hel dag.",
        "Allt som står på listan inför imorgon får faktiskt vänta tills morgonljuset dyker upp."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "kusten",
        "the_sea": "havet",
        "the_water": "vattnet",
        "warm_sand": "varm sand",
        "the_waves": "vågorna",
        "the_tide": "tidvattnet",
        "the_rocks": "klipporna",
        "a_boat": "en båt",
        "white": "vit",
        "far_out": "långt ut",
        "barefoot": "barfota",
        "salt_air": "salt luft",
        "a_weekend": "en helg",
        "the_horizon": "horisonten"
      },
      "quotes": [
        "Jag behöver verkligen en helg vid havet.",
        "Lyssna på de där vågorna.",
        "Inga väckarklockor imorgon."
      ],
      "flow": [
        "Jag råkade få syn på ett slitet gammalt vykort från kusten på väggen och började genast dagdrömma om att smita iväg till havet.",
        "Du vet den där känslan när man känner doften av salt luft redan innan man ens får syn på vattnet?",
        "Att gå barfota över varm sand medan små vågor rullar in och vattnet sakta kluckar upp mot klipporna.",
        "Långt ut mot horisonten glider en enda liten vit båt fram utan minsta brådska i världen.",
        "Bara doppa fötterna i det svala vattnet en helg med noll mejl och noll väckarklockor på morgonen.",
        "Alltså, jag kanske faktiskt kollar tågbiljetter ut ur stan så fort jag har gjort klart dagen här."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "närbutiken",
        "sparkling_water": "kolsyrat vatten",
        "something_sweet": "något sött",
        "a_bell": "en liten klocka",
        "cold_bottles": "kalla flaskor",
        "a_craving": "ett sug",
        "chocolate": "choklad",
        "dark": "mörk",
        "the_cashier": "expediten",
        "my_card": "mitt kort",
        "a_receipt": "ett kvitto",
        "night_air": "den svala luften",
        "the_counter": "kassan",
        "to_hum": "brumma"
      },
      "quotes": [
        "Bara de här två sakerna.",
        "Inget kvitto behövs, tack.",
        "Ha en fin kväll."
      ],
      "flow": [
        "Jag slank in på den ljusa lilla närbutiken nere i kvarteret bara för att ett plötsligt sötsug slog till från ingenstans.",
        "En liten klocka plingar till över dörren och den höga kylen längs bakväggen står och brummar tyst.",
        "Jag plockar ut en flaska kolsyrat vatten ur raderna av kalla flaskor och råkar ändå glida ner längs godishyllan.",
        "Jag gick helt klart in för vatten, men på något sätt hamnar ändå en kaka mörk choklad i handen.",
        "Framme vid kassan ger expediten ett trött men vänligt leende, jag blippar mitt kort och tackar nej till kvittot.",
        "Att kliva ut i den svala kvällsluften med kallt vatten och choklad känns alltid som en liten seger."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "mitt skrivbord",
        "the_screen": "skärmen",
        "a_notebook": "ett anteckningsblock",
        "a_pen": "en penna",
        "my_chair": "min stol",
        "to_stretch": "sträcka på sig",
        "a_glass": "ett glas vatten",
        "the_clock": "klockan",
        "a_message": "ett meddelande",
        "a_bird": "en fågel",
        "outside": "utanför",
        "a_break": "en kort paus",
        "my_jacket": "min jacka",
        "to_procrastinate": "skjuta upp"
      },
      "quotes": [
        "Jag behöver en snabb paus.",
        "Jag har stirrat på det här alldeles för länge.",
        "Dags för lite frisk luft."
      ],
      "flow": [
        "Jag sitter vid mitt skrivbord och stirrar på alldeles för många öppna flikar på skärmen medan jag låtsas att jag snart ska tömma inkorgen.",
        "Bredvid tangentbordet ligger ett uppslaget anteckningsblock, en blå penna och ett halvtomt glas vatten.",
        "Jag skjuter bak stolen för att sträcka på axlarna och sneglar på klockan — på något sätt har två timmar bara försvunnit.",
        "Mobilen lyser upp med ett snabbt meddelande, och precis utanför fönstret landar en liten fågel på blecket.",
        "Alltså, att sitta och glo in i pixlar förvandlar hjärnan till gröt, så en kort paus känns helt klart motiverad.",
        "Jag bara hugger min jacka från stolsryggen och kliver ut i friska luften i tio minuter."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "plötsligt regn",
        "an_umbrella": "ett paraply",
        "puddles": "vattenpölar",
        "wet_street": "den blöta gatan",
        "to_pour": "ösa ner",
        "a_stranger": "en främling",
        "a_smile": "ett leende",
        "red_coat": "en röd kappa",
        "cars": "bilarna",
        "footprints": "blöta skor",
        "clouds": "mörka moln",
        "clearing_up": "det klarnar upp",
        "fresh_air": "frisk luft",
        "a_reflection": "en spegelbild"
      },
      "quotes": [
        "Självklart glömde jag paraplyet.",
        "Det drar över om fem minuter.",
        "Kolla vad blank gatan blev."
      ],
      "flow": [
        "Jag åkte precis på ett plötsligt regn nere i kvarteret utan paraply, så nu står jag inträngd under en torr butiksmarkis.",
        "Nu öser det verkligen ner ordentligt och gör den blöta gatan till en spegel full av vattenpölar och skarpa bilspeglingar.",
        "Bredvid mig skakar en främling av sin ärm och vi utbyter det där klassiska lilla väderleendet.",
        "Någon spurtar över övergångsstället i en knallröd kappa och försöker rädda skorna från rännstenen.",
        "Däruppe börjar de mörka molnen redan spricka upp längs kanten — det ser ut som att det klarnar upp snabbt.",
        "Och ärligt talat, den friska luften direkt efter en snabb skur i stan doftar helt otroligt."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "rena kläder",
        "a_shirt": "en skjorta",
        "warm": "varm",
        "socks": "strumpor",
        "to_fold": "vika",
        "a_sweater": "en tröja",
        "gray": "grå",
        "the_bed": "sängen",
        "a_song": "en låt",
        "the_radio": "högtalaren",
        "the_closet": "garderoben",
        "one_missing": "alltid en som saknas",
        "tidy": "prydligt",
        "wrinkled": "skrynklig"
      },
      "quotes": [
        "Vart tog den andra strumpan vägen?",
        "Allt doftar så himla rent.",
        "Okej, det här känns faktiskt riktigt skönt."
      ],
      "flow": [
        "Jag tippade äntligen ut ett helt berg varma, rena kläder på sängen och lovade mig själv att vika allt direkt den här gången.",
        "Det strömmar en riktigt bra låt ur den lilla högtalaren tvärs över rummet medan jag skakar ut en mjuk grå tröja.",
        "Jag viker ihop varje skjorta prydligt, försöker släta ut de skrynkliga kragarna och bär bort första högen till garderoben.",
        "Sen kommer ju det eviga mysteriet med att para ihop strumpor — av någon anledning är det alltid en som saknas i botten av korgen.",
        "Ändå tar det bara tio minuter att få allt prydligt undanplockat och genast känns hela rummet mycket lättare att andas i.",
        "Sådär, tvättkorgen tom — då har jag officiellt förtjänat en liten fikapaus."
      ]
    }
  },
  "ja-JP": {
    "cafe-window": {
      "w": {
        "my_cup": "私のカップ",
        "my_fav_cup": "お気に入りのカップ",
        "another_cup": "もう一杯",
        "what_do_i_do": "どうしよう",
        "another_please": "もう一杯お願いします",
        "to_nod": "うなずく",
        "she_turns": "彼女は振り向く",
        "on_the_table": "テーブルの上",
        "i_wait": "待ってる",
        "a_book": "本",
        "green": "緑色",
        "a_computer": "パソコン",
        "the_window": "窓",
        "a_dog": "犬",
        "steam": "湯気"
      },
      "quotes": [
        "もう一杯お願いします。",
        "今日は店内すごく落ち着くなあ。",
        "もう少しだけゆっくりしようかな。"
      ],
      "flow": [
        "角の小さなカフェの窓際に座ってるんだけど、お気に入りのカップがもう空っぽなんだよね。",
        "バリスタさんと目が合ったら、小さくうなずいてエスプレッソマシンの方へ振り向いていった。",
        "待ってるあいだ、木のテーブルの上にカップを置いて、なんとなく店内を見渡してみる。",
        "観葉植物のそばでは、緑の表紙の分厚い本に夢中な人がいて、隣ではパソコンを打ってる人もいる。",
        "窓の外を小さな犬がとことこ歩いていって、カウンターの奥からは温かい湯気がふわっと上がってる。",
        "正直、こういう朝って、自分が何に急いでたのかすっかり忘れちゃうんだよね。"
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "キッチン",
        "the_light": "ひかり",
        "hot_water": "お湯",
        "to_boil": "沸かす",
        "the_fridge": "冷蔵庫",
        "empty": "空っぽ",
        "cold_water": "冷たい水",
        "a_lemon": "レモン",
        "a_spoon": "スプーン",
        "the_window": "窓",
        "the_street": "通り",
        "my_keys": "私の鍵",
        "the_door": "ドア",
        "sleepy": "眠い",
        "to_yawn": "あくびをする"
      },
      "quotes": [
        "まずはコーヒーを飲まないと。",
        "なにも入ってないなあ。",
        "そろそろ外に出かけよう。"
      ],
      "flow": [
        "裸足のままキッチンに立ってると、ようやく朝の光がカウンターにすっと差し込んできた。",
        "コーヒー用にお湯を沸かしつつ、一晩で何か奇跡が起きてないかなって冷蔵庫を開けてみる。",
        "やっぱり全滅で、入ってるのは冷たい水と使いかけのレモン半分だけ、見事に空っぽ。",
        "小さなスプーンでマグカップをゆっくりかき混ぜながら、開けた窓のそばで通りが目を覚ます音を聞いてる。",
        "廊下ではお隣さんのドアがカチッと閉まる音がして、下の通りを配達バンがごろごろ走っていった。",
        "よし、まだちょっと眠いけど、鍵を持って外にちゃんとした朝ごはんを食べに行った方がずっと賢いね。"
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "焼きたてのパン",
        "the_smell": "香り",
        "the_sidewalk": "歩道",
        "a_line": "行列",
        "behind_glass": "ガラスの向こう",
        "warm": "温かい",
        "sweet": "甘い",
        "to_whisper": "ささやく",
        "my_turn": "私の番",
        "two_of_these": "これ二つください",
        "a_paper_bag": "紙袋",
        "a_piece": "ひとかけら",
        "crunchy": "カリカリ",
        "the_corner": "曲がり角"
      },
      "quotes": [
        "これ二つください。",
        "そちら、まだ温かいですか？",
        "すごくいい香りだなあ。"
      ],
      "flow": [
        "歩道に出た瞬間、角のパン屋さんから焼きたてのパンの香りが半ブロック先までふわっと漂ってくる。",
        "もう店の外まで短い行列ができていて、みんなガラスの向こうをのぞき込もうと首を伸ばしてる。",
        "前に並んだ年配の女性が店員さんと小声でやり取りしながら、こんがり焼けたばかりの温かいトレイを指さしてる。",
        "やっと私の番が来て、甘いペストリーを二つ頼むと、店員さんが茶色い紙袋にすっと入れてくれた。",
        "手のひらに伝わる袋がまだ熱々で、正直、曲がり角に着く前にカリカリの端っこをちぎって食べちゃった。",
        "温かいパンを手に持ってぶらぶら帰る時間って、ここに住んでてよかったなって思う小さな幸せだよね。"
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "エコバッグ",
        "tomatoes": "トマト",
        "red": "赤い",
        "ripe": "熟してる",
        "peaches": "もも",
        "a_taste": "試食",
        "fresh": "新鮮",
        "bread": "パン",
        "too_much": "多すぎ",
        "i_pay": "お会計する",
        "heavy": "重い",
        "the_vendor": "お店の人",
        "a_bunch": "ひと束",
        "to_weigh": "重さを量る"
      },
      "quotes": [
        "これ、一キロいくらですか？",
        "これ、すごくよく熟れてますね。",
        "以上で大丈夫です、ありがとうございます。"
      ],
      "flow": [
        "よく熟れた赤いトマトを少しだけ買うつもりで、布のエコバッグ片手に近所の市場に入ってきたんだけどね。",
        "案の定、木箱の向こうからお店の人が桃の試食をすっと差し出してくれて、これがびっくりするくらい甘いんだよね。",
        "気づいたら新鮮なハーブに葉物野菜をひと束、買う予定なんてなかった香ばしいパンまでかごに入れてた。",
        "後ろに並んだお客さんと軽口を叩きながら、お店の人が年季の入った吊りばかりで重さを量ってくれる。",
        "木のカウンターでお会計して袋を肩にかけ直した瞬間、あ、また買いすぎたなって気づいた。",
        "バッグがずっしり重くて腕のいい筋トレになりそうだけど、今夜は絶対ちゃんと自炊するぞって気分になるね。"
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "ベンチ",
        "the_trees": "木々",
        "the_wind": "かぜ",
        "the_grass": "芝生",
        "to_rustle": "ざわめく",
        "the_sun": "日差し",
        "a_ball": "ボール",
        "blue": "青色",
        "a_dog": "犬",
        "a_bicycle": "自転車",
        "the_path": "小道",
        "cold_drink": "冷たい飲み物",
        "no_rush": "のんびり",
        "a_shadow": "日陰"
      },
      "quotes": [
        "外に出るには最高の日だなあ。",
        "ここは誰も急いでないね。",
        "この木の下に座るの、好きなんだよね。"
      ],
      "flow": [
        "こんな天気の日に家の中にこもってるなんてもったいないと思って、公園の木々の下にある空いたベンチに腰を下ろした。",
        "そよ風が頭上の葉っぱをゆらゆら揺らして、芝生の上に日差しと木陰の模様がゆっくり動いてる。",
        "左手では子どもたちが鮮やかな青いボールを追いかけてて、そのそばでのんびりした大きな犬が一歩も動かず寝そべってる。",
        "砂利の小道を自転車がすーっと通り過ぎて、カーブのところで小さくチリンとベルを一回だけ鳴らしていった。",
        "急ぐこともなく足を伸ばして、冷たい飲み物や文庫本を持って歩く人たちをぼんやり眺めてる。",
        "こうやって外の空気を吸って五分いるだけで、頭の中がすっきりリセットされるんだよね。"
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "雨",
        "old_books": "古本",
        "shelves": "本棚",
        "to_browse": "見て回る",
        "a_novel": "小説",
        "yellow": "黄色",
        "a_page": "ページ",
        "the_middle": "真ん中",
        "a_cat": "猫",
        "sleeping": "眠ってる",
        "quiet": "静か",
        "the_roof": "屋根",
        "the_door": "ドア",
        "dust": "ほこり"
      },
      "quotes": [
        "古い紙のいい匂いがするなあ。",
        "こういう雨の午後、すごく好き。",
        "ちょっとだけ見て回ろうかな。"
      ],
      "flow": [
        "屋根にぽつぽつ雨が当たり始めたタイミングで、近所の小さな古本屋さんにすべり込んだ。",
        "細長い店内は床から天井まで古本がぎっしり詰まっていて、歩くたびに木の本棚がぎしっと鳴る。",
        "目当てを決めずにぶらぶら見て回って、色あせた背表紙を指でなぞりながらピンとくる一冊を探すのが大好きなんだ。",
        "くたびれた黄色い表紙の薄い小説を手に取って、真ん中あたりのページを適当にぱらっと開いてみる。",
        "奥の隅っこではお店の大きな猫が、積み上がった雑誌の上で丸くなってぐっすり眠ってる。",
        "店内があまりに静かだから、表のガラスに当たる雨粒の音までひとつひとつ聞こえてくるんだよね。"
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "電車",
        "a_seat": "席",
        "the_window": "窓",
        "the_doors": "ドア",
        "the_station": "駅",
        "to_sway": "揺れる",
        "outside": "そと",
        "a_backpack": "リュック",
        "their_phone": "スマホ",
        "two_stops": "二駅",
        "the_sky": "そら",
        "rooftops": "屋上",
        "my_stop": "降りる駅",
        "a_bridge": "橋"
      },
      "quotes": [
        "あと二駅か。",
        "街が流れていくのを眺めるの、好きなんだよね。",
        "もうすぐ着くね。"
      ],
      "flow": [
        "街を横断する電車に乗ったら、運よく窓際の空いた席にすっと座れた。",
        "やわらかいチャイムと一緒にドアが閉まって駅を滑り出すと、カーブに合わせて車両全体がゆらっと揺れる。",
        "窓の外では見慣れた街並みが流れていって、小さなベランダや角のお店、カラフルな洗濯物が見えてくる。",
        "通路の向かいではリュックに寄りかかってうとうとしてる人がいて、その隣ではスマホのメッセージを見てにやっと笑ってる人もいる。",
        "広い橋を渡るころには屋上の向こうに空がぱっと開けて、気づけばあと二駅。",
        "イヤホンをしまってドアの近くまで立ち上がり、降りる駅に着くのを待ってる。"
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "そら",
        "orange": "オレンジ色",
        "streetlights": "街灯",
        "the_air": "空気",
        "cool": "涼しい",
        "twilight": "夕暮れ",
        "sidewalk_tables": "外のテーブル",
        "glasses": "グラス",
        "laughing": "笑ってる",
        "a_balcony": "ベランダ",
        "my_pockets": "ポケット",
        "garlic": "にんにく",
        "my_building": "うちのマンション",
        "to_flicker": "灯る"
      },
      "quotes": [
        "一日の中でこの時間が一番好きかも。",
        "やっと空気が涼しくなってきたね。",
        "もうすぐ家に着くよ。"
      ],
      "flow": [
        "空が深いオレンジ色に染まり始めたタイミングで、あえて遠回りしながらのんびり歩いて帰ってる。",
        "大通りの街灯がぽつぽつと灯り始めて、夕方の空気がやっと心地よく涼しくなってきた。",
        "もう外のテーブルに人が集まり始めていて、グラスがカチンと鳴る音や、二階のベランダからの笑い声が聞こえてくる。",
        "両手をポケットに突っ込んで、お気に入りの静かな裏道へ曲がる。",
        "開けっぱなしのキッチンの窓から、にんにくと玉ねぎを炒める香ばしい匂いが流れてきて、一気にお腹が空いてきた。",
        "うちのマンションまであと二ブロック、正直この街の夕暮れって何度見ても飽きないんだよね。"
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "音楽",
        "garlic": "にんにく",
        "onion": "玉ねぎ",
        "olive_oil": "オリーブオイル",
        "the_pan": "フライパン",
        "to_simmer": "ことこと煮込む",
        "the_heat": "コンロの火",
        "salt": "塩",
        "a_spoon": "スプーン",
        "i_taste": "味見する",
        "lemon": "レモン",
        "a_bowl": "深皿",
        "warm_food": "温かいごはん",
        "a_pinch": "ひとつまみ"
      },
      "quotes": [
        "もうすでにすごくいい匂い。",
        "あと塩をほんのちょっとだけ足そう。",
        "よし、夜ごはんできた。"
      ],
      "flow": [
        "キッチンで控えめに音楽を流しながら、木のまな板で玉ねぎとにんにくをトントン刻み始めた。",
        "フライパンでオリーブオイルがきらっと温まって、にんにくを入れた瞬間、部屋中が一気におうちごはんのいい香りになる。",
        "洗い物を少し片づけながら、火を弱めてゆっくりことこと煮込む。",
        "木のスプーンですくってそっと味見してみると、塩をひとつまみとレモンをきゅっと絞れば完璧な感じ。",
        "デリバリーのメニューを三十分も眺めて迷うより、家で簡単なものをさっと作る方がやっぱりずっと気持ちいいよね。",
        "棚から大きめの深皿を取り出して、温かいごはんをたっぷりよそってテーブルへ運ぶ。"
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "テーブル",
        "a_friend": "友達",
        "late": "遅れてる",
        "a_drink": "飲み物",
        "olives": "オリーブ",
        "to_toast": "乾杯する",
        "next_table": "隣のテーブル",
        "a_movie": "映画",
        "the_waiter": "店員さん",
        "a_tray": "トレイ",
        "my_phone": "私のスマホ",
        "five_minutes": "あと五分",
        "the_chairs": "椅子",
        "to_gesticulate": "身振り手振り"
      },
      "quotes": [
        "もうすぐ着く、あと五分。",
        "いつものお願いします。",
        "やっとゆっくり話せるね。"
      ],
      "flow": [
        "例のごとく十分くらい遅れてくる友達を待ちながら、角の歩道にある小さな丸テーブルを確保した。",
        "通りを眺めながらつまめるように、冷たい飲み物とオリーブの小皿はもう先に頼んである。",
        "隣のテーブルでは二人組が、昨夜観た映画について身振り手振りを交えて熱く語り合ってる。",
        "店員さんが片手にいっぱいのトレイを載せたまま、一滴もこぼさず椅子の間をすいすいすり抜けていく。",
        "ちょうどそのとき、テーブルの上のスマホが光って、お約束の「もうすぐ着く、あと五分」のメッセージ。",
        "正直、ここは人間観察してるだけでも楽しいから、待ってる時間も全然苦にならないんだよね。"
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "ベランダ",
        "a_breeze": "そよ風",
        "the_moon": "つき",
        "clouds": "雲",
        "to_linger": "もう少しゆっくりする",
        "across_street": "向かい側",
        "a_window": "窓",
        "warm_light": "暖かい明かり",
        "far_away": "遠く",
        "the_plants": "植物",
        "the_dark": "暗闇",
        "quiet": "静か",
        "stars": "星",
        "silence": "静けさ"
      },
      "quotes": [
        "夜の空気がすごく気持ちいいなあ。",
        "通り、こんなに静かになったんだね。",
        "あと一分だけここにいよう。"
      ],
      "flow": [
        "街のざわめきがようやく低い夜の音に落ち着いてきたので、ふらっとベランダに出てみた。",
        "手すりの上をやわらかいそよ風がすり抜けて、薄い雲の合間から月がちらっと顔を出してる。",
        "道の向かい側ではキッチンの窓がひとつだけ暖かい明かりを灯していて、誰かが遅めの夜ごはんを作ってるみたい。",
        "ずっと遠くの大通りから、バイクの音がひとつだけ暗闇の向こうへすーっと消えていくのが聞こえる。",
        "縁に並べた小さな鉢植えの植物がかすかに揺れて、夜の静けさまでじんわり感じられるくらい静か。",
        "こういう瞬間って、部屋に戻る前にもう五分だけここでゆっくりしたくなるんだよね。"
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "お茶",
        "a_mug": "大きなマグカップ",
        "my_hands": "両手",
        "warmth": "温もり",
        "to_unwind": "くつろぐ",
        "the_couch": "ソファ",
        "my_shoes": "私の靴",
        "the_lamp": "ランプ",
        "soft": "柔らかい",
        "a_blanket": "ブランケット",
        "tomorrow": "明日",
        "slowly": "ゆっくり",
        "tired": "疲れた",
        "to_steep": "蒸らす"
      },
      "quotes": [
        "はあ、ほっとする味だなあ。",
        "明日のことは明日でいいや。",
        "やっとゆっくりくつろげる。"
      ],
      "flow": [
        "静かなキッチンで今日最後のお湯を沸かして、お気に入りの大きなマグカップにハーブティーを淹れてる。",
        "二、三分じっくり蒸らしてから、温もりを感じたくて両手で陶器のカップを包み込む。",
        "そのままソファまで運んで靴を脱ぎ捨てて、天井の電気を消して柔らかいランプだけ残した。",
        "膝にブランケットをかけてゆっくりひと口飲むと、一日の緊張がすーっとほどけていく気がする。",
        "まぶたも少し重くなってきたけど、ちゃんと一日を過ごしたあとの心地いい疲れなんだよね。",
        "明日のやることリストなんて、朝の光が差してから考えれば十分。"
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "海辺",
        "the_sea": "海",
        "the_water": "水",
        "warm_sand": "温かい砂",
        "the_waves": "波",
        "the_tide": "満ち潮",
        "the_rocks": "岩",
        "a_boat": "船",
        "white": "白色",
        "far_out": "ずっと遠く",
        "barefoot": "裸足",
        "salt_air": "潮風",
        "a_weekend": "週末",
        "the_horizon": "水平線"
      },
      "quotes": [
        "ほんとに週末、海に行きたいなあ。",
        "波の音、ずっと聞いていたい。",
        "明日はアラームなしで寝たいな。"
      ],
      "flow": [
        "壁に貼った色あせた海辺のポストカードが目に入って、一気に海へ逃げ出したい妄想が始まっちゃった。",
        "海が見えるより先に、ふわっと潮風の匂いが届くあの瞬間って最高だよね。",
        "温かい砂の上を裸足で歩きながら、小さな波が寄せて満ち潮が岩のそばまで近づいてくるのを眺めるの。",
        "ずっと遠くの水平線のあたりを、真っ白な小さな船が一隻だけ急ぐこともなくぷかぷか浮かんでる。",
        "メールも朝のアラームも全部忘れて、週末に冷たい海水に足をつけるだけでいいんだよね。",
        "正直、今日の用事が片づいたら本当に海行きの電車の切符を調べちゃおうかな。"
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "コンビニ",
        "sparkling_water": "炭酸水",
        "something_sweet": "甘いもの",
        "a_bell": "ベル",
        "cold_bottles": "冷えたボトル",
        "a_craving": "口寂しさ",
        "chocolate": "チョコレート",
        "dark": "ビター",
        "the_cashier": "レジの人",
        "my_card": "私のカード",
        "a_receipt": "レシート",
        "night_air": "涼しい空気",
        "the_counter": "レジ",
        "to_hum": "低くうなる"
      },
      "quotes": [
        "この二つだけでお願いします。",
        "レシートは大丈夫です、ありがとうございます。",
        "お疲れさまです、おやすみなさい。"
      ],
      "flow": [
        "急にちょっとした口寂しさが襲ってきたので、通りの先にある明るいコンビニにふらっと立ち寄った。",
        "入り口の上で小さなベルがチリンと鳴って、奥の壁に並ぶ大きな冷蔵庫が低くうなってる。",
        "冷えたボトルがずらっと並ぶ棚から炭酸水を手に取って、そのままお菓子コーナーをうろうろする。",
        "水だけ買うつもりだったのに、なぜか気づいたらビターチョコレートまで手に握ってるんだよね。",
        "レジでちょっと眠そうな店員さんが優しく笑ってくれて、カードをピッとかざしてレシートはお断りした。",
        "冷たい炭酸水とチョコを持って夜の涼しい空気に出ると、なんだか小さな勝利を手に入れた気分になる。"
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "自分の机",
        "the_screen": "画面",
        "a_notebook": "ノート",
        "a_pen": "ペン",
        "my_chair": "自分の椅子",
        "to_stretch": "伸びをする",
        "a_glass": "コップ一杯の水",
        "the_clock": "時計",
        "a_message": "メッセージ",
        "a_bird": "小鳥",
        "outside": "そと",
        "a_break": "一休み",
        "my_jacket": "私の上着",
        "to_procrastinate": "先延ばしにする"
      },
      "quotes": [
        "ちょっと一休みしないと。",
        "さすがに画面見すぎたなあ。",
        "外の空気を吸いに行こう。"
      ],
      "flow": [
        "自分の机に向かって画面いっぱいのタブを眺めながら、そろそろ受信箱を片づけるふりをしてるところ。",
        "キーボードの横には開きっぱなしのノートと青いペン、それに半分だけ残ったコップ一杯の水が置いてある。",
        "椅子を引いて肩をぐーっと伸ばしながら時計を見上げたら、いつの間にか二時間も消えてた。",
        "スマホに短いメッセージが届いて、ちょうどその瞬間、窓の外の縁に小さな鳥がちょこんと舞い降りた。",
        "正直、ずっと画面とにらめっこしてると頭がぼーっとしてくるから、ここで一休みするのは完全な正当防衛だよね。",
        "椅子の背もたれから上着をひょいと取って、十分だけ外に出てこよう。"
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "急な雨",
        "an_umbrella": "傘",
        "puddles": "水たまり",
        "wet_street": "濡れた道",
        "to_pour": "ざあざあ降る",
        "a_stranger": "知らない人",
        "a_smile": "笑顔",
        "red_coat": "赤いコート",
        "cars": "車",
        "footprints": "濡れた靴",
        "clouds": "雨雲",
        "clearing_up": "晴れてきた",
        "fresh_air": "新鮮な空気",
        "a_reflection": "映り込み"
      },
      "quotes": [
        "よりによって傘を忘れるなんて。",
        "五分もすればやみそうだね。",
        "濡れた道がきらきらしてきれいだなあ。"
      ],
      "flow": [
        "傘も持たずに歩いていたら急な雨に降られて、あわててお店の屋根の下に避難してるところ。",
        "今は本当にざあざあ降っていて、濡れた道が水たまりと車のライトの映り込みで鏡みたいに光ってる。",
        "隣にいた知らない人が袖の水滴を払って、天気あるあるだねって感じで小さく笑顔を交わした。",
        "赤いコートを着た人が、縁石の水たまりで靴を濡らすまいと横断歩道を全力ダッシュで渡っていく。",
        "見上げると、厚い雨雲の端っこがもう少しずつ割れ始めていて、あっという間に晴れてきそう。",
        "正直、街の通り雨が上がった直後の新鮮な空気って、たまらなくいい匂いがするんだよね。"
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "洗いたての服",
        "a_shirt": "シャツ",
        "warm": "温かい",
        "socks": "靴下",
        "to_fold": "たたむ",
        "a_sweater": "セーター",
        "gray": "グレー",
        "the_bed": "ベッド",
        "a_song": "曲",
        "the_radio": "スピーカー",
        "the_closet": "クローゼット",
        "one_missing": "いつも片方ない",
        "tidy": "すっきり",
        "wrinkled": "しわくちゃ"
      },
      "quotes": [
        "あれ、もう片方の靴下どこいった？",
        "全部洗いたてのいい匂いだね。",
        "うん、片づくとやっぱり気持ちいいなあ。"
      ],
      "flow": [
        "やっと温かい洗いたての服の山をベッドにどさっと出して、今すぐたたむぞと心に決めた。",
        "部屋の向こうの小さなスピーカーからいい曲が流れてくる中、やわらかいグレーのセーターをぱんぱん振って伸ばす。",
        "シャツを一枚ずつきれいに重ねて、しわくちゃの襟元を軽く整えたら、最初の山をクローゼットへ運ぶ。",
        "そしてやって来るのが靴下仕分けの永遠のミステリーで、なぜかカゴの底にはいつも片方だけ迷子が残ってるんだよね。",
        "それでもたった十分で全部すっきり片づくと、部屋全体まで深呼吸しやすくなったみたいに感じる。",
        "よし、カゴが空っぽになったから、堂々と休憩タイムに突入していいね。"
      ]
    }
  },
  "ko-KR": {
    "cafe-window": {
      "w": {
        "my_cup": "내 컵",
        "my_fav_cup": "아끼는 컵",
        "another_cup": "한 잔 더",
        "what_do_i_do": "어떻게 하지",
        "another_please": "한 잔 더 주세요",
        "to_nod": "고개를 끄덕이다",
        "she_turns": "그녀가 돌아서요",
        "on_the_table": "테이블 위",
        "i_wait": "기다려요",
        "a_book": "책",
        "green": "초록색",
        "a_computer": "컴퓨터",
        "the_window": "창문",
        "a_dog": "강아지",
        "steam": "수증기"
      },
      "quotes": [
        "한 잔 더 주세요.",
        "오늘 여기 참 조용하고 좋네요.",
        "조금만 더 있다가 가야겠어요."
      ],
      "flow": [
        "동네 작은 카페 창가 자리에 앉아 있는데, 아끼는 컵이 벌써 다 비었네요.",
        "바리스타와 눈이 마주치자 가볍게 고개를 끄덕이고는 에스프레소 머신 쪽으로 돌아서요.",
        "기다리는 동안 나무 테이블 위에 컵을 내려놓고, 그냥 가게 안을 천천히 둘러보고 있어요.",
        "화분 옆에서는 초록색 표지의 두꺼운 책에 푹 빠진 사람이 있고, 그 옆에는 노트북을 두드리는 사람도 보여요.",
        "유리창 밖으로는 작은 강아지가 총총 지나가고, 카운터 뒤에서는 따뜻한 김이 모락모락 올라와요.",
        "솔직히 이런 아침에는 내가 뭘 그렇게 서두르고 있었는지도 다 잊게 되네요."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "주방",
        "the_light": "빛",
        "hot_water": "뜨거운 물",
        "to_boil": "끓이다",
        "the_fridge": "냉장고",
        "empty": "텅 비었어요",
        "cold_water": "찬물",
        "a_lemon": "레몬",
        "a_spoon": "숟가락",
        "the_window": "창문",
        "the_street": "거리",
        "my_keys": "내 열쇠",
        "the_door": "문",
        "sleepy": "졸려요",
        "to_yawn": "하품하다"
      },
      "quotes": [
        "일단 커피부터 마셔야겠어요.",
        "여기 아무것도 없네요.",
        "슬슬 밖으로 나가야겠어요."
      ],
      "flow": [
        "맨발로 주방에 서 있는데, 드디어 아침 햇살이 조리대 위로 스르르 들어오기 시작해요.",
        "커피 내릴 뜨거운 물을 올려놓고, 혹시 밤사이 뭐라도 생겼을까 싶어서 냉장고를 열어 봤어요.",
        "역시나 어림도 없고, 찬물 한 병이랑 반 남은 레몬 말고는 완전히 텅 비어 있네요.",
        "작은 숟가락으로 머그컵을 천천히 저으면서, 열어 둔 창가에 기대 아래 거리가 깨어나는 소리를 들어요.",
        "복도에서는 옆집 문이 딸깍 닫히는 소리가 나고, 길 아래로 배달 트럭이 털털거리며 지나가네요.",
        "좋아요, 아직 조금 졸리긴 하지만 열쇠 챙겨서 밖에 나가 제대로 아침 먹는 게 훨씬 낫겠어요."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "갓 구운 빵",
        "the_smell": "냄새",
        "the_sidewalk": "인도",
        "a_line": "줄",
        "behind_glass": "유리 너머",
        "warm": "따뜻해요",
        "sweet": "달콤해요",
        "to_whisper": "속삭이다",
        "my_turn": "내 차례",
        "two_of_these": "이거 두 개 주세요",
        "a_paper_bag": "종이봉투",
        "a_piece": "한 조각",
        "crunchy": "바삭바삭하다",
        "the_corner": "모퉁이"
      },
      "quotes": [
        "이거 두 개 주세요.",
        "저거 아직 따뜻해요?",
        "냄새가 진짜 끝내주네요."
      ],
      "flow": [
        "인도로 한 걸음 나오자마자, 모퉁이 빵집에서 풍기는 갓 구운 빵 냄새가 반 블록 밖까지 확 밀려와요.",
        "문 밖으로 벌써 짧은 줄이 늘어서 있고, 다들 유리 너머에 뭐가 나왔나 보려고 고개를 빼꼼 내밀고 있어요.",
        "내 앞의 어르신 한 분이 제빵사랑 나지막이 이야기를 나누더니, 방금 노릇하고 따뜻하게 나온 쟁반을 가리키네요.",
        "드디어 내 차례가 되어 달콤한 페스트리 두 개를 부탁하니까, 갈색 종이봉투에 쏙 담아 건네줘요.",
        "손바닥에 닿는 봉투가 아직 따끈해서, 솔직히 길 모퉁이에 닿기도 전에 바삭한 끝부분을 한 조각 뜯어 먹어 버렸어요.",
        "따뜻한 빵을 손에 들고 걸어오는 길은 진짜 이 동네에 살면서 누리는 소소한 행복 중 하나예요."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "가방",
        "tomatoes": "토마토",
        "red": "빨간색",
        "ripe": "잘 익은",
        "peaches": "복숭아",
        "a_taste": "맛보기",
        "fresh": "신선해요",
        "bread": "빵",
        "too_much": "너무 많아요",
        "i_pay": "계산해요",
        "heavy": "무거워요",
        "the_vendor": "가게 사장님",
        "a_bunch": "한 단",
        "to_weigh": "무게를 재다"
      },
      "quotes": [
        "이거 일 킬로에 얼마예요?",
        "이거 진짜 잘 익어 보이네요.",
        "이게 다예요, 감사합니다."
      ],
      "flow": [
        "잘 익은 빨간 토마토 몇 개만 살 거라고 다짐하면서 천 가방 하나 들고 동네 시장에 들어왔어요.",
        "역시나 가게 사장님이 상자 뒤에서 복숭아 한 조각을 맛보기로 쓱 건네시는데, 말도 안 되게 달콤하네요.",
        "정신 차려 보니 신선한 허브에 푸른 채소 한 단, 살 생각도 없던 구수한 빵 한 덩이까지 담고 있어요.",
        "사장님이 내 뒤에 서 있는 손님이랑 농담을 주고받으며 오래된 저울에 하나씩 무게를 재 주세요.",
        "나무 계산대에서 계산하고 가방을 어깨에 메는 순간, 아 또 너무 많이 샀구나 싶더라고요.",
        "가방이 묵직해서 팔 운동 제대로 되겠는데, 이 정도면 오늘 저녁은 무조건 집에서 맛있게 해 먹어야겠어요."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "벤치",
        "the_trees": "나무들",
        "the_wind": "바람",
        "the_grass": "잔디",
        "to_rustle": "바스락거리다",
        "the_sun": "햇볕",
        "a_ball": "공",
        "blue": "파란색",
        "a_dog": "강아지",
        "a_bicycle": "자전거",
        "the_path": "산책로",
        "cold_drink": "시원한 음료",
        "no_rush": "여유롭게",
        "a_shadow": "그늘"
      },
      "quotes": [
        "밖에 나오기 딱 좋은 날이네요.",
        "여긴 아무도 서두르는 사람이 없어요.",
        "이 나무 아래 앉아 있는 게 참 좋아요."
      ],
      "flow": [
        "오늘 같은 날 실내에만 있기엔 너무 아까워서 공원 나무들 아래 비어 있는 나무 벤치에 털썩 앉았어요.",
        "살랑거리는 바람이 머리 위 나뭇잎을 흔들 때마다 잔디 위로 햇볕과 그늘이 자잘하게 일렁여요.",
        "왼쪽에서는 아이 둘이 선명한 파란색 공을 쫓아 뛰어다니고, 그 옆의 덩치 크고 게으른 강아지는 꼼짝도 안 하네요.",
        "누군가 자갈 산책로를 따라 자전거를 타고 미끄러지듯 지나가며, 커브에서 작은 벨을 따릉 한 번 울리고 가요.",
        "아무 조급함 없이 다리를 쭉 뻗고, 시원한 음료나 문고본을 들고 지나가는 사람들을 느긋하게 구경해요.",
        "이렇게 탁 트인 바깥 공기 속에서 딱 오 분만 있어도 머릿속이 말끔하게 정리되는 기분이에요."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "비",
        "old_books": "헌책",
        "shelves": "책장",
        "to_browse": "둘러보다",
        "a_novel": "소설책",
        "yellow": "노란색",
        "a_page": "페이지",
        "the_middle": "중간",
        "a_cat": "고양이",
        "sleeping": "자고 있어요",
        "quiet": "조용한",
        "the_roof": "지붕",
        "the_door": "문",
        "dust": "먼지"
      },
      "quotes": [
        "오래된 종이 냄새가 참 좋네요.",
        "이런 비 오는 오후가 너무 좋아요.",
        "잠깐만 둘러보고 갈게요."
      ],
      "flow": [
        "지붕 위로 가랑비가 톡톡 떨어지기 시작할 때쯤, 동네의 작은 헌책방 안으로 쏙 들어왔어요.",
        "좁다란 가게 안은 바닥부터 천장까지 헌책과 삐걱거리는 나무 책장으로 가득 차 있네요.",
        "딱히 정해 둔 목록 없이 마음 가는 대로 둘러보면서, 색 바랜 책등을 손끝으로 훑는 시간이 참 좋아요.",
        "낡은 노란색 표지의 얇은 소설책을 한 권 뽑아 들고, 중간쯤 되는 아무 페이지나 펼쳐 봤어요.",
        "안쪽 구석에서는 가게의 커다란 고양이가 쌓인 잡지 더미 위에서 동그랗게 몸을 말고 곤히 자고 있어요.",
        "안이 워낙 조용해서 앞 유리창에 부딪히는 빗방울 소리가 하나하나 다 들릴 정도예요."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "지하철",
        "a_seat": "자리",
        "the_window": "창문",
        "the_doors": "문",
        "the_station": "역",
        "to_sway": "흔들리다",
        "outside": "바깥",
        "a_backpack": "백팩",
        "their_phone": "휴대폰",
        "two_stops": "두 정거장",
        "the_sky": "하늘",
        "rooftops": "지붕들",
        "my_stop": "내릴 역",
        "a_bridge": "다리"
      },
      "quotes": [
        "두 정거장 남았네요.",
        "도시 풍경이 스쳐 가는 걸 보는 게 좋아요.",
        "거의 다 왔어요."
      ],
      "flow": [
        "시내를 가로지르는 지하철을 탔는데, 운 좋게 창가 쪽 빈자리에 딱 앉았어요.",
        "부드러운 안내음과 함께 문이 닫히고 역을 빠져나가자, 곡선 구간에서 열차 전체가 살짝 흔들리네요.",
        "유리창 밖으로 동네 풍경이 스르르 지나가면서, 작은 발코니랑 골목 가게, 알록달록한 빨랫줄이 보여요.",
        "통로 건너편에서는 누군가 백팩에 기댄 채 꾸벅꾸벅 졸고 있고, 그 옆 사람은 휴대폰 문자를 보며 슬쩍 미소 짓고 있네요.",
        "넓은 다리 위를 미끄러지듯 건너며 지붕들 너머로 하늘이 탁 트이는데, 이제 딱 두 정거장 남았어요.",
        "이어폰을 챙겨 넣고 문 가까이 일어나 서서, 내릴 역이 다가오기를 기다리고 있어요."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "하늘",
        "orange": "주황색",
        "streetlights": "가로등",
        "the_air": "공기",
        "cool": "선선해요",
        "twilight": "해 질 녘",
        "sidewalk_tables": "야외 테이블",
        "glasses": "유리잔",
        "laughing": "웃고 있어요",
        "a_balcony": "베란다",
        "my_pockets": "주머니",
        "garlic": "마늘",
        "my_building": "우리 집 건물",
        "to_flicker": "은은하게 빛나다"
      },
      "quotes": [
        "하루 중에 이 시간이 제일 좋아요.",
        "공기가 드디어 좀 선선해졌네요.",
        "이제 거의 집 앞이에요."
      ],
      "flow": [
        "하늘이 짙은 살구빛 주황색으로 물드는 딱 이 시간에, 일부러 동네를 천천히 돌아 걸어가고 있어요.",
        "대로변 가로등이 하나둘 불을 밝히기 시작하고, 저녁 공기도 드디어 기분 좋게 선선해졌네요.",
        "사람들이 벌써 야외 테이블로 쏟아져 나와 유리잔 부딪치는 소리가 들리고, 이층 베란다에서 웃음소리도 흘러나와요.",
        "양손을 주머니에 푹 찔러 넣고 내가 제일 좋아하는 조용한 골목길로 접어들었어요.",
        "열린 주방 창문 너머로 마늘이랑 양파 볶는 고소한 냄새가 퍼져 나와서 갑자기 배가 고파지네요.",
        "우리 집 건물까지 이제 두 블록 남았는데, 솔직히 이 도시의 해 질 녘은 언제 봐도 질리지가 않아요."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "음악",
        "garlic": "마늘",
        "onion": "양파",
        "olive_oil": "올리브오일",
        "the_pan": "프라이팬",
        "to_simmer": "뭉근하게 끓이다",
        "the_heat": "불",
        "salt": "소금",
        "a_spoon": "숟가락",
        "i_taste": "맛을 봐요",
        "lemon": "레몬",
        "a_bowl": "그릇",
        "warm_food": "따뜻한 음식",
        "a_pinch": "한 꼬집"
      },
      "quotes": [
        "벌써부터 냄새가 너무 좋네요.",
        "소금만 아주 조금 더 넣으면 되겠어요.",
        "자, 저녁 다 됐어요."
      ],
      "flow": [
        "주방에 잔잔한 음악을 틀어 두고 나무 도마 위에서 양파랑 마늘을 썰기 시작했어요.",
        "프라이팬에 올리브오일이 반짝이며 달궈지고, 마늘이 불에 닿는 순간 집 안 전체가 포근한 집밥 냄새로 가득 차요.",
        "설거지 몇 개를 헹구는 동안 재료가 천천히 어우러지게 불을 약하게 줄여 뭉근하게 끓여요.",
        "나무 숟가락으로 떠서 조심스레 맛을 보니까, 소금 한 꼬집이랑 레몬즙만 살짝 더하면 딱 맞겠네요.",
        "배달 앱 메뉴를 삼십 분씩 고민하는 것보다, 집에서 간단하게 뭐라도 해 먹는 게 늘 훨씬 뿌듯해요.",
        "선반에서 커다란 그릇을 꺼내 따뜻한 음식을 듬뿍 담아서 식탁으로 옮겼어요."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "테이블",
        "a_friend": "친구",
        "late": "늦었어요",
        "a_drink": "음료",
        "olives": "올리브",
        "to_toast": "건배하다",
        "next_table": "옆 테이블",
        "a_movie": "영화",
        "the_waiter": "직원",
        "a_tray": "쟁반",
        "my_phone": "내 휴대폰",
        "five_minutes": "오 분",
        "the_chairs": "의자들",
        "to_gesticulate": "손짓하다"
      },
      "quotes": [
        "거의 다 왔어, 오 분만.",
        "늘 마시던 걸로 주세요.",
        "오랜만에 보니까 진짜 좋다."
      ],
      "flow": [
        "예상대로 십 분쯤 늦는 친구를 기다리면서, 모퉁이 길가의 자그마한 둥근 테이블에 자리를 잡았어요.",
        "골목 구경하면서 하나씩 집어 먹으려고 시원한 음료랑 작은 올리브 한 접시를 미리 시켜 뒀죠.",
        "옆 테이블에서는 두 사람이 어젯밤에 본 영화 이야기를 두고 아주 열정적으로 토론하고 있어요.",
        "직원이 한 손바닥에 가득 찬 쟁반을 얹고도 한 방울 안 흘리면서 의자 사이를 능숙하게 누비고 다녀요.",
        "그때 테이블 위 휴대폰 화면이 켜지면서 익숙한 문자가 뜨네요. 거의 다 왔어, 오 분만.",
        "솔직히 여긴 지나가는 사람들 구경하는 재미가 쏠쏠해서 기다리는 시간도 전혀 지루하지 않아요."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "베란다",
        "a_breeze": "산들바람",
        "the_moon": "달",
        "clouds": "구름",
        "to_linger": "조금 더 머무르다",
        "across_street": "길 건너편",
        "a_window": "창문",
        "warm_light": "따뜻한 불빛",
        "far_away": "저 멀리",
        "the_plants": "식물들",
        "the_dark": "어둠",
        "quiet": "조용해요",
        "stars": "별",
        "silence": "고요함"
      },
      "quotes": [
        "밤공기가 진짜 상쾌하네요.",
        "동네가 이렇게 조용해졌어요.",
        "딱 일 분만 더 있다가 들어갈래요."
      ],
      "flow": [
        "도시 소음이 드디어 나지막한 밤의 울림으로 가라앉아서, 잠깐 베란다로 나와 봤어요.",
        "부드러운 산들바람이 난간을 스쳐 지나가고, 얇은 구름 사이로 달이 살짝 고개를 내밀고 있네요.",
        "길 건너편에서는 주방 창문 하나가 따뜻한 불빛으로 환한 걸 보니, 누가 늦은 저녁을 만들고 있나 봐요.",
        "저 멀리 큰길 너머로 스쿠터 한 대 소리가 어둠 속으로 스르르 멀어져 가는 게 들려요.",
        "난간에 놓인 작은 화분 속 식물들이 살랑살랑 흔들리고, 밤의 고요함이 느껴질 만큼 정말 조용해요.",
        "이런 순간에는 안으로 들어가기 전에 오 분만 더 여기서 머무르고 싶어지네요."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "차",
        "a_mug": "큰 머그컵",
        "my_hands": "내 손",
        "warmth": "온기",
        "to_unwind": "긴장을 풀다",
        "the_couch": "소파",
        "my_shoes": "내 신발",
        "the_lamp": "스탠드",
        "soft": "부드러워요",
        "a_blanket": "담요",
        "tomorrow": "내일",
        "slowly": "천천히",
        "tired": "피곤해요",
        "to_steep": "우리다"
      },
      "quotes": [
        "마시니까 마음이 차분해지네요.",
        "내일 일은 내일 생각하자.",
        "드디어 푹 쉴 시간이에요."
      ],
      "flow": [
        "조용한 주방에서 오늘 마지막으로 물을 데우고, 제일 좋아하는 큰 머그컵에 허브차를 담갔어요.",
        "몇 분쯤 차분히 우러나게 둔 다음, 도자기 컵의 온기를 느끼려고 두 손으로 감싸 쥐었죠.",
        "소파로 가져가서 신발을 벗어 던지고, 천장 불은 끄고 은은한 스탠드 하나만 켜 뒀어요.",
        "무릎에 담요를 덮고 천천히 한 모금씩 마시다 보니, 하루 종일 쌓였던 긴장이 스르르 풀려요.",
        "이제 눈도 슬슬 피곤해지는데, 하루를 알차게 잘 보낸 뒤에 찾아오는 기분 좋은 피곤함이에요.",
        "내일 할 일 목록에 뭐가 적혀 있든, 아침 햇살이 뜰 때까지는 잠시 미뤄 둬도 괜찮아요."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "바닷가",
        "the_sea": "바다",
        "the_water": "물",
        "warm_sand": "따뜻한 모래",
        "the_waves": "파도",
        "the_tide": "밀물",
        "the_rocks": "바위",
        "a_boat": "배",
        "white": "하얀색",
        "far_out": "저 멀리",
        "barefoot": "맨발",
        "salt_air": "짭조름한 바닷바람",
        "a_weekend": "주말",
        "the_horizon": "수평선"
      },
      "quotes": [
        "주말에 진짜 바다 보러 가고 싶어요.",
        "저 파도 소리 좀 들어 봐요.",
        "내일은 알람 없이 푹 자고 싶네요."
      ],
      "flow": [
        "벽에 붙여 둔 색 바랜 바닷가 엽서가 눈에 들어오자마자, 당장 바다로 떠나고 싶은 상상에 빠져 버렸어요.",
        "바다가 눈에 보이기 전부터 짭조름한 바닷바람 냄새가 먼저 코끝에 닿는 그 순간 알죠?",
        "따뜻한 모래 위를 맨발로 걸으면서, 잔잔한 파도가 밀려오고 밀물이 바위 쪽으로 차오르는 걸 보는 거예요.",
        "저 멀리 수평선 근처에는 아주 작은 하얀 배 한 척이 세상 여유롭게 떠다니고 있고요.",
        "이메일도 아침 알람도 하나 없는 주말에, 시원한 바닷물에 발만 살짝 담그고 쉬고 싶네요.",
        "솔직히 오늘 일과가 끝나면 진짜로 교외로 나가는 기차표부터 찾아볼지도 모르겠어요."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "편의점",
        "sparkling_water": "탄산수",
        "something_sweet": "달콤한 것",
        "a_bell": "종",
        "cold_bottles": "차가운 병들",
        "a_craving": "먹고 싶은 충동",
        "chocolate": "초콜릿",
        "dark": "진한",
        "the_cashier": "계산대 직원",
        "my_card": "내 카드",
        "a_receipt": "영수증",
        "night_air": "선선한 공기",
        "the_counter": "계산대",
        "to_hum": "웅웅거리다"
      },
      "quotes": [
        "이 두 개만 계산할게요.",
        "영수증은 괜찮아요, 감사합니다.",
        "좋은 밤 보내세요."
      ],
      "flow": [
        "갑자기 뭐가 먹고 싶은 충동이 불쑥 찾아와서, 골목 아래 환하게 불 켜진 작은 편의점에 들렀어요.",
        "문 위로 작은 종이 짤랑 울리고, 뒤쪽 벽에 늘어선 커다란 냉장고가 나지막이 웅웅거려요.",
        "차가운 병들이 줄지어 있는 칸에서 탄산수를 하나 꺼내 들고는 자연스럽게 과자 코너로 걸어가게 되네요.",
        "분명 물만 사러 들어왔는데, 어느새 진한 다크 초콜릿 한 개가 내 손에 같이 들려 있어요.",
        "계산대에서 조금 피곤하지만 다정한 직원이 미소 지어 주고, 카드를 톡 대고 영수증은 괜찮다고 손짓했어요.",
        "시원한 탄산수랑 초콜릿을 챙겨 선선한 밤공기 속으로 걸어 나오니 왠지 작은 승리를 거둔 기분이에요."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "내 책상",
        "the_screen": "화면",
        "a_notebook": "노트",
        "a_pen": "펜",
        "my_chair": "내 의자",
        "to_stretch": "기지개를 켜다",
        "a_glass": "물 한 잔",
        "the_clock": "시계",
        "a_message": "메시지",
        "a_bird": "새",
        "outside": "바깥",
        "a_break": "잠깐의 휴식",
        "my_jacket": "내 겉옷",
        "to_procrastinate": "미루다"
      },
      "quotes": [
        "잠깐 좀 쉬어야겠어요.",
        "이걸 너무 오래 쳐다보고 있었네요.",
        "바깥 공기 좀 쐬고 와야겠어요."
      ],
      "flow": [
        "내 책상에 앉아서 화면에 너무 많이 띄워 둔 탭들을 멍하니 보며, 당장 메일함을 정리하려는 척하고 있어요.",
        "키보드 옆에는 펼쳐 둔 노트랑 파란색 펜, 그리고 반쯤 비어 있는 물 한 잔이 놓여 있네요.",
        "어깨 좀 풀려고 의자를 뒤로 밀고 기지개를 켜면서 시계를 올려다봤는데, 벌써 두 시간이 훌쩍 사라졌어요.",
        "휴대폰에 짧은 메시지가 뜨고, 마침 창문 바깥 난간에 작은 새 한 마리가 사뿐히 내려앉네요.",
        "솔직히 계속 화면만 들여다보면 머리가 멍해지니까, 여기서 잠깐 쉬는 건 완전히 정당한 선택이에요.",
        "의자 등받이에 걸어 둔 겉옷을 챙겨 입고 십 분만 밖에 나갔다 와야겠어요."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "소나기",
        "an_umbrella": "우산",
        "puddles": "물웅덩이",
        "wet_street": "젖은 거리",
        "to_pour": "쏟아지다",
        "a_stranger": "낯선 사람",
        "a_smile": "미소",
        "red_coat": "빨간 코트",
        "cars": "차들",
        "footprints": "젖은 신발",
        "clouds": "먹구름",
        "clearing_up": "개고 있어요",
        "fresh_air": "상쾌한 공기",
        "a_reflection": "비친 모습"
      },
      "quotes": [
        "하필 우산을 두고 나왔네요.",
        "오 분만 지나면 그칠 거예요.",
        "길바닥이 반짝거리는 게 참 예쁘네요."
      ],
      "flow": [
        "우산도 없이 걷다가 갑자기 쏟아진 소나기에 걸려서, 가게 차양 아래 쏙 들어가 비를 피하고 있어요.",
        "지금 진짜 세차게 쏟아지고 있어서, 젖은 거리가 물웅덩이랑 차 불빛이 비친 거울처럼 반짝여요.",
        "내 옆에 선 낯선 사람이 소매에 묻은 빗물을 털어 내며, 날씨 참 짓궂다는 듯이 소소한 미소를 주고받았어요.",
        "밝은 빨간 코트를 입은 누군가 신발이 젖지 않게 하려고 연석을 훌쩍 뛰어넘으며 횡단보도를 달려가요.",
        "위를 올려다보니 먹구름 가장자리가 벌써 조금씩 갈라지고 있어서, 금방 다시 개고 있는 것 같아요.",
        "솔직히 도시에 잠깐 소나기가 지나간 직후의 상쾌한 공기 냄새는 정말 끝내주네요."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "깨끗한 빨래",
        "a_shirt": "셔츠",
        "warm": "따뜻해요",
        "socks": "양말",
        "to_fold": "개다",
        "a_sweater": "스웨터",
        "gray": "회색",
        "the_bed": "침대",
        "a_song": "노래",
        "the_radio": "스피커",
        "the_closet": "옷장",
        "one_missing": "항상 한 짝이 없어요",
        "tidy": "깔끔해요",
        "wrinkled": "구겨지다"
      },
      "quotes": [
        "어, 나머지 양말 한 짝 어디 갔지?",
        "옷마다 깨끗한 냄새가 너무 좋네요.",
        "좋아, 정리하니까 확실히 기분 좋네요."
      ],
      "flow": [
        "드디어 따끈하고 깨끗한 빨래 더미를 침대 위에 쏟아 놓고, 이번엔 미루지 말고 바로 개겠다고 다짐했어요.",
        "방 건너편 작은 스피커에서 좋은 노래가 흘러나오는 동안, 보드라운 회색 스웨터를 탈탈 털어 펴요.",
        "셔츠를 하나씩 반듯하게 쌓고 구겨진 깃을 손으로 쓱쓱 펴서, 첫 번째 무더기를 옷장으로 옮겼어요.",
        "그다음엔 전 세계 공통 미스터리인 양말 짝 맞추기인데, 희한하게 바구니 바닥에는 항상 한 짝이 없어요.",
        "그래도 십 분만 투자해서 깔끔하게 정리해 두면 방 전체가 한결 숨 쉬기 편해진 느낌이 들더라고요.",
        "자, 빨래 바구니가 텅 비었으니 이제 당당하게 좀 쉬어도 되겠네요."
      ]
    }
  },
  "zh-CN": {
    "cafe-window": {
      "w": {
        "my_cup": "我的杯子",
        "my_fav_cup": "我最喜欢的杯子",
        "another_cup": "再来一杯",
        "what_do_i_do": "怎么办",
        "another_please": "麻烦再来一杯",
        "to_nod": "点头",
        "she_turns": "她转过身",
        "on_the_table": "桌子上",
        "i_wait": "我等着",
        "a_book": "一本书",
        "green": "绿色",
        "a_computer": "电脑",
        "the_window": "窗户",
        "a_dog": "小狗",
        "steam": "蒸汽"
      },
      "quotes": [
        "麻烦再来一杯。",
        "今天店里真安静啊。",
        "我再多坐一会儿吧。"
      ],
      "flow": [
        "我就坐在街角这家小咖啡馆的窗边，最喜欢的杯子不知不觉已经空了。",
        "跟咖啡师对上眼神，她轻轻点了个头，就转身回到意式咖啡机那边去了。",
        "趁着等咖啡的工夫，我把杯子放在木桌上，顺便在店里随便扫了一眼。",
        "绿植旁边有个人正捧着一本绿色封面的厚书看得出神，旁边还有人在敲电脑。",
        "玻璃窗外有只小狗迈着碎步从人行道跑过去，吧台后面正好飘起一阵暖暖的热气。",
        "说实话，遇上这样的早晨，刚才还觉得自己赶时间的事一下子就全忘了。"
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "厨房",
        "the_light": "阳光",
        "hot_water": "热水",
        "to_boil": "烧开",
        "the_fridge": "冰箱",
        "empty": "空空的",
        "cold_water": "冷水",
        "a_lemon": "柠檬",
        "a_spoon": "勺子",
        "the_window": "窗户",
        "the_street": "街道",
        "my_keys": "我的钥匙",
        "the_door": "门",
        "sleepy": "有点困",
        "to_yawn": "打哈欠"
      },
      "quotes": [
        "我得先喝杯咖啡。",
        "这里面什么都没有啊。",
        "该出门透透气了。"
      ],
      "flow": [
        "我光着脚站在厨房里，早晨的阳光终于慢慢滑到了台面上。",
        "烧上一壶冲咖啡的热水，顺手拉开冰箱，幻想着过了一夜里面能凭空变出点吃的。",
        "结果完全没戏，里面几乎空空如也，就剩一瓶冷水和半个孤零零的柠檬。",
        "我拿小勺子慢悠悠地搅着杯子，靠在敞开的窗边听楼下的街道一点点热闹起来。",
        "走廊里传来邻居家关门的咔哒声，楼下街边有辆送货车轰隆隆地开了过去。",
        "行吧，虽然还有点困，但拿上钥匙下楼吃顿正经早饭显然明智多了。"
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "刚出炉的面包",
        "the_smell": "香味",
        "the_sidewalk": "人行道",
        "a_line": "队伍",
        "behind_glass": "玻璃后面",
        "warm": "热乎乎的",
        "sweet": "甜甜的",
        "to_whisper": "轻声说",
        "my_turn": "轮到我了",
        "two_of_these": "这个来两个",
        "a_paper_bag": "纸袋",
        "a_piece": "一小块",
        "crunchy": "酥脆",
        "the_corner": "街角"
      },
      "quotes": [
        "这个来两个，谢谢。",
        "这些还是热乎的吗？",
        "闻起来也太香了吧。"
      ],
      "flow": [
        "脚刚迈上人行道，街角面包店刚出炉的面包香味就隔着半条街飘了过来。",
        "门口已经排起一小截队伍，大家都在伸长脖子看玻璃后面摆着什么新鲜货。",
        "排在我前面的一位阿姨正轻声和面包师聊着天，指着刚出炉、还冒着热气的那一盘金黄面包。",
        "好不容易轮到我了，我要了两个甜甜的酥点，店员利落地帮我装进牛皮纸袋里。",
        "纸袋捂在手心里还是滚烫的，说真的，还没走到街角我就忍不住掰了一小块酥脆的边角塞嘴里。",
        "捧着热乎乎的面包往回走，真的是住在这附近最让人开心的小确幸之一。"
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "袋子",
        "tomatoes": "番茄",
        "red": "红色",
        "ripe": "熟透",
        "peaches": "桃子",
        "a_taste": "尝一口",
        "fresh": "新鲜",
        "bread": "面包",
        "too_much": "太多了",
        "i_pay": "我付钱",
        "heavy": "很重",
        "the_vendor": "摊主",
        "a_bunch": "一把",
        "to_weigh": "称重"
      },
      "quotes": [
        "这个一公斤多少钱？",
        "这些看着熟得真好。",
        "就这些了，谢谢。"
      ],
      "flow": [
        "我拎着个布袋走进家附近的菜市场，心里发誓只买几个熟透的红番茄就走。",
        "结果摊主在筐后面顺手就切了一块桃子递给我尝一口，甜得简直让人没法拒绝。",
        "一转眼的工夫，我又往袋子里添了新鲜香草、一把青菜，还有一条根本不在计划内的脆皮面包。",
        "摊主一边和排在我后面的人开着玩笑，一边把菜挂上老式挂秤帮我称重。",
        "我在木柜台前付完钱，把布袋重新挎回肩上，立刻意识到自己又买太多了。",
        "袋子沉甸甸的，拎着简直像在练臂力，看来今晚非得好好下厨做顿饭不可了。"
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "长椅",
        "the_trees": "大树",
        "the_wind": "微风",
        "the_grass": "草坪",
        "to_rustle": "沙沙作响",
        "the_sun": "阳光",
        "a_ball": "球",
        "blue": "蓝色",
        "a_dog": "狗狗",
        "a_bicycle": "自行车",
        "the_path": "小路",
        "cold_drink": "冰饮料",
        "no_rush": "不紧不慢",
        "a_shadow": "阴凉"
      },
      "quotes": [
        "今天真适合出来晒晒太阳。",
        "在这里大家都不紧不慢的。",
        "我太喜欢坐在这几棵树底下了。"
      ],
      "flow": [
        "今天天气这么好，窝在屋里实在说不过去，我就跑到公园大树下的空长椅上坐了下来。",
        "微风吹得头顶的树叶轻轻晃动，草坪上洒满一块块跟着晃来晃去的阳光和树荫。",
        "左手边有两个小孩正追着一个亮蓝色的球跑，旁边那只大懒狗却纹丝不动地趴着。",
        "有人骑着自行车沿着石子小路滑过去，转弯的时候轻轻按了一下清脆的小车铃。",
        "我不紧不慢地把腿伸直，看着路过的人手里拎着冰饮料和口袋书悠闲地散步。",
        "出来吹五分钟自然风，真的感觉整个脑子都跟着清爽重启了。"
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "雨",
        "old_books": "旧书",
        "shelves": "书架",
        "to_browse": "随便逛逛",
        "a_novel": "小说",
        "yellow": "黄色",
        "a_page": "一页",
        "the_middle": "中间",
        "a_cat": "猫咪",
        "sleeping": "睡觉",
        "quiet": "安静",
        "the_roof": "屋顶",
        "the_door": "门",
        "dust": "灰尘"
      },
      "quotes": [
        "这里满是旧纸的味道，真好闻。",
        "我就喜欢这样下雨的下午。",
        "我先随便逛一会儿。"
      ],
      "flow": [
        "小雨刚滴答滴答敲上屋顶，我就一头钻进了街边这家小小的二手书店。",
        "狭长的屋子里从地板到天花板全塞满了旧书，老木头书架和地板动不动就轻轻吱呀响。",
        "我最喜欢不带目的地随便逛逛，手指滑过褪色的书脊，看哪一本刚好撞进眼里。",
        "我抽出一本黄色旧封面的薄小说，直接往中间随便翻开一页看两眼。",
        "屋子最里面的角落里，店里那只胖猫正蜷在一摞杂志顶上睡得香甜。",
        "这里安静得连每一滴雨点敲在前门玻璃上的声音都听得一清二楚。"
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "地铁",
        "a_seat": "座位",
        "the_window": "车窗",
        "the_doors": "车门",
        "the_station": "车站",
        "to_sway": "摇晃",
        "outside": "外面",
        "a_backpack": "双肩包",
        "their_phone": "手机",
        "two_stops": "两站",
        "the_sky": "天空",
        "rooftops": "屋顶",
        "my_stop": "我要下的站",
        "a_bridge": "大桥"
      },
      "quotes": [
        "还有两站。",
        "我就喜欢看城市从窗外掠过。",
        "快到了。"
      ],
      "flow": [
        "坐上穿城而过的地铁，没想到运气这么好，正好抢到一个靠窗的空座位。",
        "提示音轻轻一响，车门合上滑出车站，转弯的时候整节车厢跟着微微摇晃。",
        "窗外的街景一点点向后退去，小阳台、街角小店还有五颜六色的晾衣绳一一闪过。",
        "过道对面有人正靠在双肩包上打盹，旁边另一位盯着手机里的消息忍不住偷笑。",
        "列车平稳地驶过宽阔的大桥，屋顶上方是一片豁然开朗的天空，算算只剩两站了。",
        "我把耳机收好，起身站到车门边，等着到站下车。"
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "天空",
        "orange": "橘红色",
        "streetlights": "路灯",
        "the_air": "空气",
        "cool": "凉快",
        "twilight": "黄昏",
        "sidewalk_tables": "外面的桌子",
        "glasses": "玻璃杯",
        "laughing": "在笑",
        "a_balcony": "阳台",
        "my_pockets": "口袋",
        "garlic": "大蒜",
        "my_building": "我住的那栋楼",
        "to_flicker": "微微发亮"
      },
      "quotes": [
        "一天里我最喜欢这个点了。",
        "傍晚的风终于凉快下来了。",
        "马上就到家了。"
      ],
      "flow": [
        "天空刚染上一片深深的蜜桃橘红，我就顺着街区慢悠悠地往回走。",
        "大路两旁的路灯一盏接一盏地亮了起来，傍晚的空气终于变得舒舒服服地凉快了。",
        "店外面的桌子已经坐满了不少人，玻璃杯叮当碰撞着，二楼阳台上还传来一阵爽朗的笑声。",
        "我把两只手揣进衣兜，拐进自己最偏爱的那条安静小路。",
        "一扇敞开的厨房窗户里飘出爆香大蒜和洋葱的味道，闻得我瞬间就饿了。",
        "离我住的那栋楼只剩两个街区了，说实话，这座城市的黄昏不管看多少次都不会腻。"
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "音乐",
        "garlic": "大蒜",
        "onion": "洋葱",
        "olive_oil": "橄榄油",
        "the_pan": "平底锅",
        "to_simmer": "小火慢炖",
        "the_heat": "火",
        "salt": "盐",
        "a_spoon": "勺子",
        "i_taste": "我尝尝",
        "lemon": "柠檬",
        "a_bowl": "碗",
        "warm_food": "热乎乎的饭菜",
        "a_pinch": "一小撮"
      },
      "quotes": [
        "闻着就已经很香了。",
        "再加一点点盐就行。",
        "好啦，晚饭搞定。"
      ],
      "flow": [
        "我在厨房里放了点舒缓的轻音乐，拿木砧板切起洋葱和大蒜。",
        "橄榄油在平底锅里泛起油光，大蒜一碰到热油，整个屋子瞬间就有了家的烟火气。",
        "我把火拧小，让锅里的菜小火慢炖着，顺手把水池边几个碗冲干净。",
        "拿木勺舀了一点小心尝了尝，感觉只差一小撮盐，再挤点柠檬汁就刚刚好。",
        "在家简简单单做顿饭，永远比抱着手机刷半小时外卖菜单来得舒坦多了。",
        "我从橱柜里拿下个大碗，盛满热乎乎的饭菜端到了餐桌上。"
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "桌子",
        "a_friend": "朋友",
        "late": "迟到了",
        "a_drink": "饮料",
        "olives": "橄榄",
        "to_toast": "碰杯",
        "next_table": "隔壁桌",
        "a_movie": "电影",
        "the_waiter": "服务员",
        "a_tray": "托盘",
        "my_phone": "我的手机",
        "five_minutes": "五分钟",
        "the_chairs": "椅子",
        "to_gesticulate": "比划"
      },
      "quotes": [
        "快到了，再等五分钟。",
        "老样子，谢谢。",
        "终于能好好聚聚了。"
      ],
      "flow": [
        "我在街角路边占了一张小圆桌，等着那个不出所料又迟到十分钟的朋友。",
        "先点了一杯冷饮和一小碟橄榄，边慢慢吃着边看街上来来往往的人。",
        "隔壁桌那两个人正眉飞色舞地争论着昨晚看的一部电影，聊得特别投入。",
        "服务员单手稳稳托着满满一托盘，在椅子中间穿梭自如，一滴都没洒出来。",
        "就在这时，桌上的手机亮了起来，果然发来那句经典台词：快到了，再等五分钟。",
        "说实话，这条街看人来人往太有意思了，多等一会儿我也完全不介意。"
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "阳台",
        "a_breeze": "微风",
        "the_moon": "月亮",
        "clouds": "云朵",
        "to_linger": "多待一会儿",
        "across_street": "街对面",
        "a_window": "窗户",
        "warm_light": "暖暖的灯光",
        "far_away": "远处",
        "the_plants": "绿植",
        "the_dark": "黑暗",
        "quiet": "安静",
        "stars": "星星",
        "silence": "宁静"
      },
      "quotes": [
        "晚风吹着真舒服啊。",
        "你看街上一下子安静成这样。",
        "我再在外面多站一分钟。"
      ],
      "flow": [
        "整座城市的喧嚣终于降成了低低的背景音，我推开门走到阳台上透口气。",
        "一阵轻柔的微风拂过栏杆，月亮正好从几缕薄云后面悄悄探出头来。",
        "街对面有扇厨房窗户亮着暖暖的灯光，看来是有人在做一顿晚些的宵夜。",
        "远远的大马路上传来一辆电瓶车驶过的声音，很快便消融在夜色里。",
        "窗台边那几盆小绿植轻轻摇晃着，四周安静得能真切感受到这份夜的宁静。",
        "遇到这样的时刻，总让人忍不住想在进屋前再多待上五分钟。"
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "茶",
        "a_mug": "大马克杯",
        "my_hands": "双手",
        "warmth": "暖意",
        "to_unwind": "放松下来",
        "the_couch": "沙发",
        "my_shoes": "我的鞋",
        "the_lamp": "台灯",
        "soft": "柔和",
        "a_blanket": "小毯子",
        "tomorrow": "明天",
        "slowly": "慢慢地",
        "tired": "累了",
        "to_steep": "泡开"
      },
      "quotes": [
        "喝一口整个人都静下来了。",
        "明天的事明天再说吧。",
        "终于能彻底放松一下了。"
      ],
      "flow": [
        "我在安静的厨房里最后烧了一次水，往最喜欢的大马克杯里丢进一包花草茶。",
        "等茶香慢慢泡开几分钟，我用双手紧紧捧住陶瓷杯身，纯粹贪恋手心里的那股暖意。",
        "端着杯子走到沙发边踢掉鞋子，把顶灯一关，只留角落里那一盏柔和的台灯。",
        "扯过小毯子盖在膝盖上，小口小口慢慢喝着，感觉一整天的紧绷终于一点点散开了。",
        "眼皮开始有点发沉，不过是那种认认真真过完一整天之后的踏实疲惫。",
        "明天清单上不管还有什么安排，都留到天亮以后再说吧。"
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "海边",
        "the_sea": "大海",
        "the_water": "海水",
        "warm_sand": "暖暖的沙子",
        "the_waves": "海浪",
        "the_tide": "潮水",
        "the_rocks": "礁石",
        "a_boat": "小船",
        "white": "白色",
        "far_out": "远远的",
        "barefoot": "光着脚",
        "salt_air": "咸咸的海风",
        "a_weekend": "周末",
        "the_horizon": "海平线"
      },
      "quotes": [
        "真想找个周末去海边待两天。",
        "听听那海浪的声音多治愈。",
        "明天绝对不设闹钟。"
      ],
      "flow": [
        "刚刚瞥见墙上那张有点褪色的海边明信片，脑子里立刻开始幻想周末逃去海边度假。",
        "你懂那种感觉吧，人还没真正看见大海，先闻到空气里那股咸咸的海风味。",
        "光着脚踩在暖暖的沙子上，看着一朵朵小海浪涌上来，潮水慢慢漫向礁石边。",
        "远远的海平线附近飘着一叶小小的白船，不急不躁，好像全世界都跟它没关系。",
        "哪怕只是找个周末把双脚泡进凉凉的海水里，没有工作邮件也没有早起闹钟，就足够美妙了。",
        "说真的，等今天忙完，我搞不好真要去查查出城的火车票了。"
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "便利店",
        "sparkling_water": "气泡水",
        "something_sweet": "甜食",
        "a_bell": "小铃铛",
        "cold_bottles": "冰饮料瓶",
        "a_craving": "嘴馋",
        "chocolate": "巧克力",
        "dark": "纯黑",
        "the_cashier": "收银员",
        "my_card": "我的卡",
        "a_receipt": "小票",
        "night_air": "凉爽的空气",
        "the_counter": "收银台",
        "to_hum": "嗡嗡响"
      },
      "quotes": [
        "就这两样。",
        "不用小票了，谢谢。",
        "晚安，辛苦啦。"
      ],
      "flow": [
        "突然一阵莫名其妙的嘴馋袭来，我顺脚拐进了路口那家灯火通明的小便利店。",
        "门头上的小铃铛叮当响了一声，靠后墙那排高高的冷柜正轻轻地嗡嗡响。",
        "我从一排排冰饮料瓶里抽出一瓶气泡水，接着脚步就不自觉地飘向了零食区。",
        "明明是冲着买水进来的，结果莫名其妙手里又多了一板纯黑巧克力。",
        "走到收银台前，收银员露出一抹略带倦意的友好微笑，我刷了卡，摆摆手说不用小票了。",
        "拎着冰气泡水和巧克力走回凉爽的夜风里，居然有种小小胜利的满足感。"
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "我的书桌",
        "the_screen": "屏幕",
        "a_notebook": "笔记本",
        "a_pen": "笔",
        "my_chair": "我的椅子",
        "to_stretch": "伸懒腰",
        "a_glass": "一杯水",
        "the_clock": "时钟",
        "a_message": "消息",
        "a_bird": "小鸟",
        "outside": "外面",
        "a_break": "歇一会儿",
        "my_jacket": "我的外套",
        "to_procrastinate": "拖延"
      },
      "quotes": [
        "我得稍微歇一会儿了。",
        "盯着这个看太久了。",
        "出去呼吸点新鲜空气吧。"
      ],
      "flow": [
        "我坐在书桌前盯着屏幕上开得密密麻麻的标签页，假装自己马上就要把收件箱清完。",
        "键盘旁边摊着一本笔记本、一支蓝色水笔，还有半杯喝剩下的白开水。",
        "我把椅子往后一推，伸了个懒腰活动活动肩膀，抬头一看时钟，不知怎么两个小时就溜走了。",
        "手机刚好亮起一条简短的消息，外面的窗台上也凑巧落了一只巴掌大的小鸟。",
        "说实话，一直盯着屏幕看脑子都快成浆糊了，现在歇一会儿完全合情合理。",
        "干脆从椅背上抓起我的外套，下楼溜达十分钟再说。"
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "阵雨",
        "an_umbrella": "雨伞",
        "puddles": "水洼",
        "wet_street": "湿漉漉的街道",
        "to_pour": "哗哗地下",
        "a_stranger": "陌生人",
        "a_smile": "微笑",
        "red_coat": "红大衣",
        "cars": "车子",
        "footprints": "湿鞋子",
        "clouds": "乌云",
        "clearing_up": "快放晴了",
        "fresh_air": "清新的空气",
        "a_reflection": "倒影"
      },
      "quotes": [
        "偏偏今天忘了带伞。",
        "估计五分钟就能停。",
        "你看马路被冲得亮晶晶的。"
      ],
      "flow": [
        "走到半路被一场突如其来的阵雨堵了个正着，又没带雨伞，只好躲在一家店铺的遮雨棚底下。",
        "这会儿雨正哗哗地下得起劲，把湿漉漉的街道变成了一面满是水洼和车灯倒影的镜子。",
        "旁边的陌生人甩了甩袖子上的雨水，我们俩心照不宣地冲彼此露出了一个无奈的微笑。",
        "斑马线上有个人穿着亮眼的红大衣一路小跑，拼命护着鞋子不想踩进路边积水里。",
        "抬头一看，头顶厚厚的乌云边缘已经开始透出一道缝隙，看样子很快就要放晴了。",
        "说真的，城市里下完一阵急雨之后，那股清新的空气闻起来简直太舒服了。"
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "刚洗好的衣服",
        "a_shirt": "衬衫",
        "warm": "暖烘烘的",
        "socks": "袜子",
        "to_fold": "叠衣服",
        "a_sweater": "毛衣",
        "gray": "灰色",
        "the_bed": "床",
        "a_song": "歌",
        "the_radio": "音箱",
        "the_closet": "衣柜",
        "one_missing": "总少一只",
        "tidy": "整整齐齐",
        "wrinkled": "皱巴巴的"
      },
      "quotes": [
        "咦，另一只袜子跑哪里去了？",
        "每件衣服闻着都好干净啊。",
        "嗯，收拾完心情真的舒坦多了。"
      ],
      "flow": [
        "我终于把那座暖烘烘、刚洗好的衣服小山倒在了床上，发誓这次一定马上叠完。",
        "房间那头的小音箱里飘出一首好听的老歌，我顺手抖了抖那件软乎乎的灰色毛衣。",
        "把每件衬衫都叠得整整齐齐，顺便抚平皱巴巴的领口，先抱第一摞放进衣柜里。",
        "紧接着就到了千古未解之谜——给袜子配对，篮子底下不知怎么总少一只。",
        "不过说真的，花十分钟把衣服收得利利索索，感觉整个房间都跟着透亮轻松了不少。",
        "搞定，洗衣篮空了，这下我可名正言顺地给自己放个小假歇会儿了。"
      ]
    }
  },
  "zh-HK": {
    "cafe-window": {
      "w": {
        "my_cup": "我隻杯",
        "my_fav_cup": "我最鍾意嗰隻杯",
        "another_cup": "再嚟一杯",
        "what_do_i_do": "我點做好",
        "another_please": "唔該再嚟一杯",
        "to_nod": "點頭",
        "she_turns": "佢轉身",
        "on_the_table": "喺張枱度",
        "i_wait": "我等緊",
        "a_book": "一本書",
        "green": "綠色",
        "a_computer": "一部電腦",
        "the_window": "隻窗",
        "a_dog": "一隻狗",
        "steam": "蒸氣"
      },
      "quotes": [
        "唔該再嚟一杯。",
        "今日呢度好舒服好靜呀。",
        "我坐多陣先走啦。"
      ],
      "flow": [
        "我而家坐喺街角呢間小咖啡店嘅窗邊位，我最鍾意嗰隻杯已經飲晒見底喇。",
        "我望一望個咖啡師，佢即刻同我輕輕點頭，跟住轉身返去部濃縮咖啡機嗰邊。",
        "等緊期間，我放低隻杯喺張木枱度，周圍隨便望吓店入面嘅人。",
        "盆栽隔籬有個男仔睇緊本厚厚哋、綠色封面嘅書，旁邊仲有個人係咁撳部手提電腦。",
        "窗外面有隻細狗仔喺行人路度急步跑過，櫃檯後面就飄起陣陣暖笠笠嘅蒸氣。",
        "老實講，似今日咁悠閒嘅朝早，真係會令人唔記得晒本來趕住做啲乜。"
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "個廚房",
        "the_light": "啲晨光",
        "hot_water": "熱水",
        "to_boil": "煲滾",
        "the_fridge": "個雪櫃",
        "empty": "空晒",
        "cold_water": "凍水",
        "a_lemon": "一個檸檬",
        "a_spoon": "一隻匙羹",
        "the_window": "隻窗",
        "the_street": "條街",
        "my_keys": "我啲鎖匙",
        "the_door": "道門",
        "sleepy": "眼瞓",
        "to_yawn": "打喊露"
      },
      "quotes": [
        "飲咗咖啡先算啦。",
        "入面乜都冇喎。",
        "係時候出街喇。"
      ],
      "flow": [
        "我赤住腳企喺個廚房度，朝早啲陽光啱啱慢慢灑落廚房枱面。",
        "我開火煲熱水準備沖咖啡，順手拉開個雪櫃睇吓，心諗唔知會唔會有奇蹟出現。",
        "點知真係冇乜好彩，入面幾乎空晒，淨係得支凍水同埋半個檸檬。",
        "我攞隻細匙羹慢慢攪勻杯咖啡，挨喺開咗嘅窗邊，聽住樓下條街開始醒返。",
        "走廊傳嚟隔籬屋閂門嘅一聲響，跟住樓下又有架送貨車轟隆轟隆咁駛過。",
        "好啦，我仲有少少眼瞓，不如攞起我啲鎖匙落街食返個正經早餐仲實際。"
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "新鮮麵包",
        "the_smell": "陣味",
        "the_sidewalk": "行人路",
        "a_line": "一條隊",
        "behind_glass": "玻璃後面",
        "warm": "暖笠笠",
        "sweet": "甜",
        "to_whisper": "細細聲講",
        "my_turn": "到我喇",
        "two_of_these": "要兩件呢隻",
        "a_paper_bag": "一個紙袋",
        "a_piece": "一細塊",
        "crunchy": "脆卜卜",
        "the_corner": "轉角位"
      },
      "quotes": [
        "唔該要兩件呢隻。",
        "嗰盤係咪仲暖㗎？",
        "嘩，真係好香呀。"
      ],
      "flow": [
        "我一踏出條行人路，隔半條街已經聞到街角間麵包舖飄過嚟陣新鮮麵包味。",
        "門口已經排咗條短短哋嘅隊，個個都伸長條頸望住玻璃後面有啲咩剛出爐。",
        "排喺我前面位阿姨細細聲同個麵包師傅傾緊偈，指住盤啱啱焗好、金黃色又暖笠笠嘅包。",
        "終於到我喇，我要咗兩件甜甜哋嘅酥餅，店員即刻幫我入落個啡色紙袋度。",
        "隻手拎住個袋仲感覺到熱氣，我真係忍唔住未行到街口轉角位就搣咗一塊脆卜卜嘅角嚟食。",
        "捧住袋暖笠笠嘅麵包慢慢行返屋企，真係住喺呢區最令人開心嘅小事之一。"
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "一個袋",
        "tomatoes": "番茄",
        "red": "紅色",
        "ripe": "熟透",
        "peaches": "蜜桃",
        "a_taste": "試一啖",
        "fresh": "新鮮",
        "bread": "麵包",
        "too_much": "太多",
        "i_pay": "我畀錢",
        "heavy": "好重",
        "the_vendor": "個檔主",
        "a_bunch": "一紮",
        "to_weigh": "磅重"
      },
      "quotes": [
        "老闆，呢隻點賣呀？",
        "呢啲睇落熟得啱啱好喎。",
        "咁多就夠喇，唔該晒。"
      ],
      "flow": [
        "我拎住個布袋行入街市，本來發晒誓淨係買幾個又紅又熟嘅番茄就走。",
        "點知紙箱後面個檔主即刻切咗件蜜桃遞過嚟叫我試一啖，甜到真係冇得頂。",
        "轉個頭我就唔覺意加咗啲新鮮香草、一紮青菜，仲有一條完全唔喺清單入面嘅脆皮麵包。",
        "佢將啲嘢放上個舊式吊磅度逐樣磅重，一邊仲同排喺我後面個人講緊笑。",
        "我喺木櫃檯度畀完錢，孭返個布袋上膊頭，先發覺自己又買得太多。",
        "個袋真係好重，拎到隻手都當做運動，今晚睇嚟一定要認真煮返餐住家飯喇。"
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "一張長凳",
        "the_trees": "啲樹",
        "the_wind": "陣風",
        "the_grass": "啲草地",
        "to_rustle": "沙沙聲響",
        "the_sun": "個太陽",
        "a_ball": "一個波",
        "blue": "藍色",
        "a_dog": "一隻狗",
        "a_bicycle": "一部單車",
        "the_path": "條小路",
        "cold_drink": "凍飲",
        "no_rush": "唔趕時間",
        "a_shadow": "樹蔭"
      },
      "quotes": [
        "今日天氣咁好，真係啱晒出嚟行吓。",
        "喺呢度邊個都唔趕時間咁。",
        "好鍾意坐喺呢幾棵樹下面唞涼。"
      ],
      "flow": [
        "今日咁好天留喺屋企真係好似嘥咗，所以我走咗嚟公園，喺樹下面搵咗張空嘅木長凳坐低。",
        "一陣微風吹過頭頂啲樹葉沙沙聲響，陽光同樹蔭喺草地上面係咁郁嚟郁去。",
        "我左邊有兩個細路追住個鮮藍色嘅波跑，隔籬有隻好大隻嘅懶狗攤喺度完全唔想郁。",
        "有個人踩住部單車沿住條石仔路滑過去，轉彎嗰陣輕輕叮咗一下車鈴。",
        "我伸直雙腳完全唔趕時間，就咁望住啲路人拎住杯凍飲或者袋裝書慢慢行過。",
        "喺出面吹五分鐘自然風，個腦真係即刻清爽晒。"
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "場雨",
        "old_books": "舊書",
        "shelves": "啲書架",
        "to_browse": "隨便睇吓",
        "a_novel": "一本小說",
        "yellow": "黃色",
        "a_page": "一頁",
        "the_middle": "中間",
        "a_cat": "一隻貓",
        "sleeping": "瞓緊覺",
        "quiet": "好靜",
        "the_roof": "個屋頂",
        "the_door": "道門",
        "dust": "塵"
      },
      "quotes": [
        "呢度陣舊書紙味好正呀。",
        "好鍾意呢種落雨嘅下晝。",
        "我隨便睇陣先啦。"
      ],
      "flow": [
        "啱啱開始落微雨滴滴答答咁打落屋頂，我就即刻閃咗入街坊呢間細細哋嘅二手書店避雨。",
        "間窄窄哋嘅舖頭由地下疊到上天花板，全間都係舊書同埋行過會咿呀聲嘅木書架。",
        "我最鍾意咩都唔諗咁隨便睇吓，隻手指掃過一排排褪晒色嘅書脊，睇吓邊本吸引到我。",
        "我抽咗本薄薄哋、黃色舊封面嘅小說出嚟，直接翻去中間隨機搵一頁嚟睇。",
        "舖頭後面個角落度，有隻肥嘟嘟嘅舖頭貓捲埋一嚿，瞓喺一疊雜誌上面瞓到好甜。",
        "入面真係靜到不得了，連出面每一滴雨點打落塊大玻璃嘅聲都聽得一清二楚。"
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "架列車",
        "a_seat": "一個位",
        "the_window": "隻窗",
        "the_doors": "啲車門",
        "the_station": "個站",
        "to_sway": "搖吓搖吓",
        "outside": "出面",
        "a_backpack": "一個背囊",
        "their_phone": "部電話",
        "two_stops": "兩個站",
        "the_sky": "個天",
        "rooftops": "啲天台",
        "my_stop": "我個站",
        "a_bridge": "一條橋"
      },
      "quotes": [
        "仲有兩個站咋。",
        "好鍾意坐車望住個城市飛過。",
        "就快到喇。"
      ],
      "flow": [
        "我趕到呢班列車，唔知點解今日咁好彩，畀我坐到個緊貼窗邊嘅空位。",
        "啲車門叮一聲輕輕閂埋，架車駛離個站，轉彎嗰陣成個車廂輕輕搖吓搖吓。",
        "望出塊玻璃，成個社區係咁向後退，細細個露台、街角小店同埋晾滿衫嘅竹竿逐一閃過。",
        "走廊對面有個人攬住個背囊半睡半醒，隔籬另一個人就望住部電話啲訊息笑到見牙唔見眼。",
        "而家淨返兩個站咋，架車滑過條闊落嘅大橋，啲天台上面成片天空突然開揚晒。",
        "我戴好耳機，企起身行埋啲車門附近，準備到我個站就落車。"
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "個天",
        "orange": "橙色",
        "streetlights": "啲街燈",
        "the_air": "啲空氣",
        "cool": "涼爽",
        "twilight": "黃昏",
        "sidewalk_tables": "出面啲枱",
        "glasses": "啲玻璃杯",
        "laughing": "笑緊",
        "a_balcony": "一個露台",
        "my_pockets": "我啲褲袋",
        "garlic": "蒜頭",
        "my_building": "我嗰棟大廈",
        "to_flicker": "微微發光"
      },
      "quotes": [
        "呢個鐘數係我全日最鍾意嘅時間。",
        "啲風終於涼返少少喇。",
        "差唔多返到屋企喇。"
      ],
      "flow": [
        "我揀咗條慢啲嘅路行返屋企，啱啱撞正個天轉成一片好深嘅蜜桃橙色。",
        "沿住條大街啲街燈逐盞亮起嚟，傍晚啲空氣終於唔再侷促，變得涼爽好多。",
        "啲人已經坐晒出舖頭出面啲枱，杯碰杯嘅聲此起彼落，二樓個露台仲傳嚟好大聲嘅笑聲。",
        "我將兩隻手插落我啲褲袋度，轉入我最鍾意嗰條靜悄悄嘅橫街捷徑。",
        "唔知邊間開咗窗嘅廚房飄出陣陣爆香蒜頭同洋蔥嘅味，聞到我即刻覺得肚餓。",
        "行多兩條街就返到我嗰棟大廈喇，老實講呢個城市嘅黃昏點睇都唔會厭。"
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "音樂",
        "garlic": "蒜頭",
        "onion": "洋蔥",
        "olive_oil": "橄欖油",
        "the_pan": "隻鑊",
        "to_simmer": "細火慢慢煮",
        "the_heat": "個火",
        "salt": "鹽",
        "a_spoon": "一隻匙羹",
        "i_taste": "我試吓味",
        "lemon": "檸檬",
        "a_bowl": "一個碗",
        "warm_food": "熱辣辣嘅飯餸",
        "a_pinch": "一撮"
      },
      "quotes": [
        "嘩，未煮好已經好香喎。",
        "加多少少鹽就啱晒。",
        "有得食喇。"
      ],
      "flow": [
        "我喺廚房開住啲輕輕哋嘅音樂，攞塊木砧板出嚟慢慢切洋蔥同埋蒜頭。",
        "啲橄欖油喺隻鑊入面開始閃閃發亮，蒜頭一落鑊爆香，成間屋即刻充滿屋企嘅味道。",
        "我將個火擰細啲，等啲料喺度細火慢慢煮，自己就順手洗返一兩隻碟。",
        "我攞隻木匙羹舀少少試吓味，覺得淨係爭一細撮鹽同埋擠幾滴檸檬汁就搞掂。",
        "喺屋企隨便煮餐簡單飯菜，點都舒服過坐喺度撳成半個鐘外賣餐牌。",
        "我喺櫃度拎個大碗落嚟，裝滿熱辣辣嘅飯餸，捧過去張餐枱度準備開餐。"
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "一張枱",
        "a_friend": "一個朋友",
        "late": "遲到",
        "a_drink": "一杯嘢飲",
        "olives": "橄欖",
        "to_toast": "碰杯",
        "next_table": "隔籬張枱",
        "a_movie": "一套戲",
        "the_waiter": "個侍應",
        "a_tray": "一個托盤",
        "my_phone": "我部電話",
        "five_minutes": "五分鐘",
        "the_chairs": "啲凳",
        "to_gesticulate": "講嘢揮晒手"
      },
      "quotes": [
        "就快到喇，五分鐘。",
        "唔該照舊一樣。",
        "好耐冇見，終於約到喇。"
      ],
      "flow": [
        "我喺街角行人路邊霸咗張細細哋嘅圓枱，等緊我個不出所料又遲到十分鐘嘅朋友。",
        "我已經叫定杯凍嘢飲同一細碟橄欖，一邊食住一邊睇吓條街嘅風景。",
        "隔籬張枱有兩個人講緊尋晚睇嘅一套戲，嘈到好肉緊，好似喺度辯論咁。",
        "個侍應喺一張張凳之間穿插得好輕鬆，單手托住個裝滿嘢嘅托盤都一滴唔漏。",
        "跟住我部電話喺張枱度著燈，彈出嗰句經典訊息：就快到喇，五分鐘。",
        "老實講，喺呢條街坐住睇路人行嚟行去咁好睇，等耐少少我都完全唔介意。"
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "個露台",
        "a_breeze": "一陣涼風",
        "the_moon": "個月亮",
        "clouds": "啲雲",
        "to_linger": "留多陣",
        "across_street": "街對面",
        "a_window": "一隻窗",
        "warm_light": "暖色燈光",
        "far_away": "好遠嗰邊",
        "the_plants": "啲盆栽",
        "the_dark": "夜色",
        "quiet": "好靜",
        "stars": "星星",
        "silence": "寧靜"
      },
      "quotes": [
        "夜晚啲風吹埋嚟好舒服呀。",
        "睇吓條街靜咗幾多。",
        "喺度企多一分鐘先入屋啦。"
      ],
      "flow": [
        "成個城市終於靜落嚟得返好輕微嘅背景聲，我行出個露台度唞吓氣。",
        "一陣涼風輕輕拂過條欄杆，個月亮就喺幾片薄薄嘅雲後面若隱若現。",
        "街對面仲有一隻廚房窗透出暖色燈光，唔知係邊個咁夜仲煮緊宵夜。",
        "好遠嗰邊條大馬路傳嚟架電單車嘅引擎聲，慢慢消失喺一片夜色入面。",
        "欄杆邊幾盆小盆栽隨住風輕輕擺動，四周圍靜到你會特別留意到呢份寧靜。",
        "呢啲咁舒服嘅時刻，真係會令人想喺出面留多五分鐘先返入屋。"
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "茶",
        "a_mug": "一個大杯",
        "my_hands": "我兩隻手",
        "warmth": "暖意",
        "to_unwind": "放鬆吓",
        "the_couch": "張梳化",
        "my_shoes": "我對鞋",
        "the_lamp": "盞燈",
        "soft": "柔和",
        "a_blanket": "一張毛氈",
        "tomorrow": "聽日",
        "slowly": "慢慢",
        "tired": "攰",
        "to_steep": "焗茶"
      },
      "quotes": [
        "飲落去成個人即刻舒服晒。",
        "聽日嘅事聽日先算啦。",
        "終於有時間可以放鬆吓。"
      ],
      "flow": [
        "我喺靜悄悄嘅廚房最後一次煲水，放咗包花茶落我最鍾意嗰個大杯入面。",
        "等佢焗多兩分鐘，我用兩隻手捧實隻陶瓷杯，淨係想感受吓嗰陣暖意。",
        "我捧住杯茶行過去張梳化，踢甩對鞋，熄咗天花盞大燈，淨係留返一盞柔和嘅小燈。",
        "拉張毛氈冚住對腳，我慢慢啜啖熱茶，感覺成日嘅緊張終於開始放鬆晒。",
        "對眼而家有少少攰，不過係認真過完充實一日之後嗰種好舒服嘅攰。",
        "聽日清單上面仲有啲乜要做，全部留返聽朝天光先至算數啦。"
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "海邊",
        "the_sea": "個海",
        "the_water": "啲水",
        "warm_sand": "暖沙",
        "the_waves": "啲海浪",
        "the_tide": "潮水",
        "the_rocks": "啲大石",
        "a_boat": "一隻船",
        "white": "白色",
        "far_out": "遠遠嗰邊",
        "barefoot": "赤腳",
        "salt_air": "鹹味海風",
        "a_weekend": "一個週末",
        "the_horizon": "海平線"
      },
      "quotes": [
        "我真係好想去海邊過個週末。",
        "你聽吓啲海浪聲幾正。",
        "聽日完全唔較鬧鐘。"
      ],
      "flow": [
        "頭先唔覺意望到牆上張褪咗色嘅海邊明信片，成個人即刻發白日夢諗住逃去海邊。",
        "你明唔明嗰種感覺，連個海都未見到，已經聞到陣鹹鹹哋嘅海風？",
        "赤住腳踩過暖笠笠嘅細沙，睇住啲細海浪一波一波拍上嚟，潮水慢慢浸埋去啲大石度。",
        "遠遠嗰邊貼近海平線嘅位置，有隻細細隻嘅白色帆船慢悠悠咁漂緊，完全唔急咁。",
        "淨係想過一個週末，將對腳浸落涼浸浸嘅海水入面，零電郵，亦都唔使較朝早鬧鐘。",
        "講真，今日做完手頭上啲嘢，我真係可能會上網睇吓出郊外嘅車飛。"
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "街口間士多",
        "sparkling_water": "有氣水",
        "something_sweet": "啲甜嘢",
        "a_bell": "一個小鈴",
        "cold_bottles": "凍飲樽",
        "a_craving": "口痕",
        "chocolate": "朱古力",
        "dark": "特黑",
        "the_cashier": "收銀員",
        "my_card": "我張卡",
        "a_receipt": "一張收據",
        "night_air": "陣涼風",
        "the_counter": "個櫃檯",
        "to_hum": "嗡嗡響"
      },
      "quotes": [
        "唔該淨係呢兩樣。",
        "唔使收據喇，唔該晒。",
        "早唞呀，拜拜。"
      ],
      "flow": [
        "無端端好似有啲口痕，於是我落樓閃入街尾光猛猛嗰間街口士多行一轉。",
        "推開門頂個小鈴叮噹一聲，後面靠牆個大雪櫃一路發出好細微嘅嗡嗡聲。",
        "我喺一排排凍飲樽入面攞咗支有氣水，跟手唔覺意又行咗去零食架嗰邊。",
        "明明入嚟係淨係為咗買水，點知唔知點解隻手最後多咗排特黑朱古力。",
        "行去櫃檯嗰陣個收銀員雖然睇落有啲攰，但係都好友善咁笑一笑，我拍一拍我張卡，話唔使收據。",
        "拎住支凍水同埋朱古力行返出夜晚陣涼風度，莫名其妙覺得好似贏咗場細仗咁。"
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "我張書枱",
        "the_screen": "個螢幕",
        "a_notebook": "一本簿",
        "a_pen": "一枝筆",
        "my_chair": "我張凳",
        "to_stretch": "伸懶腰",
        "a_glass": "一杯水",
        "the_clock": "個鐘",
        "a_message": "一個訊息",
        "a_bird": "一隻雀仔",
        "outside": "出面",
        "a_break": "唞一陣",
        "my_jacket": "我件褸",
        "to_procrastinate": "一拖再拖"
      },
      "quotes": [
        "我要唞一陣先得。",
        "望住個螢幕望得太耐喇。",
        "係時候出去唞吓新鮮空氣。"
      ],
      "flow": [
        "我坐喺我張書枱前面，望住個螢幕開咗勁多分頁，扮晒自己準備清晒收件箱咁。",
        "鍵盤隔籬攤開咗一本簿、放住枝藍色筆，仲有一杯飲剩一半嘅水。",
        "我推開張凳向後伸個大懶腰，抬頭望一望個鐘，唔知點解兩個鐘頭就咁冇咗。",
        "部電話啱啱著燈彈咗個短訊息，同一時間窗外面有隻細雀仔飛咗落窗台度企住。",
        "講真，係咁望住塊螢幕望到個腦都漿糊咁，唞返一陣絕對合情合理。",
        "不如喺凳背攞返我件褸，落樓行出去吹十分鐘風先再返嚟。"
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "驟雨",
        "an_umbrella": "一把遮",
        "puddles": "水氹",
        "wet_street": "濕晒條街",
        "to_pour": "倒水咁落",
        "a_stranger": "一個陌生人",
        "a_smile": "一個笑容",
        "red_coat": "一件紅色大褸",
        "cars": "啲車",
        "footprints": "濕晒對鞋",
        "clouds": "烏雲",
        "clearing_up": "開始放晴",
        "fresh_air": "新鮮空氣",
        "a_reflection": "倒影"
      },
      "quotes": [
        "唔帶遮就梗係落雨啦。",
        "五分鐘應該停㗎喇。",
        "嘩，條街濕到反晒光喎。"
      ],
      "flow": [
        "行喺條街度突然遇正場驟雨，又咁啱冇帶遮，唯有企喺人哋間舖頭個簷篷下面避一避。",
        "而家真係落到好大，成條濕晒嘅馬路變成塊大鏡咁，滿地水氹同埋車燈嘅倒影。",
        "企喺我隔籬個陌生人揈一揈濕咗嘅衫袖，我哋兩個對望一眼，齊齊笑咗笑呢個咁鬼馬嘅天氣。",
        "有個人著住件鮮紅色大褸衝過斑馬線，一邊跳過路邊積水費事整濕對鞋。",
        "抬頭望上去，厚厚嘅烏雲邊位已經開始散開，睇嚟好快就會放晴停雨。",
        "老實講，城市落完一場快雨之後陣新鮮空氣，真係特別醒神好聞。"
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "乾淨衫",
        "a_shirt": "一件衫",
        "warm": "暖笠笠",
        "socks": "啲襪",
        "to_fold": "摺衫",
        "a_sweater": "一件冷衫",
        "gray": "灰色",
        "the_bed": "張床",
        "a_song": "一首歌",
        "the_radio": "個喇叭",
        "the_closet": "個衣櫃",
        "one_missing": "永遠唔見咗一隻",
        "tidy": "企理",
        "wrinkled": "縐晒"
      },
      "quotes": [
        "另一隻襪又去咗邊呀？",
        "啲衫聞落好乾淨好香呀。",
        "咦，執完又真係幾治癒喎。"
      ],
      "flow": [
        "我終於將成座山咁高、暖笠笠嘅乾淨衫倒晒上張床度，同自己講今次一定要即刻摺好。",
        "房對面個細喇叭正喺度播住首好好聽嘅歌，我順手拎起件軟綿綿嘅灰色冷衫拍一拍。",
        "我將每件衫都摺得整整齊齊，盡量掃平啲縐咗嘅衫領，再將第一疊拎過去放入衣櫃。",
        "跟住就到宇宙最大謎團——執襪，唔知點解衫籃底永遠都會唔見咗一隻。",
        "不過講到底，花十分鐘將啲嘢執得企企理理，成間房望落真係舒服晒。",
        "搞掂，個衫籃清晒空晒，而家名正言順可以休息吓喇。"
      ]
    }
  },
  "ru-RU": {
    "cafe-window": {
      "w": {
        "my_cup": "моя чашка",
        "my_fav_cup": "моя любимая чашка",
        "another_cup": "ещё одна чашка",
        "what_do_i_do": "что мне делать",
        "another_please": "ещё чашечку, пожалуйста",
        "to_nod": "кивнуть",
        "she_turns": "она оборачивается",
        "on_the_table": "на столе",
        "i_wait": "я жду",
        "a_book": "книга",
        "green": "зелёный",
        "a_computer": "компьютер",
        "the_window": "окно",
        "a_dog": "собака",
        "steam": "пар"
      },
      "quotes": [
        "Ещё чашечку, пожалуйста.",
        "Как же тут сегодня спокойно.",
        "Посижу ещё чуть-чуть."
      ],
      "flow": [
        "Я сижу прямо у окна в маленькой угловой кофейне, а моя любимая чашка уже пустая.",
        "Я ловлю взгляд бариста, она быстро кивает и оборачивается обратно к кофемашине.",
        "Пока жду, ставлю чашку на деревянный стол и просто лениво оглядываю зал.",
        "Возле фикуса какой-то парень уткнулся в толстую книгу с зелёной обложкой, а рядом кто-то увлечённо печатает на ноутбуке.",
        "За стеклом по тротуару бодро пробегает маленькая собака, а за стойкой поднимается тёплый пар.",
        "Честно говоря, в такие утра напрочь забываешь, куда вообще собирался спешить."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "кухня",
        "the_light": "свет",
        "hot_water": "горячая вода",
        "to_boil": "кипеть",
        "the_fridge": "холодильник",
        "empty": "пустой",
        "cold_water": "холодная вода",
        "a_lemon": "лимон",
        "a_spoon": "ложка",
        "the_window": "окно",
        "the_street": "улица",
        "my_keys": "мои ключи",
        "the_door": "дверь",
        "sleepy": "сонный",
        "to_yawn": "зевать"
      },
      "quotes": [
        "Сначала мне точно нужен кофе.",
        "Тут вообще ничего нет.",
        "Пора выходить на улицу."
      ],
      "flow": [
        "Я стою босиком на кухне, а утренний свет наконец-то скользит по столешнице.",
        "Ставлю кипятить воду для кофе и открываю холодильник в наивной надежде, что за ночь там появилось что-то вкусное.",
        "Никаких чудес — внутри почти пусто, только бутылка холодной воды и половинка лимона.",
        "Медленно размешиваю кофе маленькой ложкой и облокачиваюсь на подоконник, слушая, как внизу просыпается улица.",
        "В парадной щёлкает соседская дверь, а по переулку с глухим рокотом проезжает фургон доставки.",
        "Ладно, я всё ещё немного сонный, так что проще схватить ключи и сходить нормально позавтракать."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "свежий хлеб",
        "the_smell": "запах",
        "the_sidewalk": "тротуар",
        "a_line": "очередь",
        "behind_glass": "за стеклом",
        "warm": "тёплый",
        "sweet": "сладкий",
        "to_whisper": "перешёптываться",
        "my_turn": "моя очередь",
        "two_of_these": "мне два вот этих",
        "a_paper_bag": "бумажный пакет",
        "a_piece": "кусочек",
        "crunchy": "хрустящий",
        "the_corner": "угол"
      },
      "quotes": [
        "Мне два вот этих, пожалуйста.",
        "Они ещё тёплые?",
        "Боже, как же вкусно пахнет."
      ],
      "flow": [
        "Стоит только ступить на тротуар, как запах свежего хлеба из угловой булочной накрывает уже за полквартала.",
        "У входа уже выстроилась небольшая очередь, и все вытягивают шеи, разглядывая, что там лежит за стеклом.",
        "Впереди пожилая женщина негромко переговаривается с пекарем и показывает на противень с только что вынутой тёплой румяной выпечкой.",
        "Когда наконец подходит моя очередь, я прошу две сладкие булочки, и их аккуратно перекладывают в коричневый бумажный пакет.",
        "Пакет ещё обжигает ладонь, и я честно отламываю хрустящий краешек, даже не успев дойти до угла.",
        "Идти домой с тёплым хлебом в руках — это, без шуток, одна из самых приятных мелочей в жизни."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "сумка",
        "tomatoes": "помидоры",
        "red": "красный",
        "ripe": "спелый",
        "peaches": "персики",
        "a_taste": "попробовать",
        "fresh": "свежий",
        "bread": "хлеб",
        "too_much": "слишком много",
        "i_pay": "я плачу",
        "heavy": "тяжёлый",
        "the_vendor": "продавец",
        "a_bunch": "пучок",
        "to_weigh": "взвешивать"
      },
      "quotes": [
        "Сколько стоит килограмм этих?",
        "Какие спелые на вид.",
        "Это всё, спасибо."
      ],
      "flow": [
        "Я зашёл на местный рынок с тканевой сумкой и клялся себе, что возьму только пару спелых красных помидоров.",
        "Но продавец из-за ящиков тут же протягивает дольку персика попробовать, и он оказывается неприлично сладким.",
        "Не успеваю оглянуться, как в сумку уже летят свежие травы, пучок зелени и буханка хрустящего хлеба, которую я вообще не планировал брать.",
        "Он взвешивает всё на старых подвесных весах и попутно перешучивается с покупателем за мной.",
        "Я расплачиваюсь у деревянного прилавка, закидываю сумку на плечо и понимаю, что снова набрал слишком много.",
        "Рука прямо устаёт — сумка реально тяжёлая, значит, вечером точно придётся готовить нормальный ужин."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "скамейка",
        "the_trees": "деревья",
        "the_wind": "ветер",
        "the_grass": "трава",
        "to_rustle": "шуршать",
        "the_sun": "солнце",
        "a_ball": "мяч",
        "blue": "синий",
        "a_dog": "собака",
        "a_bicycle": "велосипед",
        "the_path": "дорожка",
        "cold_drink": "что-нибудь холодное",
        "no_rush": "без спешки",
        "a_shadow": "тень"
      },
      "quotes": [
        "Какой классный день, чтобы побыть на улице.",
        "Здесь вообще никто никуда не торопится.",
        "Обожаю сидеть под этими деревьями."
      ],
      "flow": [
        "Я плюхнулся на свободную деревянную скамейку под деревьями в парке, потому что сидеть в такую погоду дома просто грех.",
        "Лёгкий ветер перебирает листву над головой, и по траве бегают живые пятна солнца и тени.",
        "Слева двое мальчишек гоняются за ярко-синим мячом, а рядом огромная ленивая собака даже ухом не ведёт.",
        "По гравийной дорожке мягко проносится кто-то на велосипеде и один раз коротко звякает звонком на повороте.",
        "Я вытягиваю ноги совсем без спешки и смотрю, как мимо идут прохожие с холодными напитками и книжками.",
        "Пять минут вот так на свежем воздухе — и голова реально перезагружается."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "дождь",
        "old_books": "старые книги",
        "shelves": "полки",
        "to_browse": "побродить среди полок",
        "a_novel": "роман",
        "yellow": "жёлтый",
        "a_page": "страница",
        "the_middle": "середина",
        "a_cat": "кот",
        "sleeping": "спит",
        "quiet": "тихий",
        "the_roof": "крыша",
        "the_door": "дверь",
        "dust": "пыль"
      },
      "quotes": [
        "Как же тут пахнет старой бумагой.",
        "Обожаю такие дождливые дни.",
        "Я просто минутку посмотрю."
      ],
      "flow": [
        "Я нырнул в крошечный районный букинистический как раз в тот момент, когда по крыше забарабанил мелкий дождь.",
        "Вся узкая комнатка от пола до потолка заставлена старыми книгами и скрипучими деревянными полками.",
        "Обожаю бродить тут без всякого списка и просто водить пальцами по выцветшим корешкам, пока взгляд за что-нибудь не зацепится.",
        "Я вытаскиваю тонкий роман в потёртой жёлтой обложке и сразу открываю случайную страницу где-то в самой середине.",
        "В дальнем углу на стопке старых журналов свернулся калачиком и крепко спит здоровенный магазинный кот.",
        "Здесь настолько тихо, что слышно, как каждая отдельная капля стучит по витрине у входа."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "поезд",
        "a_seat": "место",
        "the_window": "окно",
        "the_doors": "двери",
        "the_station": "станция",
        "to_sway": "покачиваться",
        "outside": "снаружи",
        "a_backpack": "рюкзак",
        "their_phone": "телефон",
        "two_stops": "две остановки",
        "the_sky": "небо",
        "rooftops": "крыши",
        "my_stop": "моя остановка",
        "a_bridge": "мост"
      },
      "quotes": [
        "Ещё две остановки.",
        "Люблю смотреть, как город проплывает мимо.",
        "Почти приехали."
      ],
      "flow": [
        "Я запрыгнул в поезд через весь город и каким-то чудом урвал свободное место прямо у окна.",
        "Двери мягко съезжаются с тихим сигналом, мы трогаемся со станции, и вагон слегка покачивается на повороте.",
        "За стеклом медленно проплывают кварталы — маленькие балкончики, угловые лавки и дворы с бельём на верёвках.",
        "Через проход кто-то дремлет, облокотившись на рюкзак, а рядом человек улыбается какому-то сообщению в телефоне.",
        "Осталось всего две остановки — мы как раз катим по широкому мосту, и над крышами вдруг распахивается огромное небо.",
        "Я убираю наушники, встаю поближе к дверям и жду свою остановку."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "небо",
        "orange": "оранжевый",
        "streetlights": "фонари",
        "the_air": "воздух",
        "cool": "прохладный",
        "twilight": "сумерки",
        "sidewalk_tables": "столики на улице",
        "glasses": "бокалы",
        "laughing": "смеётся",
        "a_balcony": "балкон",
        "my_pockets": "мои карманы",
        "garlic": "чеснок",
        "my_building": "мой дом",
        "to_flicker": "мягко светиться"
      },
      "quotes": [
        "Моё самое любимое время дня.",
        "Воздух наконец-то стал прохладным.",
        "Почти уже дома."
      ],
      "flow": [
        "Я иду домой неспешным кругом по району как раз тогда, когда небо становится глубокого персиково-оранжевого цвета.",
        "Один за другим вдоль проспекта загораются фонари, а вечерний воздух наконец-то приносит приятную прохладу.",
        "Народ уже рассаживается за столиками на улице, звенит стекло, и с какого-то балкона на втором этаже доносится весёлый смех.",
        "Я прячу обе руки в карманы и сворачиваю в свой любимый тихий переулок.",
        "Из открытого кухонного окна тянет запахом обжаренного чеснока и лука, от которого моментально просыпается аппетит.",
        "До моего дома осталось два квартала, и, честно говоря, сумерки в этом городе никогда не надоедают."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "музыка",
        "garlic": "чеснок",
        "onion": "лук",
        "olive_oil": "оливковое масло",
        "the_pan": "сковорода",
        "to_simmer": "томиться",
        "the_heat": "огонь",
        "salt": "соль",
        "a_spoon": "ложка",
        "i_taste": "я пробую",
        "lemon": "лимон",
        "a_bowl": "миска",
        "warm_food": "тёплая еда",
        "a_pinch": "щепотка"
      },
      "quotes": [
        "Уже пахнет просто обалденно.",
        "Ещё буквально чуть-чуть соли.",
        "Ужин готов."
      ],
      "flow": [
        "Я включил негромкую музыку на кухне и принялся резать лук и чеснок на деревянной доске.",
        "На сковороде начинает поблёскивать оливковое масло, и стоит чесноку коснуться огня, как вся квартира сразу пахнет домом.",
        "Я убавляю конфорку до минимума, чтобы всё спокойно томилось, пока я споласкиваю пару тарелок.",
        "Зачерпываю деревянной ложкой, осторожно пробую и понимаю, что не хватает только щепотки соли и капли лимона.",
        "Приготовить что-нибудь простое дома всегда приятнее, чем полчаса бездумно листать доставку.",
        "Достаю с полки глубокую миску, выкладываю туда тёплую еду и несу к столу."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "столик",
        "a_friend": "друг",
        "late": "опаздывает",
        "a_drink": "напиток",
        "olives": "оливки",
        "to_toast": "чокаться",
        "next_table": "соседний столик",
        "a_movie": "фильм",
        "the_waiter": "официант",
        "a_tray": "поднос",
        "my_phone": "мой телефон",
        "five_minutes": "пять минут",
        "the_chairs": "стулья",
        "to_gesticulate": "жестикулировать"
      },
      "quotes": [
        "Уже почти на месте, пять минут.",
        "Мне как обычно, пожалуйста.",
        "Как же здорово наконец увидеться."
      ],
      "flow": [
        "Я занял крошечный круглый столик на углу у тротуара и жду друга, который, как всегда, опаздывает минут на десять.",
        "Я уже заказал себе холодный напиток и маленькую плошку оливок, чтобы было чем заняться, разглядывая улицу.",
        "За соседним столиком двое с жаром спорят о каком-то фильме, который посмотрели вчера вечером.",
        "Официант играючи лавирует между стульями с полным подносом на одной ладони и не проливает ни капли.",
        "И тут на столе загорается мой телефон с вечной классикой: уже почти там, пять минут.",
        "Честно говоря, я даже не против подождать, когда за улицей вокруг так интересно наблюдать."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "балкон",
        "a_breeze": "ветерок",
        "the_moon": "луна",
        "clouds": "облака",
        "to_linger": "задержаться",
        "across_street": "через дорогу",
        "a_window": "окно",
        "warm_light": "тёплый свет",
        "far_away": "вдалеке",
        "the_plants": "растения",
        "the_dark": "темнота",
        "quiet": "тихо",
        "stars": "звёзды",
        "silence": "тишина"
      },
      "quotes": [
        "Какой же приятный ночной воздух.",
        "Смотри, как затихла вся улица.",
        "Постою тут ещё минутку."
      ],
      "flow": [
        "Я вышел на балкон теперь, когда город наконец-то стих до мягкого вечернего гула.",
        "Лёгкий ветерок скользит вдоль перил, а из-за тонких облаков выглядывает луна.",
        "Через дорогу тёплым светом горит одно кухонное окно — кто-то там готовит себе поздний ужин.",
        "Где-то вдалеке по проспекту прожужжал одинокий скутер и растворился в темноте.",
        "Маленькие горшки с растениями на перилах чуть колышутся, и вокруг так тихо, что буквально чувствуешь эту тишину.",
        "В такие минуты всегда хочется задержаться тут ещё минут на пять, прежде чем возвращаться в комнату."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "чай",
        "a_mug": "большая кружка",
        "my_hands": "мои ладони",
        "warmth": "тепло",
        "to_unwind": "расслабиться",
        "the_couch": "диван",
        "my_shoes": "моя обувь",
        "the_lamp": "лампа",
        "soft": "мягкий",
        "a_blanket": "плед",
        "tomorrow": "завтра",
        "slowly": "медленно",
        "tired": "уставший",
        "to_steep": "завариваться"
      },
      "quotes": [
        "Какой успокаивающий вкус.",
        "Завтра подождёт.",
        "Наконец-то можно выдохнуть."
      ],
      "flow": [
        "Я в последний раз за сегодня грею воду на тихой кухне и засыпаю травяной чай в свою любимую большую кружку.",
        "Даю ему пару минут завариться и обхватываю керамику обеими ладонями просто ради этого тепла.",
        "Перебираюсь на диван, скидываю обувь и гашу верхний свет, оставляя только одну мягкую лампу.",
        "Укрываю колени пледом, медленно отпиваю и чувствую, как весь долгий день наконец отпускает.",
        "Глаза уже слегка слипаются — это та самая хорошая усталость после по-настоящему прожитого дня.",
        "А всё, что там запланировано на завтра, спокойно подождёт до утреннего света."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "побережье",
        "the_sea": "море",
        "the_water": "вода",
        "warm_sand": "тёплый песок",
        "the_waves": "волны",
        "the_tide": "прилив",
        "the_rocks": "камни",
        "a_boat": "лодка",
        "white": "белый",
        "far_out": "далеко в море",
        "barefoot": "босиком",
        "salt_air": "солёный воздух",
        "a_weekend": "выходные",
        "the_horizon": "горизонт"
      },
      "quotes": [
        "Мне срочно нужны выходные у моря.",
        "Послушай, как шумят волны.",
        "Завтра никаких будильников."
      ],
      "flow": [
        "Взгляд случайно зацепился за выцветшую открытку с побережьем на стене, и я тут же размечтался сбежать к морю.",
        "Знаешь этот момент, когда чувствуешь запах солёного воздуха ещё раньше, чем видишь само море?",
        "Идёшь босиком по тёплому песку, мелкие волны накатывают на берег, а прилив потихоньку подбирается к камням.",
        "Далеко у самого горизонта плывёт крошечная белая лодка, вообще никуда не торопясь.",
        "Просто окунуть ноги в прохладную воду на пару выходных — без рабочих писем и без утренних будильников.",
        "Честно говоря, как закончу сегодня с делами, может, и правда посмотрю билеты на поезд за город."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "магазинчик на углу",
        "sparkling_water": "газированная вода",
        "something_sweet": "что-нибудь сладкое",
        "a_bell": "колокольчик",
        "cold_bottles": "холодные бутылки",
        "a_craving": "внезапное желание",
        "chocolate": "шоколад",
        "dark": "тёмный",
        "the_cashier": "кассир",
        "my_card": "моя карта",
        "a_receipt": "чек",
        "night_air": "прохладный воздух",
        "the_counter": "прилавок",
        "to_hum": "гудеть"
      },
      "quotes": [
        "Только вот эти две вещи.",
        "Чек не нужен, спасибо.",
        "Доброй ночи."
      ],
      "flow": [
        "Я забежал в ярко освещённый магазинчик на углу квартала, потому что ни с того ни с сего захотелось чего-то вкусного.",
        "Над дверью тихо звякает маленький колокольчик, а вдоль задней стены мерно гудит высокий холодильник.",
        "Я достаю бутылку газированной воды из ровного ряда холодных бутылок и зачем-то бреду к полке со сладостями.",
        "Точно ведь шёл только за водой, но каким-то образом в руках оказывается ещё и плитка тёмного шоколада.",
        "У прилавка кассир устало, но дружелюбно улыбается, я прикладываю карту и машу рукой, что чек не нужен.",
        "Выйти обратно в прохладный вечерний воздух с ледяной водой и шоколадкой — прямо маленькая победа."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "мой стол",
        "the_screen": "экран",
        "a_notebook": "блокнот",
        "a_pen": "ручка",
        "my_chair": "мой стул",
        "to_stretch": "потянуться",
        "a_glass": "стакан воды",
        "the_clock": "часы",
        "a_message": "сообщение",
        "a_bird": "птица",
        "outside": "снаружи",
        "a_break": "короткий перерыв",
        "my_jacket": "моя куртка",
        "to_procrastinate": "откладывать на потом"
      },
      "quotes": [
        "Мне срочно нужен короткий перерыв.",
        "Слишком долго уже пялюсь в экран.",
        "Пора подышать свежим воздухом."
      ],
      "flow": [
        "Я сижу за своим столом, смотрю на миллион открытых вкладок на экране и делаю вид, что сейчас разберу почту.",
        "Рядом с клавиатурой лежит открытый блокнот, синяя ручка и наполовину пустой стакан воды.",
        "Я отодвигаю стул, чтобы размять плечи, поднимаю глаза на часы — а два часа будто ветром сдуло.",
        "На телефоне вспыхивает короткое сообщение, а прямо за окном на карниз садится маленькая птичка.",
        "Честно говоря, от бесконечных пикселей в голове уже каша, так что короткий перерыв полностью оправдан.",
        "Сниму-ка я куртку со спинки стула и выйду на улицу минут на десять."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "внезапный дождь",
        "an_umbrella": "зонт",
        "puddles": "лужи",
        "wet_street": "мокрая улица",
        "to_pour": "лить как из ведра",
        "a_stranger": "незнакомец",
        "a_smile": "улыбка",
        "red_coat": "красное пальто",
        "cars": "машины",
        "footprints": "промокшие ботинки",
        "clouds": "тёмные тучи",
        "clearing_up": "проясняется",
        "fresh_air": "свежий воздух",
        "a_reflection": "отражение"
      },
      "quotes": [
        "Конечно же, я забыл зонт.",
        "Через пять минут пройдёт.",
        "Смотри, как блестит вся улица."
      ],
      "flow": [
        "На улице меня накрыл внезапный дождь, а зонт, конечно, остался дома, так что я пережидаю под сухим козырьком магазина.",
        "Сейчас реально льёт как из ведра, и мокрая улица превращается в зеркало из луж и ярких отражений фар.",
        "Рядом незнакомец отряхивает рукав, и мы обмениваемся той самой понимающей полуулыбкой про погоду.",
        "Кто-то в ярком красном пальто перебегает переход и ловко перепрыгивает через поребрик, спасая обувь.",
        "Наверху тёмные тучи уже начинают расходиться с краю — похоже, скоро прояснится.",
        "Честно говоря, свежий воздух сразу после короткого городского ливня пахнет невероятно."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "чистые вещи",
        "a_shirt": "рубашка",
        "warm": "тёплый",
        "socks": "носки",
        "to_fold": "складывать",
        "a_sweater": "свитер",
        "gray": "серый",
        "the_bed": "кровать",
        "a_song": "песня",
        "the_radio": "колонка",
        "the_closet": "шкаф",
        "one_missing": "вечно одного не хватает",
        "tidy": "аккуратно",
        "wrinkled": "помятый"
      },
      "quotes": [
        "Куда опять делся второй носок?",
        "Всё так свежо пахнет.",
        "Ладно, это и правда приятно."
      ],
      "flow": [
        "Я наконец-то вывалил целую гору тёплых чистых вещей на кровать и пообещал себе разобрать их сразу.",
        "Из маленькой колонки в другом углу комнаты льётся классная песня, пока я встряхиваю мягкий серый свитер.",
        "Аккуратно складываю рубашки, пытаюсь разгладить помятые воротники и отношу первую стопку в шкаф.",
        "А потом наступает вечная загадка носков — на дне корзины почему-то всегда не хватает одного.",
        "И всё равно: десять минут, чтобы разложить всё аккуратно — и в комнате сразу легче дышится.",
        "Ну вот, корзина пустая — официально заслужил перерыв."
      ]
    }
  },
  "tr-TR": {
    "cafe-window": {
      "w": {
        "my_cup": "fincanım",
        "my_fav_cup": "en sevdiğim fincanım",
        "another_cup": "bir fincan daha",
        "what_do_i_do": "ne yapsam",
        "another_please": "bir fincan daha, lütfen",
        "to_nod": "başını sallamak",
        "she_turns": "arkasını dönüyor",
        "on_the_table": "masanın üstünde",
        "i_wait": "bekliyorum",
        "a_book": "bir kitap",
        "green": "yeşil",
        "a_computer": "bir bilgisayar",
        "the_window": "pencere",
        "a_dog": "bir köpek",
        "steam": "buhar"
      },
      "quotes": [
        "Bir fincan daha, lütfen.",
        "Burası bugün ne kadar sakinmiş.",
        "Biraz daha oturayım bari."
      ],
      "flow": [
        "Köşedeki küçük kafede tam pencere kenarına yerleştim, en sevdiğim fincanım şimdiden bitmiş bile.",
        "Baristayla göz göze geliyoruz, hafifçe başını sallayıp kahve makinesine doğru arkasını dönüyor.",
        "Beklerken fincanımı ahşap masanın üstüne bırakıp şöyle bir içeridekileri izliyorum.",
        "Saksıdaki bitkinin yanında bir adam kalın, yeşil kapaklı bir kitaba dalmış, hemen yanında biri de dizüstü bilgisayarında harıl harıl bir şeyler yazıyor.",
        "Camın dışında ufak bir köpek kaldırımdan tıpış tıpış geçerken tezgâhın arkasından sıcak buhar yükseliyor.",
        "Açıkçası böyle sakin sabahlar insana az önce neye yetişmeye çalıştığını tamamen unutturuyor."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "mutfak",
        "the_light": "ışık",
        "hot_water": "sıcak su",
        "to_boil": "kaynamak",
        "the_fridge": "buzdolabı",
        "empty": "bomboş",
        "cold_water": "soğuk su",
        "a_lemon": "bir limon",
        "a_spoon": "bir kaşık",
        "the_window": "pencere",
        "the_street": "sokak",
        "my_keys": "anahtarlarım",
        "the_door": "kapı",
        "sleepy": "uykulu",
        "to_yawn": "esnemek"
      },
      "quotes": [
        "Önce bir kahve şart.",
        "İçeride hiçbir şey kalmamış.",
        "Dışarı çıkma vakti geldi."
      ],
      "flow": [
        "Mutfakta yalınayak dikilmişim, sabah ışığı sonunda tezgâhın üstüne vurmaya başladı.",
        "Kahve için sıcak su koyuyorum, sonra da gece mucizevi bir şeyler belirdi mi diye buzdolabını açıyorum.",
        "Hiç şansım yok, içeride soğuk suyla yarım bir limondan başka neredeyse hiçbir şey yok, bomboş.",
        "Kupamı küçük bir kaşıkla yavaş yavaş karıştırıp açık pencerenin kenarına yaslanıyorum, aşağıda sokağın uyanışını dinliyorum.",
        "Koridorda komşunun kapısı tık diye kapanıyor, sokaktan da gürültüyle bir dağıtım aracı geçiyor.",
        "Tamam, hâlâ biraz uykuluyum ama anahtarlarımı kapıp dışarıda düzgün bir kahvaltı yapmak çok daha mantıklı geliyor."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "taze ekmek",
        "the_smell": "koku",
        "the_sidewalk": "kaldırım",
        "a_line": "bir sıra",
        "behind_glass": "camın arkasında",
        "warm": "sıcacık",
        "sweet": "tatlı",
        "to_whisper": "fısıldaşmak",
        "my_turn": "benim sıram",
        "two_of_these": "şundan iki tane",
        "a_paper_bag": "bir kese kâğıdı",
        "a_piece": "bir parça",
        "crunchy": "çıtır çıtır",
        "the_corner": "köşe başı"
      },
      "quotes": [
        "Şundan iki tane alabilir miyim?",
        "Bunlar hâlâ sıcak mı?",
        "İnanılmaz güzel kokuyor."
      ],
      "flow": [
        "Kaldırıma adımımı attığım an, köşedeki fırından gelen taze ekmek kokusu ta yarım sokak öteden burnuma çarpıyor.",
        "Kapıdan dışarı taşan kısa bir sıra şimdiden oluşmuş, herkes boynunu uzatıp camın arkasında neler var diye bakıyor.",
        "Önümde yaşlı bir teyze fırıncıyla fısıldaşıp fırından yeni çıkmış sıcacık, nar gibi kızarmış tepsiyi gösteriyor.",
        "Sonunda benim sıram gelince o tatlı çöreklerden iki tane istiyorum, hemen kahverengi bir kese kâğıdına koyup uzatıyorlar.",
        "Kese kâğıdı avucumda hâlâ sıcacık, daha köşe başına varmadan çıtır çıtır ucundan bir parça koparıp yiyorum.",
        "Elinde sıcacık ekmekle eve yürümek, burada yaşamanın gerçekten en güzel küçük keyiflerinden biri."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "bir çanta",
        "tomatoes": "domates",
        "red": "kırmızı",
        "ripe": "olgun",
        "peaches": "şeftali",
        "a_taste": "bir tadımlık",
        "fresh": "taze",
        "bread": "ekmek",
        "too_much": "fazla",
        "i_pay": "ödüyorum",
        "heavy": "ağır",
        "the_vendor": "satıcı",
        "a_bunch": "bir demet",
        "to_weigh": "tartmak"
      },
      "quotes": [
        "Bunların kilosu ne kadar?",
        "Bunlar bayağı olgun görünüyor.",
        "Hepsi bu kadar, sağ olun."
      ],
      "flow": [
        "Bez çantamı kapıp semt pazarına sadece birkaç tane olgun kırmızı domates alacağım diye yemin ederek girdim.",
        "Tabii kasaların arkasındaki satıcı hemen bir dilim şeftali uzatıp tadına bakmamı söylüyor, o da resmen bal gibi tatlı.",
        "Bir bakmışım planımda hiç olmayan taze otlar, bir demet yeşillik ve çıtır kabuklu bir ekmek de çantaya girmiş.",
        "Eski asma terazide her şeyi tartarken bir yandan da arkamda bekleyen müşteriyle şakalaşıyor.",
        "Ahşap tezgâhta hesabı ödeyip bez çantayı omzuma atınca yine gereğinden fazla şey aldığımı fark ediyorum.",
        "Çanta o kadar ağır ki kolum şimdiden spor yaptı, belli ki bu akşam evde gerçek yemek pişecek."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "bir bank",
        "the_trees": "ağaçlar",
        "the_wind": "rüzgâr",
        "the_grass": "çimler",
        "to_rustle": "hışırdamak",
        "the_sun": "güneş",
        "a_ball": "bir top",
        "blue": "mavi",
        "a_dog": "bir köpek",
        "a_bicycle": "bir bisiklet",
        "the_path": "patika",
        "cold_drink": "soğuk bir şeyler",
        "no_rush": "hiç acele etmeden",
        "a_shadow": "gölge"
      },
      "quotes": [
        "Dışarıda olmak için ne güzel bir gün.",
        "Burada kimsenin acelesi yok.",
        "Bu ağaçların altında oturmaya bayılıyorum."
      ],
      "flow": [
        "Bugün evde tıkılıp kalmak hiç içime sinmedi, ben de parka gelip ağaçların altında boş bir ahşap banka kendimi bıraktım.",
        "Hafif bir rüzgâr tepedeki yaprakları kımıldattıkça çimlerin üstünde güneşle gölge oyun oynuyor.",
        "Sol tarafımda iki çocuk parlak mavi bir topun peşinden koşuyor, koca tembel bir köpekse yerinden bir santim bile kıpırdamıyor.",
        "Çakıl patikadan biri bisikletle süzülüp geçiyor, virajda ufak zilini şöyle bir çalıyor.",
        "Ayaklarımı uzatıp hiç acele etmeden ellerinde soğuk içecekleri ve kitaplarıyla yürüyen insanları izliyorum.",
        "Açık havada şurada beş dakika oturmak bile insanın kafasını tamamen sıfırlıyor."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "yağmur",
        "old_books": "eski kitaplar",
        "shelves": "raflar",
        "to_browse": "göz gezdirmek",
        "a_novel": "bir roman",
        "yellow": "sarı",
        "a_page": "bir sayfa",
        "the_middle": "ortası",
        "a_cat": "bir kedi",
        "sleeping": "uyuyor",
        "quiet": "sessiz",
        "the_roof": "çatı",
        "the_door": "kapı",
        "dust": "toz"
      },
      "quotes": [
        "İçerisi mis gibi eski kâğıt kokuyor.",
        "Böyle yağmurlu öğleden sonralara bayılıyorum.",
        "Bir dakika şöyle bir bakınıp çıkacağım."
      ],
      "flow": [
        "Çatıya hafiften yağmur pıtırdamaya başlar başlamaz kendimi mahalledeki şu küçücük sahafa attım.",
        "Daracık dükkân yerden tavana kadar eski kitaplarla ve gıcırdayan ahşap raflarla tıklım tıklım dolu.",
        "Aklımda hiç liste olmadan şöyle amaçsızca göz gezdirmeyi, parmaklarımı solmuş sırtlarda dolaştırmayı çok seviyorum.",
        "Kapağı iyice yıpranmış sarı, ince bir roman çekip tam ortasından rastgele bir sayfa açıyorum.",
        "Arka köşede koca bir dükkân kedisi dergi yığınının üstüne kıvrılmış mışıl mışıl uyuyor.",
        "İçerisi o kadar sessiz ki ön cama vuran her bir yağmur damlasının sesini tek tek duyabiliyorsun."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "tren",
        "a_seat": "bir koltuk",
        "the_window": "pencere",
        "the_doors": "kapılar",
        "the_station": "istasyon",
        "to_sway": "sallanmak",
        "outside": "dışarıda",
        "a_backpack": "bir sırt çantası",
        "their_phone": "telefon",
        "two_stops": "iki durak",
        "the_sky": "gökyüzü",
        "rooftops": "çatılar",
        "my_stop": "benim durağım",
        "a_bridge": "bir köprü"
      },
      "quotes": [
        "Son iki durak kaldı.",
        "Şehrin akıp gidişini izlemeyi seviyorum.",
        "Neredeyse geldik."
      ],
      "flow": [
        "Şehrin öbür ucuna giden trene yetiştim, bir de şansıma tam pencere kenarında boş bir koltuk kaptım.",
        "Kapılar yumuşak bir uyarı sesiyle kapanıp istasyondan ayrılıyoruz, virajda bütün vagon hafifçe sallanıyor.",
        "Camın dışında mahalleler akıp gidiyor; küçücük balkonlar, köşe başı dükkânlar ve renk renk asılı çamaşırlar.",
        "Koridorun karşısında biri sırt çantasına yaslanmış yarı uyukluyor, öbür yanda başka biri telefonundaki mesaja bakıp gülümsüyor.",
        "Geniş bir köprünün üzerinden süzülürken çatıların üstünde gökyüzü iyice açılıyor, artık sadece iki durak kaldı.",
        "Kulaklığımı takıp kapıların yanına doğru kalkıyorum ve kendi durağımı bekliyorum."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "gökyüzü",
        "orange": "turuncu",
        "streetlights": "sokak lambaları",
        "the_air": "hava",
        "cool": "serin",
        "twilight": "alacakaranlık",
        "sidewalk_tables": "dışarıdaki masalar",
        "glasses": "bardaklar",
        "laughing": "gülüyor",
        "a_balcony": "bir balkon",
        "my_pockets": "ceplerim",
        "garlic": "sarımsak",
        "my_building": "benim binam",
        "to_flicker": "ışıldamak"
      },
      "quotes": [
        "Günün en sevdiğim saati tam da bu.",
        "Hava sonunda biraz serinledi.",
        "Eve neredeyse geldim."
      ],
      "flow": [
        "Gökyüzü tam o koyu şeftali turuncusuna dönerken mahallede ağırdan alarak eve doğru yürüyorum.",
        "Cadde boyunca sokak lambaları birer birer yanmaya başlarken akşam havası sonunda serinliyor.",
        "İnsanlar şimdiden dışarıdaki masalara taşmış, bardaklar tokuşuyor, ikinci kattaki bir balkondan kahkaha sesleri geliyor.",
        "İki elimi ceplerime sokup en sevdiğim sakin ara sokağa sapıyorum.",
        "Açık bir mutfak penceresinden kavrulan sarımsakla soğan kokusu yayılıyor, burnuma gelir gelmez karnım acıkıyor.",
        "Benim binaya iki sokak kaldı; açıkçası bu şehrin alacakaranlığına insan hiç doyamıyor."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "müzik",
        "garlic": "sarımsak",
        "onion": "soğan",
        "olive_oil": "zeytinyağı",
        "the_pan": "tava",
        "to_simmer": "kısık ateşte pişmek",
        "the_heat": "ocak",
        "salt": "tuz",
        "a_spoon": "bir kaşık",
        "i_taste": "tadına bakıyorum",
        "lemon": "limon",
        "a_bowl": "bir kâse",
        "warm_food": "sıcak yemek",
        "a_pinch": "bir tutam"
      },
      "quotes": [
        "Şimdiden şahane kokmaya başladı.",
        "Bir fiske daha tuz yeter.",
        "Yemek hazır."
      ],
      "flow": [
        "Mutfakta kısık sesle güzel bir müzik açtım, ahşap tahtada soğanla sarımsağı doğramaya başladım.",
        "Tavada zeytinyağı hafiften parlamaya başlıyor, sarımsak sıcakla buluştuğu an bütün ev mis gibi yuva kokuyor.",
        "Ben de bir iki tabak durularken her şey kısık ateşte yavaş yavaş pişsin diye ocağın altını kısıyorum.",
        "Tahta kaşıkla şöyle bir tadına bakıyorum, sadece ufak bir tutam tuzla birkaç damla limon istiyor.",
        "Evde basit bir şeyler pişirmek, yarım saat sipariş menülerinde dolanmaktan her zaman çok daha iyi hissettiriyor.",
        "Raftan büyük bir kâse indirip sıcak yemeği dolduruyorum ve masaya doğru götürüyorum."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "bir masa",
        "a_friend": "bir arkadaş",
        "late": "geç kalmış",
        "a_drink": "bir içecek",
        "olives": "zeytin",
        "to_toast": "kadeh tokuşturmak",
        "next_table": "yan masa",
        "a_movie": "bir film",
        "the_waiter": "garson",
        "a_tray": "bir tepsi",
        "my_phone": "telefonum",
        "five_minutes": "beş dakika",
        "the_chairs": "sandalyeler",
        "to_gesticulate": "el kol sallamak"
      },
      "quotes": [
        "Geldim sayılır, beş dakika.",
        "Her zamankinden olsun, lütfen.",
        "Sonunda görüşebildik, ne iyi oldu."
      ],
      "flow": [
        "Köşedeki kaldırımda ufak yuvarlak bir masa kaptım, beklendiği üzere yine on dakika geç kalan arkadaşımı bekliyorum.",
        "Sokağı izlerken atıştırırım diye şimdiden soğuk bir içecek ve küçük bir tabak zeytin söyledim bile.",
        "Hemen yan masada iki kişi dün akşam izledikleri bir filmi hararetle tartışıyor.",
        "Garson sandalyelerin arasından tek elinde dolu tepsiyle tek damla dökmeden ustaca süzülüp geçiyor.",
        "Derken masada telefonumun ekranı yanıyor ve klasik mesaj düşüyor: geldim sayılır, beş dakika.",
        "Açıkçası sokak insan izlemek için bu kadar keyifliyken beklemek hiç de dert olmuyor."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "balkon",
        "a_breeze": "bir esinti",
        "the_moon": "ay",
        "clouds": "bulutlar",
        "to_linger": "biraz daha oyalanmak",
        "across_street": "karşı sokakta",
        "a_window": "bir pencere",
        "warm_light": "sıcak bir ışık",
        "far_away": "uzaklarda",
        "the_plants": "çiçekler",
        "the_dark": "karanlık",
        "quiet": "sessiz",
        "stars": "yıldızlar",
        "silence": "dinginlik"
      },
      "quotes": [
        "Gece havası ne iyi geldi.",
        "Sokak bir anda nasıl da sessizleşti.",
        "Bir dakika daha burada durayım."
      ],
      "flow": [
        "Şehir sonunda hafif bir akşam uğultusuna bürününce nefes almak için balkona çıktım.",
        "Yumuşak bir esinti korkulukları yalayıp geçerken ince bulutların ardından ay kendini gösteriyor.",
        "Karşı sokakta tek bir mutfak penceresinden sıcak bir ışık sızıyor, belli ki biri geç saatte yemek hazırlıyor.",
        "Caddenin çok uzaklarından tek bir motorun sesi gelip karanlıkta usulca kayboluyor.",
        "Kenardaki saksı çiçekleri hafifçe sallanıyor, etraf o kadar sessiz ki insan bu dinginliği resmen hissediyor.",
        "Böyle anlarda içeri girmeden şurada beş dakika daha oyalanasım geliyor."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "çay",
        "a_mug": "büyük bir kupa",
        "my_hands": "ellerim",
        "warmth": "sıcaklık",
        "to_unwind": "gevşemek",
        "the_couch": "koltuk",
        "my_shoes": "ayakkabılarım",
        "the_lamp": "lamba",
        "soft": "yumuşak",
        "a_blanket": "bir battaniye",
        "tomorrow": "yarın",
        "slowly": "yavaş yavaş",
        "tired": "yorgun",
        "to_steep": "demlenmek"
      },
      "quotes": [
        "İçimi nasıl rahatlattı anlatamam.",
        "Yarın bekleyebilir.",
        "Sonunda gevşeme vakti."
      ],
      "flow": [
        "Sessiz mutfakta son bir kez su ısıtıp en sevdiğim büyük kupaya bitki çayı atıyorum.",
        "Bir iki dakika demlenmesini bekleyip sırf o sıcaklığı hissetmek için iki elimle seramik kupayı sarıyorum.",
        "Kupamı alıp koltuğa geçiyorum, ayakkabılarımı çıkarıp tavan ışığını söndürüyorum, sadece yumuşak bir lamba kalıyor.",
        "Dizlerime bir battaniye çekip yavaş yavaş yudumlarken bütün günün yorgunluğu sonunda gevşemeye başlıyor.",
        "Gözlerim artık biraz yorgun ama gerçekten dolu dolu geçen bir günün o tatlı yorgunluğu bu.",
        "Yarının listesinde ne varsa hepsi sabah ışığı çıkana kadar bekleyebilir."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "sahil",
        "the_sea": "deniz",
        "the_water": "su",
        "warm_sand": "sıcak kum",
        "the_waves": "dalgalar",
        "the_tide": "gelgit",
        "the_rocks": "kayalar",
        "a_boat": "bir tekne",
        "white": "beyaz",
        "far_out": "çok açıklarda",
        "barefoot": "yalınayak",
        "salt_air": "tuzlu hava",
        "a_weekend": "bir hafta sonu",
        "the_horizon": "ufuk çizgisi"
      },
      "quotes": [
        "Deniz kenarında bir hafta sonuna acil ihtiyacım var.",
        "Şu dalgaların sesini dinle.",
        "Yarın sıfır alarm."
      ],
      "flow": [
        "Duvardaki solmuş sahil kartpostalına gözüm ilişti, anında deniz kenarına kaçma hayalleri kurmaya başladım.",
        "Daha denizi görmeden o tuzlu havayı içine çektiğin anı bilirsin ya, tam da onu özledim.",
        "Yalınayak sıcak kumda yürümek, minik dalgalar kıyıya vururken suların kayalara doğru sokulmasını izlemek.",
        "Çok açıklarda, ufuk çizgisine yakın bir yerde tek başına ufacık beyaz bir tekne hiç acelesi olmadan süzülüyor.",
        "Sıfır e-posta, sıfır sabah alarmı; sadece bir hafta sonu boyunca ayaklarını serin suya sokmak.",
        "Doğrusunu istersen bugün işlerimi bitirince şehir dışına tren biletlerine gerçekten bir bakabilirim."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "köşedeki bakkal",
        "sparkling_water": "maden suyu",
        "something_sweet": "tatlı bir şeyler",
        "a_bell": "bir zil",
        "cold_bottles": "soğuk şişeler",
        "a_craving": "canı çekmek",
        "chocolate": "çikolata",
        "dark": "bitter",
        "the_cashier": "kasiyer",
        "my_card": "kartım",
        "a_receipt": "bir fiş",
        "night_air": "serin hava",
        "the_counter": "tezgâh",
        "to_hum": "vızıldamak"
      },
      "quotes": [
        "Sadece bu ikisi.",
        "Fişe gerek yok, teşekkürler.",
        "İyi akşamlar."
      ],
      "flow": [
        "Hiç yoktan canım bir şeyler çekince sokağın aşağısındaki ışıl ışıl köşedeki bakkala daldım.",
        "Kapının üstündeki ufak zil çınlıyor, arka duvardaki koca soğutucu da usul usul vızıldıyor.",
        "Soğuk şişelerin dizili olduğu dolaptan bir maden suyu alıp elimi kolumu sallayarak atıştırmalık reyonuna geçiyorum.",
        "Kesinlikle sadece su almaya girmiştim ama bir şekilde elime bir de bitter çikolata tutuşturulmuş gibi oluyor.",
        "Tezgâhta kasiyer yorgun ama samimi bir gülümsemeyle bakıyor, kartımı okutup fiş istemediğimi söylüyorum.",
        "Elimde soğuk su ve çikolatayla serin gece havasına geri çıkmak ufak bir zafer gibi hissettiriyor."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "masam",
        "the_screen": "ekran",
        "a_notebook": "bir defter",
        "a_pen": "bir kalem",
        "my_chair": "sandalyem",
        "to_stretch": "gerinmek",
        "a_glass": "bir bardak su",
        "the_clock": "saat",
        "a_message": "bir mesaj",
        "a_bird": "bir kuş",
        "outside": "dışarıda",
        "a_break": "kısa bir mola",
        "my_jacket": "ceketim",
        "to_procrastinate": "ertelemek"
      },
      "quotes": [
        "Kısa bir molaya ihtiyacım var.",
        "Buna çok uzun süredir bakıyorum.",
        "Biraz temiz hava alma vakti."
      ],
      "flow": [
        "Masamın başında ekranda bir sürü açık sekmeye bakıp güya gelen kutumu temizleyecekmiş gibi yapıyorum.",
        "Klavyenin yanında açık bir defter, mavi bir kalem ve yarısı içilmiş bir bardak su duruyor.",
        "Omuzlarımı açmak için sandalyemi geriye itip saate bir bakıyorum, iki saat neredeyse buhar olup uçmuş.",
        "Telefonuma kısa bir mesaj düşüyor, tam o sırada pencerenin dışında pervaza minicik bir kuş konuyor.",
        "Açıkçası ekrana bakmaktan beynim çorbaya döndü, kısa bir mola vermeyi sonuna kadar hak ettim.",
        "Sandalyenin arkasından ceketimi alıp şöyle bir on dakika dışarı çıkayım en iyisi."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "ani yağmur",
        "an_umbrella": "bir şemsiye",
        "puddles": "su birikintileri",
        "wet_street": "ıslak sokak",
        "to_pour": "bardaktan boşanırcasına yağmak",
        "a_stranger": "bir yabancı",
        "a_smile": "bir gülümseme",
        "red_coat": "kırmızı bir palto",
        "cars": "arabalar",
        "footprints": "ıslak ayakkabılar",
        "clouds": "kara bulutlar",
        "clearing_up": "açılıyor",
        "fresh_air": "temiz hava",
        "a_reflection": "bir yansıma"
      },
      "quotes": [
        "Tabii ki şemsiyemi unuttum.",
        "Beş dakikaya geçer.",
        "Sokak nasıl da parladı baksana."
      ],
      "flow": [
        "Yanımda şemsiye yokken sokakta ani bir yağmura yakalandım, ben de bir dükkânın kuru tentesinin altına sığındım.",
        "Şu an gerçekten bardaktan boşanırcasına yağıyor, ıslak sokak su birikintileri ve araba yansımalarıyla kocaman bir aynaya döndü.",
        "Yanımda duran bir yabancı kolunu silkeliyor, havayla ilgili o malum hafif gülümsemeyle bakışıyoruz.",
        "Parlak kırmızı paltolu biri ayakkabılarını ıslatmamak için kaldırım kenarından zıplayarak yaya geçidinden koşturuyor.",
        "Tepede kara bulutlar kenardan hafiften aralanmaya başladı bile, hava çabucak açılacak gibi görünüyor.",
        "Açıkçası kısa bir şehir yağmurundan hemen sonra gelen o temiz havanın kokusu gibisi yok."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "temiz çamaşırlar",
        "a_shirt": "bir gömlek",
        "warm": "sıcacık",
        "socks": "çoraplar",
        "to_fold": "katlamak",
        "a_sweater": "bir kazak",
        "gray": "gri",
        "the_bed": "yatak",
        "a_song": "bir şarkı",
        "the_radio": "hoparlör",
        "the_closet": "dolap",
        "one_missing": "hep biri kayıp",
        "tidy": "derli toplu",
        "wrinkled": "kırışık"
      },
      "quotes": [
        "Bu çorabın öbür teki nereye gitti yine?",
        "Her şey mis gibi temiz kokuyor.",
        "Tamam, bu gerçekten iyi hissettirdi."
      ],
      "flow": [
        "Sonunda koca bir dağ gibi sıcacık temiz çamaşırı yatağın üstüne boşaltıp bu sefer hemen katlayacağıma söz verdim.",
        "Odanın öbür ucundaki ufak hoparlörden güzel bir şarkı çalarken yumuşacık gri bir kazağı silkeliyorum.",
        "Gömlekleri tek tek düzgünce üst üste dizip kırışık yakalarını elimle düzeltiyorum, ilk yığını dolaba taşıyorum.",
        "Sonra geliyor evrenin o büyük çorap bilmecesi; sepetin dibinde nedense hep bir tanesi kayıp çıkıyor.",
        "Yine de her şeyi derli toplu kaldırıp yerleştirmek sadece on dakika sürüyor ve bütün oda nefes alıyor.",
        "Tamamdır, sepet boşaldı, bu da resmen bir molayı hak ettiğim anlamına gelir."
      ]
    }
  },
  "ar-SA": {
    "cafe-window": {
      "w": {
        "my_cup": "كوبي",
        "my_fav_cup": "كوبي المفضّل",
        "another_cup": "كوب ثاني",
        "what_do_i_do": "إيش أسوي",
        "another_please": "كوب ثاني لو سمحتي",
        "to_nod": "يهز راسه",
        "she_turns": "تلف وترجع",
        "on_the_table": "على الطاولة",
        "i_wait": "أستنى",
        "a_book": "كتاب",
        "green": "أخضر",
        "a_computer": "كمبيوتر",
        "the_window": "الشباك",
        "a_dog": "كلب صغير",
        "steam": "البخار"
      },
      "quotes": [
        "كوب ثاني لو سمحتي.",
        "المكان هادي مرّة اليوم.",
        "شكلي بأقعد هنا شوي زيادة."
      ],
      "flow": [
        "جالس عند الشباك في مقهى الحارة الصغير هذا، وكوبي المفضّل خلص من بدري وأنا مو حاس.",
        "لمحت الباريستا بعيني، هزّت راسها بخفّة ولفت راجعة على مكينة الإسبريسو عشان تضبط لي واحد ثاني.",
        "وأنا أستنى، حطيت كوبي على الطاولة الخشب وخليت عيني تسرح شوي في تفاصيل المكان.",
        "هناك عند النبتة فيه واحد مندمج مع كتاب سميك غلافه أخضر، وجنبه أحد ثاني يكتب بسرعة على اللابتوب.",
        "برا القزاز مرّ كلب صغير يتمشى على الرصيف، وفي نفس اللحظة البخار الدافي طالع من ورا الكاونتر.",
        "بصراحة، صباحيات هادية زي كذا تنسّيك أي عجلة كنت حاس فيها من أول اليوم."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "المطبخ",
        "the_light": "النور",
        "hot_water": "موية حارة",
        "to_boil": "يغلي",
        "the_fridge": "الثلاجة",
        "empty": "فاضية",
        "cold_water": "موية باردة",
        "a_lemon": "ليمونة",
        "a_spoon": "ملعقة",
        "the_window": "الشباك",
        "the_street": "الشارع",
        "my_keys": "مفاتيحي",
        "the_door": "الباب",
        "sleepy": "نعسان",
        "to_yawn": "يتثاءب"
      },
      "quotes": [
        "لازم قهوة قبل أي شي.",
        "ما في ولا شي هنا.",
        "يلا، وقت أطلع برا."
      ],
      "flow": [
        "واقف حافي في المطبخ، ونور الصبح أخيراً بدا يدخل ويمتد على الرخامة بهدوء.",
        "حطيت موية حارة تغلي عشان القهوة، وفتحت الثلاجة على أمل ألقى شي طلع فجأة من الليل.",
        "ولا فيه أمل، الثلاجة شبه فاضية ما فيها غير قارورة موية باردة ونص ليمونة مسكينة.",
        "قلّبت كوبي على مهلي بملعقة صغيرة، وسندت عند الشباك المفتوح أسمع الشارع وهو يصحى تحت.",
        "باب واحد من الجيران انقفل في الممر، وسيارة توصيل مرّت بصوتها الخفيف في أول الحارة.",
        "خلاص، لسه نعسان شوي، فآخذ مفاتيحي وأنزل أجيب لي فطور زي الناس أحسن بكثير."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "خبز طازج",
        "the_smell": "الريحة",
        "the_sidewalk": "الرصيف",
        "a_line": "طابور",
        "behind_glass": "ورا القزاز",
        "warm": "دافي",
        "sweet": "حالي",
        "to_whisper": "يهمس بهدوء",
        "my_turn": "دوري",
        "two_of_these": "اثنين من هذا لو سمحت",
        "a_paper_bag": "كيس ورق",
        "a_piece": "قطعة",
        "crunchy": "مقرمش",
        "the_corner": "الزاوية"
      },
      "quotes": [
        "اثنين من هذا لو سمحت.",
        "لسه دافية ولا بردت؟",
        "يا الله، الريحة تجنّن."
      ],
      "flow": [
        "أول ما خطيت على الرصيف، ريحة الخبز الطازج من مخبز الزاوية وصلتني من نص الشارع.",
        "لقيت فيه طابور خفيف طالع لبرا الباب، والكل يمد راسه عشان يشوف إيش الموجود ورا القزاز.",
        "قدامي خالة كبيرة تهمس بهدوء مع الخباز وتأشر على صينية توّها طالعة من الفرن دافية وذهبية.",
        "لما أخيراً جاء دوري، طلبت اثنين من هالفطاير الحالية، وعلى طول حطّوها لي في كيس ورق بني.",
        "الكيس لسه حار على كف يدي، وبصراحة قطعت لي طرف مقرمش قبل حتى ما أوصل لزاوية الشارع.",
        "الرجعة للبيت ومعك خبز دافي في يدك والله من أحلى متع الحارة البسيطة."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "كيس قماش",
        "tomatoes": "طماطم",
        "red": "حمراء",
        "ripe": "مستوية",
        "peaches": "خوخ",
        "a_taste": "ذوقة صغيرة",
        "fresh": "طازج",
        "bread": "خبز",
        "too_much": "زيادة عن اللزوم",
        "i_pay": "أحاسب",
        "heavy": "ثقيل",
        "the_vendor": "البيّاع",
        "a_bunch": "حزمة",
        "to_weigh": "يوزن"
      },
      "quotes": [
        "بكم الكيلو من هذي؟",
        "شكلها مرّة مستوية وحلوة.",
        "بس كذا، يعطيك العافية."
      ],
      "flow": [
        "دخلت سوق الحارة ومعي كيس قماش واحد وأنا حالف إني ما أبغى غير حبتين طماطم حمراء ومستوية.",
        "طبعاً البيّاع اللي ورا الصناديق على طول مدّ لي شريحة خوخ عشان أذوقها، وطلعت حالية بشكل مو طبيعي.",
        "وفجأة لقيت نفسي أزيد ورقيات طازجة، وحزمة نعناع، ورغيف خبز مقرمش ما كان في الخطة أبداً.",
        "وزن لي الأغراض كلها على الميزان القديم المعلّق وهو يسولف ويضحك مع الزبون اللي وراي.",
        "حاسبت عند الطاولة الخشب ورفعت الكيس على كتفي، واكتشفت إني كالعادة اشتريت زيادة عن اللزوم.",
        "ذراعي صارت تتمرن من كثر ما الكيس ثقيل، يعني الليلة خلاص لازم أطبخ عشا حقيقي في البيت."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "مقعد خشب",
        "the_trees": "الشجر",
        "the_wind": "الهواء",
        "the_grass": "العشب",
        "to_rustle": "يخشخش",
        "the_sun": "الشمس",
        "a_ball": "كورة",
        "blue": "زرقاء",
        "a_dog": "كلب",
        "a_bicycle": "سيكل",
        "the_path": "الممشى",
        "cold_drink": "مشروب بارد",
        "no_rush": "على أقل من مهلي",
        "a_shadow": "الظل"
      },
      "quotes": [
        "يا زين الجو للجلسة برا اليوم.",
        "ما أحد مستعجل هنا أبداً.",
        "أحب القعدة تحت هالشجر."
      ],
      "flow": [
        "رميت نفسي على مقعد خشب فاضي تحت الشجر في الحديقة، لأن الجلسة داخل البيت اليوم حرام والله.",
        "نسمة هواء خفيفة تحرك الورق فوق راسي، وترسم بقع شمس وظل تتحرك بهدوء فوق العشب.",
        "على يساري ولدين يلاحقون كورة زرقاء، وقدامهم كلب كبير كسلان رافض يتحرك من مكانه شبر واحد.",
        "مرّ واحد على الممشى راكب سيكل، وضرب الجرس الصغير ضربة وحدة لطيفة قبل اللفة.",
        "مدّيت رجولي على أقل من مهلي وأنا أتفرج على الناس اللي يمشون ومعهم مشروبات باردة وكتب.",
        "خمس دقايق بس في الهواء الطلق كذا كفيلة تصفي راسي من كل شي."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "المطر",
        "old_books": "كتب قديمة",
        "shelves": "الرفوف",
        "to_browse": "يتصفّح",
        "a_novel": "رواية",
        "yellow": "أصفر",
        "a_page": "صفحة",
        "the_middle": "النص",
        "a_cat": "قطة",
        "sleeping": "نايمة",
        "quiet": "هادي",
        "the_roof": "السقف",
        "the_door": "الباب",
        "dust": "غبار"
      },
      "quotes": [
        "ريحة الورق القديم هنا تفتح النفس.",
        "أعشق عصريات المطر اللي زي كذا.",
        "بس بأخذ لفة سريعة وأتفرج."
      ],
      "flow": [
        "دخلت هالمكتبة الصغيرة في الحارة في نفس اللحظة اللي بدا فيها المطر الخفيف يطق على السقف.",
        "المكان كله ضيّق ودافي، ومليان من الأرض للسقف بكتب قديمة ورفوف خشب تصرّ شوي إذا لمستها.",
        "أحب أتصفّح كذا بدون خطة، أمرّر أصابعي على الكعوب الباهتة لين يشدني عنوان غريب.",
        "سحبت رواية نحيفة غلافها أصفر قديم، وفتحتها على طول على صفحة عشوائية في النص.",
        "في الزاوية اللي ورا لقيت قطة المحل الكبيرة نايمة ومكورّة نفسها فوق كومة مجلات.",
        "المكان هادي لدرجة إنك تسمع كل قطرة مطر تضرب القزاز اللي عند الباب."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "القطار",
        "a_seat": "كرسي فاضي",
        "the_window": "الشباك",
        "the_doors": "الأبواب",
        "the_station": "المحطة",
        "to_sway": "يتمايل",
        "outside": "برا",
        "a_backpack": "شنطة ظهر",
        "their_phone": "جواله",
        "two_stops": "محطتين",
        "the_sky": "السماء",
        "rooftops": "أسطح البيوت",
        "my_stop": "محطتي",
        "a_bridge": "جسر"
      },
      "quotes": [
        "باقي محطتين بس.",
        "أحب أتفرج على المدينة وهي تمر.",
        "خلاص قربنا نوصل."
      ],
      "flow": [
        "لحقت القطار اللي يقطع المدينة، ويا حظي لقيت لي كرسي فاضي على طول جنب الشباك.",
        "الأبواب تسكّرت بصوت رنّة خفيفة، وطلعنا من المحطة والعربة كلها تتمايل بشويش مع اللفة.",
        "برا القزاز الحواري تمر قدام عيني، بلكونات صغيرة ودكاكين زوايا وملابس منشورة بألوانها.",
        "في الجهة الثانية واحد شبه نايم ومسنّد على شنطة ظهره، واللي جنبه يبتسم وهو يقرأ رسالة في جواله.",
        "باقي محطتين بس وحنا نعدّي فوق جسر عريض والسماء تنفتح قدامنا فوق أسطح البيوت.",
        "حطيت سماعاتي وقمت وقفت قريب من الأبواب أستنى محطتي."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "السماء",
        "orange": "برتقالي",
        "streetlights": "أنوار الشارع",
        "the_air": "الهواء",
        "cool": "براد",
        "twilight": "المغرب",
        "sidewalk_tables": "الطاولات اللي برا",
        "glasses": "كاسات",
        "laughing": "يضحك",
        "a_balcony": "بلكونة",
        "my_pockets": "جيوبي",
        "garlic": "ثوم",
        "my_building": "عمارتي",
        "to_flicker": "ينوّر"
      },
      "quotes": [
        "هذا أحلى وقت في اليوم عندي.",
        "أخيراً الهواء صار براد.",
        "خلاص قربت أوصل البيت."
      ],
      "flow": [
        "راجع البيت على مهلي في الحارة في نفس اللحظة اللي السماء قلبت فيها برتقالي دافي رهيب.",
        "أنوار الشارع بدت تنوّر واحد ورا الثاني على طول الطريق، والهواء أخيراً انكسر حره وصار براد.",
        "الناس بدوا يتجمعون على الطاولات اللي برا، صوت الكاسات خفيف، وفيه أحد يضحك من بلكونة في الدور الثاني.",
        "دخلت يديني الثنتين في جيوبي ومشيت مع الشارع الجانبي الهادي اللي أفضّله دايم.",
        "من شباك مطبخ مفتوح طلعت ريحة ثوم وبصل محموسة، وعلى طول فتحت شهيتي للعشا.",
        "باقي بس لفتين وأوصل عمارتي، وبصراحة وقت المغرب في هالمدينة عمره ما ينمل منه."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "موسيقى",
        "garlic": "ثوم",
        "onion": "بصل",
        "olive_oil": "زيت زيتون",
        "the_pan": "المقلاة",
        "to_simmer": "يتسبّك على نار هادية",
        "the_heat": "النار",
        "salt": "ملح",
        "a_spoon": "ملعقة",
        "i_taste": "أذوقه",
        "lemon": "ليمون",
        "a_bowl": "زبدية",
        "warm_food": "أكل دافي",
        "a_pinch": "رشة صغيرة"
      },
      "quotes": [
        "الريحة من الحين تشهّي.",
        "بس رشة ملح بسيطة زيادة.",
        "خلاص العشا جاهز."
      ],
      "flow": [
        "شغّلت موسيقى هادية في المطبخ وبديت أقطّع بصل وثوم على اللوح الخشب على رواقة.",
        "حطيت زيت زيتون في المقلاة، وأول ما الثوم لمس النار الدافية الشقة كلها صارت ريحتها بيت.",
        "قصّرت على النار عشان كل شي يتسبّك على مهله وأنا أغسل كم صحن على السريع.",
        "أخذت ملعقة خشب وذقته بشويش، وحسّيت إنه بس ناقصه رشة ملح صغيرة وعصرة ليمون.",
        "إنك تطبخ شي بسيط في البيت والله أريح بمليون مرة من إنك تقعد نص ساعة تقلّب في تطبيقات التوصيل.",
        "نزّلت زبدية كبيرة من الرف، غرفت فيها الأكل الدافي، وشلته على الطاولة."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "طاولة صغيرة",
        "a_friend": "صاحبي",
        "late": "متأخر",
        "a_drink": "مشروب بارد",
        "olives": "زيتون",
        "to_toast": "يدق الكاسات",
        "next_table": "الطاولة اللي جنبي",
        "a_movie": "فيلم",
        "the_waiter": "النادل",
        "a_tray": "صينية",
        "my_phone": "جوالي",
        "five_minutes": "خمس دقايق وأنا عندك",
        "the_chairs": "الكراسي",
        "to_gesticulate": "يأشّر بيدينه"
      },
      "quotes": [
        "قريب مرة، خمس دقايق وأنا عندك.",
        "نفس الطلب المعتاد لو سمحت.",
        "والله وحشتني هالجلسات والسوالف."
      ],
      "flow": [
        "حجزت لي طاولة صغيرة مدوّرة على الزاوية برا، وأنا أستنى صاحبي اللي كالعادة متأخر عشر دقايق.",
        "طلبت لي مشروب بارد وصحن زيتون صغير أتسلى فيه وأنا أتفرج على رايح وجاي في الشارع.",
        "على الطاولة اللي جنبي فيه اثنين متحمسين مرّة يتناقشون عن فيلم شافوه أمس بالليل.",
        "والنادل يمشي بخفّة بين الكراسي وهو شايل صينية مليانة بكف واحد بدون ما تنكب ولا قطرة.",
        "فجأة نوّر جوالي على الطاولة بالرسالة الكلاسيكية إياها: قريب، خمس دقايق وأنا عندك.",
        "بصراحة مو متضايق من الانتظار أبداً، لأن الجلسة هنا والفرجة على الشارع لحالها تروّق."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "البلكونة",
        "a_breeze": "نسمة هواء",
        "the_moon": "القمر",
        "clouds": "غيوم خفيفة",
        "to_linger": "يطوّل شوي",
        "across_street": "الجهة الثانية من الشارع",
        "a_window": "شباك",
        "warm_light": "نور دافي",
        "far_away": "من بعيد",
        "the_plants": "الزرع",
        "the_dark": "الظلام",
        "quiet": "هدوء",
        "stars": "نجوم",
        "silence": "السكون"
      },
      "quotes": [
        "هواء الليل يرد الروح.",
        "شوف كيف الحارة هديت فجأة.",
        "بس دقيقة زيادة برا."
      ],
      "flow": [
        "طلعت على البلكونة الحين بعد ما أخيراً المدينة هديت وخفّت زحمة النهار كلها.",
        "نسمة هواء ناعمة تمر على السور، والقمر يطل بشويش من ورا كم غيمة خفيفة.",
        "في الجهة الثانية من الشارع فيه شباك مطبخ واحد منوّر بنور دافي، شكل أحد يسوّي له عشا متأخر.",
        "ومن بعيد في آخر الطريق ينسمع صوت دباب واحد يبعد شوي شوي لين يختفي في الظلام.",
        "أصايص الزرع الصغيرة على الحافة تتحرك بخفة، والجو هادي لدرجة تحس فيها بالسكون الحقيقي.",
        "لحظات زي كذا تخليك ودّك تطوّل شوي خمس دقايق زيادة قبل ما تدخل جوا."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "شاي أعشاب",
        "a_mug": "كوب كبير",
        "my_hands": "يديني",
        "warmth": "الدفا",
        "to_unwind": "يروّق",
        "the_couch": "الكنبة",
        "my_shoes": "جزمتي",
        "the_lamp": "الأباجورة",
        "soft": "هادي",
        "a_blanket": "بطانية",
        "tomorrow": "بكرة",
        "slowly": "على مهلي",
        "tired": "تعبان",
        "to_steep": "يخدّر"
      },
      "quotes": [
        "طعمه يهدّي الأعصاب بشكل عجيب.",
        "شغل بكرة يقدر يستنى.",
        "أخيراً جاء وقت الترويق."
      ],
      "flow": [
        "قاعد أسخّن موية لآخر مرة اليوم في المطبخ الهادي، وحطيت شاي أعشاب في كوبي الكبير المفضّل.",
        "خليته يخدّر دقيقتين، وبعدها لفّيت يديني الثنتين حول الكوب بس عشان أحس بالدفا.",
        "شلته ورحت على الكنبة، فسخت جزمتي، وطفيت النور العالي وخليت بس الأباجورة الهادية شغّالة.",
        "سحبت البطانية على ركبي وصرت أرشف على مهلي وأحس تعب اليوم كله بدا يذوب.",
        "عيوني بدت تثقل شوي الحين، بس هذاك التعب الحلو اللي يجيك بعد يوم مليان حياة.",
        "وأي شي في قائمة بكرة خله يستنى لين يطلع نور الصبح."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "الساحل",
        "the_sea": "البحر",
        "the_water": "الموية",
        "warm_sand": "رمل دافي",
        "the_waves": "الأمواج",
        "the_tide": "المدّ",
        "the_rocks": "الصخور",
        "a_boat": "قارب صغير",
        "white": "أبيض",
        "far_out": "بعيد مرة",
        "barefoot": "حافي",
        "salt_air": "هواء البحر المالح",
        "a_weekend": "عطلة آخر الأسبوع",
        "the_horizon": "الأفق"
      },
      "quotes": [
        "جد محتاج عطلة آخر الأسبوع عند البحر.",
        "اسمع صوت هالأمواج بس.",
        "بكرة بدون ولا منبّه."
      ],
      "flow": [
        "طاحت عيني على بطاقة قديمة للبحر معلّقة على الجدار، وعلى طول سرحت أتخيل إني أهرب للساحل.",
        "تعرف هذيك اللحظة اللي تشم فيها ريحة هواء البحر المالح حتى قبل ما تشوف البحر بعينك؟",
        "تمشي حافي فوق رمل دافي، والأمواج الصغيرة تتكسر بشويش والمدّ يقرب ناحية الصخور.",
        "وبعيد مرة عند خط الأفق قارب أبيض صغير يمشي على مهله ولا عنده أي هم في الدنيا.",
        "بس تغطّس رجولك في الموية الباردة طول عطلة آخر الأسبوع بدون إيميلات وبدون أي منبّه الصبح.",
        "صراحة شكلي بأشيك على تذاكر الطلعة برا المدينة أول ما أخلص شغلي اليوم."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "البقالة",
        "sparkling_water": "موية غازية",
        "something_sweet": "شي حالي",
        "a_bell": "جرس صغير",
        "cold_bottles": "قوارير باردة",
        "a_craving": "شهية مفاجئة",
        "chocolate": "شوكولاتة",
        "dark": "داكنة",
        "the_cashier": "الكاشير",
        "my_card": "بطاقتي",
        "a_receipt": "فاتورة",
        "night_air": "هواء الليل البارد",
        "the_counter": "الكاونتر",
        "to_hum": "يدندن خفيف"
      },
      "quotes": [
        "بس هالغرضين لو سمحت.",
        "ما يحتاج فاتورة، يعطيك العافية.",
        "تصبح على خير."
      ],
      "flow": [
        "نزلت على البقالة المنوّرة في آخر الشارع لأن فجأة كذا اشتهيت شي من غير أي مقدمات.",
        "أول ما فتحت الباب رنّ الجرس الصغير اللي فوق، والثلاجة الطويلة في آخر المحل تدندن بصوتها الخفيف.",
        "سحبت لي قارورة موية غازية من صف القوارير الباردة، وبعدين لفيت شوي عند رف السناكات.",
        "أنا نازل أصلاً عشان موية بس، بس ما أدري كيف لقيت لوح شوكولاتة داكنة في يدي كمان.",
        "عند الكاونتر الكاشير ابتسم لي ابتسامة تعب ولطف، مرّرت بطاقتي، وقلت له ما يحتاج فاتورة.",
        "طلعتي برا لهواء الليل البارد ومعي موية باردة وشوكولاتة أحسها زي انتصار صغير."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "مكتبي",
        "the_screen": "الشاشة",
        "a_notebook": "دفتر ملاحظات",
        "a_pen": "قلم",
        "my_chair": "كرسيي",
        "to_stretch": "يتمغّط",
        "a_glass": "كاسة موية",
        "the_clock": "الساعة",
        "a_message": "رسالة",
        "a_bird": "عصفور صغير",
        "outside": "برا",
        "a_break": "استراحة قصيرة",
        "my_jacket": "جاكيتي",
        "to_procrastinate": "يماطل"
      },
      "quotes": [
        "محتاج استراحة سريعة شوي.",
        "صار لي دهر أطالع في هالشاشة.",
        "وقت أطلع أشم شوية هواء."
      ],
      "flow": [
        "جالس على مكتبي أطالع في مليون صفحة مفتوحة على الشاشة وأقنع نفسي إني بأخلص الإيميلات الحين.",
        "جنب الكيبورد فيه دفتر ملاحظات مفتوح، وقلم أزرق، وكاسة موية واصلة النص.",
        "دفّيت كرسيي لورا عشان أتمغّط شوي ورفعت عيني للساعة، ويا ساتر كيف راحت ساعتين بدون ما أحس.",
        "نوّر جوالي برسالة سريعة، وفي نفس اللحظة برا الشباك نزل عصفور صغير وقف على الحافة.",
        "بصراحة كثر التحديق في الشاشة يطفّي المخ، يعني آخذ استراحة قصيرة الحين شي مبرر مية بالمية.",
        "خلني آخذ جاكيتي من ظهر الكرسي وأنزل برا عشر دقايق أغيّر جو."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "مطر فجائي",
        "an_umbrella": "مظلّة",
        "puddles": "برك موية",
        "wet_street": "الشارع المبلول",
        "to_pour": "ينهمر بقوة",
        "a_stranger": "واحد ما أعرفه",
        "a_smile": "ابتسامة خفيفة",
        "red_coat": "معطف أحمر",
        "cars": "السيارات",
        "footprints": "جزم مبلولة",
        "clouds": "غيوم غامقة",
        "clearing_up": "بدا يصحو",
        "fresh_air": "هواء منعش",
        "a_reflection": "انعكاس"
      },
      "quotes": [
        "طبعاً نسيت المظلّة اليوم بالذات.",
        "خمس دقايق ويوقف إن شاء الله.",
        "شوف كيف الشارع صار يلمع."
      ],
      "flow": [
        "طبّ عليّ مطر فجائي في الشارع وما معي مظلّة، فوقفت متخبّي تحت مظلّة محل ناشفة.",
        "المطر الحين ينهمر بقوة وقلب الشارع المبلول مراية مليانة برك موية وانعكاس أنوار السيارات.",
        "جنبي واقف واحد ما أعرفه ينفض كمّه، وتبادلنا هذيك الابتسامة الخفيفة اللي كل الناس يفهمونها وقت المطر.",
        "فيه أحد ركض بسرعة عند الإشارة لابس معطف أحمر فاقع يحاول ينقذ جزمته من الموية عند الرصيف.",
        "فوقنا الغيوم الغامقة بدت تنفرج شوي من الطرف، شكله الجو بدا يصحو بسرعة.",
        "والله ما فيه أحلى من ريحة الهواء المنعش بعد رشة مطر سريعة في المدينة."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "ملابس نظيفة",
        "a_shirt": "قميص",
        "warm": "دافي",
        "socks": "شرابات",
        "to_fold": "يطوي",
        "a_sweater": "بلوفر",
        "gray": "رمادي",
        "the_bed": "السرير",
        "a_song": "أغنية حلوة",
        "the_radio": "السماعة",
        "the_closet": "الدولاب",
        "one_missing": "دايم فيه فردة ضايعة",
        "tidy": "مرتّب",
        "wrinkled": "مجعّد"
      },
      "quotes": [
        "وين راحت الفردة الثانية من الشراب؟",
        "يا الله ريحة النظافة تفتح النفس.",
        "والله الترتيب هذا يعطي راحة عجيبة."
      ],
      "flow": [
        "أخيراً كبّيت جبل الملابس النظيفة الدافية فوق السرير ووعدت نفسي إني بأطويها على طول.",
        "فيه أغنية حلوة طالعة من السماعة الصغيرة في الغرفة وأنا أنفض بلوفر رمادي ناعم.",
        "رتّبت القمصان فوق بعض، وحاولت أفرد الياقات المجعّدة، وبعدها شلت أول كومة وحطيتها في الدولاب.",
        "وجاء وقت اللغز الأبدي حق فرز الشرابات، سبحان الله دايم فيه فردة ضايعة في قاع السلة.",
        "بس صراحة إنك ترتّب كل شي وترجّعه مكانه ياخذ عشر دقايق ويخلي الغرفة كلها تتنفس.",
        "خلاص السلة فضيت تماماً، وهذا رسمياً يعطيني حق آخذ راحة."
      ]
    }
  },
  "hi-IN": {
    "cafe-window": {
      "w": {
        "my_cup": "मेरा कप",
        "my_fav_cup": "मेरा पसंदीदा कप",
        "another_cup": "एक और कप",
        "what_do_i_do": "मैं क्या करूँ",
        "another_please": "एक और कप दीजिए ना",
        "to_nod": "सिर हिलाना",
        "she_turns": "वो मुड़ती है",
        "on_the_table": "मेज़ पर",
        "i_wait": "मैं इंतज़ार करता हूँ",
        "a_book": "एक किताब",
        "green": "हरा",
        "a_computer": "एक कंप्यूटर",
        "the_window": "खिड़की",
        "a_dog": "एक कुत्ता",
        "steam": "भाप"
      },
      "quotes": [
        "एक और कप दीजिए ना।",
        "आज यहाँ कितना सुकून है।",
        "मैं थोड़ी देर और बैठूँगा।"
      ],
      "flow": [
        "नुक्कड़ के इस छोटे से कैफ़े में खिड़की के ठीक पास बैठा हूँ, और मेरा पसंदीदा कप पहले ही खाली हो चुका है।",
        "बरीस्ता से नज़रें मिलती हैं, वो हल्के से सिर हिलाती है और कॉफ़ी मशीन की तरफ़ मुड़ जाती है।",
        "इंतज़ार करते हुए मैं अपना कप लकड़ी की मेज़ पर रख देता हूँ और आराम से चारों तरफ़ देखने लगता हूँ।",
        "उधर गमले के पास एक लड़का हरे कवर वाली मोटी किताब में डूबा है, और पास में कोई लैपटॉप पर टाइप कर रहा है।",
        "शीशे के बाहर फ़ुटपाथ पर एक छोटा सा कुत्ता मस्ती में गुज़रता है, जबकि काउंटर के पीछे से गरम भाप उठ रही है।",
        "सच कहूँ तो, ऐसी शांत सुबहें सारी भागदौड़ भुला देती हैं।"
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "रसोई",
        "the_light": "रोशनी",
        "hot_water": "गरम पानी",
        "to_boil": "उबलना",
        "the_fridge": "फ़्रिज",
        "empty": "खाली",
        "cold_water": "ठंडा पानी",
        "a_lemon": "एक नींबू",
        "a_spoon": "एक चम्मच",
        "the_window": "खिड़की",
        "the_street": "सड़क",
        "my_keys": "मेरी चाबियाँ",
        "the_door": "दरवाज़ा",
        "sleepy": "नींद में",
        "to_yawn": "उबासी लेना"
      },
      "quotes": [
        "पहले कॉफ़ी चाहिए।",
        "यहाँ तो कुछ भी नहीं है।",
        "चलो, बाहर निकलने का वक़्त हो गया।"
      ],
      "flow": [
        "मैं नंगे पाँव रसोई में खड़ा हूँ और सुबह की पहली रोशनी धीरे-धीरे स्लैब पर फैल रही है।",
        "कॉफ़ी के लिए गरम पानी चढ़ाता हूँ और इस उम्मीद में फ़्रिज खोलता हूँ कि शायद रात में कोई जादू हो गया हो।",
        "लेकिन कोई किस्मत नहीं, अंदर लगभग सब खाली है, बस ठंडे पानी की बोतल और आधा नींबू पड़ा है।",
        "मैं छोटे चम्मच से धीरे-धीरे अपना कप चलाता हूँ और खुली खिड़की के पास झुककर नीचे जागती हुई सड़क को सुनता हूँ।",
        "बाहर गैलरी में पड़ोसी का दरवाज़ा बंद होने की आवाज़ आती है और गली के मोड़ से एक डिलीवरी गाड़ी गुज़रती है।",
        "चलो, अभी भी थोड़ी नींद तो आ रही है, पर चाबियाँ उठाकर बाहर बढ़िया नाश्ता करने निकलना ज़्यादा समझदारी है।"
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "ताज़ी ब्रेड",
        "the_smell": "खुशबू",
        "the_sidewalk": "फ़ुटपाथ",
        "a_line": "एक कतार",
        "behind_glass": "शीशे के पीछे",
        "warm": "गरमा-गरम",
        "sweet": "मीठा",
        "to_whisper": "धीमे से बुदबुदाना",
        "my_turn": "मेरी बारी",
        "two_of_these": "ये वाले दो दीजिए",
        "a_paper_bag": "कागज़ की थैली",
        "a_piece": "एक टुकड़ा",
        "crunchy": "कुरकुरा",
        "the_corner": "नुक्कड़"
      },
      "quotes": [
        "ये वाले दो दीजिए ना।",
        "क्या ये अभी भी गरम हैं?",
        "वाह, क्या ज़बरदस्त खुशबू आ रही है।"
      ],
      "flow": [
        "जैसे ही मैं फ़ुटपाथ पर कदम रखता हूँ, नुक्कड़ की बेकरी से ताज़ी ब्रेड की खुशबू आधी गली दूर से ही खींच लेती है।",
        "दरवाज़े के बाहर पहले से ही छोटी सी कतार लगी है और सब गर्दन उचकाकर शीशे के पीछे झाँक रहे हैं।",
        "मेरे आगे एक बुज़ुर्ग आंटी बेकर से धीमे-धीमे बात कर रही हैं और अभी-अभी निकली सुनहरी, गरमा-गरम ट्रे की तरफ़ इशारा करती हैं।",
        "आख़िरकार जब मेरी बारी आती है, तो मैं दो मीठी पेस्ट्री माँगता हूँ और वो उन्हें भूरे कागज़ की थैली में सरका देते हैं।",
        "थैली मेरी हथेली पर अब भी गरम लग रही है, और सच कहूँ तो मोड़ तक पहुँचने से पहले ही मैं एक कुरकुरा किनारा तोड़कर खा लेता हूँ।",
        "हाथ में गरम ब्रेड लिए घर लौटना इस मोहल्ले में रहने की सबसे प्यारी छोटी खुशियों में से एक है।"
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "कपड़े का थैला",
        "tomatoes": "टमाटर",
        "red": "लाल",
        "ripe": "पका हुआ",
        "peaches": "आड़ू",
        "a_taste": "चखने के लिए थोड़ा सा",
        "fresh": "ताज़ा",
        "bread": "ब्रेड",
        "too_much": "ज़रूरत से ज़्यादा",
        "i_pay": "मैं पैसे देता हूँ",
        "heavy": "भारी",
        "the_vendor": "दुकानदार",
        "a_bunch": "एक गड्डी",
        "to_weigh": "तोलना"
      },
      "quotes": [
        "ये कितने रुपये किलो हैं?",
        "ये तो बड़े बढ़िया पके हुए लग रहे हैं।",
        "बस इतना ही, शुक्रिया।"
      ],
      "flow": [
        "मैं कपड़े का थैला लेकर मोहल्ले के बाज़ार में यही कसम खाकर निकला था कि बस दो-चार पके लाल टमाटर लेने हैं।",
        "लेकिन टोकरियों के पीछे खड़ा दुकानदार तुरंत चखने के लिए आड़ू की एक फाँक बढ़ा देता है, और वो गज़ब का मीठा निकलता है।",
        "देखते ही देखते मेरे थैले में ताज़ा धनिया, साग की एक गड्डी और कुरकुरी ब्रेड भी आ जाती है जिसका कोई इरादा नहीं था।",
        "वो मेरे पीछे खड़े ग्राहक से हँसी-मज़ाक करते हुए पुराने लटकते तराज़ू पर सब कुछ तोल देता है।",
        "मैं लकड़ी के काउंटर पर पैसे देकर थैला कंधे पर टाँगता हूँ, और समझ आता है कि आज फिर ज़रूरत से ज़्यादा ख़रीद लिया।",
        "थैला इतना भारी हो गया है कि बाज़ू की कसरत हो रही है, मतलब आज रात घर पर बढ़िया खाना बनाना पक्का है।"
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "एक बेंच",
        "the_trees": "पेड़",
        "the_wind": "हवा",
        "the_grass": "घास",
        "to_rustle": "सरसराना",
        "the_sun": "धूप",
        "a_ball": "एक गेंद",
        "blue": "नीला",
        "a_dog": "एक कुत्ता",
        "a_bicycle": "एक साइकिल",
        "the_path": "पगडंडी",
        "cold_drink": "कुछ ठंडा पीने का",
        "no_rush": "बिना किसी जल्दी के",
        "a_shadow": "छाँव"
      },
      "quotes": [
        "आज बाहर बैठने के लिए क्या बढ़िया दिन है।",
        "यहाँ किसी को कोई जल्दी नहीं है।",
        "इन पेड़ों के नीचे बैठना मुझे बहुत पसंद है।"
      ],
      "flow": [
        "आज घर के अंदर बंद रहना बिल्कुल ठीक नहीं लगा, इसलिए मैं पार्क में पेड़ों के नीचे खाली पड़ी लकड़ी की बेंच पर बैठ गया।",
        "ऊपर हल्की हवा पत्तों को सरसरा रही है और घास पर धूप-छाँव के छोटे-छोटे टुकड़े लगातार हिलते रहते हैं।",
        "मेरी बाईं तरफ़ दो बच्चे चमकीली नीली गेंद के पीछे दौड़ रहे हैं, जबकि एक बड़ा आलसी कुत्ता टस से मस होने को राज़ी नहीं।",
        "कंक्रीट की पगडंडी पर कोई साइकिल से आराम से निकलता है और मोड़ पर बस एक बार हल्की सी घंटी बजा देता है।",
        "मैं बिना किसी जल्दी के अपने पैर फैला लेता हूँ और हाथ में ठंडा शर्बत या किताब लिए टहलते लोगों को देखता हूँ।",
        "खुली हवा में ऐसे पाँच मिनट बैठने से ही पूरा दिमाग़ एकदम ताज़ा हो जाता है।"
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "बारिश",
        "old_books": "पुरानी किताबें",
        "shelves": "अलमारियाँ",
        "to_browse": "इत्मीनान से पलटना",
        "a_novel": "एक उपन्यास",
        "yellow": "पीला",
        "a_page": "एक पन्ना",
        "the_middle": "बीचों-बीच",
        "a_cat": "एक बिल्ली",
        "sleeping": "सो रही है",
        "quiet": "शांत",
        "the_roof": "छत",
        "the_door": "दरवाज़ा",
        "dust": "धूल"
      },
      "quotes": [
        "यहाँ पुराने कागज़ों की कितनी अच्छी खुशबू है।",
        "मुझे ऐसी बारिश वाली दोपहरें बहुत भाती हैं।",
        "बस एक मिनट के लिए ज़रा देख लेता हूँ।"
      ],
      "flow": [
        "जैसे ही छत पर हल्की बारिश की बूँदें टपकने लगीं, मैं मोहल्ले की इस छोटी सी किताबों की दुकान में घुस आया।",
        "ये पूरा संकरा कमरा फ़र्श से छत तक पुरानी किताबों और चरमराती लकड़ी की अलमारियों से भरा पड़ा है।",
        "मुझे बिना किसी लिस्ट के यूं ही किताबें पलटना बड़ा अच्छा लगता है, पुराने कवरों पर उँगलियाँ फेरते हुए जब तक कोई चीज़ नज़र न खींच ले।",
        "मैं घिसे हुए पीले कवर वाला एक पतला सा उपन्यास निकालता हूँ और सीधा बीचों-बीच कोई भी पन्ना खोल लेता हूँ।",
        "पीछे कोने में दुकान की बड़ी सी बिल्ली पुरानी पत्रिकाओं के ढेर पर गोल-मटोल सिमटकर सो रही है।",
        "अंदर इतना सन्नाटा है कि बाहर शीशे पर गिरती हर एक बारिश की बूँद साफ़ सुनाई देती है।"
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "ट्रेन",
        "a_seat": "एक सीट",
        "the_window": "खिड़की",
        "the_doors": "दरवाज़े",
        "the_station": "स्टेशन",
        "to_sway": "हल्के से झूलना",
        "outside": "बाहर",
        "a_backpack": "एक पिट्ठू बैग",
        "their_phone": "फ़ोन",
        "two_stops": "दो स्टेशन",
        "the_sky": "आसमान",
        "rooftops": "छतें",
        "my_stop": "मेरा स्टेशन",
        "a_bridge": "एक पुल"
      },
      "quotes": [
        "बस दो स्टेशन और।",
        "शहर को गुज़रते देखना बड़ा मज़ेदार लगता है।",
        "बस पहुँचने ही वाले हैं।"
      ],
      "flow": [
        "मैंने शहर के उस पार जाने वाली ट्रेन पकड़ी और किस्मत से ठीक खिड़की के पास एक खाली सीट मिल गई।",
        "हल्की सी घंटी के साथ दरवाज़े बंद होते हैं, हम स्टेशन से आगे बढ़ते हैं और मोड़ पर पूरा डिब्बा हल्के से झूलता है।",
        "शीशे के बाहर सारा इलाका पीछे छूटता जाता है, छोटी-छोटी बालकनियाँ, नुक्कड़ की दुकानें और सूखते रंग-बिरंगे कपड़े।",
        "सामने की सीट पर कोई अपने पिट्ठू बैग के सहारे ऊँघ रहा है, और बगल वाला फ़ोन पर कोई मैसेज पढ़कर मुस्कुरा रहा है।",
        "अब बस दो स्टेशन बचे हैं और हम एक चौड़े पुल के ऊपर से गुज़र रहे हैं जहाँ छतों के पार खुला आसमान दिख रहा है।",
        "मैं कानों में ईयरफ़ोन लगाता हूँ, दरवाज़ों के पास आकर खड़ा हो जाता हूँ और अपने स्टेशन का इंतज़ार करता हूँ।"
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "आसमान",
        "orange": "नारंगी",
        "streetlights": "सड़क की बत्तियाँ",
        "the_air": "हवा",
        "cool": "ठंडी",
        "twilight": "शाम का झुटपुटा",
        "sidewalk_tables": "बाहर की मेज़ें",
        "glasses": "गिलास",
        "laughing": "हँस रहा है",
        "a_balcony": "एक बालकनी",
        "my_pockets": "मेरी जेबें",
        "garlic": "लहसुन",
        "my_building": "मेरी इमारत",
        "to_flicker": "जगमगाना"
      },
      "quotes": [
        "दिन का ये वक़्त मेरा सबसे पसंदीदा है।",
        "आख़िरकार हवा में थोड़ी ठंडक आ गई।",
        "बस घर पहुँचने ही वाला हूँ।"
      ],
      "flow": [
        "जैसे ही आसमान गहरा नारंगी रंग पकड़ता है, मैं मोहल्ले से होते हुए आराम से टहलता हुआ घर लौट रहा हूँ।",
        "सड़क के किनारे एक-एक करके बत्तियाँ जगमगाने लगी हैं और शाम की हवा आख़िरकार ठंडी लगने लगी है।",
        "लोग बाहर लगी मेज़ों पर जमने लगे हैं, गिलासों की खनक सुनाई दे रही है और दूसरी मंज़िल की बालकनी से कोई खिलखिलाकर हँस रहा है।",
        "मैं दोनों हाथ अपनी जेबों में डालता हूँ और अपनी पसंदीदा शांत गली की तरफ़ मुड़ जाता हूँ।",
        "किसी खुली रसोई की खिड़की से भुने हुए लहसुन और प्याज़ का तड़का महकता है, जिससे तुरंत ज़ोर की भूख लग जाती है।",
        "मेरी इमारत अब बस दो मोड़ दूर है, और सच में इस शहर का शाम का झुटपुटा कभी पुराना नहीं पड़ता।"
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "संगीत",
        "garlic": "लहसुन",
        "onion": "प्याज़",
        "olive_oil": "जैतून का तेल",
        "the_pan": "कड़ाही",
        "to_simmer": "धीमी आँच पर पकना",
        "the_heat": "आँच",
        "salt": "नमक",
        "a_spoon": "एक चम्मच",
        "i_taste": "मैं चखता हूँ",
        "lemon": "नींबू",
        "a_bowl": "एक कटोरा",
        "warm_food": "गरमा-गरम खाना",
        "a_pinch": "एक चुटकी"
      },
      "quotes": [
        "अभी से कितनी बढ़िया खुशबू आ रही है।",
        "बस ज़रा सा नमक और चाहिए।",
        "रात का खाना तैयार है।"
      ],
      "flow": [
        "मैंने रसोई में धीमा सा संगीत चला दिया और लकड़ी के बोर्ड पर आराम से प्याज़ और लहसुन काटने लगा।",
        "कड़ाही में जैतून का तेल गरम होते ही जैसे लहसुन पड़ता है, पूरे घर में एकदम अपनापन सी खुशबू फैल जाती है।",
        "मैं गैस की आँच धीमी कर देता हूँ ताकि सब कुछ आराम से पकता रहे, और बीच में दो-चार बर्तन धो लेता हूँ।",
        "लकड़ी के चम्मच से थोड़ा सा निकालकर चखता हूँ, और लगता है बस एक चुटकी नमक और थोड़ा नींबू निचोड़ने की देर है।",
        "आधा घंटा फ़ोन पर खाना ऑर्डर करने के लिए मेन्यू स्क्रॉल करने से कहीं बेहतर है घर पर कुछ सादा सा बना लेना।",
        "मैं शेल्फ़ से एक बड़ा कटोरा उतारता हूँ, उसमें गरमा-गरम खाना निकालता हूँ और मेज़ की तरफ़ ले चलता हूँ।"
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "एक मेज़",
        "a_friend": "एक दोस्त",
        "late": "देर से",
        "a_drink": "एक ठंडा ड्रिंक",
        "olives": "जैतून",
        "to_toast": "गिलास टकराना",
        "next_table": "बगल वाली मेज़",
        "a_movie": "एक फ़िल्म",
        "the_waiter": "वेटर",
        "a_tray": "एक ट्रे",
        "my_phone": "मेरा फ़ोन",
        "five_minutes": "बस पाँच मिनट में पहुँचा",
        "the_chairs": "कुर्सियाँ",
        "to_gesticulate": "हाथ हिलाकर बात करना"
      },
      "quotes": [
        "बस आ ही गया, पाँच मिनट।",
        "वही रोज़ वाला लगा दीजिए।",
        "आख़िरकार मिलकर बड़ी खुशी हुई।"
      ],
      "flow": [
        "मैंने नुक्कड़ पर बाहर एक छोटी सी गोल मेज़ पकड़ ली है और अपने दोस्त का इंतज़ार कर रहा हूँ जो हमेशा की तरह दस मिनट लेट है।",
        "मैंने पहले ही अपने लिए एक ठंडा ड्रिंक और थोड़ा बहुत खाने के लिए जैतून मँगवा लिए हैं ताकि गली की चहल-पहल देख सकूँ।",
        "बगल वाली मेज़ पर दो लोग कल रात देखी किसी फ़िल्म पर बड़े जोश से बहस कर रहे हैं।",
        "एक वेटर एक हथेली पर भरी हुई ट्रे संभाले बिना एक बूँद गिराए कुर्सियों के बीच से मक्खन की तरह निकल जाता है।",
        "तभी मेज़ पर मेरा फ़ोन चमकता है और वही सदाबहार मैसेज आता है: बस पहुँच ही गया, पाँच मिनट।",
        "सच कहूँ तो जब सड़क का नज़ारा इतना मज़ेदार हो, तो इंतज़ार करना भी बिल्कुल बुरा नहीं लगता।"
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "बालकनी",
        "a_breeze": "हल्की बयार",
        "the_moon": "चाँद",
        "clouds": "बादल",
        "to_linger": "थोड़ी देर और ठहरना",
        "across_street": "सड़क के उस पार",
        "a_window": "एक खिड़की",
        "warm_light": "हल्की पीली रोशनी",
        "far_away": "दूर कहीं",
        "the_plants": "पौधे",
        "the_dark": "अँधेरा",
        "quiet": "शांत",
        "stars": "तारे",
        "silence": "ख़ामोशी"
      },
      "quotes": [
        "रात की हवा कितनी अच्छी लग रही है।",
        "देखो, पूरा मोहल्ला कितना शांत हो गया है।",
        "बस एक मिनट और बाहर रुकता हूँ।"
      ],
      "flow": [
        "जब आख़िरकार शहर का शोर धीमी सी गुनगुनाहट में बदल गया है, मैं बाहर बालकनी में आ खड़ा हुआ हूँ।",
        "रेलिंग के पास से एक हल्की बयार छूकर गुज़रती है और चाँद पतले बादलों के पीछे से झाँक रहा है।",
        "सड़क के उस पार एक रसोई की खिड़की में हल्की पीली रोशनी जल रही है, शायद कोई देर रात का खाना बना रहा है।",
        "दूर कहीं सड़क पर एक अकेले स्कूटर की आवाज़ धीरे-धीरे अँधेरे में घुल जाती है।",
        "मुँडेर पर रखे गमलों के पौधे हल्के से डोल रहे हैं, और आसपास इतनी शांति है कि ख़ामोशी महसूस होती है।",
        "ऐसे पल मन करते हैं कि अंदर जाने से पहले पाँच मिनट और यहीं ठहर जाया जाए।"
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "चाय",
        "a_mug": "एक बड़ा मग",
        "my_hands": "मेरे हाथ",
        "warmth": "गर्माहट",
        "to_unwind": "थकान उतारना",
        "the_couch": "सोफ़ा",
        "my_shoes": "मेरे जूते",
        "the_lamp": "लैंप",
        "soft": "मद्धम",
        "a_blanket": "एक कंबल",
        "tomorrow": "कल",
        "slowly": "धीरे-धीरे",
        "tired": "थका हुआ",
        "to_steep": "अर्क उतरना"
      },
      "quotes": [
        "ये पीकर बड़ा सुकून मिला।",
        "कल का काम कल देखा जाएगा।",
        "आख़िरकार आराम करने का वक़्त मिला।"
      ],
      "flow": [
        "शांत रसोई में मैं आख़िरी बार पानी गरम कर रहा हूँ और अपने पसंदीदा बड़े मग में हर्बल चाय डालता हूँ।",
        "दो मिनट तक उसका अर्क उतरने देता हूँ और फिर बस गर्माहट के लिए दोनों हाथों से मग को थाम लेता हूँ।",
        "उसे लेकर सोफ़े तक जाता हूँ, जूते उतारता हूँ और ऊपर की तेज़ बत्ती बंद करके बस एक मद्धम लैंप जला छोड़ता हूँ।",
        "घुटनों पर कंबल खींचकर मैं धीरे-धीरे घूँट भरता हूँ और पूरे दिन की थकान उतरती हुई महसूस होती है।",
        "अब आँखें थोड़ी थकी हुई लग रही हैं, वो अच्छी वाली थकान जो पूरा दिन भरपूर जीने के बाद आती है।",
        "कल की लिस्ट में जो भी काम हैं, वो सुबह की रोशनी आने तक इंतज़ार कर सकते हैं।"
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "समंदर का किनारा",
        "the_sea": "समंदर",
        "the_water": "पानी",
        "warm_sand": "गुनगुनी रेत",
        "the_waves": "लहरें",
        "the_tide": "ज्वार",
        "the_rocks": "चट्टानें",
        "a_boat": "एक नाव",
        "white": "सफ़ेद",
        "far_out": "बहुत दूर",
        "barefoot": "नंगे पाँव",
        "salt_air": "नमकीन हवा",
        "a_weekend": "एक वीकेंड",
        "the_horizon": "क्षितिज"
      },
      "quotes": [
        "सच में समंदर किनारे एक छुट्टी चाहिए।",
        "इन लहरों की आवाज़ तो सुनो।",
        "कल सुबह कोई अलार्म नहीं।"
      ],
      "flow": [
        "दीवार पर लगे एक पुराने पोस्टकार्ड पर नज़र पड़ते ही मैं समंदर के किनारे भाग जाने के ख़्यालों में खो गया।",
        "वो पल पता है ना जब समंदर दिखने से पहले ही हवा में उसकी नमकीन खुशबू महसूस होने लगती है?",
        "गुनगुनी रेत पर नंगे पाँव टहलना, जबकि छोटी लहरें किनारे आकर मिलती हैं और पानी चट्टानों तक चढ़ता है।",
        "बहुत दूर क्षितिज के पास एक नन्हीं सी सफ़ेद नाव बिना किसी जल्दी के आराम से बहती रहती है।",
        "बस दो दिन के लिए ठंडे पानी में पैर डुबोए बैठना, न कोई ईमेल और न सुबह का कोई अलार्म।",
        "सच कहूँ तो आज का काम ख़त्म होते ही शायद मैं शहर से बाहर जाने की ट्रेन के टिकट देख ही लूँ।"
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "नुक्कड़ की दुकान",
        "sparkling_water": "सोडा पानी",
        "something_sweet": "कुछ मीठा",
        "a_bell": "एक घंटी",
        "cold_bottles": "ठंडी बोतलें",
        "a_craving": "अचानक तलब",
        "chocolate": "चॉकलेट",
        "dark": "डार्क",
        "the_cashier": "कैशियर",
        "my_card": "मेरा कार्ड",
        "a_receipt": "रसीद",
        "night_air": "रात की ठंडी हवा",
        "the_counter": "काउंटर",
        "to_hum": "धीमे से गुनगुनाना"
      },
      "quotes": [
        "बस यही दो चीज़ें।",
        "रसीद की ज़रूरत नहीं, शुक्रिया।",
        "शुभ रात्रि, ध्यान रखिएगा।"
      ],
      "flow": [
        "अचानक कुछ खाने की तलब लगी, तो मैं नीचे गली के कोने वाली चमकती हुई छोटी दुकान में चला आया।",
        "दरवाज़े के ऊपर लगी नन्हीं सी घंटी बजती है और पीछे दीवार के पास खड़ा लंबा फ़्रिज धीमे से गुनगुना रहा है।",
        "मैं ठंडी बोतलों की कतार से एक सोडा पानी निकालता हूँ और फिर यूं ही स्नैक्स वाले गलियारे में टहलने लगता हूँ।",
        "आया तो सिर्फ़ पानी लेने था, पर पता नहीं कैसे मेरे हाथ में एक डार्क चॉकलेट भी आ गई।",
        "काउंटर पर कैशियर थकी हुई पर प्यारी सी मुस्कान देता है, मैं अपना कार्ड टैप करता हूँ और रसीद के लिए मना कर देता हूँ।",
        "हाथ में ठंडा पानी और चॉकलेट लिए रात की ठंडी हवा में बाहर निकलना किसी छोटी सी जीत जैसा लगता है।"
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "मेरी मेज़",
        "the_screen": "स्क्रीन",
        "a_notebook": "एक नोटबुक",
        "a_pen": "एक कलम",
        "my_chair": "मेरी कुर्सी",
        "to_stretch": "अंगड़ाई लेना",
        "a_glass": "एक गिलास पानी",
        "the_clock": "घड़ी",
        "a_message": "एक संदेश",
        "a_bird": "एक चिड़िया",
        "outside": "बाहर",
        "a_break": "एक छोटा सा ब्रेक",
        "my_jacket": "मेरी जैकेट",
        "to_procrastinate": "टालमटोल करना"
      },
      "quotes": [
        "मुझे एक छोटा सा ब्रेक चाहिए।",
        "बहुत देर से इसी को घूर रहा हूँ।",
        "चलो, थोड़ी ताज़ी हवा खाकर आते हैं।"
      ],
      "flow": [
        "मैं अपनी मेज़ पर बैठा स्क्रीन पर खुले ढेरों टैब घूर रहा हूँ और खुद को समझा रहा हूँ कि अभी सारे मेल निपटा दूँगा।",
        "कीबोर्ड के बगल में एक खुली नोटबुक, नीली कलम और आधा भरा पानी का गिलास रखा है।",
        "मैं कंधे सीधे करने के लिए कुर्सी पीछे खिसकाकर अंगड़ाई लेता हूँ और घड़ी देखता हूँ — पता ही नहीं चला दो घंटे कहाँ उड़ गए।",
        "फ़ोन पर एक छोटा सा संदेश चमकता है, और ठीक खिड़की के बाहर मुँडेर पर एक नन्हीं चिड़िया आकर बैठ जाती है।",
        "सच कहूँ तो लगातार स्क्रीन घूरने से दिमाग़ थक जाता है, इसलिए अभी एक छोटा सा ब्रेक लेना बिल्कुल बनता है।",
        "चलो कुर्सी के पीछे से अपनी जैकेट उठाता हूँ और दस मिनट के लिए बाहर टहलकर आता हूँ।"
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "अचानक बारिश",
        "an_umbrella": "एक छाता",
        "puddles": "पानी के गड्ढे",
        "wet_street": "भीगी सड़क",
        "to_pour": "मूसलाधार बरसना",
        "a_stranger": "एक अजनबी",
        "a_smile": "एक मुस्कान",
        "red_coat": "लाल कोट",
        "cars": "गाड़ियाँ",
        "footprints": "गीले जूते",
        "clouds": "काले बादल",
        "clearing_up": "मौसम खुल रहा है",
        "fresh_air": "ताज़ी हवा",
        "a_reflection": "अक्स"
      },
      "quotes": [
        "आज ही मुझे छाता भूलना था।",
        "पाँच मिनट में थम जाएगी।",
        "देखो, सड़क कितनी चमकने लगी है।"
      ],
      "flow": [
        "गली में अचानक बारिश आ गई और मेरे पास छाता भी नहीं था, तो मैं एक दुकान के सूखे छज्जे के नीचे आ खड़ा हुआ।",
        "अभी तो सच में मूसलाधार बरस रही है, जिससे पूरी भीगी सड़क पानी के गड्ढों और गाड़ियों के चमकते अक्स का आईना बन गई है।",
        "मेरे बगल में खड़ा एक अजनबी अपनी आस्तीन झाड़ता है और मौसम को देखकर हमारे बीच वही जानी-पहचानी हल्की मुस्कान तैर जाती है।",
        "लाल कोट पहने कोई अपने जूते बचाने की कोशिश में ज़ेबरा क्रॉसिंग पर फुर्ती से दौड़ लगाता है।",
        "ऊपर काले बादल किनारे से धीरे-धीरे छँटने लगे हैं — लगता है मौसम जल्दी ही खुलने वाला है।",
        "सच में, शहर की एक तेज़ बौछार के ठीक बाद आने वाली ताज़ी हवा की महक कमाल की होती है।"
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "साफ़ कपड़े",
        "a_shirt": "एक कमीज़",
        "warm": "गुनगुना",
        "socks": "मोज़े",
        "to_fold": "तह लगाना",
        "a_sweater": "एक स्वेटर",
        "gray": "स्लेटी",
        "the_bed": "बिस्तर",
        "a_song": "एक गाना",
        "the_radio": "स्पीकर",
        "the_closet": "अलमारी",
        "one_missing": "हमेशा एक गायब मिलता है",
        "tidy": "सलीकेदार",
        "wrinkled": "सिलवटों वाला"
      },
      "quotes": [
        "दूसरा मोज़ा आख़िर कहाँ चला गया?",
        "सब कुछ कितना साफ़ और खुशबूदार लग रहा है।",
        "चलो, ये करके सच में बड़ा अच्छा लगा।"
      ],
      "flow": [
        "आख़िरकार मैंने गुनगुने साफ़ कपड़ों का पहाड़ बिस्तर पर उलट दिया और खुद से वादा किया कि अभी के अभी तह लगाऊँगा।",
        "कमरे के कोने में रखे छोटे स्पीकर पर एक बढ़िया गाना बज रहा है और मैं अपना मुलायम स्लेटी स्वेटर झटकता हूँ।",
        "मैं एक-एक कमीज़ की सलीके से तह लगाता हूँ, सिलवटों वाले कॉलर हाथ से सीधे करता हूँ और पहला ढेर अलमारी में रख आता हूँ।",
        "फिर आता है दुनिया का सबसे बड़ा रहस्य यानी मोज़े छाँटना — टोकरी के नीचे हमेशा एक मोज़ा गायब ही मिलता है।",
        "फिर भी, दस मिनट लगाकर सब कुछ सलीके से रख देने से पूरा कमरा एकदम खुला-खुला और हल्का लगने लगता है।",
        "लो जी, टोकरी खाली हो गई, अब आधिकारिक तौर पर मेरा एक छोटा सा ब्रेक तो बनता है।"
      ]
    }
  },
  "en-US": {
    "cafe-window": {
      "w": {
        "my_cup": "my mug",
        "my_fav_cup": "my go-to mug",
        "another_cup": "a quick refill",
        "what_do_i_do": "what's the move",
        "another_please": "could I grab one more, please",
        "to_nod": "to give a quick nod",
        "she_turns": "she pivots",
        "on_the_table": "right on the tabletop",
        "i_wait": "I hang tight",
        "a_book": "a thick paperback",
        "green": "forest green",
        "a_computer": "a laptop",
        "the_window": "the front glass",
        "a_dog": "a neighborhood pup",
        "steam": "a curl of steam"
      },
      "quotes": [
        "Could I grab one more cup, please?",
        "It's seriously mellow in here today.",
        "I'm gonna linger here just a few more minutes."
      ],
      "flow": [
        "I grabbed my usual window stool at this cozy Brooklyn corner cafe, and somehow my go-to mug is already bone-dry.",
        "I catch the barista's eye across the counter, she gives me a quick nod, and pivots right back to the espresso machine.",
        "While I hang tight for a refill, I set my mug down on the scarred wooden tabletop and let my eyes drift around the room.",
        "Over by the big fig plant, some guy is totally buried in a forest-green paperback while the person beside him taps away on a laptop.",
        "Right past the front glass a scruffy neighborhood pup trots down the block as warm curls of steam rise behind the counter.",
        "Honestly, slow mornings like this wipe out whatever rush I thought I was in."
      ]
    },
    "morning-kitchen": {
      "w": {
        "the_kitchen": "my kitchen",
        "the_light": "the morning glow",
        "hot_water": "piping-hot water",
        "to_boil": "to come to a boil",
        "the_fridge": "kitchen fridge",
        "empty": "cleared out",
        "cold_water": "chilled water",
        "a_lemon": "a wedge of lemon",
        "a_spoon": "my teaspoon",
        "the_window": "the open sill",
        "the_street": "the block below",
        "my_keys": "my house keys",
        "the_door": "the front door",
        "sleepy": "half-asleep",
        "to_yawn": "to let out a big yawn"
      },
      "quotes": [
        "Don't even talk to me before coffee.",
        "Yeah, there's literally nothing in here.",
        "Alright, time to hit the sidewalk."
      ],
      "flow": [
        "I'm padding around my tiny kitchen barefoot while the morning glow finally spills across the counter.",
        "I put piping-hot water on to come to a boil for coffee and swing open the fridge hoping breakfast magically showed up overnight.",
        "Total bust — the shelves are practically cleared out except for a bottle of chilled water and half a sad lemon.",
        "I stir my mug slowly with a teaspoon and lean against the open sill, listening to the brownstone block wake up downstairs.",
        "Out in the hallway a neighbor's front door clicks shut and a delivery truck rumbles right past the avenue.",
        "Honestly I'm still half-asleep, so grabbing my house keys and heading out for a real bagel sounds way smarter."
      ]
    },
    "street-bakery": {
      "w": {
        "fresh_bread": "fresh-baked bread",
        "the_smell": "that warm aroma",
        "the_sidewalk": "the pavement",
        "a_line": "a quick line",
        "behind_glass": "in the glass case",
        "warm": "piping warm",
        "sweet": "lightly glazed",
        "to_whisper": "to chat in hushed tones",
        "my_turn": "I'm up next",
        "two_of_these": "let me get two of those",
        "a_paper_bag": "brown paper bag",
        "a_piece": "a warm corner piece",
        "crunchy": "extra crisp",
        "the_corner": "the end of the block"
      },
      "quotes": [
        "Hey, let me get two of those, please.",
        "Are those still warm out of the oven?",
        "Man, that smells unreal in here."
      ],
      "flow": [
        "The second my sneakers hit the pavement, that warm aroma of fresh-baked bread from the corner shop pulls me in from half a block away.",
        "There's already a quick line trailing onto the stoop while everyone cranes their neck to scope out the glass case.",
        "Right ahead of me a neighborhood regular chats in hushed tones with the baker and points straight at a piping-warm golden tray.",
        "Once I'm up next, I ask for two of those lightly glazed pastries and they slip them straight into a brown paper bag.",
        "The bag is still toasty against my palm, and I shamelessly break off an extra-crisp corner piece before I even make it to the end of the block.",
        "Walking home holding warm bread in your hands has to be one of the best small perks of living around here."
      ]
    },
    "neighborhood-market": {
      "w": {
        "a_bag": "my canvas tote",
        "tomatoes": "heirloom tomatoes",
        "red": "bright crimson",
        "ripe": "dead ripe",
        "peaches": "juicy peaches",
        "a_taste": "a quick sample",
        "fresh": "farm-fresh",
        "bread": "crusty sourdough",
        "too_much": "way overboard",
        "i_pay": "I tap to pay",
        "heavy": "weighing a ton",
        "the_vendor": "the stand owner",
        "a_bunch": "a generous bunch",
        "to_weigh": "to put on the scale"
      },
      "quotes": [
        "How much are these going for?",
        "Whoa, these look dead ripe.",
        "I'm all set, appreciate it."
      ],
      "flow": [
        "I strolled over to the weekend produce stand with one canvas tote, swearing up and down I only needed a couple dead-ripe heirloom tomatoes.",
        "Of course the stand owner immediately holds out a slice of peach for a quick sample, and it's ridiculously juicy.",
        "Two minutes later I've somehow tacked on farm-fresh herbs, a generous bunch of greens, and a crusty sourdough loaf I never meant to buy.",
        "He tosses everything onto the old hanging scale to weigh it while trading jokes with the woman standing behind me.",
        "I tap to pay at the fold-out counter, sling my canvas tote over my shoulder, and realize I went way overboard again.",
        "My arm is getting a real workout because this bag is weighing a ton, which means I'm officially cooking dinner tonight."
      ]
    },
    "park-bench": {
      "w": {
        "a_bench": "the park bench",
        "the_trees": "the leafy branches",
        "the_wind": "the cool breeze",
        "the_grass": "the open lawn",
        "to_rustle": "to rustle overhead",
        "the_sun": "bright sunshine",
        "a_ball": "a bouncy ball",
        "blue": "electric blue",
        "a_dog": "golden pup",
        "a_bicycle": "a cruiser bike",
        "the_path": "the walking loop",
        "cold_drink": "an iced drink",
        "no_rush": "taking it slow",
        "a_shadow": "a patch of shade"
      },
      "quotes": [
        "Man, what a killer day to be outside.",
        "Nobody out here is in any hurry.",
        "I could sit under these trees all afternoon."
      ],
      "flow": [
        "I claimed an empty wooden park bench under the leafy branches because staying cooped up indoors felt like a crime today.",
        "A cool breeze keeps rustling the leaves overhead, tossing little drifting patches of sunshine and shade across the open lawn.",
        "Off to my left two kids are sprinting after an electric-blue ball while a giant lazy golden pup refuses to budge an inch.",
        "Somebody glides by along the walking loop on a cruiser bike, giving their little bell one polite ding around the bend.",
        "I stretch my legs out taking it slow, watching neighbors wander past with iced drinks and dog-eared paperbacks.",
        "Just five minutes out here in the fresh air completely hits the reset button on my brain."
      ]
    },
    "rainy-bookstore": {
      "w": {
        "the_rain": "the drizzle",
        "old_books": "worn paperbacks",
        "shelves": "the crowded stacks",
        "to_browse": "to flip around aimlessly",
        "a_novel": "a slim novel",
        "yellow": "mustard-yellow",
        "a_page": "dog-eared page",
        "the_middle": "right smack in the middle",
        "a_cat": "the shop cat",
        "sleeping": "snoozing away",
        "quiet": "hushed",
        "the_roof": "the tin roof",
        "the_door": "the squeaky front door",
        "dust": "tiny dust motes"
      },
      "quotes": [
        "I love that old-paper smell in here.",
        "Rainy afternoons were made for this.",
        "Just killing a few minutes looking around."
      ],
      "flow": [
        "I ducked into this tucked-away secondhand bookshop right as light drizzle started drumming on the tin roof.",
        "The whole narrow place is crammed floor to ceiling with worn paperbacks and creaky wooden stacks.",
        "There's nothing better than flipping around aimlessly with zero list, running my fingers over faded spines until something jumps out.",
        "I slip out a slim novel with a mustard-yellow cover and open it right smack in the middle to a random dog-eared page.",
        "Way back in the corner the resident shop cat is curled up tight, snoozing away on top of a pile of vintage magazines.",
        "It's so hushed inside that you can hear every single raindrop tapping against the front glass."
      ]
    },
    "transit-ride": {
      "w": {
        "the_train": "the local train",
        "a_seat": "the corner seat",
        "the_window": "the scratched window",
        "the_doors": "the sliding doors",
        "the_station": "the platform",
        "to_sway": "to rock side to side",
        "outside": "out there",
        "a_backpack": "a stuffed backpack",
        "their_phone": "their screen",
        "two_stops": "two more stops",
        "the_sky": "the open sky",
        "rooftops": "the apartment roofs",
        "my_stop": "my station",
        "a_bridge": "a steel bridge"
      },
      "quotes": [
        "Just two more stops to go.",
        "I never get tired of watching the city roll by.",
        "We're practically there."
      ],
      "flow": [
        "I hopped on the local train heading across town and somehow lucked out with an empty corner seat right by the window.",
        "The sliding doors chime shut, we pull smoothly away from the platform, and the whole car rocks side to side along the bend.",
        "Out past the scratched glass the neighborhood rolls by — brick stoops, corner delis, and colorful laundry fluttering on lines.",
        "Across the aisle somebody is half-dozing against a stuffed backpack while their neighbor cracks a smile at a text on their screen.",
        "Only two more stops left as we rattle over a wide steel bridge and the open sky breaks out above the apartment roofs.",
        "I pop my earbuds back in, step up near the sliding doors, and wait for my station."
      ]
    },
    "sunset-walk": {
      "w": {
        "the_sky": "the evening sky",
        "orange": "burnt orange",
        "streetlights": "the corner lamps",
        "the_air": "the evening breeze",
        "cool": "crisp and mild",
        "twilight": "dusk",
        "sidewalk_tables": "the outdoor patio",
        "glasses": "clinking glasses",
        "laughing": "cracking up",
        "a_balcony": "an upstairs balcony",
        "my_pockets": "my coat pockets",
        "garlic": "sizzling garlic",
        "my_building": "my front stoop",
        "to_flicker": "to flicker on"
      },
      "quotes": [
        "Hands down my favorite hour of the day.",
        "Thank goodness the air finally cooled off.",
        "Almost back at my block."
      ],
      "flow": [
        "I'm taking the scenic route back home through the neighborhood right as the evening sky turns deep burnt orange.",
        "One by one the corner lamps flicker on down the avenue while the evening breeze finally turns crisp and mild.",
        "Folks are already spilling onto the outdoor patio with clinking glasses, and somebody on an upstairs balcony is cracking up laughing.",
        "I jam both hands into my coat pockets and cut down my favorite tree-lined side street.",
        "Out of a cracked kitchen window drifts the smell of sizzling garlic and onions, which instantly reminds me I'm starving.",
        "Two more short blocks to my front stoop, and honestly dusk in Brooklyn never gets old."
      ]
    },
    "evening-cooking": {
      "w": {
        "music": "background tunes",
        "garlic": "minced garlic",
        "onion": "diced onion",
        "olive_oil": "good olive oil",
        "the_pan": "the skillet",
        "to_simmer": "to bubble down low",
        "the_heat": "the burner",
        "salt": "flaky salt",
        "a_spoon": "my tasting spoon",
        "i_taste": "I grab a quick taste",
        "lemon": "fresh lemon juice",
        "a_bowl": "a big pasta bowl",
        "warm_food": "a hot homemade meal",
        "a_pinch": "a quick pinch"
      },
      "quotes": [
        "Whoa, that already smells legit.",
        "Just needs one tiny pinch more salt.",
        "Alright, dinner's officially ready."
      ],
      "flow": [
        "I queued up some mellow background tunes in the kitchen and started working through diced onion and minced garlic on the cutting board.",
        "Good olive oil shimmers in the skillet, and the second the garlic hits the heat the whole apartment smells cozy.",
        "I dial the burner down low so everything can bubble away gently while I knock out a couple dishes in the sink.",
        "I dip my tasting spoon in, grab a quick taste, and realize it just wants a quick pinch of flaky salt and a squeeze of fresh lemon juice.",
        "Throwing together something simple at home beats scrolling takeout apps for half an hour every single time.",
        "I pull a big pasta bowl off the shelf, pile in a hot homemade meal, and carry it right over to the table."
      ]
    },
    "corner-hangout": {
      "w": {
        "a_table": "the corner two-top",
        "a_friend": "close buddy",
        "late": "running behind",
        "a_drink": "my cold drink",
        "olives": "marinated olives",
        "to_toast": "to raise a glass",
        "next_table": "the table next door",
        "a_movie": "some indie flick",
        "the_waiter": "our server",
        "a_tray": "a stacked tray",
        "my_phone": "my cell",
        "five_minutes": "be there in five",
        "the_chairs": "the patio chairs",
        "to_gesticulate": "to talk with your hands"
      },
      "quotes": [
        "On my way, be there in five.",
        "I'll take the usual, thanks.",
        "So good to finally catch up."
      ],
      "flow": [
        "I snagged the corner two-top out on the sidewalk while waiting on a close buddy who is predictably running behind.",
        "I already put in an order for a cold drink and a little dish of marinated olives to snack on while I watch the block.",
        "Over at the table next door, two people are heatedly breaking down some indie flick they caught last night, talking with their hands the whole time.",
        "Our server weaves smoothly between the patio chairs balancing a stacked tray on one palm like it's nothing.",
        "Right on cue my cell lights up on the tabletop with the classic New York text: on my way, be there in five.",
        "Honestly I don't even mind waiting when the sidewalk people-watching out here is this good."
      ]
    },
    "balcony-night": {
      "w": {
        "the_balcony": "the little balcony",
        "a_breeze": "cool night air",
        "the_moon": "the glowing moon",
        "clouds": "wispy clouds",
        "to_linger": "to hang out a bit longer",
        "across_street": "on the far side",
        "a_window": "lit-up window",
        "warm_light": "a golden glow",
        "far_away": "way down the avenue",
        "the_plants": "the potted herbs",
        "the_dark": "the quiet night",
        "quiet": "dead quiet",
        "stars": "faint city stars",
        "silence": "total hush"
      },
      "quotes": [
        "Man, this night air hits different.",
        "Wild how dead quiet the block got.",
        "Give me one more minute out here."
      ],
      "flow": [
        "I stepped out onto the little balcony now that the city has finally settled into a soft evening hum.",
        "Cool night air drifts past the railing while the glowing moon peeks through a couple wispy clouds.",
        "Across the avenue one kitchen window is casting a golden glow while somebody whips up a late-night bite.",
        "Way down the avenue you can hear a single scooter buzz past and fade out into the quiet night.",
        "The potted herbs lined up along the ledge sway a bit, and it's dead quiet enough to soak in the total hush.",
        "Nights like this always make me want to hang out a bit longer before heading back inside."
      ]
    },
    "late-night-tea": {
      "w": {
        "tea": "my herbal tea",
        "a_mug": "my oversized mug",
        "my_hands": "both palms",
        "warmth": "that cozy heat",
        "to_unwind": "to wind down",
        "the_couch": "the sofa",
        "my_shoes": "my sneakers",
        "the_lamp": "the reading lamp",
        "soft": "dim and cozy",
        "a_blanket": "a throw blanket",
        "tomorrow": "tomorrow morning",
        "slowly": "nice and easy",
        "tired": "wiped out",
        "to_steep": "to let it brew"
      },
      "quotes": [
        "Man, that really hits the spot.",
        "Tomorrow's stuff can wait till morning.",
        "Finally time to wind down."
      ],
      "flow": [
        "I'm boiling water one last time in the hushed kitchen and dropping herbal tea into my oversized mug.",
        "I let it brew for a couple minutes and wrap both palms around the warm ceramic just for that cozy heat.",
        "I head over to the sofa, kick off my sneakers, and kill the overhead lights so only the reading lamp stays on.",
        "Tucking a throw blanket over my knees, I sip nice and easy and feel the whole day start to wind down.",
        "My eyelids feel pretty wiped out now, that earned kind of tired after actually getting out and living a full day.",
        "Whatever's sitting on my to-do list for tomorrow morning can totally wait till the sun comes back up."
      ]
    },
    "seaside-daydream": {
      "w": {
        "the_coast": "the shoreline",
        "the_sea": "the open ocean",
        "the_water": "the surf",
        "warm_sand": "sun-warmed sand",
        "the_waves": "the rolling surf",
        "the_tide": "the incoming tide",
        "the_rocks": "the jetty rocks",
        "a_boat": "a little sailboat",
        "white": "crisp white",
        "far_out": "way out past the breakers",
        "barefoot": "with no shoes on",
        "salt_air": "that ocean breeze",
        "a_weekend": "weekend getaway",
        "the_horizon": "the far horizon"
      },
      "quotes": [
        "I seriously need a weekend by the beach.",
        "Just listen to those waves roll in.",
        "Zero alarms on deck tomorrow."
      ],
      "flow": [
        "I glanced up at an old beach postcard taped to my wall and instantly drifted off daydreaming about escaping to the shoreline.",
        "You know that exact second when you catch that salty ocean breeze even before the open ocean comes into view?",
        "Strolling with no shoes on across sun-warmed sand while the rolling surf curls in and the incoming tide creeps up the jetty rocks.",
        "Way out past the breakers near the far horizon, a crisp white sailboat drifts along with nowhere it needs to be.",
        "Just dipping your toes into cool water for a quick weekend getaway with zero emails and zero morning alarms.",
        "Honestly I might check out train tickets out of the city the minute I wrap up my day."
      ]
    },
    "corner-kiosk": {
      "w": {
        "corner_shop": "the corner bodega",
        "sparkling_water": "cold seltzer",
        "something_sweet": "a little treat",
        "a_bell": "the doorway chime",
        "cold_bottles": "ice-cold drinks",
        "a_craving": "a sudden snack craving",
        "chocolate": "rich chocolate",
        "dark": "bittersweet",
        "the_cashier": "the guy behind the counter",
        "my_card": "my debit card",
        "a_receipt": "a paper receipt",
        "night_air": "the crisp evening breeze",
        "the_counter": "the front register",
        "to_hum": "to hum along quietly"
      },
      "quotes": [
        "Just these two for me.",
        "All good on the receipt, thanks.",
        "Take it easy, have a good one."
      ],
      "flow": [
        "I ducked into the bright corner bodega down the block because a sudden snack craving hit me out of thin air.",
        "The doorway chime dings overhead while the tall beverage cooler along the back wall hums along quietly.",
        "I grab a cold seltzer from the rows of ice-cold drinks and then casually wander down the candy aisle.",
        "I definitely walked in just for water, yet somehow a bar of bittersweet chocolate still lands in my hand.",
        "Up at the front register the guy behind the counter gives a tired friendly nod, I tap my debit card, and tell him I'm good without a receipt.",
        "Stepping back out into the crisp evening breeze with cold seltzer and chocolate honestly feels like a tiny win."
      ]
    },
    "desk-break": {
      "w": {
        "my_desk": "my workstation",
        "the_screen": "my laptop display",
        "a_notebook": "my spiral notebook",
        "a_pen": "my ballpoint pen",
        "my_chair": "my desk chair",
        "to_stretch": "to shake out the stiffness",
        "a_glass": "a tall glass of water",
        "the_clock": "the corner clock",
        "a_message": "a quick text",
        "a_bird": "city sparrow",
        "outside": "right past the sill",
        "a_break": "a quick breather",
        "my_jacket": "my light jacket",
        "to_procrastinate": "to stall for time"
      },
      "quotes": [
        "I badly need a quick breather.",
        "I've been glued to this screen way too long.",
        "Time to go grab some fresh air."
      ],
      "flow": [
        "I'm parked at my workstation staring down way too many browser tabs on my laptop display, pretending I'm about to clear my inbox.",
        "Right beside my keyboard sit an open spiral notebook, a blue ballpoint pen, and a half-finished tall glass of water.",
        "I roll my desk chair back to shake out the stiffness in my shoulders and check the clock — somehow two whole hours disappeared.",
        "My phone buzzes with a quick text, and right past the sill a little city sparrow hops straight onto the window ledge.",
        "Honestly, staring at pixels all afternoon turns my brain into mush, so taking a quick breather is totally earned.",
        "Let me snag my light jacket off the chair back and take a ten-minute lap around the block."
      ]
    },
    "rain-awning": {
      "w": {
        "sudden_rain": "a pop-up downpour",
        "an_umbrella": "a travel umbrella",
        "puddles": "curbside puddles",
        "wet_street": "the slick asphalt",
        "to_pour": "to come down in sheets",
        "a_stranger": "fellow passerby",
        "a_smile": "knowing grin",
        "red_coat": "a bright red trench",
        "cars": "passing cabs",
        "footprints": "soaked sneakers",
        "clouds": "heavy storm clouds",
        "clearing_up": "letting up",
        "fresh_air": "that crisp post-rain air",
        "a_reflection": "a shimmering reflection"
      },
      "quotes": [
        "Of course today's the day I forgot my umbrella.",
        "Give it five minutes, it'll blow right over.",
        "Look how glossy the whole avenue looks."
      ],
      "flow": [
        "I got blindsided mid-block by a pop-up downpour with no travel umbrella, so I'm waiting it out under a dry storefront awning.",
        "It's seriously coming down in sheets right now, turning the slick asphalt into a mirror of curbside puddles and bright cab reflections.",
        "Right beside me a fellow passerby shakes off their sleeve and we swap that classic New York knowing grin about getting caught.",
        "Someone dashes across the crosswalk in a bright red trench trying to dodge the curb and save their sneakers.",
        "Up above, the heavy storm clouds are already breaking apart along the edge — looks like it's letting up fast.",
        "Man, that crisp post-rain air right after a quick city cloudburst smells unbelievable."
      ]
    },
    "laundry-fold": {
      "w": {
        "clean_clothes": "fresh laundry",
        "a_shirt": "cotton tee",
        "warm": "dryer-warm",
        "socks": "mismatched socks",
        "to_fold": "to fold up neatly",
        "a_sweater": "my knit sweater",
        "gray": "heather gray",
        "the_bed": "the bedspread",
        "a_song": "an upbeat throwback",
        "the_radio": "the Bluetooth speaker",
        "the_closet": "the hallway closet",
        "one_missing": "one lone straggler missing",
        "tidy": "spic and span",
        "wrinkled": "all creased up"
      },
      "quotes": [
        "Seriously, where did the other sock vanish to?",
        "Nothing beats that fresh-laundry smell.",
        "Okay, getting that done actually feels awesome."
      ],
      "flow": [
        "I finally dumped a mountain of dryer-warm fresh laundry onto the bedspread and swore I'd fold it before losing steam.",
        "An upbeat throwback drifts out of the Bluetooth speaker across the room while I shake out a soft heather-gray knit sweater.",
        "I fold up every cotton tee neatly, smooth out a couple collars that came out all creased up, and carry the first stack to the hallway closet.",
        "Then hits the eternal mystery of matching socks — without fail there's always one lone straggler missing at the bottom of the hamper.",
        "Still, getting the whole room spic and span takes barely ten minutes and instantly makes the apartment breathe better.",
        "Alright, empty hamper, which officially earns me a lazy break."
      ]
    }
  }
};

  const api = {
    VERSION,
    SCENES,
    BY_ID,
    PACKS,
    getScene(id) {
      return BY_ID[String(id || "").trim()] || null;
    },
    getPack(lang, sceneId) {
      const lp = PACKS[String(lang || "").trim()];
      return (lp && lp[String(sceneId || "").trim()]) || null;
    },
  };

  if (root && typeof root === "object") root.LS_MEANDER_SCENES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
