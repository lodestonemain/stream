// Language Stream v34 - Interrupted Narrator World & Life-Stream Graph
// Zero-dependency browser + Node VM module exporting window.LS_NARRATOR_WORLD
//
// Hitting play interrupts a real friend mid-moment in their city. They turn
// to focus on you while sharing bits of their day, weaving local speech into
// the moment, and handing off openly into the next scene with zero resets.

(function (root) {
  "use strict";

  const VERSION = "v34";

  // ---------------------------------------------------------------------------
  // 1. CITY PROFILES (ALL 18 LANGUAGES + FALLBACK) - 100% PURE ASCII ENGLISH
  // ---------------------------------------------------------------------------

  const DEFAULT_CITY_PROFILE = {
    city: "town",
    area: "my neighborhood",
    bakery: "the corner bakery",
    coffeeSpot: "the little coffee shop down the block",
    streetVibe: "the tree-lined street outside",
    park: "the neighborhood park",
    eveningFood: "something warm and easy",
    weatherQuirk: "that sudden shift in the breeze",
  };

  const CITY_PROFILES = {
    "es-AR": {
      city: "Buenos Aires",
      area: "my neighborhood",
      bakery: "the corner bakery",
      coffeeSpot: "the little cafe down the block",
      streetVibe: "the big trees lining the avenue",
      park: "the neighborhood park",
      eveningFood: "some quick pasta or empanadas",
      weatherQuirk: "that sudden breeze off the river",
    },
    "zh-CN": {
      city: "Shanghai",
      area: "my street",
      bakery: "the steamed bun window on the corner",
      coffeeSpot: "the tiny alley coffee shop",
      streetVibe: "the plane trees lining the sidewalk",
      park: "the park down the road",
      eveningFood: "noodles from the place downstairs",
      weatherQuirk: "the warm evening humidity",
    },
    "sv-SE": {
      city: "Stockholm",
      area: "my neighborhood",
      bakery: "the cardamom bun bakery on the corner",
      coffeeSpot: "the little coffee spot by the water",
      streetVibe: "the quiet cobblestone stretch",
      park: "the waterfront path",
      eveningFood: "something warm and easy",
      weatherQuirk: "how fast the sky shifts out here",
    },
    "es-MX": {
      city: "Mexico City",
      area: "my neighborhood",
      bakery: "the sweet bread bakery around the corner",
      coffeeSpot: "the sidewalk coffee stand down the street",
      streetVibe: "the big leafy trees over the sidewalk",
      park: "the leafy park a couple blocks over",
      eveningFood: "street tacos from the corner stand",
      weatherQuirk: "that quick late-afternoon rain shower",
    },
    "es-ES": {
      city: "Madrid",
      area: "my neighborhood",
      bakery: "the neighborhood bread shop on the corner",
      coffeeSpot: "the sunny terrace cafe down the block",
      streetVibe: "the narrow streets and iron balconies",
      park: "the big shady park nearby",
      eveningFood: "small snacks and warm bread",
      weatherQuirk: "that dry golden light that lingers late",
    },
    "fr-FR": {
      city: "Paris",
      area: "my corner of town",
      bakery: "the corner bakery with the warm bread smell",
      coffeeSpot: "the sidewalk cafe across the street",
      streetVibe: "the stone sidewalks and shuttered windows",
      park: "the little square with the green chairs",
      eveningFood: "a quick omelet and crusty bread",
      weatherQuirk: "that sneaky gray drizzle out of nowhere",
    },
    "it-IT": {
      city: "Rome",
      area: "my neighborhood",
      bakery: "the corner bakery with warm flatbread",
      coffeeSpot: "the standing espresso bar downstairs",
      streetVibe: "the warm stone alleys and zipping scooters",
      park: "the shady hill park up the road",
      eveningFood: "a quick bowl of garlic pasta",
      weatherQuirk: "how fast the air cools after sunset",
    },
    "pt-BR": {
      city: "Rio de Janeiro",
      area: "my neighborhood",
      bakery: "the corner bakery with warm cheese bread",
      coffeeSpot: "the open-air juice and coffee counter",
      streetVibe: "the tall palm trees and sidewalk tables",
      park: "the tree-lined path near the water",
      eveningFood: "rice, beans, and something grilled downstairs",
      weatherQuirk: "that warm breeze rolling off the ocean",
    },
    "de-DE": {
      city: "Berlin",
      area: "my neighborhood",
      bakery: "the corner bakery with crusty rolls",
      coffeeSpot: "the little roastery down the street",
      streetVibe: "the wide bike lanes and leafy side streets",
      park: "the grassy park down by the canal",
      eveningFood: "dark bread, cheese, and hot soup",
      weatherQuirk: "that crisp breeze that calls for a jacket",
    },
    "ja-JP": {
      city: "Tokyo",
      area: "my quiet side street",
      bakery: "the corner bakery by the train station",
      coffeeSpot: "the five-seat coffee counter around the bend",
      streetVibe: "the narrow lanes and glowing vending machines",
      park: "the quiet park with the tall trees",
      eveningFood: "a hot bowl of ramen or quick curry",
      weatherQuirk: "how sudden the breeze feels by the station",
    },
    "ko-KR": {
      city: "Seoul",
      area: "my neighborhood",
      bakery: "the corner pastry shop by the crosswalk",
      coffeeSpot: "the tucked-away alley cafe down the hill",
      streetVibe: "the steep side streets and warm cafe windows",
      park: "the stream walkway a few minutes away",
      eveningFood: "a steaming pot of spicy stew and rice",
      weatherQuirk: "that crisp mountain air across the city",
    },
    "zh-HK": {
      city: "Hong Kong",
      area: "my hillside street",
      bakery: "the corner bakery with warm pineapple buns",
      coffeeSpot: "the milk-tea diner downstairs",
      streetVibe: "the bright street signs and tram bells",
      park: "the leafy harbor walkway",
      eveningFood: "roast meat over rice from the corner shop",
      weatherQuirk: "that thick harbor mist on the hills",
    },
    "nl-NL": {
      city: "Amsterdam",
      area: "my canal street",
      bakery: "the corner bakery by the little bridge",
      coffeeSpot: "the cozy corner cafe overlooking the canal",
      streetVibe: "the leaning brick houses and bike bells",
      park: "the big green park down the bike path",
      eveningFood: "hot soup and crusty bread",
      weatherQuirk: "that sideways wind flipping sun to rain",
    },
    "ru-RU": {
      city: "Saint Petersburg",
      area: "my neighborhood",
      bakery: "the warm pastry shop on the corner",
      coffeeSpot: "the little window cafe by the canal",
      streetVibe: "the wide embankments and arched courtyards",
      park: "the tree-lined garden down the avenue",
      eveningFood: "hot dumplings or a quick bowl of soup",
      weatherQuirk: "that cool wind blowing off the river",
    },
    "tr-TR": {
      city: "Istanbul",
      area: "my hillside neighborhood",
      bakery: "the corner bakery pulling out sesame rings",
      coffeeSpot: "the tea garden looking down at the water",
      streetVibe: "the cobblestone lanes and sleepy street cats",
      park: "the breezy walkway along the strait",
      eveningFood: "warm lentil soup and fresh flatbread",
      weatherQuirk: "that salty breeze off the ferry pier",
    },
    "ar-SA": {
      city: "Jeddah",
      area: "my neighborhood",
      bakery: "the corner bakery with hot flatbread",
      coffeeSpot: "the evening cardamom coffee spot nearby",
      streetVibe: "the lantern-lit streets waking after sunset",
      park: "the breezy seaside walkway",
      eveningFood: "grilled chicken and warm rice nearby",
      weatherQuirk: "how the city wakes up once the breeze hits",
    },
    "hi-IN": {
      city: "Mumbai",
      area: "my lane",
      bakery: "the old corner bakery with butter biscuits",
      coffeeSpot: "the corner ginger tea stall by the junction",
      streetVibe: "the shady banyan trees and humming traffic",
      park: "the seafront walkway down the road",
      eveningFood: "spiced lentils and warm flatbread",
      weatherQuirk: "that warm sea breeze before clouds roll in",
    },
    "en-US": {
      city: "Brooklyn",
      area: "my block",
      bakery: "the corner bagel and pastry shop",
      coffeeSpot: "the neighborhood coffee shop on the avenue",
      streetVibe: "the brownstone stoops and sidewalk trees",
      park: "the big park a few blocks over",
      eveningFood: "a quick slice or takeout noodles nearby",
      weatherQuirk: "that unpredictable breeze around the corner",
    },
  };

  // ---------------------------------------------------------------------------
  // 2. LIFE SCENES GRAPH (24 CONNECTED EVERYDAY HUMAN MOMENTS)
  // ---------------------------------------------------------------------------

  const LIFE_SCENES = [
    // --- MORNING (6) ---
    {
      id: "slow-waking-up",
      tod: ["morning", "early"],
      activity: "sitting on the edge of the bed negotiating with my alarm",
      interruptOpens: [
        "Oh hey, good timing - I'm sitting on my bed in {city} pretending my alarm didn't ring twice. How's your {day} starting {userMoment}?",
        "Hey! Glad you popped in, I needed a reason to stop staring at the ceiling. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Okay, both feet are on the floor now - huge win for a {day} morning.",
        "Still blinking the sleep away in {city}, but at least I'm upright.",
      ],
      resumeOpens: [
        "Oh hey, you're back - I actually made it out of bed since we talked. Let me pick right back up.",
        "Hey, welcome back - morning finally kicked into gear here. Picking straight up where we paused.",
      ],
      openHandoffs: [
        { next: "kettle-by-window", line: "Alright, dragging myself into the kitchen to flip the kettle on." },
        { next: "watering-balcony-plant", line: "Wait, let me check if my balcony plant survived yesterday before I forget." },
      ],
      nextScenes: ["kettle-by-window", "watering-balcony-plant", "morning-bakery-run"],
    },
    {
      id: "kettle-by-window",
      tod: ["morning", "early", "afternoon"],
      activity: "leaning by the kitchen window waiting for the kettle to click off",
      interruptOpens: [
        "Oh hey, good timing - I'm leaning by my kitchen window in {city} willing the kettle to boil faster. How's your {day} going {userMoment}?",
        "Hey! Kettle's rumbling, mug's ready, and {weatherQuirk} just rattled the glass. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Kettle just clicked off, pouring hot water and trying not to spill half-asleep.",
        "Steam's rising off my mug now and the kitchen finally feels awake.",
      ],
      resumeOpens: [
        "Oh hey, you're back - already finished that first mug and debating a second. Jumping right back in.",
        "Hey, good to have you back - way more awake now than earlier. Let's pick up where we left off.",
      ],
      openHandoffs: [
        { next: "watering-balcony-plant", line: "While this mug cools down, I'm stepping over to check on my balcony plant." },
        { next: "desk-before-inbox", line: "Mug's poured, heading to my desk before my inbox gets any ideas." },
        { next: "first-coffee-walk", line: "Too nice to stay inside - pouring this into a travel cup for a quick loop." },
      ],
      nextScenes: ["watering-balcony-plant", "desk-before-inbox", "first-coffee-walk"],
    },
    {
      id: "watering-balcony-plant",
      tod: ["morning", "afternoon", "evening"],
      activity: "apologizing to my dramatic balcony plant while pouring it water",
      interruptOpens: [
        "Oh hey - you caught me apologizing to my balcony plant in {city} after forgetting to water it for two days. How's your {day} {userMoment}?",
        "Hey! Good timing, I'm out on the balcony reviving a very judgmental basil plant. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Plant's getting a big drink and {weatherQuirk} actually feels great out here.",
        "Stepped onto the balcony for two seconds and got distracted watching {streetVibe}.",
      ],
      resumeOpens: [
        "Oh hey, you're back - good news, the balcony plant perked right back up. Picking straight back up.",
        "Hey, glad you're back - plant survived me again. Let me jump right back where we paused.",
      ],
      openHandoffs: [
        { next: "morning-bakery-run", line: "Plant's happy, and now I can smell {bakery} from up here so I'm grabbing my keys." },
        { next: "desk-before-inbox", line: "Watering can back inside, balcony shut, heading over to my desk." },
      ],
      nextScenes: ["morning-bakery-run", "desk-before-inbox", "kettle-by-window"],
    },
    {
      id: "morning-bakery-run",
      tod: ["morning", "early", "midday"],
      activity: "ducking into the corner bakery before the warm stuff sells out",
      interruptOpens: [
        "Oh hey, perfect timing - I just ducked into {bakery} here in {city} because I smelled fresh baking down the block. How's your {day} {userMoment}?",
        "Hey! Caught me in line at {bakery} pretending I'm only buying one thing. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Just stepped out of {bakery} with a warm paper bag that won't survive the walk home.",
        "Pastry mission complete at {bakery}, and the sidewalk feels amazing right now.",
      ],
      resumeOpens: [
        "Oh hey, you're back - totally lost the battle and ate half that bakery bag on the walk home. Picking right back up.",
        "Hey, welcome back - the {bakery} run was a success. Jumping straight back where we left off.",
      ],
      openHandoffs: [
        { next: "first-coffee-walk", line: "Warm paper bag in hand, taking the scenic stretch along {streetVibe}." },
        { next: "corner-cafe-line", line: "Pastry secured, now I'm drifting over to {coffeeSpot} for a proper cup." },
      ],
      nextScenes: ["first-coffee-walk", "corner-cafe-line", "waiting-at-crosswalk"],
    },
    {
      id: "first-coffee-walk",
      tod: ["morning", "early", "midday"],
      activity: "wandering down the block with my first warm cup of the day",
      interruptOpens: [
        "Oh hey, good timing - I'm strolling along {streetVibe} in {city} with my first warm cup. How's your {day} shaping up {userMoment}?",
        "Hey! Taking a lazy ten-minute loop around {area} before the day starts. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Cup's finally drinkable and the sidewalk along {streetVibe} is half empty - my favorite {city} vibe.",
        "Taking the long block around {area} just to stretch this morning out a bit.",
      ],
      resumeOpens: [
        "Oh hey, you're back - finished my walk around {area} and woke right up. Let me jump back in.",
        "Hey, good to have you back - that walk through {city} did the trick. Picking up where we paused.",
      ],
      openHandoffs: [
        { next: "waiting-at-crosswalk", line: "Just hit the big corner crosswalk ahead - looks like a long red light." },
        { next: "breezy-park-bench", line: "Actually {park} is right here and there's a sunny bench calling my name." },
        { next: "desk-before-inbox", line: "Loop's done, heading back upstairs to face my desk." },
      ],
      nextScenes: ["waiting-at-crosswalk", "breezy-park-bench", "desk-before-inbox"],
    },
    {
      id: "desk-before-inbox",
      tod: ["morning", "midday", "afternoon"],
      activity: "sitting at my desk stalling five minutes before checking email",
      interruptOpens: [
        "Oh hey, thank goodness - I'm at my desk in {city} staring at my closed laptop stalling before opening email. How's your {day} {userMoment}?",
        "Hey! Honestly you just saved me from reading three boring emails too early. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Chair pulled in, mug on the coaster, pretending my to-do list can wait five minutes.",
        "Notebook open on the desk and I'm gladly procrastinating by talking with you instead.",
      ],
      resumeOpens: [
        "Oh hey, you're back - survived the first wave of emails while you were gone. Circling straight back.",
        "Hey, welcome back - cleared half the desk clutter while you stepped away. Picking right back up.",
      ],
      openHandoffs: [
        { next: "laptop-brain-fried", line: "Alright, opening the laptop now - give it ten minutes before my brain melts." },
        { next: "corner-cafe-line", line: "Zero chance I'm facing this inbox without another stop at {coffeeSpot}." },
      ],
      nextScenes: ["laptop-brain-fried", "corner-cafe-line", "afternoon-snack-craving"],
    },

    // --- AFTERNOON (8) ---
    {
      id: "laptop-brain-fried",
      tod: ["afternoon", "midday", "morning"],
      activity: "blinking at way too many browser tabs after staring at my screen",
      interruptOpens: [
        "Oh hey, best interruption all {day} - forty tabs open in {city} and my brain is officially mashed potatoes. How's your {tod} {userMoment}?",
        "Hey! Just stared at the same sentence on my screen for three minutes without reading a word. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Tilted the laptop lid halfway shut - my eyes badly needed a break from screens.",
        "Pushed back from the desk; a real human voice beats notifications any day.",
      ],
      resumeOpens: [
        "Oh hey, you're back - closed thirty tabs while you were away and immediately felt lighter. Picking back up.",
        "Hey, glad you're back - survived the screen marathon over here. Let's jump right back in.",
      ],
      openHandoffs: [
        { next: "afternoon-snack-craving", line: "Closing the laptop completely - my brain is demanding a snack right now." },
        { next: "midday-errand-walk", line: "Forget this screen, grabbing my keys to knock out a quick errand down the block." },
        { next: "corner-cafe-line", line: "Need fresh air, walking straight over to {coffeeSpot} for a reset." },
      ],
      nextScenes: ["afternoon-snack-craving", "midday-errand-walk", "corner-cafe-line"],
    },
    {
      id: "corner-cafe-line",
      tod: ["afternoon", "morning", "midday"],
      activity: "standing in line at my favorite neighborhood coffee spot",
      interruptOpens: [
        "Oh hey, good timing - I'm in line at {coffeeSpot} in {city} deciding if an afternoon coffee is bold or reckless. How's your {day} {userMoment}?",
        "Hey! Caught me three people back at {coffeeSpot} eavesdropping on half of {area}. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Stepped into {coffeeSpot} and it smells like roasted beans and warm pastry.",
        "Waiting by the pickup counter at {coffeeSpot}, dodging backpacks and dog leashes.",
      ],
      resumeOpens: [
        "Oh hey, you're back - caved and got the afternoon coffee, zero regrets yet. Picking right back up.",
        "Hey, welcome back - got my cup from {coffeeSpot} and found a quiet spot. Jumping back in.",
      ],
      openHandoffs: [
        { next: "waiting-at-crosswalk", line: "Cup in hand, pushing the door open toward the corner crosswalk." },
        { next: "breezy-park-bench", line: "Way too nice indoors - walking this cup straight over to {park}." },
        { next: "sudden-drizzle-awning", line: "Whoa, spoke too soon - stepping outside and the sky just turned dramatic." },
      ],
      nextScenes: ["waiting-at-crosswalk", "breezy-park-bench", "sudden-drizzle-awning"],
    },
    {
      id: "waiting-at-crosswalk",
      tod: ["afternoon", "midday", "morning", "evening"],
      activity: "waiting at the longest red light in the neighborhood",
      interruptOpens: [
        "Oh hey, good timing - stuck at the slowest crosswalk in {city} while everyone debates jaywalking. How's your {day} {userMoment}?",
        "Hey! Caught me on the curb along {streetVibe} waiting for this light to wake up. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Still waiting on this corner light - swears it takes three business days to turn green.",
        "Standing at the curb with {weatherQuirk} hitting my face as bikes roll past.",
      ],
      resumeOpens: [
        "Oh hey, you're back - happy to report I did make it across the street. Picking right back up.",
        "Hey, glad you're back - survived the neighborhood crosswalk. Let me bring back what we were on.",
      ],
      openHandoffs: [
        { next: "midday-errand-walk", line: "Light finally flipped green - crossing over to knock out my errand loop." },
        { next: "grocery-aisle-debate", line: "Green light - ducking across into the corner market before I forget my list." },
        { next: "sudden-drizzle-awning", line: "Wait, was that a raindrop? Hustling across toward the nearest awning." },
      ],
      nextScenes: ["midday-errand-walk", "grocery-aisle-debate", "sudden-drizzle-awning"],
    },
    {
      id: "breezy-park-bench",
      tod: ["afternoon", "midday", "evening"],
      activity: "claiming a sunny bench in the park watching dogs run past",
      interruptOpens: [
        "Oh hey, great timing - stole a bench in {park} here in {city} watching a tiny dog boss around a golden retriever. How's your {day} {userMoment}?",
        "Hey! Needed twenty minutes away from walls so I parked myself in {park} with {weatherQuirk}. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Found an open bench in {park}, and honestly this beats sitting inside by a mile.",
        "Kicking back on a wooden bench in {park} watching half of {area} stroll past.",
      ],
      resumeOpens: [
        "Oh hey, you're back - stayed in {park} way longer than planned because the light got so good. Picking back up.",
        "Hey, welcome back - finally left the bench before becoming a statue. Let's jump back in.",
      ],
      openHandoffs: [
        { next: "sudden-drizzle-awning", line: "Well, I jinxed the sky - dark clouds just rolled straight over {park}." },
        { next: "afternoon-snack-craving", line: "Sitting out in {weatherQuirk} made me starving - wandering toward {bakery}." },
        { next: "evening-walk-streetlamps", line: "Sun's dipping behind the trees, strolling out as the streetlamps flick on." },
      ],
      nextScenes: ["sudden-drizzle-awning", "afternoon-snack-craving", "evening-walk-streetlamps"],
    },
    {
      id: "midday-errand-walk",
      tod: ["afternoon", "midday"],
      activity: "walking around the neighborhood knocking out tiny errands",
      interruptOpens: [
        "Oh hey, good timing - finally knocking out the {area} errand loop I dodged since Monday. How's your {day} {userMoment}?",
        "Hey! Power-walking past {streetVibe} with a tote bag trying to feel productive in {city}. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Checking one more tiny errand off while weaving down the sidewalk in {area}.",
        "Tote bag over my shoulder, dodging scooters - still way better than my desk.",
      ],
      resumeOpens: [
        "Oh hey, you're back - knocked out two of three errands, which counts as a sweep. Picking right back up.",
        "Hey, good to have you back - errand run is officially done. Let's jump back where we left off.",
      ],
      openHandoffs: [
        { next: "grocery-aisle-debate", line: "Walking right past the market anyway, ducking in for a couple dinner things." },
        { next: "corner-cafe-line", line: "Errands handled, which definitely earns a stop at {coffeeSpot} on the way back." },
      ],
      nextScenes: ["grocery-aisle-debate", "corner-cafe-line", "waiting-at-crosswalk"],
    },
    {
      id: "sudden-drizzle-awning",
      tod: ["afternoon", "evening", "morning"],
      activity: "hiding under a shop awning waiting out a surprise drizzle",
      interruptOpens: [
        "Oh hey, funny timing - left my umbrella home like an optimist, now I'm under an awning in {city} watching a random drizzle. How's your {day} {userMoment}?",
        "Hey! Me and three strangers are bonding under a tiny awning waiting out {weatherQuirk}. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Ducked under this striped awning just in time - everybody's doing the awkward fast-walk.",
        "Rain's tapping the canvas above me and the pavement along {streetVibe} suddenly looks super shiny.",
      ],
      resumeOpens: [
        "Oh hey, you're back - rain backed off enough for me to escape. Picking straight back up.",
        "Hey, welcome back - only got moderately soaked dodging that drizzle. Let's jump right back in.",
      ],
      openHandoffs: [
        { next: "corner-cafe-line", line: "Forget waiting in the mist - {coffeeSpot} is three doors down and looks warm." },
        { next: "grocery-aisle-debate", line: "Easing to a mist, making a quick sprint into the corner market." },
        { next: "rain-on-window", line: "Dashed through my front door - shaking off my jacket to watch this rain inside." },
      ],
      nextScenes: ["corner-cafe-line", "grocery-aisle-debate", "rain-on-window"],
    },
    {
      id: "grocery-aisle-debate",
      tod: ["afternoon", "evening", "midday"],
      activity: "staring at two identical pasta sauces in the grocery aisle",
      interruptOpens: [
        "Oh hey, good timing - standing in aisle four in {city} holding two jars of sauce like it's a huge life choice. How's your {day} {userMoment}?",
        "Hey! Caught me in the market without a list, meaning I definitely forgot the one thing I came for. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Grabbed a tiny basket at the market and now I'm overthinking vegetables like a chef.",
        "In checkout with too many impulse snacks and half a dinner plan.",
      ],
      resumeOpens: [
        "Oh hey, you're back - survived the market with only two impulse snacks, new record. Picking back up.",
        "Hey, glad you're back - groceries are unpacked on the counter. Jumping right back where we paused.",
      ],
      openHandoffs: [
        { next: "open-fridge-stare", line: "Paid up and climbing the stairs to see what's actually left in my fridge." },
        { next: "chopping-lazy-dinner", line: "Bag's heavy and I'm starving - straight to the counter to throw dinner together." },
        { next: "evening-walk-streetlamps", line: "Tote packed, taking the slow walk home down {streetVibe} as evening settles." },
      ],
      nextScenes: ["open-fridge-stare", "chopping-lazy-dinner", "evening-walk-streetlamps"],
    },
    {
      id: "afternoon-snack-craving",
      tod: ["afternoon", "midday"],
      activity: "hunting through the kitchen cabinets for an afternoon snack",
      interruptOpens: [
        "Oh hey, good timing - it hit that afternoon hour in {city} where I open the same cabinet three times hoping snacks appeared. How's your {day} {userMoment}?",
        "Hey! Deciding if half a pastry from {bakery} counts as a real afternoon meal. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Cabinet search turned up three crackers and a mystery tea bag, so I may have to go outside.",
        "Afternoon hunger hit out of nowhere, and every bakery smell in {area} is calling me.",
      ],
      resumeOpens: [
        "Oh hey, you're back - tracked down a real snack while you were gone, crisis over. Picking back up.",
        "Hey, welcome back - afternoon hunger officially handled. Let's jump right back in.",
      ],
      openHandoffs: [
        { next: "corner-cafe-line", line: "Giving up on the cabinets - walking over to {coffeeSpot} to check the pastry case." },
        { next: "grocery-aisle-debate", line: "Clearly need real food in here, heading down to the corner market." },
        { next: "texting-friend-friday", line: "Wait, phone just buzzed on the counter - friend's already texting about later." },
      ],
      nextScenes: ["corner-cafe-line", "grocery-aisle-debate", "texting-friend-friday"],
    },

    // --- EVENING & NIGHT (10) ---
    {
      id: "open-fridge-stare",
      tod: ["evening", "night", "afternoon"],
      activity: "standing in front of an open fridge hoping dinner assembles itself",
      interruptOpens: [
        "Oh hey, good timing - I was literally standing in front of an open fridge in {city} staring at half a lemon like it's dinner. Nice catching you {userMoment}.",
        "Oh hey - glad you popped in, I just gave up on pretending I'm cooking anything fancy tonight. How's your {day} going {userMoment}?",
      ],
      midStreamEntries: [
        "So yeah, opened the fridge and immediately regretted skipping {bakery} earlier.",
        "Okay, fridge verdict is in - definitely not a gourmet night in {city}.",
      ],
      resumeOpens: [
        "Oh hey, you're back - gave up on the fridge earlier and grabbed {eveningFood}. Anyway, picking right back up.",
        "Hey, good to have you back - dinner happened, kitchen survived. Let me jump right back where we paused.",
      ],
      openHandoffs: [
        { next: "chopping-lazy-dinner", line: "Wait, I do have garlic and pasta in the cupboard, might throw something together while we talk." },
        { next: "evening-walk-streetlamps", line: "Forget cooking, grabbing my jacket and walking two blocks over near {coffeeSpot}." },
        { next: "texting-friend-friday", line: "Phone just buzzed - maybe a friend wants to grab {eveningFood} instead." },
      ],
      nextScenes: ["chopping-lazy-dinner", "evening-walk-streetlamps", "texting-friend-friday"],
    },
    {
      id: "chopping-lazy-dinner",
      tod: ["evening", "night"],
      activity: "throwing together a lazy ten-minute dinner on the cutting board",
      interruptOpens: [
        "Oh hey, good timing - I'm at the counter in {city} chopping garlic and calling a ten-minute pan real cooking. How's your {day} {userMoment}?",
        "Hey! Caught me half cooking, half snacking on cheese off the cutting board. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Cutting board's out, pan's warm, and the kitchen actually smells promising.",
        "Tossing everything into one pan so I only wash one thing - peak {day} strategy.",
      ],
      resumeOpens: [
        "Oh hey, you're back - dinner turned out way better than a lazy skillet had any right to. Picking back up.",
        "Hey, welcome back - fed at last and plates cleared. Jumping straight back where we left off.",
      ],
      openHandoffs: [
        { next: "dishes-and-music", line: "Stove's off and that hit the spot - rinsing this pan before sauce glues itself on." },
        { next: "couch-after-long-day", line: "Bowl in hand, stove off, taking this straight to the couch." },
      ],
      nextScenes: ["dishes-and-music", "couch-after-long-day", "texting-friend-friday"],
    },
    {
      id: "dishes-and-music",
      tod: ["evening", "night"],
      activity: "doing a small pile of dishes with music playing from my phone",
      interruptOpens: [
        "Oh hey, good timing - elbow-deep in dish soap here in {city} trying to beat my laziness before bed. How's your {day} wrapping up {userMoment}?",
        "Hey! Put music on to trick myself into enjoying two pans and a mug. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Water's hot, music's playing on the counter, and the sink pile looks less scary now.",
        "Wiping the counter down - tomorrow-me is going to be so grateful.",
      ],
      resumeOpens: [
        "Oh hey, you're back - kitchen's mostly spotless, which counts. Picking right back up where we paused.",
        "Hey, glad you're back - dishes done and dried. Let's jump back in.",
      ],
      openHandoffs: [
        { next: "couch-after-long-day", line: "Last mug on the rack, drying my hands and heading straight for the couch." },
        { next: "balcony-night-air", line: "Kitchen's clean, cracking the balcony door for a minute of night air." },
        { next: "tea-before-bed", line: "Since I'm still by the stove, putting water on for a quick mug of tea." },
      ],
      nextScenes: ["couch-after-long-day", "balcony-night-air", "tea-before-bed"],
    },
    {
      id: "evening-walk-streetlamps",
      tod: ["evening", "night"],
      activity: "strolling down the block right as the streetlamps flicker on",
      interruptOpens: [
        "Oh hey, great timing - stepped out for an evening loop along {streetVibe} in {city} as the streetlamps flicked on. How's your {day} {userMoment}?",
        "Hey! Clearing my head wandering past {coffeeSpot} in {weatherQuirk}. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Streetlamps just came on along {streetVibe} and every corner window is glowing warm.",
        "Walking past {bakery} now - the whole street softens once the sun drops in {city}.",
      ],
      resumeOpens: [
        "Oh hey, you're back - made it back upstairs with a way clearer head. Picking straight back up.",
        "Hey, welcome back - that evening loop around {area} did wonders. Let's jump back in.",
      ],
      openHandoffs: [
        { next: "balcony-night-air", line: "Back upstairs, too nice to shut {city} out yet so I'm stepping on the balcony." },
        { next: "rain-on-window", line: "Made it inside just as the first raindrops started tapping the window." },
        { next: "tea-before-bed", line: "Shoes kicked off by the door, heading straight to boil water for tea." },
      ],
      nextScenes: ["balcony-night-air", "rain-on-window", "tea-before-bed"],
    },
    {
      id: "couch-after-long-day",
      tod: ["evening", "night"],
      activity: "melting sideways into the couch cushions after a full day",
      interruptOpens: [
        "Oh hey, good timing - just gave up on posture and melted sideways into the couch in {city}. How's your {day} {userMoment}?",
        "Hey! Shoes off, lamp low, zero percent chance I leave this cushion soon. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Sunk deep into the couch corner now - might genuinely never stand up again.",
        "Feet up, lamp on, letting the hum of {city} fade down outside.",
      ],
      resumeOpens: [
        "Oh hey, you're back - somehow didn't fall asleep on the couch while you stepped away. Picking right back up.",
        "Hey, good to have you back - still claiming the exact same cushion. Jumping back in.",
      ],
      openHandoffs: [
        { next: "texting-friend-friday", line: "Phone just lit up on the armrest - friend's trying to sort out weekend plans." },
        { next: "tea-before-bed", line: "Before I accidentally nap upright, dragging myself up to make tea." },
        { next: "rain-on-window", line: "Wait, listen - rain just started tapping against the window over there." },
      ],
      nextScenes: ["texting-friend-friday", "tea-before-bed", "rain-on-window"],
    },
    {
      id: "balcony-night-air",
      tod: ["evening", "night"],
      activity: "leaning on the balcony railing catching the cool night breeze",
      interruptOpens: [
        "Oh hey, nice timing - out on my balcony in {city} catching {weatherQuirk} and distant street noise. How's your {day} winding down {userMoment}?",
        "Hey! Cracked the balcony door for a breath of night air over {area}. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Night air feels super crisp out here while half the windows across the street stay lit.",
        "Looking down over {streetVibe} - funny how peaceful {city} turns once it's dark.",
      ],
      resumeOpens: [
        "Oh hey, you're back - stepped inside once the breeze got real. Picking straight back up where we paused.",
        "Hey, welcome back - that bit of night air totally reset my brain. Jumping right back in.",
      ],
      openHandoffs: [
        { next: "tea-before-bed", line: "Getting chilly with {weatherQuirk}, heading inside to put a mug of tea on." },
        { next: "packing-bag-for-tomorrow", line: "Shutting the balcony door - tossing my stuff in my bag so tomorrow's easier." },
        { next: "rain-on-window", line: "Just felt a cool raindrop on my arm, ducking inside to watch the window." },
      ],
      nextScenes: ["tea-before-bed", "packing-bag-for-tomorrow", "rain-on-window"],
    },
    {
      id: "texting-friend-friday",
      tod: ["evening", "afternoon", "night"],
      activity: "trading voice notes with a friend trying to pick where to eat",
      interruptOpens: [
        "Oh hey, good timing - doing that classic ten-text dance with a friend in {city} of 'where should we eat' and 'you pick.' How's your {day} {userMoment}?",
        "Hey! My friend sent a four-minute voice note about meeting near {coffeeSpot} and I'm stalling my reply. Good catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Sent three options for {eveningFood} and now we see which one survives.",
        "Phone down on the table - picking a dinner spot is a full sport in {city}.",
      ],
      resumeOpens: [
        "Oh hey, you're back - miracle happened, my friend and I picked a spot in under an hour. Picking right back up.",
        "Hey, good to have you back - plans are locked in here. Jumping straight back where we paused.",
      ],
      openHandoffs: [
        { next: "evening-walk-streetlamps", line: "Sent the reply, grabbing a jacket to stretch my legs down {streetVibe}." },
        { next: "couch-after-long-day", line: "Phone face down, plans half-sorted, sinking right back into the couch." },
        { next: "packing-bag-for-tomorrow", line: "Texts handled - let me toss tomorrow's stuff into my bag by the door." },
      ],
      nextScenes: ["evening-walk-streetlamps", "couch-after-long-day", "packing-bag-for-tomorrow"],
    },
    {
      id: "tea-before-bed",
      tod: ["night", "evening"],
      activity: "holding a warm mug of herbal tea with both hands before bed",
      interruptOpens: [
        "Oh hey, good timing - just brewed herbal tea here in {city} and holding the warm mug with both hands. Nice catching you {userMoment}.",
        "Hey! Kitchen light's dim, tea's steeping, and the street outside finally went quiet. How's your {day} wrapping up {userMoment}?",
      ],
      midStreamEntries: [
        "Warm mug in hand and the apartment's quiet except for the fridge humming.",
        "Sipping slowly - best stretch of the night once the phone stops buzzing.",
      ],
      resumeOpens: [
        "Oh hey, you're back - finished that mug and feeling human again. Picking straight back up.",
        "Hey, welcome back - quiet evening holding steady in {city}. Let's jump back in.",
      ],
      openHandoffs: [
        { next: "packing-bag-for-tomorrow", line: "While the mug cools, tossing my keys and charger into my bag for tomorrow." },
        { next: "rain-on-window", line: "Taking my tea over by the window to listen to the rain against the glass." },
        { next: "balcony-night-air", line: "Tea's hot enough to brave the breeze, peeking onto the balcony a minute." },
      ],
      nextScenes: ["packing-bag-for-tomorrow", "rain-on-window", "balcony-night-air"],
    },
    {
      id: "rain-on-window",
      tod: ["night", "evening", "afternoon"],
      activity: "listening to steady rain tapping against the apartment window",
      interruptOpens: [
        "Oh hey, cozy timing - rain's drumming on my window in {city} blurring taillights down {streetVibe}. How's your {day} {userMoment}?",
        "Hey! Nothing beats being dry inside when {weatherQuirk} turns into real rain. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Rain's steady on the glass now, making staying indoors my smartest move all {day}.",
        "Watching raindrops race down the pane over {area} while the street glows wet.",
      ],
      resumeOpens: [
        "Oh hey, you're back - rain's still tapping softly outside in {city}. Picking right back up.",
        "Hey, glad you're back - rain eased to a whisper out here. Let's jump right back in.",
      ],
      openHandoffs: [
        { next: "tea-before-bed", line: "Rain on glass always makes me want something hot - putting tea on." },
        { next: "couch-after-long-day", line: "Leaving the blinds cracked to hear the rain and curling up on the couch." },
      ],
      nextScenes: ["tea-before-bed", "couch-after-long-day", "balcony-night-air"],
    },
    {
      id: "packing-bag-for-tomorrow",
      tod: ["night", "evening"],
      activity: "tossing keys, headphones, and a charger into my bag by the door",
      interruptOpens: [
        "Oh hey, good timing - pretending to be organized in {city} and packing my bag so I'm not hunting keys tomorrow. How's your {day} {userMoment}?",
        "Hey! Doing my nightly sweep for charger, keys, and a jacket for {weatherQuirk}. Nice catching you {userMoment}.",
      ],
      midStreamEntries: [
        "Keys in the front pocket, charger untangled, umbrella actually in the bag for once.",
        "Bag's parked by the front door so morning-me has one less mini-crisis.",
      ],
      resumeOpens: [
        "Oh hey, you're back - bag's zipped by the door, small victory. Picking straight back up.",
        "Hey, welcome back - tomorrow's gear is all set. Let's jump right back where we paused.",
      ],
      openHandoffs: [
        { next: "tea-before-bed", line: "Bag's zipped by the door, now I finally earn a warm mug of tea." },
        { next: "balcony-night-air", line: "All set for tomorrow - peeking onto the balcony for a breath of air." },
        { next: "couch-after-long-day", line: "Done being responsible for tonight, collapsing back onto the couch." },
      ],
      nextScenes: ["tea-before-bed", "balcony-night-air", "couch-after-long-day"],
    },
  ];

  const LIFE_SCENES_BY_ID = {};
  for (let i = 0; i < LIFE_SCENES.length; i++) {
    LIFE_SCENES_BY_ID[LIFE_SCENES[i].id] = LIFE_SCENES[i];
  }

  // ---------------------------------------------------------------------------
  // 3. STORY WEAVES (14 FIRST-PERSON CONVERSATIONAL LEAD-INS PER GLOSS KIND)
  // ---------------------------------------------------------------------------

  const STORY_WEAVES = {
    noun: [
      "Funny how you can't go two hours in {city} without {gloss} coming up - locals call it:",
      "Walked past {coffeeSpot} earlier and of course {gloss} was on my mind - over here that's:",
      "Funny how often {gloss} pops up around {city}. Around here people say:",
      "Over by {bakery} this {tod}, {gloss} somehow came up twice - locals call it:",
      "Every single {day} somehow brings up {gloss} at least once - out here it's:",
      "Funny how often {gloss} sneaks into my {day} plans in {city}. The local word is:",
      "Bumped into my neighbor talking about {gloss} earlier - around here you'll hear:",
      "If we were hanging out near {coffeeSpot} talking about {gloss}, everyone calls it:",
      "Funny detail from my {tod} - {gloss} came up twice before I crossed the street:",
      "I was literally thinking about {gloss} before you popped in - here people say:",
      "Next time I swing by {bakery}, {gloss} is definitely coming up - locals call it:",
      "Live in {city} five minutes and {gloss} comes up constantly. Folks just say:",
      "Weird how fond you get of the local word for {gloss} once you hear it at {coffeeSpot}:",
      "Wait, that actually reminds me of {gloss} from earlier today - here it's:",
    ],
    infinitive: [
      "By this point in the {tod} all I want is twenty quiet minutes to {bareVerb}. Around here, to {bareVerb} is:",
      "I was just thinking how nice it'd be to drop everything and just {bareVerb} - locals say:",
      "My whole {day} goal is finding a spare half hour to {bareVerb}. In {city} that's:",
      "Told my friend by {coffeeSpot} all I wanted this {tod} was to {bareVerb} - here it's:",
      "Ever hit that point in the {tod} where your brain just says, time to {bareVerb}? Locals say:",
      "Keep promising myself I'll make time to {bareVerb} after hitting {bakery} - around here that's:",
      "Half my {day} texts are convincing somebody to {bareVerb} with me. People here say:",
      "Right before you popped in, I caught myself daydreaming about taking a break to {bareVerb}:",
      "Nobody in {city} overcomplicates wanting to {bareVerb} - the word everyone uses is:",
      "If my {tod} cooperates, first thing I'm making time for is to {bareVerb} - here that's:",
      "Overheard two friends outside {coffeeSpot} debating whether to {bareVerb} now or later:",
      "Give me one free hour on a {day} and you know I want to {bareVerb} - locals say:",
      "Just walking past {bakery} puts me in the mood to {bareVerb}. The word here is:",
      "Funny how often to {bareVerb} sneaks into every talk around {city} - people say:",
    ],
    question: [
      "If I bump into someone by {bakery} and want to casually ask {qClean}, I just toss out:",
      "Hanging near {coffeeSpot} and want to ask {qClean} without sounding stiff? People say:",
      "My neighbor caught me on the stairs earlier just to ask {qClean}, super warm like:",
      "Honestly, asking {qClean} gets you through half a {day} in {city} - locals ask:",
      "At {coffeeSpot} earlier somebody leaned over the counter to ask {qClean}:",
      "If we were walking down my block and wanted to ask {qClean}, we'd just say:",
      "Funny how friendly it sounds in {city} when somebody turns to ask {qClean}:",
      "Half the texts I get from friends on a {day} are just asking {qClean} - here they say:",
      "Somebody literally asked me {qClean} right outside {bakery} this {tod}:",
      "Whenever I check in on a friend in {city} and ask {qClean}, I just drop:",
      "You hear people asking {qClean} across tables at {coffeeSpot} all {tod}:",
      "Run into a friend on the corner and want to ask {qClean} on the fly? Just say:",
      "Zero awkwardness when people here ask {qClean} - it rolls straight out like:",
      "Just realized how often I ask {qClean} on a normal {day} - around here it's:",
    ],
    expression: [
      "Chatting with my neighbor outside earlier, {gloss} came right up - here people say:",
      "Half the quick chats I have in {city} use {gloss} at some point - it sounds like:",
      "When someone texts on a {day} and you want to drop {gloss} naturally, locals say:",
      "Chatting with the person at {coffeeSpot} earlier, they used the nicest way to say {gloss}:",
      "You know how often {gloss} pops up when friends talk here? In {city} that's:",
      "Someone walking past {bakery} this {tod} casually dropped {gloss} mid-sentence:",
      "Sit at {coffeeSpot} for one afternoon and you'll hear people saying {gloss} every five minutes:",
      "Honestly, you end up using {gloss} half the week in {city}. Locals just say:",
      "Love how warm {gloss} sounds off the cuff from a friend on a {day} - over here it's:",
      "Over by {bakery} earlier, I heard two friends talking and tossing in {gloss}:",
      "Half the voice notes friends send in {city} work in {gloss} somewhere - it goes:",
      "Whenever {gloss} fits into a quick {day} story around here, people say:",
      "You can practically get through a whole {tod} in {city} hearing locals drop {gloss}:",
      "A guy walking his dog down my block just worked {gloss} right into his chat:",
    ],
  };

  // ---------------------------------------------------------------------------
  // 4. CONVERSATIONAL BRIDGES, RECALLS, COMBOS, RESUMES & BAND 2/3 REMARKS
  // ---------------------------------------------------------------------------

  const CASUAL_RECALL_BRIDGES = [
    "Wait, remember how people say {gloss}?",
    "Oh funny, how people say {gloss} just popped up:",
    "Hold on, what's the local way to say {gloss}?",
    "Don't let me spoil it. How do locals say {gloss}?",
    "Quick rewind. Remember how locals say {gloss}?",
    "Give it a beat. How do locals say {gloss}?",
    "Pause a second. How do people here say {gloss}?",
    "Hold up, how did locals say {gloss} again?",
    "Oh right, pull back how locals say {gloss}:",
    "Bet how locals say {gloss} is right there:",
    "Quick check. How do people say {gloss}?",
    "Give your brain a beat for how folks say {gloss}:",
    "Still remember how folks here say {gloss}?",
    "Try hearing how locals say {gloss} first:",
  ];

  const NATURAL_COMBO_BRIDGES = [
    "Wait, put those two together - if I wanted to text a friend '{cMeaning}', how'd that come out?",
    "Oh, that clicks straight together - try saying '{cMeaning}' in your head before I do.",
    "Picture being at {coffeeSpot} wanting to say '{cMeaning}' - see how those two lock in.",
    "Funny how those two pieces snap straight into '{cMeaning}'. Try hearing it first.",
    "Stitch those two together - if you dropped '{cMeaning}' to a friend in {city}, how's it sound?",
    "Oh nice, those pair cleanly for '{cMeaning}'. Give yourself a beat to combine them.",
    "Picture walking past {bakery} casually saying '{cMeaning}' - see if both pieces click.",
    "Try combining those two right now for '{cMeaning}' before I say it out loud.",
    "Mash those two together and you've literally got '{cMeaning}'. Hear it in your head first.",
    "Real-life moment: you want to tell somebody '{cMeaning}' on the fly. See how they link.",
    "Hold on before I jump in - try linking those exact two pieces into '{cMeaning}'.",
    "Funny how fast two small pieces turn into '{cMeaning}' - see if it rolls together first.",
    "Imagine dropping '{cMeaning}' in a voice note here - try putting the two halves together.",
    "Let those two bump into each other for '{cMeaning}' - quick beat before I say it.",
  ];

  const NATURAL_COMBO_REACTS = [
    "Yeah, that's literally it - sounds way more real out loud.",
    "Right? Two tiny pieces and suddenly you sound like you live here.",
    "Honestly, say that at {coffeeSpot} and nobody would blink.",
    "See how clean that is? Zero overthinking, just real speech.",
    "Love how naturally that rolls out once the halves click.",
    "Yep, nailed it - swear I heard that exact line outside {bakery}.",
    "Wild how much mileage you get from two small pieces locking together.",
    "That's the real thing right there, straight off a sidewalk in {city}.",
    "Feels good, right? Suddenly it's a whole real thought.",
    "Boom - drop that in a text or voice note and you're set.",
    "You can practically hear someone shrugging and saying that over coffee.",
    "So clean - nothing stiff, just how friends actually talk here.",
    "Once those two hook together, it's weirdly hard to unhear.",
    "Total real-world {city} right there.",
  ];

  const CASUAL_RESUME_ACKS = [
    "Nice, still right there! Wild how fast that sticks in a real moment.",
    "Boom, there it is - didn't even budge while you were away.",
    "See? Your brain totally held onto {gloss} after the break.",
    "Still locked in! Love when a word survives getting interrupted.",
    "Yep, right back like you never paused.",
    "Honestly impressive - {gloss} stayed right at the top.",
    "Clean as anything. Ready to keep rolling from here.",
    "Look at that, zero rust after stepping away.",
    "Once {gloss} clicks in context, it doesn't vanish on you.",
    "Nice, still had that one in your back pocket.",
    "Glad that came straight back - makes picking up the thread easy.",
    "Still fresh! Funny how memory hangs on when you aren't stressing.",
  ];

  const SIMPLER_FRIEND_LINES = [
    "Oh my bad, I zipped right past that - let me slow way down on those same words.",
    "Wait, let me back up, went too fast there - same exact two words nice and clear.",
    "Fair enough, got carried away talking - rewinding and saying those same couple things slower.",
    "Oops, my fault, rambling at full speed - replaying those exact pieces a notch slower.",
    "Good call, tapping the brakes so those same couple words come through super cleanly.",
    "My bad! Talking like I had three espressos at {coffeeSpot} - same words nice and slow.",
    "Totally fair, rewinding ten seconds to give those same two words more breathing room.",
    "Let me take that again slower - same exact words, zero rushing past them.",
    "Ha, yeah, I rushed that bit - saying those same pieces clearly so they land.",
    "Backing up half a step - same exact words, slowed down so every sound stands out.",
  ];

  const B2_NATURAL_BRIDGES = [
    "Reminds me of something somebody said at {coffeeSpot}. Listen to how '{gloss}' drops right in:",
    "You hear '{gloss}' tossed into real sentences all the time around {city}, like this:",
    "Funny how '{gloss}' sounds smoother tucked into a full line. Check this out:",
    "Outside {bakery} earlier, two friends walked past using '{gloss}' mid-story:",
    "Listen how naturally '{gloss}' rides inside a full sentence at normal speed:",
    "Here's how a friend in {city} actually drops '{gloss}' into a {day} chat:",
    "Catch how '{gloss}' blends right into the rest of the thought here:",
    "You'll hear '{gloss}' pop up just like this at practically every table in {coffeeSpot}:",
    "Wait till you hear '{gloss}' inside a full sentence. Clicks way faster in context:",
    "That phrase '{gloss}' came up while I walked past {park} earlier. Listen:",
    "Here's how '{gloss}' sounds when someone tosses it out mid-story:",
    "Listen for '{gloss}' riding through this line. Super classic {city}:",
    "Hearing '{gloss}' in a real moment like this is where it starts feeling effortless:",
    "Check how casually folks weave '{gloss}' straight into what they're saying:",
  ];

  const B3_SIDE_REMARKS = [
    "Honestly, that's so classic {city}.",
    "Swear I just overheard that by {coffeeSpot}.",
    "Funny how much better that sounds out loud.",
    "Okay wait, listen to the second half of that.",
    "Right? Total real-life {day} energy.",
    "Hear some version of that every trip past {bakery}.",
    "Classic {area} move right there.",
    "Love the tone on that one.",
    "Seriously, nobody talks stiff out here.",
    "Wait, it gets even better right after that.",
    "Half my friends in {city} talk just like that.",
    "You can picture someone shrugging over coffee.",
    "Total sidewalk-in-{city} vibe.",
    "Wild how fast that starts sounding completely normal.",
  ];

  // ---------------------------------------------------------------------------
  // 5. PURE ASCII, SEEDING, TEMPLATE & SCENE GRAPH HELPERS
  // ---------------------------------------------------------------------------

  function toPureAscii(str) {
    if (!str) return "";
    return String(str)
      .replace(/[\u2014\u2013\u2212]/g, " - ")
      .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
      .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
      .replace(/\u2026/g, "...")
      .replace(/\u00A0/g, " ")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function hashSeed(seed) {
    if (typeof seed === "number" && Number.isFinite(seed)) {
      return Math.abs(Math.floor(seed));
    }
    if (typeof seed === "string" && seed.length > 0) {
      let h = 2166136261;
      for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h >>> 0);
    }
    return 0;
  }

  function getCityProfile(lang) {
    const raw = String(lang || "").trim();
    if (raw && CITY_PROFILES[raw]) {
      return Object.assign({}, CITY_PROFILES[raw]);
    }
    if (raw) {
      const lower = raw.toLowerCase();
      const keys = Object.keys(CITY_PROFILES);
      for (let i = 0; i < keys.length; i++) {
        if (keys[i].toLowerCase() === lower) {
          return Object.assign({}, CITY_PROFILES[keys[i]]);
        }
      }
      const prefix = lower.split(/[-_]/)[0];
      if (prefix) {
        for (let i = 0; i < keys.length; i++) {
          if (keys[i].toLowerCase().startsWith(prefix + "-")) {
            return Object.assign({}, CITY_PROFILES[keys[i]]);
          }
        }
      }
    }
    return Object.assign({}, DEFAULT_CITY_PROFILE);
  }

  function fillTemplate(tpl, vars) {
    if (!tpl) return "";
    const v = vars && typeof vars === "object" ? vars : {};
    const profile = v.lang ? getCityProfile(v.lang) : DEFAULT_CITY_PROFILE;
    const rawGloss = v.gloss != null ? String(v.gloss) : "";
    const bareVerb = v.bareVerb != null && String(v.bareVerb).trim()
      ? String(v.bareVerb).trim()
      : rawGloss.replace(/^to\s+/i, "").trim();
    const qClean = v.qClean != null && String(v.qClean).trim()
      ? String(v.qClean).trim()
      : rawGloss.replace(/\?+$/, "").trim();

    const merged = Object.assign(
      {},
      profile,
      {
        day: "day",
        tod: "afternoon",
        userMoment: "",
        gloss: rawGloss || "that",
        bareVerb: bareVerb || "do that",
        qClean: qClean || "that",
        cMeaning: v.cMeaning || v.meaning || "that",
      },
      v
    );
    if (merged.bareVerb) {
      merged.bareVerb = String(merged.bareVerb).replace(/^to\s+/i, "").trim();
    }
    if (merged.qClean) {
      merged.qClean = String(merged.qClean).replace(/\?+$/, "").trim();
    }

    let out = String(tpl).replace(/\{([a-zA-Z0-9_]+)\}/g, function (_, key) {
      const val = merged[key];
      return val == null ? "" : String(val);
    });

    out = out
      .replace(/\byou(?:'re|\s+are)\s+while\s+you(?:'re|\s+are)\s+/gi, "you're ")
      .replace(/\byou(?:'re|\s+are)\s+now\s+that\s+you\s+/gi, "now that you ")
      .replace(/\bto\s+to\s+/gi, "to ")
      .replace(/\bfor\s+to\s+([a-z])/gi, "to $1")
      .replace(/\?\?+/g, "?")
      .replace(/\s+([,.;:!?])/g, "$1");

    return toPureAscii(out);
  }

  function normalizeTod(tod) {
    const t = String(tod || "").toLowerCase().trim();
    if (!t) return "";
    if (t.includes("early") || t.includes("morning")) return "morning";
    if (t.includes("midday") || t.includes("noon")) return "midday";
    if (t.includes("afternoon")) return "afternoon";
    if (t.includes("evening")) return "evening";
    if (t.includes("night") || t.includes("late")) return "night";
    return t;
  }

  function matchesTod(scene, normTod) {
    if (!normTod || !scene || !Array.isArray(scene.tod)) return true;
    if (scene.tod.indexOf(normTod) !== -1) return true;
    if (normTod === "midday" && scene.tod.indexOf("afternoon") !== -1) return true;
    if (normTod === "night" && scene.tod.indexOf("evening") !== -1) return true;
    return false;
  }

  function getSceneById(id) {
    if (!id) return null;
    return LIFE_SCENES_BY_ID[String(id)] || null;
  }

  function pickScene(opts) {
    const cfg = opts && typeof opts === "object" ? opts : {};
    if (cfg.preferredId && LIFE_SCENES_BY_ID[cfg.preferredId]) {
      return LIFE_SCENES_BY_ID[cfg.preferredId];
    }

    const normTod = normalizeTod(cfg.tod);
    const recent = Array.isArray(cfg.recentScenes) ? cfg.recentScenes.map(String) : [];
    const recentSet = new Set(recent);
    const tailRecentSet = new Set(recent.slice(-3));

    let pool = normTod ? LIFE_SCENES.filter(function (s) { return matchesTod(s, normTod); }) : LIFE_SCENES.slice();
    if (!pool.length) pool = LIFE_SCENES.slice();

    let fresh = pool.filter(function (s) { return !recentSet.has(s.id); });
    if (!fresh.length) {
      fresh = pool.filter(function (s) { return !tailRecentSet.has(s.id); });
    }
    if (!fresh.length) {
      fresh = pool;
    }

    const idx = hashSeed(cfg.seed) % fresh.length;
    return fresh[idx];
  }

  function pickOpenHandoff(scene, seed, recentScenes) {
    const resolved = typeof scene === "string" ? getSceneById(scene) : scene;
    const validScene = resolved && Array.isArray(resolved.openHandoffs) && resolved.openHandoffs.length
      ? resolved
      : LIFE_SCENES[0];

    const handoffs = validScene.openHandoffs.filter(function (h) {
      return h && h.next && LIFE_SCENES_BY_ID[h.next] && h.line;
    });
    const list = handoffs.length ? handoffs : validScene.openHandoffs;
    const recent = Array.isArray(recentScenes) ? recentScenes.map(String) : [];
    const recentSet = new Set(recent);
    const tailSet = new Set(recent.slice(-2));

    let candidates = list.filter(function (h) { return !recentSet.has(h.next); });
    if (!candidates.length) {
      candidates = list.filter(function (h) { return !tailSet.has(h.next); });
    }
    if (!candidates.length) {
      candidates = list;
    }

    const chosen = candidates[hashSeed(seed) % candidates.length];
    return { next: chosen.next, line: chosen.line };
  }

  const api = {
    VERSION,
    DEFAULT_CITY_PROFILE,
    CITY_PROFILES,
    LIFE_SCENES,
    LIFE_SCENES_BY_ID,
    STORY_WEAVES,
    CASUAL_RECALL_BRIDGES,
    NATURAL_COMBO_BRIDGES,
    NATURAL_COMBO_REACTS,
    CASUAL_RESUME_ACKS,
    SIMPLER_FRIEND_LINES,
    B2_NATURAL_BRIDGES,
    B3_SIDE_REMARKS,
    getCityProfile,
    getSceneById,
    fillTemplate,
    pickScene,
    pickOpenHandoff,
  };

  if (root && typeof root === "object") root.LS_NARRATOR_WORLD = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
