// Language Stream v35 - Interrupted Narrator World, 18 Local Personas & Life-Stream Graph
// Zero-dependency browser + Node VM module exporting window.LS_NARRATOR_WORLD
//
// Switching between any of the 18 languages drops you into a genuinely different
// friend living a genuinely different local life, with culturally specific scenes,
// varied human cold-opens, and seamless open handoffs across local and universal beats.

(function (root) {
  "use strict";

  const VERSION = "v35";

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
      weatherQuirk: "the warm, sticky humidity",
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
      weatherQuirk: "that quick passing rain shower",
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
      weatherQuirk: "how fast the air cools off",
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
      coffeeSpot: "the cardamom coffee spot nearby",
      streetVibe: "the lantern-lit streets",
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
  // 2. PERSONAS (ALL 18 LANGUAGES + FALLBACK) - DISTINCT GROUNDED FRIENDS
  // ---------------------------------------------------------------------------

  const DEFAULT_PERSONA = {
    name: "Alex",
    city: "town",
    area: "the neighborhood",
    vibe: "easygoing, observant friend who always notices small street details",
    rituals: [
      "putting the kettle on before opening any messages",
      "looping past the corner bakery before the warm trays empty",
      "taking an evening walk down the block to clear the head",
    ],
    ongoingArcs: [
      "trying to keep a stubborn windowsill basil plant alive",
      "testing every neighborhood coffee spot within ten minutes on foot",
      "plotting a low-key Sunday train trip out of town",
    ],
  };

  const PERSONAS = {
    "es-AR": {
      name: "Nico",
      city: "Buenos Aires",
      area: "Palermo",
      vibe: "warm, unhurried late-night thinker who always has a thermos tucked under one arm",
      rituals: [
        "heating mate water to just shy of boiling before opening the laptop",
        "stopping at the corner verduleria in Palermo to pick ripe tomatoes and gossip",
        "taking a late stroll under the jacaranda trees along the avenue",
      ],
      ongoingArcs: [
        "hunting for a sunny balcony apartment in Palermo without an absurd deposit",
        "perfecting mate water temperature so the first pour never burns the yerba",
        "deciding whether to catch the Sunday commuter train out to the Tigre delta",
      ],
    },
    "zh-CN": {
      name: "Lin",
      city: "Shanghai",
      area: "Former French Concession",
      vibe: "quick-witted, food-driven friend who navigates every lane by wok smell",
      rituals: [
        "grabbing crispy shengjianbao from the iron pan window before the morning line builds",
        "coasting a shared bike slowly under the plane trees down Anfu Road",
        "steeping a tall glass of jasmine tea as the alley outside hums past dusk",
      ],
      ongoingArcs: [
        "ranking the flakiest scallion pancake stalls within ten minutes of the apartment",
        "keeping a tiny balcony chili pepper plant alive through Shanghai humidity",
        "planning a Saturday high-speed train run out to Hangzhou for West Lake tea",
      ],
    },
    "sv-SE": {
      name: "Freja",
      city: "Stockholm",
      area: "Sodermalm",
      vibe: "dry-humored, cozy outdoorsy realist who treats bright daylight like treasure",
      rituals: [
        "claiming a sunny wooden step along Monteliusvagen whenever the clouds split",
        "ducking in for afternoon fika and a twisted cardamom bun before the last tray goes",
        "packing a wool scarf even when the harbor sky swears it is spring",
      ],
      ongoingArcs: [
        "surviving Stockholm wind on the Djurgarden ferry without losing another knit hat",
        "hunting down the single best cardamom bun in all of Sodermalm",
        "plotting a quiet archipelago cabin weekend with friends before the weather flips",
      ],
    },
    "es-MX": {
      name: "Diego",
      city: "Mexico City",
      area: "Roma Norte",
      vibe: "upbeat, street-food loyalist who always knows which corner stand has the best salsa",
      rituals: [
        "picking up a warm concha and cinnamon cafe de olla before the sidewalk gets loud",
        "looping around Parque Mexico while dogs drag their owners past the fountain",
        "ducking under a shop awning right as the five-o'clock shower rolls across the avenue",
      ],
      ongoingArcs: [
        "convincing friends to trek to the hidden tlacoyo stall near Mercado Medellin",
        "tuning up a squeaky city bike for Sunday Ciclovia rides down Reforma",
        "trying to snag last-minute seats at a small neighborhood mezcal tasting",
      ],
    },
    "es-ES": {
      name: "Alba",
      city: "Madrid",
      area: "Malasana",
      vibe: "lively, sharp-tongued late-dinner local who treats sunny terraces like a living room",
      rituals: [
        "ordering toasted tomato bread and hot cafe con leche at the metal bar counter",
        "hugging the shady side of the street across Plaza Dos de Mayo at midday",
        "meeting friends for a slow dusk walk hours before dinner even crosses anyone's mind",
      ],
      ongoingArcs: [
        "rearranging a tiny fourth-floor balcony so two folding chairs actually fit",
        "tracking down the runniest tortilla de patatas within five blocks of Malasana",
        "debating a Saturday morning Cercanias train escape up to the Guadarrama hills",
      ],
    },
    "fr-FR": {
      name: "Camille",
      city: "Paris",
      area: "Canal Saint-Martin",
      vibe: "playful, candid observer who judges every neighborhood strictly by bread crust",
      rituals: [
        "tearing the warm crispy heel off a fresh baguette before reaching the corner",
        "watching lock gates fill along Canal Saint-Martin with an espresso on the ledge",
        "digging through dusty paperback crates outside the neighborhood bookshop",
      ],
      ongoingArcs: [
        "breaking in thrifted leather boots without ruining a single metro walk",
        "testing every bakery near the canal to settle a heated croissant ranking with friends",
        "hunting for a brass vintage desk lamp at the Sunday Vanves flea market",
      ],
    },
    "it-IT": {
      name: "Marco",
      city: "Rome",
      area: "Testaccio",
      vibe: "expressive, warmhearted local who measures city walks strictly by espresso bars",
      rituals: [
        "tossing back a quick standing espresso at the marble counter downstairs",
        "wandering through Testaccio Market to check whose artichokes look crispest",
        "taking a twilight climb past the orange trees up on Aventine Hill",
      ],
      ongoingArcs: [
        "coaxing a stubborn balcony rosemary bush through blazing Roman afternoon sun",
        "settling a friendly stairway feud with a neighbor over the true cacio e pepe ratio",
        "planning a lazy Sunday regional train trip out to the coast for fried calamari",
      ],
    },
    "pt-BR": {
      name: "Bia",
      city: "Rio de Janeiro",
      area: "Botafogo",
      vibe: "sunny, spontaneous neighborhood regular who turns any quick errand into a hangout",
      rituals: [
        "stopping at the tiled corner counter for cold passionfruit juice and warm cheese bread",
        "walking along the Botafogo bayfront right as Sugarloaf catches the late orange sun",
        "listening for neighborhood drum rehearsals drifting down from the side streets",
      ],
      ongoingArcs: [
        "actually waking up early enough for a sunrise ocean swim at Arpoador before work",
        "replacing a beloved pair of flip-flops that finally snapped mid-crosswalk",
        "rallying friends for a Saturday afternoon beach volley game where nobody keeps score",
      ],
    },
    "de-DE": {
      name: "Jonas",
      city: "Berlin",
      area: "Neukolln",
      vibe: "grounded, wry bike-commuting pragmatist with a soft spot for canal sunsets",
      rituals: [
        "grabbing a crusty seed roll from the corner bakery before unlocking the bike",
        "coasting along the Landwehr Canal while dodging slow weekend strollers",
        "stopping by the glowing corner Spati for a cold bottle on the walk home after dark",
      ],
      ongoingArcs: [
        "finally patching a slow leak on the back bike tire before it dies on the bridge",
        "hunting for a decent secondhand desk chair at the Sunday Maybachufer market",
        "figuring out which lake outside Berlin has the quietest wooden dock this weekend",
      ],
    },
    "ja-JP": {
      name: "Kenji",
      city: "Tokyo",
      area: "Shimokitazawa",
      vibe: "calm, detail-loving night owl who notices quiet side alleys and station chimes",
      rituals: [
        "slipping into a quiet five-seat kissaten for hand-drip coffee and thick buttered toast",
        "inspecting the seasonal snack shelf at the corner conbini on the walk home",
        "pausing at the chiming Odakyu crossing while the evening local rattles past",
      ],
      ongoingArcs: [
        "finding a quiet five-seat kissaten in Shimokitazawa that still spins jazz vinyl",
        "testing late-night limited-edition conbini snacks and keeping a strict mental ranking",
        "dodging sudden rain along the Odakyu line without buying a sixth clear umbrella",
      ],
    },
    "ko-KR": {
      name: "Jisoo",
      city: "Seoul",
      area: "Yeonnam-dong",
      vibe: "energetic, sharp-eyed late walker powered by iced Americanos and street warmth",
      rituals: [
        "ordering an iced Americano even when the crisp Seoul wind bites straight through",
        "strolling the Gyeongui Line Forest Park path past buskers and small bakery windows",
        "ducking beside a glowing pojangmacha tent for a paper cup of hot fish-cake broth",
      ],
      ongoingArcs: [
        "mapping out the steepest shortcut stairs in Yeonnam-dong without spilling coffee",
        "hunting down a late-night kimchi stew spot that still simmers past midnight",
        "convincing friends to hike Bukhansan early Saturday instead of sleeping until noon",
      ],
    },
    "zh-HK": {
      name: "Toby",
      city: "Hong Kong",
      area: "Sheung Wan",
      vibe: "fast-talking, big-hearted hillside explorer who loves tram bells and harbor mist",
      rituals: [
        "grabbing a warm buttered pineapple bun and silk-stocking milk tea at the corner diner",
        "claiming the front upper-deck bench on the ding-ding tram with the window cracked",
        "catching the Star Ferry breeze across Victoria Harbour right as the skyline lights up",
      ],
      ongoingArcs: [
        "beating the Sunday crowd to a quiet corner table at the old dim sum teahouse",
        "testing which hillside escalator shortcut saves the most sweat in thick harbor mist",
        "planning an early Dragon's Back ridge walk followed by seafood down in Shek O",
      ],
    },
    "nl-NL": {
      name: "Noor",
      city: "Amsterdam",
      area: "De Pijp",
      vibe: "breezy, deadpan-funny cyclist who checks the rain radar like a bush pilot",
      rituals: [
        "checking the Buienradar cloud map ten seconds before unlocking the omafiets",
        "following the warm caramel scent straight to the stroopwafel stand at Albert Cuyp",
        "pausing on the brick canal bridge to watch houseboats rock in the sideways breeze",
      ],
      ongoingArcs: [
        "rescuing a rusty city bike from the station rack jungle after a windy week",
        "growing fresh mint on a tiny canal-side windowsill before the pigeons find it",
        "deciding whether to hop the train out to Zandvoort beach if the clouds break",
      ],
    },
    "ru-RU": {
      name: "Dasha",
      city: "Saint Petersburg",
      area: "Petrogradskaya",
      vibe: "thoughtful, wry storyteller drawn to dusty bookshops and crisp river winds",
      rituals: [
        "ducking into a tiny powdered-sugar pyshki shop whenever the Neva wind kicks up",
        "cutting through quiet yellow arched courtyards to dodge the chilly avenue breeze",
        "watching embankment lamps shimmer across dark water before the bridges open",
      ],
      ongoingArcs: [
        "timing late evening walks across the Neva so the rising drawbridges never strand her",
        "tracking down an out-of-print paperback in the secondhand bookshops off Nevsky",
        "planning a weekend commuter train walk through the tall pines out toward Komarovo",
      ],
    },
    "tr-TR": {
      name: "Emre",
      city: "Istanbul",
      area: "Kadikoy",
      vibe: "hospitable, unbothered ferry regular who greets every neighborhood cat by nickname",
      rituals: [
        "picking the crunchiest sesame simit from the red cart right outside the ferry pier",
        "drinking tulip-glass black tea on the open deck while seagulls glide beside the boat",
        "stopping to scratch the ears of the tabby cat guarding the corner grocery stairs",
      ],
      ongoingArcs: [
        "earning the trust of a dramatic orange street cat that naps on the building steps",
        "settling a fierce group chat debate over which Kadikoy lane bakes the best lahmacun",
        "catching the early Sunday ferry to Buyukada island before afternoon crowds arrive",
      ],
    },
    "ar-SA": {
      name: "Tariq",
      city: "Jeddah",
      area: "Al-Balad",
      vibe: "gracious night-owl conversationalist who truly wakes up once the Red Sea breeze lands",
      rituals: [
        "brewing fragrant cardamom coffee the moment the afternoon heat finally loosens",
        "strolling the Red Sea Corniche as families spread rugs along the seawall",
        "stopping by the stone oven window for blistered hot flatbread straight off the rack",
      ],
      ongoingArcs: [
        "sketching carved wooden rawashin balconies tucked deep in the lanes of Al-Balad",
        "nailing the exact cardamom-to-saffron balance for evening coffee when friends drop by",
        "planning a Friday night Corniche sea-breeze drive with fresh mango juice stops",
      ],
    },
    "hi-IN": {
      name: "Rohan",
      city: "Mumbai",
      area: "Bandra West",
      vibe: "warm, fast-smiling optimist who finds calm pockets inside Mumbai's loudest lanes",
      rituals: [
        "grabbing scalding ginger cutting chai at the junction stall while scooters weave past",
        "taking a breezy sunset loop along Bandstand watching boats blink on the Arabian Sea",
        "stopping at the old Irani bakery for warm bun maska before the evening rush builds",
      ],
      ongoingArcs: [
        "mapping the quietest banyan-shaded lanes in Pali Hill for Sunday morning walks",
        "outrunning evening monsoon clouds on foot without caving to an auto-rickshaw",
        "perfecting homemade masala chai so it finally holds its own against the corner stall",
      ],
    },
    "en-US": {
      name: "Devon",
      city: "Brooklyn",
      area: "Prospect Heights",
      vibe: "candid, quick-laughing stoop sitter who knows every bodega cat within six blocks",
      rituals: [
        "grabbing a toasted everything bagel and hot coffee before the subway stairs jam up",
        "taking a slow evening loop through Prospect Park right as the meadow sky turns pink",
        "trading neighborhood gossip with the bodega guy while picking up late-night fruit",
      ],
      ongoingArcs: [
        "snagging a shady Saturday table near Grand Army Plaza greenmarket before berries vanish",
        "nursing a stubborn fire-escape tomato plant through erratic Brooklyn gusts",
        "debating whether to ride the F train to Coney Island or stay lazy on the brownstone stoop",
      ],
    },
  };

  // ---------------------------------------------------------------------------
  // 3. UNIVERSAL LIFE SCENES GRAPH (24 CONNECTED EVERYDAY HUMAN MOMENTS)
  // ---------------------------------------------------------------------------

  const LIFE_SCENES = [
    // --- MORNING (6) ---
    {
      id: "slow-waking-up",
      tod: ["morning", "early"],
      activity: "sitting on the edge of the bed negotiating with my alarm",
      interruptOpens: [
        "Alright, officially rescuing me from staring at my bedroom ceiling in {city} after snoozing twice. My {day} is off to a decent start {userMoment}.",
        "Caught me sitting on the edge of the bed pretending my alarm never went off. Good to have some company {userMoment}.",
      ],
      midStreamEntries: [
        "Okay, both feet are on the floor now - huge win for a {day} morning.",
        "Still blinking the sleep away in {city}, but at least I'm upright.",
      ],
      resumeOpens: [
        "Good news since we paused - actually made it upright and out of bed. Picking straight back up.",
        "Look who popped back in - morning finally kicked into gear over here. Right back to our thread.",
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
        "Wait, listen to this kettle rumbling by my kitchen window in {city} while I will it to boil faster. Over here, this {day} is unfolding slowly {userMoment}.",
        "Leaning on the kitchen counter with an empty mug while {weatherQuirk} rattles the glass. Perfect timing for a chat {userMoment}.",
      ],
      midStreamEntries: [
        "Kettle just clicked off, pouring hot water and trying not to spill half-asleep.",
        "Steam's rising off my mug now and the kitchen finally feels awake.",
      ],
      resumeOpens: [
        "Quick status report - finished that whole first mug and already debating a second. Jumping right back in.",
        "Back in action - way more awake now than ten minutes ago. Let's pick up right where we paused.",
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
        "Caught me red-handed apologizing to my dramatic balcony plant in {city} after forgetting it for two days. Honestly, my {day} is going pretty well {userMoment}.",
        "Just stepped onto the balcony with a watering can to revive one very judgmental basil plant. Always nice to have someone to talk to {userMoment}.",
      ],
      midStreamEntries: [
        "Plant's getting a big drink and {weatherQuirk} actually feels great out here.",
        "Stepped onto the balcony for two seconds and got distracted watching {streetVibe}.",
      ],
      resumeOpens: [
        "Happy update - the dramatic balcony plant perked straight back up. Picking right up where we paused.",
        "Back at it - plant survived my neglect one more week. Jumping straight back into our thread.",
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
        "Smell of fresh baking just ambushed me half a block from {bakery} here in {city}, so obviously I ducked inside. So far this {day} of mine is looking up {userMoment}.",
        "Tell me why I walked into {bakery} swearing I only needed one thing and now I am holding three. Happy to be chatting {userMoment}.",
      ],
      midStreamEntries: [
        "Just stepped out of {bakery} with a warm paper bag that won't survive the walk home.",
        "Pastry mission complete at {bakery}, and the sidewalk feels amazing right now.",
      ],
      resumeOpens: [
        "Zero willpower update - ate half that warm bag from {bakery} before reaching my front door. Back to our thread.",
        "Back at it right as the last crumb from {bakery} disappeared. Picking straight back up.",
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
        "Just stepped outside along {streetVibe} in {city} with my first warm cup before the street gets busy. Can't complain - my {day} is shaping up nicely {userMoment}.",
        "Taking the lazy long loop around {area} just to stretch the morning five extra minutes. Glad for the chat {userMoment}.",
      ],
      midStreamEntries: [
        "Cup's finally drinkable and the sidewalk along {streetVibe} is half empty - my favorite {city} vibe.",
        "Taking the long block around {area} just to stretch this morning out a bit.",
      ],
      resumeOpens: [
        "Made it back from my loop around {area} feeling way more human. Jumping straight back in.",
        "Okay, picking this back up - that walk through {city} totally did the trick. Right back where we left off.",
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
        "Perfect distraction - staring at my closed laptop in {city} stalling hard before opening email. All in all, my {day} is treating me kindly {userMoment}.",
        "Saved me from reading three painfully dry emails way too early. Love a bit of company {userMoment}.",
      ],
      midStreamEntries: [
        "Chair pulled in, mug on the coaster, pretending my to-do list can wait five minutes.",
        "Notebook open on the desk and I'm gladly procrastinating by chatting here instead.",
      ],
      resumeOpens: [
        "Survived the first wave of emails during the break - barely. Circling straight back.",
        "Cleared half the desk clutter since we paused, which counts as productivity. Picking right back up.",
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
        "Best rescue all {day} - forty tabs open here in {city} and my brain officially turned to soup. My {tod} is holding up somehow {userMoment}.",
        "Not even joking, just stared at the exact same sentence for three minutes without absorbing one word. Such a good moment for a chat {userMoment}.",
      ],
      midStreamEntries: [
        "Tilted the laptop lid halfway shut - my eyes badly needed a break from screens.",
        "Pushed back from the desk; a real human voice beats notifications any day.",
      ],
      resumeOpens: [
        "Closed thirty browser tabs during the pause and instantly felt ten pounds lighter. Back to it.",
        "Screen marathon survived over here. Jumping straight back where we paused.",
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
        "Standing three people back at {coffeeSpot} in {city} debating if another coffee is bold or reckless. Over here, this {day} is going pretty well {userMoment}.",
        "Caught me eavesdropping on half of {area} while waiting by the counter at {coffeeSpot}. Good timing on my end {userMoment}.",
      ],
      midStreamEntries: [
        "Stepped into {coffeeSpot} and it smells like roasted beans and warm pastry.",
        "Waiting by the pickup counter at {coffeeSpot}, dodging backpacks and dog leashes.",
      ],
      resumeOpens: [
        "Update from {coffeeSpot} - caved and ordered the afternoon cup, zero regrets so far. Picking back up.",
        "Cup secured and found a quiet table near the window. Right back to our thread.",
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
        "Stuck at the slowest crosswalk in {city} while six strangers silently debate jaywalking. Honestly, my {day} is moving along {userMoment}.",
        "Standing on the curb along {streetVibe} convinced this pedestrian light forgot about us. Good to have some company {userMoment}.",
      ],
      midStreamEntries: [
        "Still waiting on this corner light - swears it takes three business days to turn green.",
        "Standing at the curb with {weatherQuirk} hitting my face as bikes roll past.",
      ],
      resumeOpens: [
        "Happy to report that light finally turned green and I crossed in one piece. Picking straight back up.",
        "Made it past the slowest intersection in {city}. Jumping right back where we paused.",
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
        "Wait, a tiny dog is currently bossing around a huge retriever right by my bench in {park}. My {day} just got way better {userMoment}.",
        "Needed twenty minutes away from walls so I claimed a sunny spot in {park} here in {city}. Company always helps {userMoment}.",
      ],
      midStreamEntries: [
        "Found an open bench in {park}, and honestly this beats sitting inside by a mile.",
        "Kicking back on a wooden bench in {park} watching half of {area} stroll past.",
      ],
      resumeOpens: [
        "Stayed on that bench in {park} way longer than planned because the light got too good. Picking back up.",
        "Finally stood up before turning into a park statue. Right back into our thread.",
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
        "Finally knocking out the {area} errand loop I dodged all week here in {city}. So far this {day} of mine is going pretty well {userMoment}.",
        "Power-walking down {streetVibe} swinging an empty tote bag to look ridiculously productive. Perfect timing for a chat {userMoment}.",
      ],
      midStreamEntries: [
        "Checking one more tiny errand off while weaving down the sidewalk in {area}.",
        "Tote bag over my shoulder, dodging scooters - still way better than my desk.",
      ],
      resumeOpens: [
        "Knocked out two of three errands during the break, which officially counts as a sweep. Picking right up.",
        "Errand loop wrapped and keys back in pocket. Jumping straight back where we left off.",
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
        "Okay, officially hiding under a striped shop awning in {city} because leaving my umbrella home felt bold five minutes ago. Can't complain - my {day} is rolling along {userMoment}.",
        "Me and three strangers are silently bonding under two feet of dry sidewalk waiting out {weatherQuirk}. Talking it through feels good {userMoment}.",
      ],
      midStreamEntries: [
        "Ducked under this striped awning just in time - everybody's doing the awkward fast-walk.",
        "Rain's tapping the canvas above me and the pavement along {streetVibe} suddenly looks super shiny.",
      ],
      resumeOpens: [
        "Rain backed off just enough for a sprint home - only moderately damp. Picking straight back up.",
        "Escaped the awning trap in one piece. Let's jump right back into our thread.",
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
        "Caught me standing in aisle four in {city} comparing two identical jars of sauce like it is a major life crossroad. All in all, my {day} is rolling along {userMoment}.",
        "Walked into the corner market without a list, guaranteeing I forgot the one item I actually needed. Always nice to have someone to talk to {userMoment}.",
      ],
      midStreamEntries: [
        "Grabbed a tiny basket at the market and now I'm overthinking vegetables like a chef.",
        "In checkout with too many impulse snacks and half a dinner plan.",
      ],
      resumeOpens: [
        "Made it out of checkout with only two impulse snacks - personal best. Picking straight back up.",
        "Groceries are unpacked on the counter and the tote bag survived. Jumping right back in.",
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
        "Tell me why I always open the exact same kitchen cabinet three times in {city} expecting new snacks to spawn. My {day} is rolling along {userMoment}.",
        "Seriously debating if half a pastry left over from {bakery} counts as a proper afternoon meal. Happy to be chatting {userMoment}.",
      ],
      midStreamEntries: [
        "Cabinet search turned up three crackers and a mystery tea bag, so I may have to go outside.",
        "Afternoon hunger hit out of nowhere, and every bakery smell in {area} is calling me.",
      ],
      resumeOpens: [
        "Snack crisis officially solved during the pause. Picking right back up.",
        "Tracked down real food at last so my brain works again. Jumping straight back into our thread.",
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
        "Literally standing in front of my open fridge in {city} staring at half a lemon like it might volunteer to be dinner. Love a bit of company {userMoment}.",
        "Just admitted defeat on cooking anything ambitious tonight. Over here, this {day} is going pretty well {userMoment}.",
      ],
      midStreamEntries: [
        "So yeah, opened the fridge and immediately regretted skipping {bakery} earlier.",
        "Okay, fridge verdict is in - definitely not a gourmet night in {city}.",
      ],
      resumeOpens: [
        "Gave up on the fridge puzzle and grabbed {eveningFood} instead. Anyway, picking right back up.",
        "Dinner happened and the kitchen survived without smoke alarms. Jumping straight back where we paused.",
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
        "Garlic just hit the warm pan here in {city}, which officially qualifies this ten-minute skillet as real cooking. Honestly, my {day} is rolling along {userMoment}.",
        "Caught me half chopping vegetables, half snacking straight off the cutting board. Glad to have a chat going {userMoment}.",
      ],
      midStreamEntries: [
        "Cutting board's out, pan's warm, and the kitchen actually smells promising.",
        "Tossing everything into one pan so I only wash one thing - peak {day} strategy.",
      ],
      resumeOpens: [
        "That lazy skillet turned out way better than it had any right to. Picking straight back up.",
        "Fed at last and stove switched off. Jumping right back where we left off.",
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
        "Elbow-deep in hot dish soap here in {city} trying to outrun my bedtime laziness. So far this {day} of mine is wrapping up gently {userMoment}.",
        "Turned music up on the kitchen counter to trick myself into enjoying two pans and a mug. Good timing on my end {userMoment}.",
      ],
      midStreamEntries: [
        "Water's hot, music's playing on the counter, and the sink pile looks less scary now.",
        "Wiping the counter down - tomorrow-me is going to be so grateful.",
      ],
      resumeOpens: [
        "Kitchen is mostly spotless, which definitely earns a trophy. Picking right back up where we paused.",
        "Last pan dried and put away - round two over here. Jumping back in.",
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
        "Just stepped out along {streetVibe} in {city} right as the streetlamps flickered warm overhead. Can't complain - my {day} is rolling along {userMoment}.",
        "Clearing my head on a slow dusk loop past {coffeeSpot} in {weatherQuirk}. Good to have some company {userMoment}.",
      ],
      midStreamEntries: [
        "Streetlamps just came on along {streetVibe} and every corner window is glowing warm.",
        "Walking past {bakery} now - the whole street softens once the sun drops in {city}.",
      ],
      resumeOpens: [
        "Made it back upstairs with a way clearer head after that walk around {area}. Picking straight back up.",
        "Evening loop worked like magic. Right back into our thread.",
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
        "Officially gave up on posture and melted sideways into the couch here in {city}. All in all, my {day} is treating me kindly {userMoment}.",
        "Shoes kicked off, lamp low, zero chance of leaving this corner cushion anytime soon. Perfect timing for a chat {userMoment}.",
      ],
      midStreamEntries: [
        "Sunk deep into the couch corner now - might genuinely never stand up again.",
        "Feet up, lamp on, letting the hum of {city} fade down outside.",
      ],
      resumeOpens: [
        "Somehow stayed awake on the couch through the whole pause - small miracle. Picking right back up.",
        "Still claiming the exact same cushion over here. Jumping straight back into our thread.",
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
        "Leaning on the balcony railing in {city} soaking up {weatherQuirk} and distant street noise. My {day} is winding down nicely {userMoment}.",
        "Cracked the balcony door open for two minutes of cool air over {area} and stayed ten. Fun timing for a chat {userMoment}.",
      ],
      midStreamEntries: [
        "Night air feels super crisp out here while half the windows across the street stay lit.",
        "Looking down over {streetVibe} - funny how peaceful {city} turns once it's dark.",
      ],
      resumeOpens: [
        "Ducked back inside once the breeze got serious. Picking straight back up where we paused.",
        "That dose of night air completely reset my head. Jumping right back in.",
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
        "Doing that classic ten-message dance with a friend in {city} where neither of us will pick a place to eat. Classic {day} indecision on my end {userMoment}.",
        "My friend just dropped a four-minute voice note about meeting near {coffeeSpot} and this chat is my excuse to stall. Always nice to have someone to talk to {userMoment}.",
      ],
      midStreamEntries: [
        "Sent three options for {eveningFood} and now we see which one survives.",
        "Phone down on the table - picking a dinner spot is a full sport in {city}.",
      ],
      resumeOpens: [
        "Miracle happened - my friend and I actually locked in a dinner spot under an hour. Picking right back up.",
        "Plans settled and phone finally face down. Jumping straight back where we paused.",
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
        "Just poured herbal tea here in {city} and wrapped both hands around the warm mug while the block goes quiet. Happy to be chatting {userMoment}.",
        "Kitchen lamp dimmed, kettle cooled down, and the street outside finally hushed. Over here, this {day} is wrapping up gently {userMoment}.",
      ],
      midStreamEntries: [
        "Warm mug in hand and the apartment's quiet except for the fridge humming.",
        "Sipping slowly - best stretch of the night once the phone stops buzzing.",
      ],
      resumeOpens: [
        "Finished that whole mug and officially switched into late-night calm. Picking straight back up.",
        "Quiet night holding steady here in {city}. Right back to our thread.",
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
        "Rain just started drumming against my window in {city} turning taillights down {streetVibe} into neon streaks. Honestly, my {day} is rolling along {userMoment}.",
        "Nothing beats being dry inside right when {weatherQuirk} turns into real rain. Love a bit of company {userMoment}.",
      ],
      midStreamEntries: [
        "Rain's steady on the glass now, making staying indoors my smartest move all {day}.",
        "Watching raindrops race down the pane over {area} while the street glows wet.",
      ],
      resumeOpens: [
        "Rain is still tapping softly on the glass outside in {city}. Picking right back up.",
        "Downpour eased down to a quiet drizzle during the break. Jumping straight back in.",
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
        "Pretending to be wildly organized in {city} by packing my bag tonight so I do not lose my keys tomorrow. So far this {day} of mine is rolling along {userMoment}.",
        "Doing the nightly sweep for charger, headphones, and a layer for {weatherQuirk}. Glad for the chat {userMoment}.",
      ],
      midStreamEntries: [
        "Keys in the front pocket, charger untangled, umbrella actually in the bag for once.",
        "Bag's parked by the front door so morning-me has one less mini-crisis.",
      ],
      resumeOpens: [
        "Bag is zipped and parked by the door - rare victory over here. Picking straight back up.",
        "Tomorrow's gear is finally ready without a last-minute hunt. Right back where we paused.",
      ],
      openHandoffs: [
        { next: "tea-before-bed", line: "Bag's zipped by the door, now I finally earn a warm mug of tea." },
        { next: "balcony-night-air", line: "All set for tomorrow - peeking onto the balcony for a breath of air." },
        { next: "couch-after-long-day", line: "Done being responsible for tonight, collapsing back onto the couch." },
      ],
      nextScenes: ["tea-before-bed", "balcony-night-air", "couch-after-long-day"],
    },
  ];

  // ---------------------------------------------------------------------------
  // 4. LOCAL SCENES (3 CULTURALLY SPECIFIC SCENES x 18 LANGUAGES = 54 SCENES)
  // ---------------------------------------------------------------------------

  const LOCAL_SCENES = {
    "es-AR": [
      {
        id: "es-AR:mate-thermos-fill",
        lang: "es-AR",
        tod: ["morning", "early", "afternoon"],
        activity: "watching the kettle in Palermo so the mate water stops just shy of boiling",
        interruptOpens: [
          "Wait, almost let the mate water boil over here in Palermo - saved it with two seconds to spare. Can't complain - my {day} is off to a decent start {userMoment}.",
          "Filling my thermos over the counter while sunlight hits the balcony tiles in Buenos Aires. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "First pour into the mate gourd landed right at the sweet spot - zero burnt yerba today.",
          "Thermos tucked under my arm now, pacing around the kitchen listening to Palermo wake up.",
        ],
        resumeOpens: [
          "Thermos is still piping hot and halfway refilled since the break. Picking right back up.",
          "Good news from Palermo - nailed the mate temperature twice in a row. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "es-AR:palermo-verduleria-stop", line: "Thermos capped, grabbing my cloth bag to walk down to the corner verduleria." },
          { next: "first-coffee-walk", line: "Too sunny in Palermo to stay upstairs - taking this thermos out down the block." },
        ],
        nextScenes: ["es-AR:palermo-verduleria-stop", "first-coffee-walk"],
      },
      {
        id: "es-AR:palermo-verduleria-stop",
        lang: "es-AR",
        tod: ["afternoon", "midday", "morning"],
        activity: "weighing ripe tomatoes and avocados at the corner verduleria in Palermo",
        interruptOpens: [
          "Caught me negotiating with the verduleria guy in Palermo over which avocado is actually ripe tonight. All in all, my {day} is going pretty well {userMoment}.",
          "Walked out only for lemons and now my tote is overflowing with tomatoes and fresh basil. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "The corner fruit crates smell amazing and two neighbors are arguing over Sunday train times to Tigre.",
          "Balancing a heavy paper sack of vegetables while dodging dogs along the Palermo sidewalk.",
        ],
        resumeOpens: [
          "Survived the verduleria line with two perfect avocados and zero bruised tomatoes. Picking back up.",
          "Tote bag unpacked on the kitchen counter here in Buenos Aires. Back to our thread.",
        ],
        openHandoffs: [
          { next: "es-AR:jacaranda-evening-walk", line: "Dropping these groceries upstairs before stepping out under the jacaranda trees at dusk." },
          { next: "chopping-lazy-dinner", line: "These tomatoes are way too good to wait - heading straight to the cutting board." },
        ],
        nextScenes: ["es-AR:jacaranda-evening-walk", "chopping-lazy-dinner"],
      },
      {
        id: "es-AR:jacaranda-evening-walk",
        lang: "es-AR",
        tod: ["evening", "night", "afternoon"],
        activity: "wandering past purple blossoms and parrilla smoke along the Palermo avenue",
        interruptOpens: [
          "Smell of woodsmoke from the corner parrilla just ambushed me under the jacaranda trees in Palermo. My {day} is wrapping up gently {userMoment}.",
          "Taking a slow twilight walk in Buenos Aires debating whether to catch the Tigre train Sunday. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Sidewalk tables are filling up fast and the river breeze finally cooled the whole avenue down.",
          "Purple blossoms all over the curb and half the neighborhood is just now thinking about dinner.",
        ],
        resumeOpens: [
          "Still drifting down the Palermo avenue past glowing cafe windows. Picking straight back up.",
          "Made it back from the twilight loop smelling faintly of woodsmoke. Right back where we paused.",
        ],
        openHandoffs: [
          { next: "balcony-night-air", line: "Heading upstairs to catch the rest of this river breeze from the balcony." },
          { next: "es-AR:mate-thermos-fill", line: "Back through the front door - putting water on to recharge the thermos." },
        ],
        nextScenes: ["balcony-night-air", "es-AR:mate-thermos-fill"],
      },
    ],

    "zh-CN": [
      {
        id: "zh-CN:shengjian-pan-line",
        lang: "zh-CN",
        tod: ["morning", "early", "midday"],
        activity: "standing by the sizzling iron pan window for crispy shengjianbao",
        interruptOpens: [
          "Listen to that giant iron pan sizzling outside my alley in Shanghai - four fresh buns away from breakfast. Over here, this {day} is off to a decent start {userMoment}.",
          "Smell of toasted sesame and scallions pulled me straight out the door before my tea even steeped. Such a good moment for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Got my little paper box of steaming shengjianbao, trying not to burn my tongue on the first bite.",
          "Everyone in line is guarding their spot like pros while the auntie flips a fresh batch.",
        ],
        resumeOpens: [
          "Zero burned tongues and crispy bottoms all around - breakfast victory in Shanghai. Picking right up.",
          "Stepped back from the steamed bun window with a full stomach. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "zh-CN:anfu-plane-tree-ride", line: "Breakfast handled, scanning a shared bike to coast down Anfu Road." },
          { next: "corner-cafe-line", line: "Walking two corners down to grab coffee from that tiny alley window." },
        ],
        nextScenes: ["zh-CN:anfu-plane-tree-ride", "corner-cafe-line"],
      },
      {
        id: "zh-CN:anfu-plane-tree-ride",
        lang: "zh-CN",
        tod: ["afternoon", "midday", "morning"],
        activity: "coasting a shared bike under the wide plane trees on Anfu Road",
        interruptOpens: [
          "Coasting slowly under the plane trees along Anfu Road while dappled sunlight flickers across the bike lane. Honestly, my {day} is moving along {userMoment}.",
          "Just parked my shared bike near a tiny coffee window in Shanghai after nearly taking a wrong alley turn. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Plane tree leaves are rustling overhead and every corner bakery window has a three-person line.",
          "Rolling past brick courtyard gates and scooter bells - easily my favorite stretch of the city.",
        ],
        resumeOpens: [
          "Locked the bike by the curb and found a shady bench under the trees. Picking straight back up.",
          "Quick update from Anfu Road - dodged every delivery scooter without a scratch. Back to our thread.",
        ],
        openHandoffs: [
          { next: "zh-CN:alley-noodle-glow", line: "Sun is dropping behind the roofs - locking up near my favorite alley noodle spot." },
          { next: "breezy-park-bench", line: "Too pleasant out here to rush inside - drifting toward the neighborhood park." },
        ],
        nextScenes: ["zh-CN:alley-noodle-glow", "breezy-park-bench"],
      },
      {
        id: "zh-CN:alley-noodle-glow",
        lang: "zh-CN",
        tod: ["evening", "night", "afternoon"],
        activity: "sitting on a low stool outside the glowing corner noodle shop",
        interruptOpens: [
          "Claimed the last plastic stool outside the glowing noodle shop downstairs in Shanghai. So far this {day} of mine is winding down nicely {userMoment}.",
          "Warm evening humidity plus a steaming bowl of scallion oil noodles is unbeatable therapy. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Steam curling up from the kitchen window while neighbors trade dinner orders over the counter.",
          "Chili oil on the table, breeze drifting through the lane, zero hurry to head back upstairs.",
        ],
        resumeOpens: [
          "Noodle bowl officially wiped clean and tea poured. Picking right back up where we paused.",
          "Strolling back up the quiet alley after dinner downstairs. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Bowl finished, taking a slow loop down the lit-up lane before heading in." },
          { next: "tea-before-bed", line: "Heading upstairs to steep a quiet glass of jasmine tea before turning in." },
        ],
        nextScenes: ["evening-walk-streetlamps", "tea-before-bed"],
      },
    ],

    "sv-SE": [
      {
        id: "sv-SE:sodermalm-cardamom-hunt",
        lang: "sv-SE",
        tod: ["morning", "early", "midday"],
        activity: "ducking into a Sodermalm bakery right as fresh cardamom buns leave the oven",
        interruptOpens: [
          "Smell of crushed cardamom just stopped me dead on a cobblestone corner in Sodermalm. Can't complain - my {day} is off to a decent start {userMoment}.",
          "Tell me why my quest for the single best cardamom bun in Stockholm keeps adding stops to my walk. Company always helps {userMoment}.",
        ],
        midStreamEntries: [
          "Fresh tray just hit the counter and the crust is still crackly with pearl sugar.",
          "Balancing a warm paper bag and filter coffee while the harbor breeze rattles the bakery door.",
        ],
        resumeOpens: [
          "Verdict is in - top three cardamom bun in Sodermalm, easily. Picking straight back up.",
          "Coffee refilled and sugar brushed off my coat. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "sv-SE:djurgarden-ferry-wind", line: "Bun secured, walking down to the pier to catch the Djurgarden ferry." },
          { next: "first-coffee-walk", line: "Taking my coffee out along the cobblestones while this bright pocket of sun lasts." },
        ],
        nextScenes: ["sv-SE:djurgarden-ferry-wind", "first-coffee-walk"],
      },
      {
        id: "sv-SE:djurgarden-ferry-wind",
        lang: "sv-SE",
        tod: ["afternoon", "midday", "morning"],
        activity: "bracing against the crisp harbor wind on the open Djurgarden ferry deck",
        interruptOpens: [
          "Holding onto my knit hat with both hands on the Djurgarden ferry because Stockholm wind shows zero mercy. All in all, my {day} is rolling along {userMoment}.",
          "Out on the open ferry deck watching gulls hover practically motionless over the blue water. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Salt spray barely missing the rail while painted townhouses slide past across the harbor.",
          "Sky flipped from bright sun to silver clouds in three minutes flat - peak Stockholm.",
        ],
        resumeOpens: [
          "Stepped off the ferry with my hat still intact - genuine triumph. Picking right back up.",
          "Made it onto solid ground out of the harbor gusts. Jumping straight back into our thread.",
        ],
        openHandoffs: [
          { next: "sv-SE:monteliusvagen-dusk-view", line: "Climbing back toward Sodermalm to catch the early light along Monteliusvagen." },
          { next: "sudden-drizzle-awning", line: "Those gray harbor clouds finally caught up - ducking under a doorway for a minute." },
        ],
        nextScenes: ["sv-SE:monteliusvagen-dusk-view", "sudden-drizzle-awning"],
      },
      {
        id: "sv-SE:monteliusvagen-dusk-view",
        lang: "sv-SE",
        tod: ["evening", "night", "afternoon"],
        activity: "leaning on the wooden rail along Monteliusvagen watching Old Town glow",
        interruptOpens: [
          "Leaning along the wooden rail on Monteliusvagen watching every window across Old Town flicker gold. My {day} is rolling along {userMoment}.",
          "Grabbed a thermos and walked up to the cliff path in Sodermalm to plot a cabin weekend. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Water down below looks like dark glass reflecting all the yellow spires across the bay.",
          "Crisp air up on the ridge - two joggers just passed and now I have the whole lookout to myself.",
        ],
        resumeOpens: [
          "Still hanging out above the rooftops as Stockholm settles in for the night. Picking back up.",
          "Walked down off the ridge before my fingers froze. Right back where we left off.",
        ],
        openHandoffs: [
          { next: "tea-before-bed", line: "Breeze just bit harder - heading indoors to boil water for a hot mug." },
          { next: "couch-after-long-day", line: "Back inside, scarf off, lighting a candle and sinking into the couch." },
        ],
        nextScenes: ["tea-before-bed", "couch-after-long-day"],
      },
    ],

    "es-MX": [
      {
        id: "es-MX:concha-cafe-de-olla",
        lang: "es-MX",
        tod: ["morning", "early", "midday"],
        activity: "balancing a warm sugar-crusted concha and cinnamon cafe de olla in Roma Norte",
        interruptOpens: [
          "Just spilled cinnamon sugar all over my sleeve biting into a warm concha here in Roma Norte. Over here, this {day} is off to a decent start {userMoment}.",
          "Standing by the corner coffee cart in Mexico City gripping a steaming clay-spiced cafe de olla. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "Sweet bread crust is still warm and the cinnamon steam smells unbelievable in the morning air.",
          "Street sweeper just passed under the trees as the first sidewalk tables set up chairs.",
        ],
        resumeOpens: [
          "Concha completely demolished and cinnamon dusted off my jacket. Picking straight back up.",
          "Second cup of cafe de olla officially secured. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "es-MX:parque-mexico-dog-loop", line: "Cup in hand, wandering over to take a shady lap around Parque Mexico." },
          { next: "midday-errand-walk", line: "Swinging by the bike shop a couple blocks over to sort out my squeaky chain." },
        ],
        nextScenes: ["es-MX:parque-mexico-dog-loop", "midday-errand-walk"],
      },
      {
        id: "es-MX:parque-mexico-dog-loop",
        lang: "es-MX",
        tod: ["afternoon", "midday", "morning"],
        activity: "strolling the leafy oval path of Parque Mexico dodging excited dogs",
        interruptOpens: [
          "Wait, a pack of six dogs just dragged their walker past me at full speed around Parque Mexico. Honestly, my {day} is treating me kindly {userMoment}.",
          "Walking the leafy oval path under tall palms here in Mexico City before the afternoon clouds stack up. Talking it through feels good {userMoment}.",
        ],
        midStreamEntries: [
          "Fountain splashing behind me, jacaranda shade overhead, and somebody practicing trumpet on a bench.",
          "Stopped by the art deco clock to watch two joggers race a tiny dachshund.",
        ],
        resumeOpens: [
          "Finished my loop around Parque Mexico just as the breeze shifted cool. Picking right back up.",
          "Still hanging near the park benches watching Roma Norte stroll past. Jumping back in.",
        ],
        openHandoffs: [
          { next: "es-MX:corner-taco-smoke", line: "Smell from the corner stand just won - drifting out toward the evening tacos." },
          { next: "sudden-drizzle-awning", line: "Classic Mexico City five-o'clock clouds just rolled in - ducking under a cafe awning." },
        ],
        nextScenes: ["es-MX:corner-taco-smoke", "sudden-drizzle-awning"],
      },
      {
        id: "es-MX:corner-taco-smoke",
        lang: "es-MX",
        tod: ["evening", "night", "afternoon"],
        activity: "hovering near the glowing corner taco stand choosing between two salsas",
        interruptOpens: [
          "Staring down two bowls of salsa at the corner stand in Roma Norte deciding how brave I feel tonight. So far this {day} of mine is rolling along {userMoment}.",
          "Afternoon rain just cleared and the sidewalk taco stand lit up like a beacon in Mexico City. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Lime squeezed, cilantro piled high, and warm corn tortillas coming off the flat-top nonstop.",
          "Standing elbow-to-elbow with half the block - best dinner atmosphere in town.",
        ],
        resumeOpens: [
          "Went for the roasted red salsa and somehow survived with tears of joy. Picking straight back up.",
          "Taco plate cleared and walking slowly back down the wet sidewalk. Back to our thread.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Walking off dinner down the tree-lined avenue while the pavement shines." },
          { next: "couch-after-long-day", line: "Full and happy, climbing the stairs to melt into the couch." },
        ],
        nextScenes: ["evening-walk-streetlamps", "couch-after-long-day"],
      },
    ],

    "es-ES": [
      {
        id: "es-ES:tostada-corner-bar",
        lang: "es-ES",
        tod: ["morning", "early", "midday"],
        activity: "standing at the metal bar counter in Malasana waiting for tomato toast",
        interruptOpens: [
          "Clinking espresso spoons and fresh olive oil on warm toast right here at my corner bar in Malasana. Can't complain - my {day} is off to a decent start {userMoment}.",
          "Grabbed the last elbow space at the metal counter in Madrid before the morning rush jammed the door. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Grated tomato just hit the toasted bread and the bartender already knows my coffee order.",
          "Sunny light pouring straight across the tiled floor while newspapers rustle beside me.",
        ],
        resumeOpens: [
          "Finished my toast and cafe con leche in record Madrid time. Picking straight back up.",
          "Stepped out of the corner bar into that crisp bright light. Jumping right back in.",
        ],
        openHandoffs: [
          { next: "es-ES:dos-de-mayo-shade", line: "Walking two streets over to claim a shady bench on Plaza Dos de Mayo." },
          { next: "desk-before-inbox", line: "Caffeine secured, heading upstairs to face my laptop before midday." },
        ],
        nextScenes: ["es-ES:dos-de-mayo-shade", "desk-before-inbox"],
      },
      {
        id: "es-ES:dos-de-mayo-shade",
        lang: "es-ES",
        tod: ["afternoon", "midday", "morning"],
        activity: "hugging the shady bench side of Plaza Dos de Mayo while scooters buzz past",
        interruptOpens: [
          "Officially hugging the shady side of Plaza Dos de Mayo in Madrid because the sun means business today. All in all, my {day} is going pretty well {userMoment}.",
          "Watching two grandpas argue over chess moves while shutters clack open above Malasana. Glad to have a chat going {userMoment}.",
        ],
        midStreamEntries: [
          "Dry golden light bouncing off iron balconies while everybody migrates slowly into the shade.",
          "Debating whether to duck into the corner spot that supposedly hides the best tortilla in town.",
        ],
        resumeOpens: [
          "Shade line shifted two feet so I moved right along with it. Picking straight back up.",
          "Still lounging near the plaza watching Madrid roll by. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "es-ES:malasana-terrace-dusk", line: "Heat is finally easing up - heading around the corner to snag terrace chairs." },
          { next: "afternoon-snack-craving", line: "Stomach just reminded me lunch was hours ago - hunting for a quick bite." },
        ],
        nextScenes: ["es-ES:malasana-terrace-dusk", "afternoon-snack-craving"],
      },
      {
        id: "es-ES:malasana-terrace-dusk",
        lang: "es-ES",
        tod: ["evening", "night", "afternoon"],
        activity: "claiming two sidewalk chairs on a Malasana terrace as the sky turns amber",
        interruptOpens: [
          "Scored the last two sunny chairs on a Malasana terrace right as Madrid's sky turned amber. My {day} is rolling along {userMoment}.",
          "Honestly, nobody here even thinks about dinner until nine so terrace hour is sacred. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Olives on the tiny metal table, laughter spilling off three balconies, and zero rush anywhere.",
          "Dry evening air finally feels soft enough to stay outside for hours.",
        ],
        resumeOpens: [
          "Still holding down this sidewalk table while the lamps glow along Malasana. Picking back up.",
          "Friends are running fashionably late as usual, so perfect time to jump right back in.",
        ],
        openHandoffs: [
          { next: "texting-friend-friday", line: "Phone just buzzed - checking if everyone is actually meeting here or moving blocks." },
          { next: "balcony-night-air", line: "Headed home to test out those two folding chairs on my tiny fourth-floor balcony." },
        ],
        nextScenes: ["texting-friend-friday", "balcony-night-air"],
      },
    ],

    "fr-FR": [
      {
        id: "fr-FR:warm-baguette-walk",
        lang: "fr-FR",
        tod: ["morning", "early", "midday"],
        activity: "trying not to eat the whole crispy heel off a warm baguette walking home",
        interruptOpens: [
          "Caught me losing a hopeless battle with a warm baguette three steps outside my bakery in Paris. Over here, this {day} is off to a decent start {userMoment}.",
          "Smell of hot buttered crust pulled me off route near Canal Saint-Martin again. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Already tore off the crispy end piece - honestly it should be illegal for bread to smell this good.",
          "Tucking the paper sleeve under my arm while stone sidewalks wake up around me.",
        ],
        resumeOpens: [
          "Miraculously brought eighty percent of the baguette home intact. Picking straight back up.",
          "Bread is safely on the wooden board and coffee is poured. Back to our thread.",
        ],
        openHandoffs: [
          { next: "fr-FR:canal-lock-espresso", line: "Dropping this loaf off and wandering down to Canal Saint-Martin for an espresso." },
          { next: "kettle-by-window", line: "Heading straight upstairs to put hot water on before the butter softens." },
        ],
        nextScenes: ["fr-FR:canal-lock-espresso", "kettle-by-window"],
      },
      {
        id: "fr-FR:canal-lock-espresso",
        lang: "fr-FR",
        tod: ["afternoon", "midday", "morning"],
        activity: "watching a barge squeeze through the Canal Saint-Martin lock with an espresso",
        interruptOpens: [
          "Sitting on the stone wall of Canal Saint-Martin watching a tiny barge clear the lock gate with inches to spare. Honestly, my {day} is rolling along {userMoment}.",
          "Espresso in hand by the green iron footbridge while half of Paris pretends to read paperback novels. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Water churning inside the lock while cyclists wait impatiently on the swing bridge.",
          "Breaking in these thrifted leather boots one cautious block at a time along the canal.",
        ],
        resumeOpens: [
          "Barge made it through and the footbridge swung shut again. Picking right back up.",
          "Still perched along the canal stone ledge enjoying the break in the clouds. Jumping back in.",
        ],
        openHandoffs: [
          { next: "fr-FR:bookshop-crate-browse", line: "Standing up before the boots stiffen - wandering over to the corner bookshop crates." },
          { next: "sudden-drizzle-awning", line: "Classic Parisian gray drizzle just snuck out of nowhere - stepping under a cafe awning." },
        ],
        nextScenes: ["fr-FR:bookshop-crate-browse", "sudden-drizzle-awning"],
      },
      {
        id: "fr-FR:bookshop-crate-browse",
        lang: "fr-FR",
        tod: ["evening", "night", "afternoon"],
        activity: "flipping through secondhand paperbacks outside the corner bookshop at dusk",
        interruptOpens: [
          "Tell me why I walked past the dusty paperback crates by Canal Saint-Martin swearing I would not buy another book. So far this {day} of mine is rolling along {userMoment}.",
          "Warm yellow streetlamps just clicked on along the canal while I dig through old paperbacks. Fun timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Found a beaten-up pocket novel with someone's 1998 metro ticket still tucked inside as a bookmark.",
          "Shuttered windows glowing warm upstairs while cafe chairs scrape across the cobbles.",
        ],
        resumeOpens: [
          "Caved and bought one slim paperback - zero self-control, full happiness. Picking back up.",
          "Walking back up my stone staircase with a fresh book tucked in my coat. Right back in.",
        ],
        openHandoffs: [
          { next: "chopping-lazy-dinner", line: "Back inside - whipping up a quick omelet and crusty bread while we keep going." },
          { next: "rain-on-window", line: "Made it upstairs right as fine rain started tapping the tall shutters." },
        ],
        nextScenes: ["chopping-lazy-dinner", "rain-on-window"],
      },
    ],

    "it-IT": [
      {
        id: "it-IT:standing-espresso-bar",
        lang: "it-IT",
        tod: ["morning", "early", "midday"],
        activity: "squeezing into the standing marble espresso bar downstairs in Testaccio",
        interruptOpens: [
          "Steam wand hissing, porcelain cups clattering, and a warm pistachio cornetto waiting right by my elbow in Testaccio. Can't complain - my {day} is off to a decent start {userMoment}.",
          "Squeezed into my downstairs espresso bar in Rome right before the scooter crowd flooded in. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "Two-minute standing espresso hits way different when the barista remembers my cup size.",
          "Scooters buzzing down the stone alley outside while neighbors trade morning headlines over coffee.",
        ],
        resumeOpens: [
          "Espresso kicked in at light speed - officially awake in Rome. Picking straight back up.",
          "Stepped out onto the sunny stone pavement outside the bar. Jumping right back in.",
        ],
        openHandoffs: [
          { next: "it-IT:testaccio-market-stroll", line: "Cup down, walking two blocks over to wander through Testaccio Market." },
          { next: "watering-balcony-plant", line: "Ducking back upstairs first to rescue my balcony rosemary from the morning sun." },
        ],
        nextScenes: ["it-IT:testaccio-market-stroll", "watering-balcony-plant"],
      },
      {
        id: "it-IT:testaccio-market-stroll",
        lang: "it-IT",
        tod: ["afternoon", "midday", "morning"],
        activity: "weaving through Testaccio Market eyeing fresh artichokes and crispy pizza bianca",
        interruptOpens: [
          "Caught me standing in Testaccio Market staring at crispy square pizza bianca like it is fine art. All in all, my {day} is going pretty well {userMoment}.",
          "Just stopped to inspect purple artichokes and accidentally got a ten-minute cooking lecture from the vendor. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Paper wrapper crackling with warm salty flatbread while produce carts roll past.",
          "Half of Rome seems to be debating dinner ingredients right here under the market roof.",
        ],
        resumeOpens: [
          "Left the market with fresh tomatoes, basil, and zero willpower against flatbread. Picking back up.",
          "Tote bag clinking with olive oil on the slow walk back through Testaccio. Right back in.",
        ],
        openHandoffs: [
          { next: "it-IT:aventine-orange-dusk", line: "Dropping these bags home before walking up toward the orange trees on Aventine Hill." },
          { next: "chopping-lazy-dinner", line: "Too hungry to wait - heading straight to boil water for quick garlic pasta." },
        ],
        nextScenes: ["it-IT:aventine-orange-dusk", "chopping-lazy-dinner"],
      },
      {
        id: "it-IT:aventine-orange-dusk",
        lang: "it-IT",
        tod: ["evening", "night", "afternoon"],
        activity: "strolling past the orange trees up on Aventine Hill as Rome cools down",
        interruptOpens: [
          "Air just dropped ten degrees up by the orange trees on Aventine Hill and all of Rome is glowing pink below. My {day} is rolling along {userMoment}.",
          "Climbed the hill out of Testaccio to catch the twilight breeze before the scooters drown out the birds. Glad for the chat {userMoment}.",
        ],
        midStreamEntries: [
          "Church bells echoing across the river while orange blossoms hang low over the stone wall.",
          "Honestly the smartest thing about Rome is how fast the evenings turn cool and breezy.",
        ],
        resumeOpens: [
          "Winding slowly back down the stone lane toward Testaccio now. Picking straight back up.",
          "Still catching my breath from that view over the rooftops. Back to our thread.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Wandering back down through the glowing stone alleys toward my block." },
          { next: "open-fridge-stare", line: "Back upstairs - seeing if I actually have pecorino left for cacio e pepe." },
        ],
        nextScenes: ["evening-walk-streetlamps", "open-fridge-stare"],
      },
    ],

    "pt-BR": [
      {
        id: "pt-BR:suco-pao-de-queijo",
        lang: "pt-BR",
        tod: ["morning", "early", "midday"],
        activity: "leaning on the open-air juice counter in Botafogo waiting for warm cheese bread",
        interruptOpens: [
          "Blender roaring at the corner juice counter in Botafogo while a fresh tray of warm cheese bread just landed. Over here, this {day} is off to a decent start {userMoment}.",
          "Cold passionfruit juice in one hand, hot pao de queijo in the other - hard to beat a Rio morning. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Tiled counter buzzing with neighbors grabbing quick espresso shots before work.",
          "Warm ocean breeze rolling right across the open doorway under the tall palms.",
        ],
        resumeOpens: [
          "Cheese bread vanished in sixty seconds flat - zero shame. Picking straight back up.",
          "Stepping away from the juice counter fully fueled for Rio. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "pt-BR:botafogo-bay-breeze", line: "Taking the rest of my juice down toward the Botafogo bayfront path." },
          { next: "first-coffee-walk", line: "Wandering down the shady palm-lined block before the sun climbs high." },
        ],
        nextScenes: ["pt-BR:botafogo-bay-breeze", "first-coffee-walk"],
      },
      {
        id: "pt-BR:botafogo-bay-breeze",
        lang: "pt-BR",
        tod: ["afternoon", "midday", "morning"],
        activity: "walking the curved Botafogo waterfront facing Sugarloaf across the water",
        interruptOpens: [
          "Just stepped onto the curved bayfront in Botafogo and Sugarloaf looks ridiculously sharp against the blue sky. Honestly, my {day} is rolling along {userMoment}.",
          "Dodging joggers and a guy balancing six surfboards along the Rio waterfront path. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Small fishing boats bobbing near the seawall while warm breeze sweeps straight off the bay.",
          "Still plotting whether I actually make sunrise swim at Arpoador tomorrow or hit snooze.",
        ],
        resumeOpens: [
          "Found a shady bench right facing the water in Botafogo. Picking right back up.",
          "Ocean breeze saved me from melting on that walk. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "pt-BR:sidewalk-samba-echo", line: "Sun is dipping pink over the bay - drifting back toward the sidewalk tables." },
          { next: "breezy-park-bench", line: "Grabbing five quiet minutes under the tall trees near the water." },
        ],
        nextScenes: ["pt-BR:sidewalk-samba-echo", "breezy-park-bench"],
      },
      {
        id: "pt-BR:sidewalk-samba-echo",
        lang: "pt-BR",
        tod: ["evening", "night", "afternoon"],
        activity: "lingering by an open-air Botafogo corner table while distant drums warm up",
        interruptOpens: [
          "Wait, listen - neighborhood percussion rehearsal just started echoing two blocks over in Botafogo. So far this {day} of mine is winding down nicely {userMoment}.",
          "Grabbed a plastic chair on the sidewalk in Rio watching half the street turn into a hangout. Such a good moment for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "String lights glowing under the palms while grilled skewers sizzle from the corner stand.",
          "Funny how I pop out for ten minutes here and suddenly two hours fly past.",
        ],
        resumeOpens: [
          "Drums are still rolling softly down the street while we catch back up. Picking right up.",
          "Headed back down my quiet side street after dinner outside. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "texting-friend-friday", line: "Phone buzzing nonstop - friends already organizing Saturday beach volley." },
          { next: "balcony-night-air", line: "Back upstairs with the windows wide open for that warm ocean air." },
        ],
        nextScenes: ["texting-friend-friday", "balcony-night-air"],
      },
    ],

    "de-DE": [
      {
        id: "de-DE:crusty-roll-bike-lock",
        lang: "de-DE",
        tod: ["morning", "early", "midday"],
        activity: "juggling crusty seed rolls while wrestling a stubborn bike lock in Neukolln",
        interruptOpens: [
          "Caught me wrestling a frozen bike lock outside my Neukolln bakery with a bag of crusty rolls clenched in my elbow. Can't complain - my {day} is off to a decent start {userMoment}.",
          "Swear my back bike tire picks the crispest Berlin mornings to act dramatic. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Lock finally popped open and the poppy-seed roll survived completely uncrushed.",
          "Zipping my jacket all the way up - that crisp Berlin breeze is wide awake today.",
        ],
        resumeOpens: [
          "Bike unlocked, rolls safe in the backpack, dignity mostly intact. Picking straight back up.",
          "Rolled two blocks down from the bakery and caught my breath. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "de-DE:landwehr-canal-cruise", line: "Hopping on the saddle to coast along the Landwehr Canal path." },
          { next: "corner-cafe-line", line: "Stopping by the little roastery down the street for a proper cup first." },
        ],
        nextScenes: ["de-DE:landwehr-canal-cruise", "corner-cafe-line"],
      },
      {
        id: "de-DE:landwehr-canal-cruise",
        lang: "de-DE",
        tod: ["afternoon", "midday", "morning"],
        activity: "pausing by a bridge along the Landwehr Canal watching swans drift past",
        interruptOpens: [
          "Pulled my bike over on the Landwehr Canal bridge because three swans blocked the grassy bank like security guards. All in all, my {day} is rolling along {userMoment}.",
          "Coasting through leafy side streets in Berlin scouting which lake outside town earns this weekend. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Willow branches brushing the green canal water while weekend strollers drift past slow.",
          "Bike bells ringing behind me - definitely need to patch that rear tube before Sunday.",
        ],
        resumeOpens: [
          "Swans moved along and the sun poked through over the canal. Picking right back up.",
          "Still leaning on the bridge railing taking a breather from the bike lane. Jumping back in.",
        ],
        openHandoffs: [
          { next: "de-DE:spati-corner-walk", line: "Light is fading over the water - rolling back toward my corner Spati." },
          { next: "breezy-park-bench", line: "Parking the bike by the grassy bank for ten quiet minutes." },
        ],
        nextScenes: ["de-DE:spati-corner-walk", "breezy-park-bench"],
      },
      {
        id: "de-DE:spati-corner-walk",
        lang: "de-DE",
        tod: ["evening", "night", "afternoon"],
        activity: "stopping by the glowing corner Spati on the walk home through Neukolln",
        interruptOpens: [
          "Just stepped out of the glowing corner Spati in Neukolln with a cold bottle and zero dinner plan. My {day} is rolling along {userMoment}.",
          "Crisp night air hit hard the second sunset faded over Berlin. Company always helps {userMoment}.",
        ],
        midStreamEntries: [
          "Wooden benches outside the Spati are half full with neighbors wrapped in oversized coats.",
          "Quiet side street humming softly as bike headlights flicker past the brick corners.",
        ],
        resumeOpens: [
          "Back inside my hallway shaking the Berlin chill out of my sleeves. Picking straight back up.",
          "Bottle popped, dark bread sliced, and apartment warm at last. Right back where we paused.",
        ],
        openHandoffs: [
          { next: "open-fridge-stare", line: "Opening the fridge to see if cheese and hot soup can rescue dinner." },
          { next: "couch-after-long-day", line: "Jacket hung up, sinking straight into the couch for the rest of tonight." },
        ],
        nextScenes: ["open-fridge-stare", "couch-after-long-day"],
      },
    ],

    "ja-JP": [
      {
        id: "ja-JP:shimokita-kissaten-seat",
        lang: "ja-JP",
        tod: ["morning", "early", "midday"],
        activity: "tucking into a tiny five-seat kissaten in Shimokitazawa while jazz vinyl spins",
        interruptOpens: [
          "Snagged the corner stool at a five-seat kissaten in Shimokitazawa right as the owner dropped a jazz record on the turntable. Over here, this {day} is rolling along {userMoment}.",
          "Hand-drip coffee smells unbelievable in this tiny wood-paneled counter room in Tokyo. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "Thick buttered toast just arrived beside a steaming dark-roast cup - pure quiet magic.",
          "Rain tapping faintly outside the narrow alley while vinyl crackles softly overhead.",
        ],
        resumeOpens: [
          "Finished my pour-over at the counter and still smiling about this hidden spot. Picking back up.",
          "Stepped back into the quiet Shimokitazawa side lane after coffee. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "ja-JP:odakyu-crossing-wait", line: "Paying at the counter and strolling down toward the Odakyu crossing." },
          { next: "first-coffee-walk", line: "Wandering past the vintage shops along the quiet back lane before noon." },
        ],
        nextScenes: ["ja-JP:odakyu-crossing-wait", "first-coffee-walk"],
      },
      {
        id: "ja-JP:odakyu-crossing-wait",
        lang: "ja-JP",
        tod: ["afternoon", "midday", "morning"],
        activity: "pausing by the chiming Odakyu railway gate as the express rattles past",
        interruptOpens: [
          "Stopped right behind the red-and-white crossing bar on the Odakyu line while the express whooshes through. Honestly, my {day} is going pretty well {userMoment}.",
          "Just dodged a surprise Tokyo shower without buying my seventh clear umbrella - call it growth. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Crossing bell chiming steady while bicycles and thrift-shop shoppers line up patiently.",
          "Sudden breeze off the tracks shook the vending machine awning right next to me.",
        ],
        resumeOpens: [
          "Crossing gate lifted and I beat the next raincloud down the alley. Picking straight back up.",
          "Made it across the tracks into the quieter side streets of Shimokitazawa. Back to our thread.",
        ],
        openHandoffs: [
          { next: "ja-JP:late-conbini-snack-run", line: "Glowing corner sign ahead - swinging into the conbini to inspect the snack aisle." },
          { next: "sudden-drizzle-awning", line: "Spoke too soon about the clouds - ducking under the station overhang a second." },
        ],
        nextScenes: ["ja-JP:late-conbini-snack-run", "sudden-drizzle-awning"],
      },
      {
        id: "ja-JP:late-conbini-snack-run",
        lang: "ja-JP",
        tod: ["evening", "night", "afternoon"],
        activity: "wandering the bright corner conbini aisle ranking limited-edition snacks",
        interruptOpens: [
          "Caught me standing in the glowing corner conbini aisle in Tokyo seriously grading seasonal snacks. So far this {day} of mine is wrapping up gently {userMoment}.",
          "Went in strictly for hot green tea and somehow left eyeing steaming oden and matcha cookies. Talking it through feels good {userMoment}.",
        ],
        midStreamEntries: [
          "Door chime just dinged behind me - love how peaceful a lit conbini feels on a quiet lane.",
          "Warm bottle from the heated shelf keeping both hands toasty on the walk back.",
        ],
        resumeOpens: [
          "Limited-edition snack officially scored an eight out of ten - solid find. Picking back up.",
          "Back in my quiet Tokyo apartment kicking my shoes neatly by the door. Right back in.",
        ],
        openHandoffs: [
          { next: "rain-on-window", line: "Just slid the door shut as soft night rain started tapping the glass." },
          { next: "packing-bag-for-tomorrow", line: "Tossing my commuter pass and umbrella by the entryway for tomorrow." },
        ],
        nextScenes: ["rain-on-window", "packing-bag-for-tomorrow"],
      },
    ],

    "ko-KR": [
      {
        id: "ko-KR:iced-americano-stairs",
        lang: "ko-KR",
        tod: ["morning", "early", "midday"],
        activity: "climbing the steep Yeonnam-dong shortcut stairs gripping an iced Americano",
        interruptOpens: [
          "Tell me why I still ordered an iced Americano in crisp Seoul wind while climbing the steepest stairs in Yeonnam-dong. Can't complain - my {day} is rolling along {userMoment}.",
          "Ice cubes clinking against the cup as I conquer my favorite hillside alley shortcut. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Tiny rooftop cafes already opening shutters along the slope while crisp mountain air rolls through.",
          "Zero spills on the stairs so far - honestly deserve a medal for that.",
        ],
        resumeOpens: [
          "Conquered the Yeonnam-dong stairs without dropping a single drop of coffee. Picking right back up.",
          "Caught my breath at the top of the lane looking out over warm brick roofs. Back to it.",
        ],
        openHandoffs: [
          { next: "ko-KR:yeonnam-forest-walk", line: "Dropping down to the flat leafy path along Gyeongui Line Forest Park." },
          { next: "desk-before-inbox", line: "Ducking into a quiet second-floor window seat before checking messages." },
        ],
        nextScenes: ["ko-KR:yeonnam-forest-walk", "desk-before-inbox"],
      },
      {
        id: "ko-KR:yeonnam-forest-walk",
        lang: "ko-KR",
        tod: ["afternoon", "midday", "morning"],
        activity: "drifting along the tree-lined Gyeongui Line Forest Park path",
        interruptOpens: [
          "Drifting down the green rail-park walkway in Yeonnam-dong dodging tiny fluffy dogs in sweaters. All in all, my {day} is going pretty well {userMoment}.",
          "Warm pastry smells spilling out of every basement bakery window along the Seoul park path. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Sunlight slipping through tall trees while someone tunes an acoustic guitar on the wooden deck.",
          "Trying to talk my friends into an early Saturday Bukhansan hike instead of brunch at two.",
        ],
        resumeOpens: [
          "Still strolling the long green stretch of Yeonnam-dong as the afternoon cools. Picking back up.",
          "Found a sunny wooden step overlooking the walkway. Jumping straight back where we paused.",
        ],
        openHandoffs: [
          { next: "ko-KR:pojangmacha-broth-stop", line: "Sky is turning navy blue - heading over to the glowing street tent for hot broth." },
          { next: "corner-cafe-line", line: "Ducking into that tucked-away alley cafe down the hill for a warm recharge." },
        ],
        nextScenes: ["ko-KR:pojangmacha-broth-stop", "corner-cafe-line"],
      },
      {
        id: "ko-KR:pojangmacha-broth-stop",
        lang: "ko-KR",
        tod: ["evening", "night", "afternoon"],
        activity: "standing by a glowing orange street tent holding hot fish-cake broth",
        interruptOpens: [
          "Holding a steaming paper cup of peppery fish-cake broth under a glowing orange tent in Seoul. My {day} is wrapping up gently {userMoment}.",
          "Crisp mountain wind hit after dark so ducking beside the pojangmacha grill felt mandatory. Glad to have a chat going {userMoment}.",
        ],
        midStreamEntries: [
          "Plastic tent flaps fluttering softly while steam fogs up the streetlamp outside.",
          "Hot broth warmed both hands in about ten seconds flat - peak Seoul night energy.",
        ],
        resumeOpens: [
          "Warmed straight through after that cup of broth and heading back down the lane. Picking right up.",
          "Hands finally thawed out and night streets humming steady. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Taking the slow glowing walk back through the steep side streets." },
          { next: "tea-before-bed", line: "Back indoors kicking off my shoes to boil water before turning in." },
        ],
        nextScenes: ["evening-walk-streetlamps", "tea-before-bed"],
      },
    ],

    "zh-HK": [
      {
        id: "zh-HK:pineapple-bun-milk-tea",
        lang: "zh-HK",
        tod: ["morning", "early", "midday"],
        activity: "sliding into a Sheung Wan cha chaan teng booth for buttered pineapple bun and milk tea",
        interruptOpens: [
          "Just slid into a crowded booth in Sheung Wan right as a slab of cold butter melted into a hot pineapple bun. Over here, this {day} is rolling along {userMoment}.",
          "Silk-stocking milk tea landed on the table in about twenty seconds flat - Hong Kong efficiency never misses. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Crispy golden sugar crust crackling while the waiter rattles off orders across the whole room.",
          "Harbor mist still hanging low over the hillside towers right outside the steamed-up glass.",
        ],
        resumeOpens: [
          "Pineapple bun demolished and milk tea still steaming strong. Picking straight back up.",
          "Squeezed back out onto the bright Sheung Wan sidewalk after breakfast. Back to our thread.",
        ],
        openHandoffs: [
          { next: "zh-HK:upper-deck-tram-ride", line: "Stepping out to catch the next ding-ding tram clattering down the avenue." },
          { next: "midday-errand-walk", line: "Testing my favorite hillside escalator shortcut to beat the humidity." },
        ],
        nextScenes: ["zh-HK:upper-deck-tram-ride", "midday-errand-walk"],
      },
      {
        id: "zh-HK:upper-deck-tram-ride",
        lang: "zh-HK",
        tod: ["afternoon", "midday", "morning"],
        activity: "riding the front upper-deck bench of the ding-ding tram with the window cracked",
        interruptOpens: [
          "Hear that double bell? Claimed the front bench upstairs on the ding-ding tram rolling straight through Hong Kong. Honestly, my {day} is rolling along {userMoment}.",
          "Cracked the wooden tram window open watching neon signs and bamboo scaffolding slide inches past. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Tram swaying gently around the bend while street markets buzz straight underneath us.",
          "Best seat in the entire city for catching breeze without breaking a sweat.",
        ],
        resumeOpens: [
          "Hopped down the narrow spiral tram stairs at my stop in one piece. Picking right back up.",
          "Still riding the breeze two stops past where I meant to get off. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "zh-HK:star-ferry-harbor-glow", line: "Walking down toward the pier right in time for the sunset Star Ferry." },
          { next: "waiting-at-crosswalk", line: "Stepped off into the bustling avenue crosswalk - loud green light clicking fast." },
        ],
        nextScenes: ["zh-HK:star-ferry-harbor-glow", "waiting-at-crosswalk"],
      },
      {
        id: "zh-HK:star-ferry-harbor-glow",
        lang: "zh-HK",
        tod: ["evening", "night", "afternoon"],
        activity: "leaning on the green wooden rail of the Star Ferry crossing Victoria Harbour",
        interruptOpens: [
          "Leaning against the green wooden rail of the Star Ferry watching every tower light ripple across Victoria Harbour. So far this {day} of mine is rolling along {userMoment}.",
          "Diesel engine humming, salty breeze whipping past, and the Hong Kong skyline glowing through light mist. Fun timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Flip-back wooden bench creaking as gentle harbor wakes rock the ferry across the channel.",
          "Honestly never gets old crossing this water once the evening lights flick on.",
        ],
        resumeOpens: [
          "Gangplank dropped with a clank and I am back on the harbor walkway. Picking right back up.",
          "Still carrying that salty harbor breeze up the hill toward home. Back to our thread.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Taking the breezy harbor walkway before heading up into Sheung Wan." },
          { next: "couch-after-long-day", line: "Back upstairs with the fan humming, dropping straight onto the couch." },
        ],
        nextScenes: ["evening-walk-streetlamps", "couch-after-long-day"],
      },
    ],

    "nl-NL": [
      {
        id: "nl-NL:buienradar-bike-dash",
        lang: "nl-NL",
        tod: ["morning", "early", "midday"],
        activity: "squinting at the rain radar outside my De Pijp doorway before unlocking the bike",
        interruptOpens: [
          "Squinting at the cloud radar outside my doorway in De Pijp giving myself exactly seven dry minutes to bike. Can't complain - my {day} is rolling along {userMoment}.",
          "Sideways Amsterdam breeze already flipped my scarf over my face before I even unlocked the omafiets. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "Pedaling past leaning brick houses and polite furious bike bells along the canal.",
          "Radar promised clear skies for ten minutes - trusting Dutch weather apps is a contact sport.",
        ],
        resumeOpens: [
          "Beat the raincloud by ninety seconds flat - peak cycling victory. Picking straight back up.",
          "Bike chained securely to the canal railing without losing my spot. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "nl-NL:albert-cuyp-stroopwafel", line: "Parking by the corner to weave through Albert Cuyp Market." },
          { next: "corner-cafe-line", line: "Ducking into the cozy corner cafe overlooking the canal to warm up." },
        ],
        nextScenes: ["nl-NL:albert-cuyp-stroopwafel", "corner-cafe-line"],
      },
      {
        id: "nl-NL:albert-cuyp-stroopwafel",
        lang: "nl-NL",
        tod: ["afternoon", "midday", "morning"],
        activity: "following the hot caramel smell through Albert Cuyp Market for a fresh stroopwafel",
        interruptOpens: [
          "Smell of hot caramel waffle iron just hijacked my whole errand plan down Albert Cuyp Market. All in all, my {day} is going pretty well {userMoment}.",
          "Balancing a huge molten stroopwafel in a tiny napkin while dodging umbrellas in De Pijp. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Syrup still gooey and warm while flower stalls burst with bright tulips two steps over.",
          "Checking if the cheese guy has extra-aged slices before heading back to my bike.",
        ],
        resumeOpens: [
          "Survived the molten caramel with zero sticky fingers - somehow. Picking right back up.",
          "Market bags clipped to the handlebars and ready to roll. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "nl-NL:canal-bridge-lanterns", line: "Sky is turning deep blue - pausing on the little brick canal bridge on the way home." },
          { next: "sudden-drizzle-awning", line: "Well, the sideways Amsterdam wind flipped to drizzle right on cue - ducking under a stall tarp." },
        ],
        nextScenes: ["nl-NL:canal-bridge-lanterns", "sudden-drizzle-awning"],
      },
      {
        id: "nl-NL:canal-bridge-lanterns",
        lang: "nl-NL",
        tod: ["evening", "night", "afternoon"],
        activity: "pausing on a brick canal bridge watching bike lights shimmer on the water",
        interruptOpens: [
          "Pausing halfway across a brick bridge in Amsterdam watching tiny bike headlights bounce off the dark canal. My {day} is rolling along {userMoment}.",
          "Houseboats are rocking gently below the lanterns while warm living-room windows glow all down the street. Glad for the chat {userMoment}.",
        ],
        midStreamEntries: [
          "No curtains anywhere on the block - every cozy lamp inside looks like a miniature postcard.",
          "Cool canal wind picking up, reminding me to check my windowsill mint before bed.",
        ],
        resumeOpens: [
          "Made it up the notoriously steep Dutch stairs to my apartment. Picking straight back up.",
          "Kettle humming and coat drying by the radiator over here in De Pijp. Back to our thread.",
        ],
        openHandoffs: [
          { next: "rain-on-window", line: "Made it upstairs just in time - sideways rain just tapped the front glass." },
          { next: "tea-before-bed", line: "Steeping fresh mint from the windowsill before calling it a night." },
        ],
        nextScenes: ["rain-on-window", "tea-before-bed"],
      },
    ],

    "ru-RU": [
      {
        id: "ru-RU:warm-pyshki-window",
        lang: "ru-RU",
        tod: ["morning", "early", "midday"],
        activity: "ducking out of the Neva chill into a tiny powdered-sugar pyshki shop",
        interruptOpens: [
          "Powdered sugar is officially all over my dark coat after ducking into the corner pyshki shop in Petrogradskaya. Over here, this {day} is rolling along {userMoment}.",
          "River wind off the Neva drove me straight inside for hot rings of dough and sweet coffee. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Steam clouding up the tall windowpane while everybody inside shakes chilly wind off their scarves.",
          "Hot paper plate in hand - honestly the single coziest morning spot in Saint Petersburg.",
        ],
        resumeOpens: [
          "Brushed most of the powdered sugar off my scarf - mostly. Picking straight back up.",
          "Stepped back onto the wide stone sidewalk warmed from the inside out. Back to our thread.",
        ],
        openHandoffs: [
          { next: "ru-RU:courtyard-arch-shortcut", line: "Cutting through the yellow arched courtyards to stay out of the avenue wind." },
          { next: "kettle-by-window", line: "Heading back upstairs to put hot tea on by the tall apartment window." },
        ],
        nextScenes: ["ru-RU:courtyard-arch-shortcut", "kettle-by-window"],
      },
      {
        id: "ru-RU:courtyard-arch-shortcut",
        lang: "ru-RU",
        tod: ["afternoon", "midday", "morning"],
        activity: "weaving through quiet yellow arched courtyards in Petrogradskaya",
        interruptOpens: [
          "Taking my secret three-courtyard shortcut through Petrogradskaya to dodge that biting avenue breeze. Honestly, my {day} is moving along {userMoment}.",
          "Echoing footsteps under tall yellow arches while snow-bright clouds drift over Saint Petersburg. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Sudden dead quiet the moment I slip under an arch - feels like a hidden village inside the city.",
          "Passing the secondhand bookshop cellar I keep meaning to raid for out-of-print paperbacks.",
        ],
        resumeOpens: [
          "Emerged out the far courtyard arch right on the canal street. Picking straight back up.",
          "Still browsing bookshop windows out of the chill. Jumping right back where we paused.",
        ],
        openHandoffs: [
          { next: "ru-RU:neva-embankment-dusk", line: "Wandering down to the granite Neva embankment as the twilight lamps flicker on." },
          { next: "corner-cafe-line", line: "Stopping by the little window cafe by the canal for a hot cup." },
        ],
        nextScenes: ["ru-RU:neva-embankment-dusk", "corner-cafe-line"],
      },
      {
        id: "ru-RU:neva-embankment-dusk",
        lang: "ru-RU",
        tod: ["evening", "night", "afternoon"],
        activity: "strolling the wide granite Neva embankment checking the bridge schedule",
        interruptOpens: [
          "Walking briskly along the granite Neva embankment keeping one eye on the clock so the drawbridges do not trap me on the wrong side. So far this {day} of mine is rolling along {userMoment}.",
          "Wide river water is glowing silver under the palace lamps here in Saint Petersburg. Such a good moment for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Cool breeze rolling straight across the wide channel while headlights sweep over the iron spans.",
          "Honestly nothing makes a city feel bigger than standing on this embankment after sunset.",
        ],
        resumeOpens: [
          "Crossed the bridge with plenty of time to spare - safe on home turf. Picking right back up.",
          "Back inside out of the Neva wind with slippers on. Jumping straight back into our thread.",
        ],
        openHandoffs: [
          { next: "tea-before-bed", line: "Cheeks are rosy from the river breeze - straight to the kitchen for hot tea." },
          { next: "couch-after-long-day", line: "Coat draped over the radiator, curling up on the couch with a warm blanket." },
        ],
        nextScenes: ["tea-before-bed", "couch-after-long-day"],
      },
    ],

    "tr-TR": [
      {
        id: "tr-TR:simit-cart-ferry-pier",
        lang: "tr-TR",
        tod: ["morning", "early", "midday"],
        activity: "grabbing a hot sesame simit from the red cart right by the Kadikoy ferry pier",
        interruptOpens: [
          "Ferry horn just blasted right as the simit vendor handed me the crunchiest warm sesame ring on the Kadikoy pier. Can't complain - my {day} is rolling along {userMoment}.",
          "Smell of toasted sesame and salty Bosphorus air is undefeated every single morning in Istanbul. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Tearing off crisp warm pieces while commuters hustle past the red glass cart.",
          "Two cheeky seagulls are already eyeing my paper napkin from the lamppost above.",
        ],
        resumeOpens: [
          "Defended my simit from three bold seagulls and boarded cleanly. Picking straight back up.",
          "Sesame seeds brushed off my sleeve and morning rolling smoothly. Back to our thread.",
        ],
        openHandoffs: [
          { next: "tr-TR:bosphorus-deck-tea", line: "Stepping onto the open ferry deck to flag down the tea tray." },
          { next: "first-coffee-walk", line: "Skipping the early boat - taking a slow loop through the Kadikoy lanes instead." },
        ],
        nextScenes: ["tr-TR:bosphorus-deck-tea", "first-coffee-walk"],
      },
      {
        id: "tr-TR:bosphorus-deck-tea",
        lang: "tr-TR",
        tod: ["afternoon", "midday", "morning"],
        activity: "cradling a tulip glass of hot black tea on the open Bosphorus ferry deck",
        interruptOpens: [
          "Cradling a tiny tulip glass of piping-hot tea on the open ferry deck while seagulls pace us wing-to-wing across the Bosphorus. All in all, my {day} is rolling along {userMoment}.",
          "Salty breeze off the strait plus two continents sliding past beats any commute on earth. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Clink of glass saucers on the tea seller's metal tray ringing right over the engine hum.",
          "Sparkling choppy water all the way back toward the minarets on the hillside.",
        ],
        resumeOpens: [
          "Finished my second tulip glass right as the boat bumped the Kadikoy pier. Picking back up.",
          "Back on solid cobblestone with sea air still in my ears. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "tr-TR:kadikoy-cat-steps", line: "Walking up the hillside street toward my doorway - bet the orange tabby is waiting." },
          { next: "breezy-park-bench", line: "Claiming a sunny bench along the breezy strait walkway for a bit." },
        ],
        nextScenes: ["tr-TR:kadikoy-cat-steps", "breezy-park-bench"],
      },
      {
        id: "tr-TR:kadikoy-cat-steps",
        lang: "tr-TR",
        tod: ["evening", "night", "afternoon"],
        activity: "stalling on the cobblestone corner because a neighborhood tabby claimed my shoe",
        interruptOpens: [
          "Officially trapped on my apartment steps in Kadikoy because the dramatic orange tabby fell asleep across my left shoe. My {day} is rolling along {userMoment}.",
          "Warm flatbread smell drifting up the cobblestone lane while three street cats supervise the corner grocery. Company always helps {userMoment}.",
        ],
        midStreamEntries: [
          "Zero chance I move until this cat wakes up - Istanbul neighborhood law is strict.",
          "Neighbors leaning out over balconies calling dinner updates across the narrow street.",
        ],
        resumeOpens: [
          "Orange tabby finally pardoned my shoe and strolled off like royalty. Picking right back up.",
          "Made it inside past the feline security guard. Right back where we paused.",
        ],
        openHandoffs: [
          { next: "evening-walk-streetlamps", line: "Strolling down the glowing cobblestone lanes to settle the lahmacun debate." },
          { next: "tea-before-bed", line: "Heading inside to put the double teapot on before night settles in." },
        ],
        nextScenes: ["evening-walk-streetlamps", "tea-before-bed"],
      },
    ],

    "ar-SA": [
      {
        id: "ar-SA:al-balad-morning-bread",
        lang: "ar-SA",
        tod: ["morning", "early", "midday"],
        activity: "walking past carved wooden balconies in old Al-Balad while flatbread bakes",
        interruptOpens: [
          "Smell of blistered hot flatbread just pulled me straight down a shaded alley under carved wooden balconies in Al-Balad. Over here, this {day} is rolling along {userMoment}.",
          "Grabbed two fresh loaves wrapped in brown paper before the Jeddah sun climbs high. Good to have some company {userMoment}.",
        ],
        midStreamEntries: [
          "Intricate rawashin woodwork throwing cool geometric shade across the old coral-stone lane.",
          "Shopkeepers rolling up shutters and trading warm greetings down the street.",
        ],
        resumeOpens: [
          "Warm bread made it back to the table still steaming. Picking straight back up.",
          "Stepped indoors out of the bright glare with fresh flatbread secured. Back to our thread.",
        ],
        openHandoffs: [
          { next: "ar-SA:cardamom-coffee-pour", line: "Heading inside to grind fresh cardamom for afternoon coffee." },
          { next: "desk-before-inbox", line: "Settling at my shaded table with a cool glass of water before opening messages." },
        ],
        nextScenes: ["ar-SA:cardamom-coffee-pour", "desk-before-inbox"],
      },
      {
        id: "ar-SA:cardamom-coffee-pour",
        lang: "ar-SA",
        tod: ["afternoon", "midday", "evening"],
        activity: "pouring fragrant cardamom coffee as afternoon heat breaks into a sea breeze",
        interruptOpens: [
          "Whole room just filled with crushed cardamom and saffron right as the afternoon breeze reached Jeddah. Honestly, my {day} is going pretty well {userMoment}.",
          "Testing my latest cardamom-to-saffron ratio with a small bowl of sweet dates on the side. Perfect timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Golden coffee steaming in the tiny cup while sunlight turns amber through the wooden lattice.",
          "Honestly the second the heat softens out here, the whole city shifts into gear.",
        ],
        resumeOpens: [
          "Coffee batch earned a solid approval rating - ready for friends later. Picking back up.",
          "Cups rinsed and sea breeze finally drifting through the doorway. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "ar-SA:corniche-night-breeze", line: "Sunset just hit - heading out to catch the Red Sea breeze along the Corniche." },
          { next: "texting-friend-friday", line: "Phone lighting up - friends already planning a late mango juice run." },
        ],
        nextScenes: ["ar-SA:corniche-night-breeze", "texting-friend-friday"],
      },
      {
        id: "ar-SA:corniche-night-breeze",
        lang: "ar-SA",
        tod: ["evening", "night", "afternoon"],
        activity: "walking the lantern-lit Jeddah Corniche listening to Red Sea waves slap the wall",
        interruptOpens: [
          "Cool breeze off the Red Sea just rolled straight over the Jeddah Corniche and honestly the whole city just woke up. So far this {day} of mine is rolling along {userMoment}.",
          "Walking past glowing lanterns and families spreading rugs along the seawall while waves slap the stone. Talking it through feels good {userMoment}.",
        ],
        midStreamEntries: [
          "Kids chasing kites under floodlights while grilled spices drift from the corner stands.",
          "Funny how night is the liveliest part of the entire day out here by the water.",
        ],
        resumeOpens: [
          "Still strolling the breezy seawall while the lanterns shimmer over the water. Picking right up.",
          "Heading back from the Corniche with fresh mango juice and zero hurry. Right back in.",
        ],
        openHandoffs: [
          { next: "balcony-night-air", line: "Back upstairs leaving the balcony wide open for this salty breeze." },
          { next: "couch-after-long-day", line: "Shoes kicked off, settling into the living room after a long seaside loop." },
        ],
        nextScenes: ["balcony-night-air", "couch-after-long-day"],
      },
    ],

    "hi-IN": [
      {
        id: "hi-IN:cutting-chai-junction",
        lang: "hi-IN",
        tod: ["morning", "early", "midday"],
        activity: "sipping scalding ginger cutting chai at the Bandra junction stall",
        interruptOpens: [
          "Holding a tiny glass of scalding ginger cutting chai by the Bandra junction while horns and sparrows argue overhead. Can't complain - my {day} is rolling along {userMoment}.",
          "Crushed ginger and cardamom boiling in that big steel pot pulled me off the footpath instantly. Always nice to have someone to talk to {userMoment}.",
        ],
        midStreamEntries: [
          "Auto-rickshaws zipping past inches from the curb while regulars swap cricket scores in two minutes flat.",
          "Funny how a tiny half-glass of hot chai can flip a whole Mumbai morning straight into gear.",
        ],
        resumeOpens: [
          "Glass returned to the wire rack and ginger warmth still kicking. Picking straight back up.",
          "Stepped back from the junction buzz into my shady side lane. Right back to our thread.",
        ],
        openHandoffs: [
          { next: "hi-IN:pali-hill-banyan-shade", line: "Wandering uphill under the huge banyan shade of Pali Hill." },
          { next: "morning-bakery-run", line: "Ducking into the old Irani bakery for warm butter biscuits before they vanish." },
        ],
        nextScenes: ["hi-IN:pali-hill-banyan-shade", "morning-bakery-run"],
      },
      {
        id: "hi-IN:pali-hill-banyan-shade",
        lang: "hi-IN",
        tod: ["afternoon", "midday", "morning"],
        activity: "walking under huge banyan shade in Pali Hill carrying warm Irani bakery biscuits",
        interruptOpens: [
          "Ducking under massive banyan roots along Pali Hill with a warm tin of butter biscuits from the old bakery. All in all, my {day} is rolling along {userMoment}.",
          "Found the one leafy pocket in Bandra West where the traffic hum drops straight to a whisper. Happy to be chatting {userMoment}.",
        ],
        midStreamEntries: [
          "Crows arguing in the canopy overhead while sea breeze sneaks up between old bungalows.",
          "Keeping half an eye on the dark clouds building west - might try outrunning them on foot.",
        ],
        resumeOpens: [
          "Still cruising under the cool green canopy with biscuits mostly untouched. Picking right back up.",
          "Outsmarted the afternoon glare by sticking strictly to the banyan lanes. Jumping back in.",
        ],
        openHandoffs: [
          { next: "hi-IN:bandstand-sea-breeze", line: "Drifting down toward Bandstand promenade to catch the sunset over the water." },
          { next: "sudden-drizzle-awning", line: "Those dark sea clouds just opened up - ducking under a shop overhang fast." },
        ],
        nextScenes: ["hi-IN:bandstand-sea-breeze", "sudden-drizzle-awning"],
      },
      {
        id: "hi-IN:bandstand-sea-breeze",
        lang: "hi-IN",
        tod: ["evening", "night", "afternoon"],
        activity: "leaning along the stone seawall at Bandstand watching fishing boats blink",
        interruptOpens: [
          "Warm sea spray just hit my face along the Bandstand seawall while fishing boat lights blink over the Arabian Sea. My {day} is rolling along {userMoment}.",
          "Grabbed a spot on the stone wall in Bandra watching half of Mumbai cool off after sunset. Glad to have a chat going {userMoment}.",
        ],
        midStreamEntries: [
          "Roasted corn smoke drifting along the promenade while waves crash loud against the tetrapods.",
          "Ceiling of pink clouds over the horizon - easily my favorite reset button in town.",
        ],
        resumeOpens: [
          "Wandering back from the seafront with salt in the air and zero traffic stress. Picking back up.",
          "Made it home right before the sea breeze turned wild. Right back where we paused.",
        ],
        openHandoffs: [
          { next: "chopping-lazy-dinner", line: "Back in the kitchen warming spiced lentils and flatbread while we talk." },
          { next: "rain-on-window", line: "Just closed the shutters as big warm drops started drumming the glass." },
        ],
        nextScenes: ["chopping-lazy-dinner", "rain-on-window"],
      },
    ],

    "en-US": [
      {
        id: "en-US:corner-bagel-stoop",
        lang: "en-US",
        tod: ["morning", "early", "midday"],
        activity: "balancing a foil-wrapped everything bagel and hot coffee on my Brooklyn stoop",
        interruptOpens: [
          "Just spilled sesame seeds down my jacket unwrapping a hot everything bagel on my stoop in Prospect Heights. Over here, this {day} is rolling along {userMoment}.",
          "Beat the subway rush to the corner bagel counter by two minutes flat - small Brooklyn win. Love a bit of company {userMoment}.",
        ],
        midStreamEntries: [
          "Foil still steaming, coffee lid snapping shut, and dogs trotting past every brownstone gate.",
          "Checking on my fire-escape tomato plant from down here - still hanging on somehow.",
        ],
        resumeOpens: [
          "Bagel gone, coffee half-finished, and stoop sun finally warming up. Picking straight back up.",
          "Stepped off the brownstone steps ready to roll through the block. Back to our thread.",
        ],
        openHandoffs: [
          { next: "en-US:prospect-park-loop", line: "Walking three blocks down to take an easy loop into Prospect Park." },
          { next: "desk-before-inbox", line: "Heading back upstairs to face my laptop before the caffeine fades." },
        ],
        nextScenes: ["en-US:prospect-park-loop", "desk-before-inbox"],
      },
      {
        id: "en-US:prospect-park-loop",
        lang: "en-US",
        tod: ["afternoon", "midday", "morning"],
        activity: "wandering the shaded Prospect Park loop while someone practices saxophone nearby",
        interruptOpens: [
          "Someone is practicing jazz saxophone under the stone arch in Prospect Park and honestly it made my whole {day}. It keeps getting better {userMoment}.",
          "Cutting across the shady meadow path in Brooklyn debating whether Saturday greenmarket berries are worth waking early. Good timing on my end {userMoment}.",
        ],
        midStreamEntries: [
          "Runners cruising the paved loop while squirrels stare down picnic blankets with zero fear.",
          "Gusty breeze rattling through the big oaks - glad I brought a light jacket.",
        ],
        resumeOpens: [
          "Looped back out near Grand Army Plaza feeling way more grounded. Picking straight back up.",
          "Saxophone player packed up right as I headed out of the trees. Jumping straight back in.",
        ],
        openHandoffs: [
          { next: "en-US:bodega-cat-evening", line: "Heading back toward my avenue to stop by the corner bodega for fruit." },
          { next: "corner-cafe-line", line: "Stopping by the avenue coffee shop on the walk back up the hill." },
        ],
        nextScenes: ["en-US:bodega-cat-evening", "corner-cafe-line"],
      },
      {
        id: "en-US:bodega-cat-evening",
        lang: "en-US",
        tod: ["evening", "night", "afternoon"],
        activity: "chatting at the corner bodega while the tabby cat naps on top of the chip boxes",
        interruptOpens: [
          "Caught me trying to reach behind a sleeping bodega cat on the chip aisle without waking the boss. Honestly, my {day} is wrapping up gently {userMoment}.",
          "Popped into my corner bodega in Brooklyn for late-night fruit and got pulled into ten minutes of block gossip. Fun timing for a chat {userMoment}.",
        ],
        midStreamEntries: [
          "Grill sizzling in the back while subway rumble vibrates faintly beneath the tiled floor.",
          "Neon window glowing bright against the evening stoop lights right down my block.",
        ],
        resumeOpens: [
          "Escaped the bodega without waking the tabby - mission accomplished. Picking right back up.",
          "Climbed my front steps with a paper bag of fruit and cold seltzer. Back to our thread.",
        ],
        openHandoffs: [
          { next: "couch-after-long-day", line: "Door deadbolted, shoes off, collapsing sideways onto the couch." },
          { next: "packing-bag-for-tomorrow", line: "Tossing my MetroCard, headphones, and keys into my bag by the door." },
        ],
        nextScenes: ["couch-after-long-day", "packing-bag-for-tomorrow"],
      },
    ],
  };

  // Index BOTH universal LIFE_SCENES (24) and all LOCAL_SCENES (54) into LIFE_SCENES_BY_ID (78 total)
  const LIFE_SCENES_BY_ID = {};
  for (let i = 0; i < LIFE_SCENES.length; i++) {
    LIFE_SCENES_BY_ID[LIFE_SCENES[i].id] = LIFE_SCENES[i];
  }
  const LOCAL_LANG_KEYS = Object.keys(LOCAL_SCENES);
  for (let i = 0; i < LOCAL_LANG_KEYS.length; i++) {
    const arr = LOCAL_SCENES[LOCAL_LANG_KEYS[i]];
    for (let j = 0; j < arr.length; j++) {
      LIFE_SCENES_BY_ID[arr[j].id] = arr[j];
    }
  }

  // ---------------------------------------------------------------------------
  // 5. STORY WEAVES (14 FIRST-PERSON CONVERSATIONAL LEAD-INS PER GLOSS KIND)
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
  // 6. CONVERSATIONAL BRIDGES, RECALLS, COMBOS, RESUMES & BAND 2/3 REMARKS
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
    "Oh right, see if how locals say {gloss} pops right up:",
    "Bet how locals say {gloss} is right there:",
    "Quick check. How do people say {gloss}?",
    "Give your brain a beat for how folks say {gloss}:",
    "Still remember how folks here say {gloss}?",
    "Try hearing how locals say {gloss} first:",
  ];

  const NATURAL_COMBO_BRIDGES = [
    "Wait, put those two together - if I wanted to text a friend '{cMeaning}', how'd that come out?",
    "Oh, that clicks straight together - I always say '{cMeaning}' in my head first.",
    "Picture being at {coffeeSpot} wanting to say '{cMeaning}' - see how those two lock in.",
    "Funny how those two pieces snap straight into '{cMeaning}'. Try hearing it first.",
    "Stitch those two together - if I dropped '{cMeaning}' to a friend in {city}, here's how it'd sound.",
    "Oh nice, those pair cleanly for '{cMeaning}'. I'm giving it a beat to combine them.",
    "Picture walking past {bakery} casually saying '{cMeaning}' - see if both pieces click.",
    "Try combining those two right now for '{cMeaning}' before I say it out loud.",
    "Mash those two together and I've literally got '{cMeaning}'. I hear it in my head first.",
    "Real-life moment: I want to tell somebody '{cMeaning}' on the fly. See how they link.",
    "Hold on before I jump in - try linking those exact two pieces into '{cMeaning}'.",
    "Funny how fast two small pieces turn into '{cMeaning}' - see if it rolls together first.",
    "Imagine dropping '{cMeaning}' in a voice note here - try putting the two halves together.",
    "Let those two bump into each other for '{cMeaning}' - quick beat before I say it.",
  ];

  const NATURAL_COMBO_REACTS = [
    "Yeah, that's literally it - sounds way more real out loud.",
    "Right? Two tiny pieces and suddenly I sound like I live here.",
    "Honestly, say that at {coffeeSpot} and nobody would blink.",
    "See how clean that is? Zero overthinking, just real speech.",
    "Love how naturally that rolls out once the halves click.",
    "Yep, nailed it - swear I heard that exact line outside {bakery}.",
    "Wild how much mileage I get from two small pieces locking together.",
    "That's the real thing right there, straight off a sidewalk in {city}.",
    "Feels good, right? Suddenly it's a whole real thought.",
    "Boom - drop that in a text or voice note and it's set.",
    "I can practically hear someone shrugging and saying that over coffee.",
    "So clean - nothing stiff, just how friends actually talk here.",
    "Once those two hook together, it's weirdly hard to unhear.",
    "Total real-world {city} right there.",
  ];

  const CASUAL_RESUME_ACKS = [
    "Nice, still right there! Wild how fast that sticks in a real moment.",
    "Boom, there it is - didn't even budge during the break.",
    "See? {gloss} held on fine after the break.",
    "Still locked in! Love when a word survives getting interrupted.",
    "Yep, right back like there was never a pause.",
    "Honestly impressive - {gloss} stayed right at the top.",
    "Clean as anything. Ready to keep rolling from here.",
    "Look at that, zero rust after stepping away.",
    "Once {gloss} clicks in context, it doesn't vanish on me.",
    "Nice, still had that one in my back pocket.",
    "Glad that came straight back - makes picking up the thread easy.",
    "Still fresh! Funny how memory hangs on without any stress.",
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
    "I hear '{gloss}' tossed into real sentences all the time around {city}, like this:",
    "Funny how '{gloss}' sounds smoother tucked into a full line. Check this out:",
    "Outside {bakery} earlier, two friends walked past using '{gloss}' mid-story:",
    "Listen how naturally '{gloss}' rides inside a full sentence at normal speed:",
    "Here's how a friend in {city} actually drops '{gloss}' into a {day} chat:",
    "Catch how '{gloss}' blends right into the rest of the thought here:",
    "I hear '{gloss}' pop up just like this at practically every table in {coffeeSpot}:",
    "Wait till I drop '{gloss}' inside a full sentence. Clicks way faster in context:",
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
    "I can picture someone shrugging over coffee.",
    "Total sidewalk-in-{city} vibe.",
    "Wild how fast that starts sounding completely normal.",
  ];

  // ---------------------------------------------------------------------------
  // 7. PURE ASCII, SEEDING, PERSONA, TEMPLATE & SCENE GRAPH HELPERS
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

  function resolveLangKey(lang, table) {
    const raw = String(lang || "").trim();
    if (!raw || !table) return "";
    if (Object.prototype.hasOwnProperty.call(table, raw)) return raw;
    const normalized = raw.replace(/_/g, "-").toLowerCase();
    const keys = Object.keys(table);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === normalized) return keys[i];
    }
    const prefix = normalized.split("-")[0];
    if (prefix) {
      for (let i = 0; i < keys.length; i++) {
        if (keys[i].toLowerCase().startsWith(prefix + "-")) return keys[i];
      }
    }
    return "";
  }

  function getCityProfile(lang) {
    const key = resolveLangKey(lang, CITY_PROFILES);
    if (key) return Object.assign({}, CITY_PROFILES[key]);
    return Object.assign({}, DEFAULT_CITY_PROFILE);
  }

  function clonePersona(p) {
    return {
      name: p.name,
      city: p.city,
      area: p.area,
      vibe: p.vibe,
      rituals: Array.isArray(p.rituals) ? p.rituals.slice() : [],
      ongoingArcs: Array.isArray(p.ongoingArcs) ? p.ongoingArcs.slice() : [],
    };
  }

  function getPersona(lang) {
    const key = resolveLangKey(lang, PERSONAS);
    if (key) return clonePersona(PERSONAS[key]);
    return clonePersona(DEFAULT_PERSONA);
  }

  function getLocalScenes(lang) {
    const key = resolveLangKey(lang, LOCAL_SCENES);
    if (key && Array.isArray(LOCAL_SCENES[key])) {
      return LOCAL_SCENES[key].slice();
    }
    return [];
  }

  function fillTemplate(tpl, vars) {
    if (!tpl) return "";
    const v = vars && typeof vars === "object" ? vars : {};
    const profile = v.lang ? getCityProfile(v.lang) : DEFAULT_CITY_PROFILE;
    const persona = v.lang ? getPersona(v.lang) : DEFAULT_PERSONA;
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
        personaName: persona.name,
        personaArea: persona.area,
        personaVibe: persona.vibe,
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
    const localPool = cfg.lang ? getLocalScenes(cfg.lang) : [];
    const baseSeed = hashSeed(cfg.seed);
    const langOffset = cfg.lang ? hashSeed(String(cfg.lang)) : 0;

    function selectFrom(pool) {
      return pool[(baseSeed + langOffset) % pool.length];
    }

    const localTodPool = localPool.length
      ? (normTod ? localPool.filter(function (s) { return matchesTod(s, normTod); }) : localPool.slice())
      : [];
    const univTodPool = normTod
      ? LIFE_SCENES.filter(function (s) { return matchesTod(s, normTod); })
      : LIFE_SCENES.slice();
    const safeUnivTodPool = univTodPool.length ? univTodPool : LIFE_SCENES.slice();

    // 1. Fresh LOCAL_SCENES[lang] matching tod first
    if (localTodPool.length) {
      const freshLocalTod = localTodPool.filter(function (s) { return !recentSet.has(s.id); });
      if (freshLocalTod.length) return selectFrom(freshLocalTod);
    }

    // 2. Fresh LOCAL_SCENES[lang] (any tod)
    if (localPool.length) {
      const freshLocalAny = localPool.filter(function (s) { return !recentSet.has(s.id); });
      if (freshLocalAny.length) return selectFrom(freshLocalAny);
    }

    // 3. Fresh universal LIFE_SCENES matching tod
    const freshUnivTod = safeUnivTodPool.filter(function (s) { return !recentSet.has(s.id); });
    if (freshUnivTod.length) return selectFrom(freshUnivTod);

    // 4. Fresh universal LIFE_SCENES (any tod)
    const freshUnivAny = LIFE_SCENES.filter(function (s) { return !recentSet.has(s.id); });
    if (freshUnivAny.length) return selectFrom(freshUnivAny);

    // 5. All local + universal scenes already visited: rotate cleanly avoiding last 3
    if (localTodPool.length) {
      const tailLocalTod = localTodPool.filter(function (s) { return !tailRecentSet.has(s.id); });
      if (tailLocalTod.length) return selectFrom(tailLocalTod);
    }
    if (localPool.length) {
      const tailLocalAny = localPool.filter(function (s) { return !tailRecentSet.has(s.id); });
      if (tailLocalAny.length) return selectFrom(tailLocalAny);
    }
    const tailUnivTod = safeUnivTodPool.filter(function (s) { return !tailRecentSet.has(s.id); });
    if (tailUnivTod.length) return selectFrom(tailUnivTod);

    const tailUnivAny = LIFE_SCENES.filter(function (s) { return !tailRecentSet.has(s.id); });
    if (tailUnivAny.length) return selectFrom(tailUnivAny);

    return selectFrom(localTodPool.length ? localTodPool : safeUnivTodPool);
  }

  function pickOpenHandoff(scene, seed, recentScenes) {
    const resolved = typeof scene === "string" ? getSceneById(scene) : scene;
    const validScene = resolved && Array.isArray(resolved.openHandoffs) && resolved.openHandoffs.length
      ? resolved
      : LIFE_SCENES[0];

    const handoffs = validScene.openHandoffs.filter(function (h) {
      return Boolean(
        h &&
        h.next &&
        h.next !== validScene.id &&
        LIFE_SCENES_BY_ID[h.next] &&
        h.line
      );
    });

    const fallbackScene = validScene.id === LIFE_SCENES[0].id ? LIFE_SCENES[1] : LIFE_SCENES[0];
    const list = handoffs.length
      ? handoffs
      : fallbackScene.openHandoffs.filter(function (h) {
          return Boolean(
            h &&
            h.next &&
            h.next !== validScene.id &&
            LIFE_SCENES_BY_ID[h.next] &&
            h.line
          );
        });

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
    PERSONAS,
    LOCAL_SCENES,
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
    getPersona,
    getLocalScenes,
    getSceneById,
    fillTemplate,
    pickScene,
    pickOpenHandoff,
  };

  if (root && typeof root === "object") root.LS_NARRATOR_WORLD = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
