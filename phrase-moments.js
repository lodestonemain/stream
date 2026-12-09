// Language Stream v35 - Zero-Mad-Lib Human Phrase Moments (483 concepts across all 18 languages)
// Zero-dependency browser + Node VM module exporting window.LS_PHRASE_MOMENTS
(function (root) {
  "use strict";

  const VERSION = "v35";

  function normGlossKey(m) {
    const s = String(m || "").replace(/[^\x20-\x7E]/g, "").trim();
    return s.split(/[\/;\|]/)[0].replace(/[.!?]+$/, "").trim().toLowerCase();
  }

  const MOMENTS = {
  "a bit chilly": {
    "intro": [
      "Once the sun dips, the air turns a bit chilly and locals say:",
      "Glad I brought a jacket tonight in {city} - it's a bit chilly, or as folks say:"
    ],
    "recall": "How do locals say it's getting a bit chilly out?"
  },
  "a bit far": {
    "intro": [
      "Checking the map, walking there feels a bit far, so I tell my friend it's:",
      "Twenty minutes on foot is a bit far right now - locals describe that as:"
    ],
    "recall": "Wait, what do locals say when a spot is a bit far to walk?"
  },
  "a bit tired": {
    "intro": [
      "After walking all afternoon, I'm feeling a bit tired - around here I'd say:",
      "Good kind of worn out tonight in {city}, just a bit tired, so I say:"
    ],
    "recall": "Admitting to a friend I'm a bit tired like a local, the line goes:"
  },
  "a boat": {
    "intro": [
      "Standing by the harbor watching a boat glide past - everyone here calls it:",
      "Look out across the bay where a boat is leaving the pier - that word is:"
    ],
    "recall": "Pop quiz: what do locals call a boat out on the water?"
  },
  "a calm walk": {
    "intro": [
      "Nothing clears my head faster than a calm walk after dinner - here that's:",
      "Zero agenda tonight, just taking a calm walk through {city} - people call it:"
    ],
    "recall": "Remind me what locals call taking a calm walk:"
  },
  "a cinnamon bun": {
    "intro": [
      "Smelling fresh pastry at {coffeeSpot}, I always order a cinnamon bun with:",
      "Sweet tooth hit by the bakery case - to ask for a cinnamon bun, I say:"
    ],
    "recall": "At the bakery counter, how do people around here ask for a cinnamon bun?"
  },
  "a coffee": {
    "intro": [
      "Honestly my brain won't boot up until I order a coffee - at the bar ask for:",
      "Ducking into {coffeeSpot} right now to grab a coffee - locals ask for:"
    ],
    "recall": "Quick check - what's the everyday way to order a coffee here?"
  },
  "a coffee break": {
    "intro": [
      "Three o'clock rolls around and everyone takes a coffee break - locals call it:",
      "Closing my laptop for fifteen minutes - a coffee break at {coffeeSpot} is:"
    ],
    "recall": "What's the local word for pausing to take a coffee break?"
  },
  "a cup of hot water": {
    "intro": [
      "Skipping caffeine tonight and just wanting a cup of hot water, I ask for:",
      "Scratchy throat today, so at dinner I order a cup of hot water like this:"
    ],
    "recall": "Quick memory check - how would someone here order a cup of hot water?"
  },
  "a friend": {
    "intro": [
      "Nothing beats catching up over lunch with a friend - around here that word is:",
      "Meeting up with a friend near the square in {city} later - locals call them:"
    ],
    "recall": "Meeting a friend later - what's the word?"
  },
  "a glass of water": {
    "intro": [
      "Right after sitting down, I always want a glass of water - I ask for:",
      "Thirsty after that walk, so at {coffeeSpot} I ask for a glass of water with:"
    ],
    "recall": "Try asking the server for a glass of water:"
  },
  "a hot tea": {
    "intro": [
      "Afternoon slump hits and I want to warm my hands on a hot tea - I ask for:",
      "Skipping espresso at {coffeeSpot} today and ordering a hot tea - I ask for:"
    ],
    "recall": "Wanting a hot tea instead of coffee, what do locals ask for?"
  },
  "a huge thank you": {
    "intro": [
      "When someone really comes through for me, I give them a huge thank you with:",
      "A plain thanks isn't enough today - for a huge thank you, friends here say:"
    ],
    "recall": "Huge gratitude time - the big, warm local thanks goes:"
  },
  "a little bit": {
    "intro": [
      "Wanting to slow the evening down just a little bit - 'a little bit' here is:",
      "Only need a little bit of quiet before dinner - around here that's simply:"
    ],
    "recall": "How's the everyday phrase for 'a little bit' go again?"
  },
  "a little trip": {
    "intro": [
      "Dreaming of taking a little trip out to the coast next weekend - folks call it:",
      "Packing an overnight bag for a little trip by train - here that's simply:"
    ],
    "recall": "Planning a little trip to the sea - what do locals call it?"
  },
  "a little while": {
    "intro": [
      "Inviting a buddy to swing by for a little while - that stretch of time is:",
      "Sitting in the sun outside {coffeeSpot} for a little while - people call it:"
    ],
    "recall": "Inviting someone over for a little while - what's the phrase?"
  },
  "a quick break": {
    "intro": [
      "Staring at my screen all morning makes me crave a quick break - locals say:",
      "Stepping away from my desk for five minutes for a quick break - here that's:"
    ],
    "recall": "Hold on, how do locals say they need a quick break?"
  },
  "a quick breather": {
    "intro": [
      "Ducking outside for fresh air, I say I need a quick breather - here that's:",
      "Five minutes away from the noise for a quick breather - people here call it:"
    ],
    "recall": "Real quick, what's the local phrase for a quick breather?"
  },
  "a short break": {
    "intro": [
      "My eyes need rest from the laptop, so I'm taking a short break - people say:",
      "Stretching my shoulders during a short break at {coffeeSpot}, I call it:"
    ],
    "recall": "Give me the natural phrase for taking a short break:"
  },
  "a tiny bit": {
    "intro": [
      "Just need a tiny bit more time to tie my shoes - around here I'd say:",
      "Asking for a tiny bit more patience before we head out - 'a tiny bit' is:"
    ],
    "recall": "Needing just a tiny bit more time - what's the natural way to say 'a tiny bit'?"
  },
  "accepting a good point": {
    "intro": [
      "Friend makes a sharp point and I concede with 'fair enough' - folks reply:",
      "Can't argue with that logic - accepting a good point with 'fair enough' is:"
    ],
    "recall": "What slips out when a friend makes a fair point?"
  },
  "actually, honestly": {
    "intro": [
      "Surprised by how cozy a spot turned out, I drop in 'actually, honestly':",
      "Admitting I actually, honestly loved that tiny cafe in {city}, I add:"
    ],
    "recall": "How do folks casually drop 'actually, honestly' into a line?"
  },
  "adding a side note": {
    "intro": [
      "Remembering a great taco spot mid-story, I add a side note like 'by the way':",
      "Before I forget, to toss in a quick side note like 'by the way', I say:"
    ],
    "recall": "Tossing in a side note mid-story - what phrase opens it?"
  },
  "admiring great weather": {
    "intro": [
      "Blue skies and zero hurry outside - admiring great weather with 'what a day':",
      "Walking through {city} under sunshine like this, admiring the great day goes:"
    ],
    "recall": "Picture gorgeous blue skies - how do locals exclaim 'what a day'?"
  },
  "agreeing to a plan": {
    "intro": [
      "Seven o'clock dinner sounds easy - agreeing to the plan, I reply 'that works':",
      "When a friend floats a time and I agree to the plan with 'that works', I text:"
    ],
    "recall": "Suppose seven works for dinner - agree with 'that works':"
  },
  "all good": {
    "intro": [
      "Buddy texts saying they're five minutes late, so I reply 'all good' with:",
      "Relaxed afternoon, zero stress - letting someone know it's all good goes:"
    ],
    "recall": "Say a friend runs five minutes late - reply 'all good':"
  },
  "all good no rush": {
    "intro": [
      "Still lacing my shoes anyway, so I text my friend that it's all good, zero hurry, with:",
      "Telling a friend it's all good and there's zero hurry, locals reassure with:"
    ],
    "recall": "How do people around here tell a friend it's all good and zero rush?"
  },
  "all of a sudden": {
    "intro": [
      "Clear sky one second, pouring rain the next - 'all of a sudden' around here is:",
      "Telling a story where everything shifted all of a sudden, locals open with:"
    ],
    "recall": "Got that phrase for 'all of a sudden' ready?"
  },
  "all ready": {
    "intro": [
      "Keys in hand and shoes laced, I call out that I'm all ready to go with:",
      "Bags are by the door and we're all ready to head out - everyone here says:"
    ],
    "recall": "Ready to roll out the door - the local call for 'all ready' is:"
  },
  "all set": {
    "intro": [
      "Tab is paid and bags are packed, so we're all set to leave - people say:",
      "Shutting my laptop at {coffeeSpot} because I'm all set for today, I say:"
    ],
    "recall": "Tab paid and packed up - what's the everyday way to say 'all set'?"
  },
  "almost done": {
    "intro": [
      "Typing the last line of an email before lunch, I call out 'almost done':",
      "Two minutes left on this task at {coffeeSpot} - to say 'almost done', I say:"
    ],
    "recall": "One email left before lunch - try saying 'almost done':"
  },
  "alright, talk soon": {
    "intro": [
      "Heading off to my next errand, I wrap up warmly with 'alright, talk soon':",
      "Ending a sidewalk catch-up in {city} with 'alright, talk soon', folks say:"
    ],
    "recall": "Wrapping up a sidewalk chat - say 'alright, talk soon':"
  },
  "another coffee": {
    "intro": [
      "Afternoon energy just dipped, so I order another coffee at the bar with:",
      "One cup wasn't enough at {coffeeSpot} - to order another coffee, I ask:"
    ],
    "recall": "Round two at the cafe - how would someone here ask for another coffee?"
  },
  "another cup": {
    "intro": [
      "Settling in for one more hour of work, I ask for another cup like this:",
      "Empty mug already at {coffeeSpot}, so I smile and ask for another cup:"
    ],
    "recall": "Mug is empty - ask the server for another cup:"
  },
  "another espresso": {
    "intro": [
      "Needing a fast jolt to finish the morning, I order another espresso with:",
      "Back at the counter in {coffeeSpot} asking for another espresso, I say:"
    ],
    "recall": "Want one more shot of caffeine - ask for another espresso:"
  },
  "another same one please": {
    "intro": [
      "That drink hit the spot, so I point and ask for another just like it, please:",
      "Loved round one, so ordering an identical second drink politely sounds like:"
    ],
    "recall": "Loved that first drink - the polite way to ask for another just like it is:"
  },
  "another tea": {
    "intro": [
      "Stretching out the last hour of work, I order another tea like this:",
      "Teapot ran dry already, so I catch the server's eye and ask for another tea:"
    ],
    "recall": "Teapot is empty - what's the natural way to ask for another tea?"
  },
  "another warm cup": {
    "intro": [
      "Before diving into the next hour of work, asking for a warm refill goes:",
      "Heading back to the counter for another warm cup, folks simply ask for:"
    ],
    "recall": "Needing another warm cup - how do folks ask for a refill?"
  },
  "anyway, might as well": {
    "intro": [
      "It's only two blocks over, so I shrug 'anyway, might as well' like this:",
      "Deciding to stroll over since we're nearby anyway, locals open the thought with:"
    ],
    "recall": "Shrugging 'anyway, might as well' - what phrase leads it?"
  },
  "are you free": {
    "intro": [
      "Texting a buddy about Saturday afternoon, I check if they're free with:",
      "Wanting to see if a friend is free to hang out this weekend, people ask:"
    ],
    "recall": "Checking weekend plans - locals ask a friend if they're free with:"
  },
  "are you free now": {
    "intro": [
      "Calling a friend for a two-minute catch-up, I start by checking if they're free now:",
      "Before launching into a story on the phone, checking if a friend is free right now is:"
    ],
    "recall": "Quick memory check - a local asks a friend if they're free right now with:"
  },
  "are you serious": {
    "intro": [
      "Hearing wild news from a friend, I laugh and blurt out the local 'seriously?':",
      "Wait, that actually happened? To react with total disbelief, folks say:"
    ],
    "recall": "Wild news drops - how do locals react with total disbelief?"
  },
  "around here": {
    "intro": [
      "Talking about hidden cafes tucked into the streets around here, locals say:",
      "Pointing down the quiet side blocks around here in {city}, people say:"
    ],
    "recall": "Before we move on, how do people around here say 'around here'?"
  },
  "asking for brief time": {
    "intro": [
      "Catching a friend to sort out dinner plans, I ask 'got a quick minute?' with:",
      "Before diving into a quick question, asking for a brief moment sounds like:"
    ],
    "recall": "Need two minutes with a friend - ask for a quick minute:"
  },
  "asking for the bill": {
    "intro": [
      "Dessert is finished, so I catch our waiter's eye to ask for the bill politely:",
      "Ready to settle up after dinner in {city}, asking politely for the bill goes:"
    ],
    "recall": "Done eating - a local asks politely for the bill with:"
  },
  "asking how someone is": {
    "intro": [
      "Running into a neighbor on the sidewalk, I greet them with 'how's it going?':",
      "Kicking off a warm hello in {city} by asking how someone is doing, folks say:"
    ],
    "recall": "Bumping into a friend - what's the everyday way to ask how they're doing?"
  },
  "asking location simply": {
    "intro": [
      "Turned around looking for the park entrance, I open with a simple 'where is':",
      "Whenever I need directions in {city}, the simplest way to ask 'where is' goes:"
    ],
    "recall": "How would someone here ask a passerby 'where is' something?"
  },
  "at a calm pace": {
    "intro": [
      "Working by the window with zero pressure, going at a calm pace is called:",
      "Taking my morning at {coffeeSpot} at a calm, unhurried pace, locals say:"
    ],
    "recall": "Working without rushing - how do locals say 'at a calm pace'?"
  },
  "at home": {
    "intro": [
      "Rain tapping the window makes staying at home sound unbeatable - here that's:",
      "After a loud day out, nothing beats finally being at home - folks say:"
    ],
    "recall": "Think back - how do locals say 'at home'?"
  },
  "at night": {
    "intro": [
      "Once traffic fades, the whole street gets quiet at night - around here that's:",
      "Spinning my favorite playlist at night is my favorite ritual - people call it:"
    ],
    "recall": "Once the street gets quiet after dark, what's the natural way to say 'at night'?"
  },
  "awesome, sounds great": {
    "intro": [
      "Friend suggests the park before sunset, and I light up with 'awesome, sounds great':",
      "Loving an idea immediately, locals fire back 'awesome, sounds great' with:"
    ],
    "recall": "Loving a friend's idea - the local reply for 'awesome, sounds great' is:"
  },
  "before you know it": {
    "intro": [
      "Sipping tea and talking for hours, the afternoon flies by in a blink - locals say:",
      "Time slips away at {coffeeSpot} until it's dark - around here that feeling is:"
    ],
    "recall": "Quick memory check - what's the local phrase for time flying by in a blink?"
  },
  "being in the mood": {
    "intro": [
      "Watching boats bob by the pier, saying 'I feel like' when in the mood goes:",
      "Starting a line with 'I feel like...' when someone's in the mood, locals say:"
    ],
    "recall": "Craving a harbor stroll - how do folks open with 'I feel like'?"
  },
  "bring me one of these": {
    "intro": [
      "Spotting something tasty at a street stall, I point and say 'bring me one of these':",
      "Skip the dish name - pointing at the menu to say 'bring me one of these' is:"
    ],
    "recall": "How would a local point at a menu and say 'bring me one of these'?"
  },
  "by the way": {
    "intro": [
      "Mid-conversation, I remember a new bakery and pivot with 'by the way':",
      "Heading out for groceries and adding 'by the way, want anything?', I say:"
    ],
    "recall": "Let's see if 'by the way' stuck - how does it go?"
  },
  "bye for now": {
    "intro": [
      "Parting ways at the corner without getting formal, I wave and say 'bye for now':",
      "A quick, breezy 'bye for now' as I head down the block in {city} goes:"
    ],
    "recall": "Imagine waving goodbye at the corner - say 'bye for now':"
  },
  "calm and easy": {
    "intro": [
      "Zero errands left today, so we're taking the afternoon calm and easy - that's:",
      "Keeping the rest of the day calm and easy without stress, folks here say:"
    ],
    "recall": "Slow stress-free afternoon - how do people around here say 'calm and easy'?"
  },
  "calm and quiet": {
    "intro": [
      "Golden light over the harbor and barely a sound - to say it's calm and quiet:",
      "Standing by the docks when everything feels calm, quiet, and peaceful, say:"
    ],
    "recall": "Still harbor at sunset - describe it as calm and quiet:"
  },
  "calm and steady": {
    "intro": [
      "Everything turns out cleaner when people work calm and steady - around here that's:",
      "Skipping frantic energy and finishing things calm and steady, locals say:"
    ],
    "recall": "Working smoothly without panic - say 'calm and steady':"
  },
  "calm sustainable rhythm": {
    "intro": [
      "Sprinting burns me out fast, so I stick to a calm, steady pace - folks call it:",
      "Getting more done with a calm, sustainable rhythm at work, locals call that:"
    ],
    "recall": "No frantic rushing - what's the phrase for a steady pace?"
  },
  "casual easy agreement": {
    "intro": [
      "When a friend pitches a plan and I'm totally down, I give an easy 'sounds good':",
      "Keep it effortless - for a breezy, easy agreement like 'sounds good', say:"
    ],
    "recall": "Give me the breezy local way to say 'sounds good':"
  },
  "casual quick apology": {
    "intro": [
      "Realizing I totally missed a friend's text, I toss out a quick 'my bad' with:",
      "For a light, casual apology over a tiny slip-up, friends around here say:"
    ],
    "recall": "Missed a friend's text - the quick local 'my bad' is:"
  },
  "checking safe arrival": {
    "intro": [
      "Walking a friend to the train late, I always remind them 'text me when home':",
      "Checking someone gets back safe across {city}, locals send them off with:"
    ],
    "recall": "Try telling a friend 'text me when home' after a late night:"
  },
  "chilly out": {
    "intro": [
      "Stepping outside at dusk and zipping my coat up, I note it's chilly out with:",
      "Morning air in {city} has a real bite today - to say it's chilly out, say:"
    ],
    "recall": "Picture zipping up a coat - what's the everyday way to say it's chilly out?"
  },
  "choosing an item": {
    "intro": [
      "Those muffins look fresh out of the oven, so I point and say 'I'll take one':",
      "Spotting a pastry I want at {coffeeSpot}, saying 'I'll take one' goes:"
    ],
    "recall": "Spotting a fresh muffin, how would someone here order 'I'll take one'?"
  },
  "city underground train": {
    "intro": [
      "Traffic is gridlocked uptown, so I take the city underground train - folks say:",
      "Ducking down the stairs to catch the subway across {city}, people call it:"
    ],
    "recall": "Hold on, what do locals call the city underground train?"
  },
  "close by": {
    "intro": [
      "Good news - the bakery is only two blocks away, super close by, so folks say:",
      "Skipping the bus in {city} when a spot is close by - around here people call it:"
    ],
    "recall": "Only two blocks away - how do locals say 'close by'?"
  },
  "cold water": {
    "intro": [
      "After an hour walking in the heat, a sip of cold water hits the spot - that's:",
      "Warm from strolling along the waterfront, all I crave is cold water - say:"
    ],
    "recall": "Overheated after a walk - what's the natural way to ask for cold water?"
  },
  "coming home": {
    "intro": [
      "However hectic work gets, the moment I'm coming home I sigh - here that's:",
      "Unlocking my front door and finally coming home for the night - people say:"
    ],
    "recall": "Unlocking the front door at night - what's 'coming home'?"
  },
  "completely unhurried pace": {
    "intro": [
      "Dishes can wait until morning because tonight there's no hurry - folks say:",
      "Slowing the whole room down to a completely unhurried 'no hurry', people say:"
    ],
    "recall": "Dishes can wait tonight - what's the phrase for 'no hurry'?"
  },
  "cooking food": {
    "intro": [
      "Turning on the radio and slowly cooking food really helps me unwind - that's:",
      "Skipping takeout tonight and staying in for cooking food - around here it's:"
    ],
    "recall": "Radio on in the kitchen - how do locals say 'cooking food'?"
  },
  "cool and fresh": {
    "intro": [
      "Standing under the trees, the air feels wonderfully cool and fresh - folks say:",
      "Stepping into the shade in {city} where the air turns cool and fresh, say:"
    ],
    "recall": "What do locals say when the breeze under shade feels cool and fresh?"
  },
  "cool breeze": {
    "intro": [
      "Up on the roof, a cool breeze is rolling through so nicely - locals call it:",
      "Walking feels effortless with a cool breeze in {city} - around here that's:"
    ],
    "recall": "Air rolling across the rooftop - what do locals call a cool breeze?"
  },
  "cool crisp air": {
    "intro": [
      "Glad I grabbed a sweater because the shade has cool crisp air - people say:",
      "Stepping out of the sun into cool, crisp, slightly chilly air, I call it:"
    ],
    "recall": "Stepping into the shade, what's the phrase for cool crisp air?"
  },
  "cool sea water": {
    "intro": [
      "Dipping my toes in at the beach, the cool sea water feels unreal - folks call it:",
      "Clear and refreshing along the shore today - talking about the sea water, say:"
    ],
    "recall": "Dipping a toe in at the shore - what do locals call the sea water?"
  },
  "corner table": {
    "intro": [
      "Scored the best window light at {coffeeSpot} - my favorite corner table is:",
      "Whenever I work from a cafe, I hunt for a quiet corner table - people call it:"
    ],
    "recall": "Best seat by the cafe window - what do locals call a corner table?"
  },
  "could i get one": {
    "intro": [
      "Eyeing a warm pretzel on the counter, I politely ask 'could I get one?':",
      "Pointing to a fresh snack at a stand in {city}, 'could I get one?' goes:"
    ],
    "recall": "At a street stall, how do folks ask 'could I get one'?"
  },
  "could i have": {
    "intro": [
      "My favorite polite opener at {coffeeSpot} for ordering 'could I have...' is:",
      "Ordering a latte or a fresh roll politely, I kick off with 'could I have':"
    ],
    "recall": "Walking up to a counter, locals start an order with 'could I have' like this:"
  },
  "could i have one": {
    "intro": [
      "Adding a fresh sandwich to my order at the counter, I ask 'could I have one':",
      "Asking a baker politely for a single roll with 'could I have one', locals say:"
    ],
    "recall": "Ordering a single bread roll - ask 'could I have one':"
  },
  "could you bring another": {
    "intro": [
      "That drink vanished fast, so I ask the server to bring another one:",
      "Ready for round two at dinner in {city}, asking the server for another one is:"
    ],
    "recall": "Glass is empty - how does a local ask the server to bring another?"
  },
  "count me in": {
    "intro": [
      "Great idea for tonight - jumping right on board with 'count me in', folks say:",
      "Zero hesitation on a friend's plan - jumping in with 'count me in' goes:"
    ],
    "recall": "Hit me with the local way to say 'count me in':"
  },
  "cozy and relaxed": {
    "intro": [
      "Rain tapping outside while we're tucked indoors cozy and relaxed - that's:",
      "Feet up on the sofa with zero worries, locals describe cozy and relaxed as:"
    ],
    "recall": "Indoors while it rains - how do locals say 'cozy and relaxed'?"
  },
  "cozy and warm": {
    "intro": [
      "Lamp glowing inside while a storm blows outside - to say it's cozy and warm:",
      "Wrapped in a blanket indoors, feeling cozy and warm - around here folks say:"
    ],
    "recall": "Rainy night under a warm lamp - call it 'cozy and warm':"
  },
  "cozy home time": {
    "intro": [
      "Zero plans on the calendar tonight - pure cozy home time around here is called:",
      "Honestly my favorite luxury is a slow night of cozy home time - locals call it:"
    ],
    "recall": "Unplanned night indoors - what do locals call cozy home time?"
  },
  "cozy living room seat": {
    "intro": [
      "Grabbing a blanket to sink into the couch for a quiet show - locals call it:",
      "Best spot in the living room after dinner is that cozy couch - here that's:"
    ],
    "recall": "Sinking in for a quiet movie - what do locals call the couch?"
  },
  "daily job hours": {
    "intro": [
      "For once my workday actually wrapped on schedule - talking about job hours, say:",
      "Shutting down my laptop after my daily job hours end, folks call that stretch:"
    ],
    "recall": "Wrapping up right on time - how do people around here refer to the workday?"
  },
  "daily work": {
    "intro": [
      "Everything clicked at the office today - heading into daily work is simply:",
      "Talking about daily work going smoothly today, people around here say:"
    ],
    "recall": "What's the everyday local phrase for daily work?"
  },
  "deal, count me in": {
    "intro": [
      "Locking in Saturday plans on the spot, I seal it with 'deal, count me in':",
      "Picking my friend up Saturday - sealing plans with 'deal, count me in', say:"
    ],
    "recall": "Sealing Saturday plans - try saying 'deal, count me in':"
  },
  "deal, for sure": {
    "intro": [
      "Six o'clock Saturday? Locking it in tight with 'deal, for sure', locals say:",
      "Confirming a meetup with zero doubt, 'deal, for sure' around here sounds like:"
    ],
    "recall": "Lock in six o'clock firmly with 'deal, for sure':"
  },
  "deal, sounds good": {
    "intro": [
      "Awesome, I'll book the table then - sealing it with 'deal, sounds good' is:",
      "Agreeing on dinner plans with a crisp 'deal, sounds good', people say:"
    ],
    "recall": "Booking the dinner table - seal it with 'deal, sounds good':"
  },
  "deep sincere gratitude": {
    "intro": [
      "When a friend truly helps me out, saying 'I really appreciate it' sounds like:",
      "For deep, sincere gratitude beyond a quick thanks, locals look someone in the eye and say:"
    ],
    "recall": "Beyond a quick thanks, what's the everyday way to express deep sincere gratitude?"
  },
  "dim sum food": {
    "intro": [
      "Sunday morning tea with family and steamer baskets of dim sum food - that's:",
      "Craving hot dumplings and small plates of dim sum food - everyone calls it:"
    ],
    "recall": "Sunday tea and dumplings - what do locals call dim sum food?"
  },
  "do not even worry": {
    "intro": [
      "Friend apologizes for running behind, and I wave it off with 'don't even worry':",
      "Still sipping my tea anyway, so I brush off their apology with 'don't even worry':"
    ],
    "recall": "Waving off an apology - reply 'do not even worry':"
  },
  "do not mention it": {
    "intro": [
      "Five minutes is nothing - brushing off someone's thanks with 'don't mention it', people say:",
      "Happy to help out anytime, so when they thank me I reply 'do not mention it':"
    ],
    "recall": "Think back - what's the phrase for 'do not mention it'?"
  },
  "do not worry about it": {
    "intro": [
      "I literally just walked in too, so I tell them 'don't worry about it' with:",
      "Putting a stressed friend at ease right away, 'do not worry about it' goes:"
    ],
    "recall": "Put a late friend at ease - say 'do not worry about it':"
  },
  "do you feel like it": {
    "intro": [
      "Sun just dipped and the air cooled - asking a friend if they're up for it, folks say:",
      "Floating a sunset walk in {city}, I check if my friend is up for it with:"
    ],
    "recall": "Pitching a sunset walk - how would someone here ask if a friend is up for it?"
  },
  "done for the day": {
    "intro": [
      "Laptop lid snaps shut and the evening is ours - being done for the day is:",
      "That glorious moment when work ends and I'm done for the day - folks call it:"
    ],
    "recall": "Laptop shuts for the night - how do locals say 'done for the day'?"
  },
  "early next day": {
    "intro": [
      "If tonight gets too packed, I suggest tomorrow morning instead - here that's:",
      "Moving our coffee at {coffeeSpot} to tomorrow morning instead, people call it:"
    ],
    "recall": "Tonight is packed - what's the natural way to suggest tomorrow morning instead?"
  },
  "easy warm agreement": {
    "intro": [
      "Five thirty? Easy warm agreement - I text back 'works for me' like this:",
      "Giving a friendly green light to weekend plans with 'works for me', folks say:"
    ],
    "recall": "Five thirty sounds easy - text back 'works for me':"
  },
  "ending a chat warmly": {
    "intro": [
      "Got to duck into a meeting, so I end the chat warmly with a quick 'talk later':",
      "Wrapping up a phone call on a warm note, the local 'talk soon' sign-off is:"
    ],
    "recall": "Ducking into a meeting - the warm local 'talk later' sign-off is:"
  },
  "enjoy your meal": {
    "intro": [
      "Steaming plates just landed on the table, so I smile and wish everyone a good meal:",
      "Before digging into lunch in {city}, everyone wishes each other a good meal with:"
    ],
    "recall": "Wishing the table a good meal like a local sounds like:"
  },
  "everything is fine": {
    "intro": [
      "Five minutes behind schedule? Don't sweat it, everything is fine - people say:",
      "Reassuring a friend that everything is fine and all good, I smile and say:"
    ],
    "recall": "Reassure a late friend by saying 'everything is fine':"
  },
  "everything is good": {
    "intro": [
      "Smooth sailing over here - letting someone know everything is good, say:",
      "Checking in with a quick thumbs-up that everything is good, around here say:"
    ],
    "recall": "Give a quick thumbs-up and say 'everything is good':"
  },
  "exactly like that": {
    "intro": [
      "My friend took the words right out of my mouth - 'exactly like that' around here is:",
      "Nailed it! Agreeing with 'exactly like that' over drinks at {coffeeSpot}, say:"
    ],
    "recall": "Someone nailed my exact thought - locals say 'exactly like that' with:"
  },
  "exactly right": {
    "intro": [
      "Yes, that's the exact cafe I meant - agreeing with 'exactly right', locals say:",
      "Spot on! Confirming someone got it exactly right, friends here jump in with:"
    ],
    "recall": "They guessed the exact spot - confirm with 'exactly right':"
  },
  "excuse me": {
    "intro": [
      "Flagging down a waiter for another water, I politely open with 'excuse me':",
      "Catching a server's eye in a busy dining room, a polite 'excuse me' goes:"
    ],
    "recall": "Calling out 'excuse me' to a server like a local sounds like:"
  },
  "excuse me a second": {
    "intro": [
      "Stopping someone briefly to check which way the station is, I say 'excuse me a second':",
      "Borrowing a stranger's ear for a quick second, locals open politely with:"
    ],
    "recall": "Catch a passerby's ear briefly with 'excuse me a second':"
  },
  "excuse me please": {
    "intro": [
      "Asking politely where the metro is, I lead with 'excuse me please' like this:",
      "Squeezing past politely on a busy sidewalk in {city}, 'excuse me please' is:"
    ],
    "recall": "What's the polite street opener for 'excuse me please'?"
  },
  "excuse me there": {
    "intro": [
      "Asking a friendly local where the plaza is, I toss out a warm 'excuse me there':",
      "Getting a passerby's attention casually on the corner, 'excuse me there' goes:"
    ],
    "recall": "Friendly street opener - call out 'excuse me there':"
  },
  "excuse me, sorry": {
    "intro": [
      "Slipping past someone in a tight aisle or arriving late, I say 'excuse me, sorry':",
      "Traffic made me two minutes late to {coffeeSpot}, so I walk in saying 'excuse me, sorry':"
    ],
    "recall": "Squeezing past in a tight aisle - say 'excuse me, sorry':"
  },
  "fairly long walk": {
    "intro": [
      "In this rain it's a fairly long walk, so let's hop on the bus - folks call it:",
      "Looking across {city} and deciding it's a fairly long walk on foot, I say:"
    ],
    "recall": "Rainy streets ahead - how do folks say it's a fairly long walk?"
  },
  "far away": {
    "intro": [
      "Looks far away on the map even if it's only ten minutes on foot - folks say:",
      "Checking a pin across {city} and wondering if it's far away, the word is:"
    ],
    "recall": "Checking a map pin - what's the local word for 'far away'?"
  },
  "feel like doing": {
    "intro": [
      "Today I just feel like sitting by the water in the breeze - locals express it with:",
      "Saying I really feel like doing something low-key right now, here that's:"
    ],
    "recall": "In the mood to sit by the shore - say 'feel like doing':"
  },
  "feeling gently tired": {
    "intro": [
      "Long happy day on my feet left me feeling gently tired, a bit wiped - folks say:",
      "Not drained, just feeling gently tired after wandering {city} - people say:"
    ],
    "recall": "Happy tired after walking all day - locals say 'a bit wiped' with:"
  },
  "feeling hungry": {
    "intro": [
      "Noon is rolling around and my stomach just growled - feeling hungry, I say:",
      "Smelling garlic from every kitchen in {city} has me feeling hungry - that's:"
    ],
    "recall": "Quick memory check - the phrase for 'feeling hungry' is:"
  },
  "feeling tired": {
    "intro": [
      "Heavy legs after a full day out, definitely feeling tired - around here say:",
      "Ready for a hot shower because I'm feeling tired tonight - locals just say:"
    ],
    "recall": "Quick memory check - what's the everyday word for 'feeling tired'?"
  },
  "feels great": {
    "intro": [
      "Taking a deep breath of crisp morning air, I grin and say it feels great:",
      "Dry, breezy weather walking around {city} today literally feels great - say:"
    ],
    "recall": "Deep breath of fresh morning air - exclaim 'feels great':"
  },
  "final meal bill": {
    "intro": [
      "Last sip of coffee is gone, so I ask our waiter for the final meal bill - that's:",
      "When dinner wraps in {city} and we're ready to grab the check, locals call it:"
    ],
    "recall": "Ready to pay after dinner - what do locals call the check?"
  },
  "find steady focus": {
    "intro": [
      "Headphones on at {coffeeSpot}, it takes five minutes to get in the zone - folks say:",
      "Tuning out the room to find steady focus on my project, here people call it:"
    ],
    "recall": "Headphones on at the cafe - how do locals say 'get in the zone'?"
  },
  "finish current task": {
    "intro": [
      "Once I wrap this up, the laptop closes for lunch - finishing a task is simply:",
      "One last edit to finish my current task before eating - locals phrase it as:"
    ],
    "recall": "One last edit before lunch - how do people around here say 'wrap this up'?"
  },
  "finishing up": {
    "intro": [
      "Tidying up my last few notes before lunch, to say I'm finishing up I use:",
      "Putting the final polish on today's work, telling a friend 'finishing up' is:"
    ],
    "recall": "What do locals say when they're just finishing up?"
  },
  "for a little while": {
    "intro": [
      "Stopped by my neighbor's porch to stay for a little while, and around here I'd say:",
      "Ducked into {coffeeSpot} so we could sit for a little while - locals phrase that as:"
    ],
    "recall": "What's the everyday way to say they're sticking around for a little while?"
  },
  "for a moment": {
    "intro": [
      "Stepped onto my balcony for a moment to clear my head. The local phrase is:",
      "Asked the barista to hold on for a moment while I dug for coins, using:"
    ],
    "recall": "What's the crisp local phrase for just for a moment?"
  },
  "for a short while": {
    "intro": [
      "Only stayed at the night market in {city} for a short while - around here that's:",
      "Bumped into my cousin by the train and talked for a short while, or as they say:"
    ],
    "recall": "Remind me how people around here say for a short while?"
  },
  "for sure, count me in": {
    "intro": [
      "My friend pitched late noodles and I yelled for sure, count me in, which here is:",
      "Got invited to drinks in {city} tonight, so to answer for sure, count me in, use:"
    ],
    "recall": "If a friend pitches fun plans, how's for sure, count me in?"
  },
  "fresh bread": {
    "intro": [
      "Smelled warm fresh bread drifting down my block in {city} - ask the baker for:",
      "Picked up fresh bread on my morning stroll, and the local word for it is:"
    ],
    "recall": "Remember what they call fresh bread at the corner bakery?"
  },
  "fresh flatbread": {
    "intro": [
      "Watched the cook pull steaming fresh flatbread off the griddle. They call it:",
      "Nothing beats tearing into hot fresh flatbread by the market - I always ask for:"
    ],
    "recall": "Standing at a hot street stall - how would someone here ask for fresh flatbread?"
  },
  "fresh water": {
    "intro": [
      "After an hour in salty sea air, all I craved was cold fresh water, known here as:",
      "Packed extra bottles of fresh water before our ferry ride - locals just call it:"
    ],
    "recall": "Wait, what's the local term for cold fresh water?"
  },
  "friendly casual hello": {
    "intro": [
      "Passed my upstairs neighbor and tossed out a friendly casual hello, which goes:",
      "Walking into {coffeeSpot}, I always open with a friendly casual hello like this:"
    ],
    "recall": "Give me the breezy, friendly casual hello locals swap:"
  },
  "friendly warm goodbye": {
    "intro": [
      "Hugged my pal outside the station with a friendly warm goodbye - locals go with:",
      "Wrapping up dinner in {city} calls for a friendly warm goodbye, phrased here as:"
    ],
    "recall": "Before parting ways after dinner, what's a friendly warm goodbye?"
  },
  "gentle cool wind": {
    "intro": [
      "Felt a gentle cool wind rolling off the trees on my walk - people here call it:",
      "Cracked my bedroom window in {city} to catch a gentle cool wind. The term is:"
    ],
    "recall": "Quick memory check - what do locals call a gentle cool wind?"
  },
  "gentle rain": {
    "intro": [
      "Got caught in soft, gentle rain walking home from {coffeeSpot} - locals call it:",
      "Left my umbrella folded since it's just gentle rain tapping the glass, or:"
    ],
    "recall": "When light drizzle starts falling, what do they call gentle rain?"
  },
  "get home safely": {
    "intro": [
      "Always text my friends to get home safely after a late night out - here I tell them:",
      "Waved from my doorway and called out get home safely. The warm local line is:"
    ],
    "recall": "A friend's heading back late. What's the natural way to say get home safely?"
  },
  "get me one please": {
    "intro": [
      "Line moved fast at {coffeeSpot}, so I called out get me one please, using:",
      "Saw iced lemonade at a corner stand and asked get me one please like this:"
    ],
    "recall": "At a busy counter, how do folks ask get me one please?"
  },
  "getting some sleep": {
    "intro": [
      "Eyes are finally shutting on me, so I'm getting some sleep soon - locals call it:",
      "Told my roommate I'm overdue for getting some sleep tonight, which here sounds like:"
    ],
    "recall": "How do people around here talk about getting some sleep?"
  },
  "give me one please": {
    "intro": [
      "Pointed at a warm bun in the bakery window and said give me one please, using:",
      "Whenever I grab street snacks in {city}, I say give me one please the local way:"
    ],
    "recall": "Standing at a food stall - how does a local ask give me one please?"
  },
  "giving personal opinion": {
    "intro": [
      "Debating the best ramen in {city}, I start giving my personal opinion with:",
      "Friend asked my honest take, so before giving my personal opinion I lead in with:"
    ],
    "recall": "What phrase sets up a personal opinion around here?"
  },
  "gladly, with pleasure": {
    "intro": [
      "Neighbor asked me to hold the gate and I said gladly, with pleasure, using:",
      "Whenever a friend asks a small favor, I answer gladly, with pleasure - here it's:"
    ],
    "recall": "Suppose a friend asks a favor. How's gladly, with pleasure?"
  },
  "go easy on spice": {
    "intro": [
      "Learned the hard way to tell the chef go easy on spice here - just tell them:",
      "Love the street curry down my block, though I still ask to go easy on spice with:"
    ],
    "recall": "Pop quiz: how do people around here tell a cook to go easy on spice?"
  },
  "go together": {
    "intro": [
      "Realized my pal and I were headed the same way, so I suggested we go together:",
      "Walking across town solo is fine, though I'd rather go together - locals say:"
    ],
    "recall": "Both headed the same way - what's the everyday way to say go together?"
  },
  "go travel somewhere": {
    "intro": [
      "Staring at flight maps again, itching to go travel somewhere - people here say:",
      "Saved a few days off so we can go travel somewhere new. The local phrase is:"
    ],
    "recall": "Travel bug hitting? How would someone here say go travel somewhere?"
  },
  "going swimming": {
    "intro": [
      "Heat finally broke my willpower, so I'm going swimming today - around here it's:",
      "Tossed a towel in my tote since we're going swimming at noon, which locals call:"
    ],
    "recall": "Quick memory check - what's the natural way to say they're going swimming?"
  },
  "going to travel": {
    "intro": [
      "Mentioned to my barista at {coffeeSpot} that I'm going to travel soon, using:",
      "Friends keep asking my autumn plans, and to say I'm going to travel I tell them:"
    ],
    "recall": "Planning a trip - how do folks say going to travel?"
  },
  "good afternoon": {
    "intro": [
      "Walked into a sunny bookshop around two with a crisp good afternoon, phrased as:",
      "Afternoon strolls in {city} start right when I greet folks good afternoon with:"
    ],
    "recall": "Before stepping in a shop at 2pm, how do locals say good afternoon?"
  },
  "good evening": {
    "intro": [
      "Lanterns just clicked on in {city}, so I greeted my host good evening using:",
      "Pushed open the dinner door at dusk and said good evening - around here it's:"
    ],
    "recall": "Sun's going down. How do people around here greet someone with good evening?"
  },
  "good food": {
    "intro": [
      "Following the lunch crowd in {city} always leads me to good food - they call it:",
      "Found a tiny side-street joint serving seriously good food, known here simply as:"
    ],
    "recall": "What do locals call genuinely good food at a neighborhood spot?"
  },
  "good morning": {
    "intro": [
      "Barista at {coffeeSpot} hit me with a bright good morning at eight. What I hear is:",
      "Starting my sleepy walk with a warm good morning to neighbors goes like this:"
    ],
    "recall": "First coffee of the day - hit me with good morning:"
  },
  "good night": {
    "intro": [
      "Clicked off the kitchen lamp and called out good night to my roommate, saying:",
      "Turning in early after a cozy night at home, I wish everyone good night with:"
    ],
    "recall": "Lights out at home. What's the everyday way to wish someone good night?"
  },
  "goodbye for now": {
    "intro": [
      "Seeing my friend again tomorrow, so I kept it light with goodbye for now, saying:",
      "Parting outside {coffeeSpot} feels easy when I toss out goodbye for now like:"
    ],
    "recall": "Not a big farewell, just parting - how's goodbye for now?"
  },
  "got a quick minute": {
    "intro": [
      "Caught my coworker by the stairs and asked got a quick minute - around here it's:",
      "Needed to bounce an idea off my buddy, so I opened with got a quick minute using:"
    ],
    "recall": "Hold on, how would someone here ask a friend if they've got a quick minute?"
  },
  "got a quick moment": {
    "intro": [
      "Tapped my pal on the shoulder to ask got a quick moment - folks here ask it like:",
      "Before interrupting my friend's book, I always check got a quick moment with:"
    ],
    "recall": "What's the natural way to check if someone's got a quick moment?"
  },
  "got a quick second": {
    "intro": [
      "Poked my head in at {coffeeSpot} to ask my buddy got a quick second, using:",
      "Needed a fast favor from my neighbor, so I asked got a quick second like this:"
    ],
    "recall": "Real quick, how do folks ask a pal got a quick second?"
  },
  "green outdoor space": {
    "intro": [
      "Needed real grass under my shoes, so I found a green outdoor space - they call it:",
      "Favorite part of {city} is stumbling on a quiet green outdoor space, known as:"
    ],
    "recall": "Where do locals go for trees - what's the word for green outdoor space?"
  },
  "greeting an old friend": {
    "intro": [
      "Ran into a college buddy in {city}, and for greeting an old friend warmly I use:",
      "Spotted someone I go way back with across the plaza - greeting an old friend goes:"
    ],
    "recall": "Tell me the warm phrase for greeting an old friend:"
  },
  "happening very suddenly": {
    "intro": [
      "Storm clouds rolled over {city}, happening very suddenly - locals describe it as:",
      "Plans flipped out of nowhere, happening very suddenly. The phrase people use is:"
    ],
    "recall": "Got the phrase ready for something happening very suddenly?"
  },
  "have free time": {
    "intro": [
      "Finally cleared my Friday afternoon so I have free time to hang, which here is:",
      "Texted my buddy to ask when they have free time for coffee, using the local line:"
    ],
    "recall": "Ready to make weekend plans? How do locals say have free time?"
  },
  "head to bed": {
    "intro": [
      "Midnight snuck up on me again, so I'm ready to head to bed - around here I say:",
      "Yawning through my last chapter and about to head to bed. Locals phrase it as:"
    ],
    "recall": "Done for the night - what's the local way to say head to bed?"
  },
  "hello there": {
    "intro": [
      "Stepped onto the patio and greeted the whole table with hello there, saying:",
      "Spotted a familiar face by {coffeeSpot} and called out hello there - here it's:"
    ],
    "recall": "Quick memory check - what's the friendly greeting for hello there?"
  },
  "here you go": {
    "intro": [
      "Handing the cashier exact change, I use what people here say when handing something over:",
      "Passing a warm napkin across the table to my pal, I say as I hand it over:"
    ],
    "recall": "Handing over exact change - what's the local handoff line?"
  },
  "hey, how is it going": {
    "intro": [
      "Strolled up to my buddy's porch with hey, how's it going - around here I say:",
      "Saw a regular I know at {coffeeSpot} and led with hey, how's it going like this:"
    ],
    "recall": "Spotting a pal - how do people around here say hey, how's it going?"
  },
  "hey, what is up": {
    "intro": [
      "My friend swung the door open grinning with hey, what's up - around here that's:",
      "Bumping into my crew on the corner, I just toss out hey, what's up like this:"
    ],
    "recall": "Quick check - what's the everyday way to greet the crew with hey, what's up?"
  },
  "home cooking space": {
    "intro": [
      "Tiny apartment in {city}, yet I adore my home cooking space - locals call it:",
      "Chopping garlic in my cozy home cooking space beats takeout. The word for it is:"
    ],
    "recall": "Where all the dinner magic happens - what's home cooking space?"
  },
  "honestly no clue": {
    "intro": [
      "Someone asked me which bus stops here and I had honestly no clue - here I say:",
      "Shrugged at the trivia card on our table with honestly no clue, phrased here as:"
    ],
    "recall": "Shoot, I blanked - how would someone here say honestly no clue here?"
  },
  "hopefully yes": {
    "intro": [
      "Will clouds clear before our picnic? I told my friend hopefully yes, using:",
      "Waiting on train seats to open up, I texted back hopefully yes - around here it's:"
    ],
    "recall": "Fingers crossed for good news! How do locals say hopefully yes?"
  },
  "hot chai": {
    "intro": [
      "Crisp morning air had me craving a steaming cup of hot chai - ask the stall for:",
      "Cardamom steam pulled me straight toward hot chai in {city}, which they call:"
    ],
    "recall": "Craving spiced tea on a chilly walk? Ask for hot chai like:"
  },
  "hot comforting food": {
    "intro": [
      "Rainy commute home had me dreaming of hot comforting food - locals call that:",
      "Nothing rescues my rough Tuesday like a bowl of hot comforting food, known as:"
    ],
    "recall": "After a cold, long day, what do locals call hot comforting food?"
  },
  "how are you doing": {
    "intro": [
      "Called my aunt this morning just to ask how she's doing - around here I say:",
      "Warm check-ins with my friend at {coffeeSpot} always open by asking how they're doing:"
    ],
    "recall": "Fast check: what's the natural way to warmly ask how someone is doing?"
  },
  "how cool": {
    "intro": [
      "Found a hidden rooftop over the bay and gasped how cool - around here that goes:",
      "Watched two street players nail a duet and muttered how cool. Locals react with:"
    ],
    "recall": "Picture a neat rooftop view. How do folks exclaim how cool?"
  },
  "how cool is that": {
    "intro": [
      "Learned the bookshop downstairs hides a vinyl bar and went how cool is that:",
      "My friend scored free ferry passes, so I blurted how cool is that - here it's:"
    ],
    "recall": "Impressed by a neat surprise? Tell me how cool is that:"
  },
  "how crazy is that": {
    "intro": [
      "Ran into my old high school teacher miles away in {city} - how crazy is that goes:",
      "Heard a wild plot twist over coffee and blurted how crazy is that, using:"
    ],
    "recall": "What a wild coincidence! How do locals say how crazy is that?"
  },
  "how fun is that": {
    "intro": [
      "Neighbors rigged an outdoor movie screen tonight and I said how fun is that:",
      "Heard our crew's doing midnight dumplings after work - for how fun is that, use:"
    ],
    "recall": "Sounds like a blast! How do locals exclaim how fun is that?"
  },
  "how have you been": {
    "intro": [
      "Finally caught up with my pal after two months and asked how things have been:",
      "Grabbed two chairs at {coffeeSpot} and asked my friend how things have been lately with:"
    ],
    "recall": "No hints - how do people around here ask a friend how things have been?"
  },
  "how is it going": {
    "intro": [
      "Nodded at the fruit vendor this morning with a quick how's it going, which is:",
      "Sitting down with my buddy, I keep it relaxed and ask how's it going like this:"
    ],
    "recall": "Keeping it light and friendly - what's the everyday way to ask how's it going?"
  },
  "how lovely": {
    "intro": [
      "Watched sailboats drift into the harbor and sighed how lovely - around here it's:",
      "Our host brought out fresh figs from her garden, so I said how lovely using:"
    ],
    "recall": "Mind telling me how locals react with how lovely?"
  },
  "how nice is that": {
    "intro": [
      "Barista at {coffeeSpot} slipped a free cookie on my saucer - how nice is that goes:",
      "While I was away, my neighbor watered my plants. For how nice is that, locals say:"
    ],
    "recall": "Someone did something thoughtful. How would someone here say how nice is that?"
  },
  "how pretty": {
    "intro": [
      "Pink sunset lit up our whole alley in {city} and I said how pretty - locals go:",
      "Cherry petals drifted across my bench, making me whisper how pretty like this:"
    ],
    "recall": "Quick memory check - what's the natural way to exclaim how pretty?"
  },
  "how things turned out": {
    "intro": [
      "Still laughing about how things turned out after we missed our train. Here it's:",
      "Friend texted asking how things turned out at my interview, using this phrase:"
    ],
    "recall": "Recapping the end of a story, how's how things turned out?"
  },
  "how wild is that": {
    "intro": [
      "Two strangers at my counter shared my birthday, so I said how wild is that:",
      "Found out our quiet baker toured in a punk band - for how wild is that, say:"
    ],
    "recall": "What an unbelievable story! How do folks say how wild is that?"
  },
  "how wonderful is that": {
    "intro": [
      "Just heard my sister landed her dream gig and beamed how wonderful is that:",
      "Everything clicked on our first try today - to say how wonderful is that, use:"
    ],
    "recall": "Delighted by awesome news? How do locals say how wonderful is that?"
  },
  "i am hungry": {
    "intro": [
      "Walking past the dumpling shop made me realize I'm hungry - around here I say:",
      "Skipped breakfast like an amateur and now I'm properly hungry. Locals just say:"
    ],
    "recall": "Wait, how do people around here tell a friend they're hungry here?"
  },
  "i cannot believe it": {
    "intro": [
      "Jaw dropped at the surprise dinner and I gasped I can't believe it - here it's:",
      "Checked my phone twice because I can't believe it. People here react with:"
    ],
    "recall": "Totally stunned by news? What's the everyday way to say I can't believe it?"
  },
  "i really appreciate it": {
    "intro": [
      "My pal carried my heavy groceries up four flights, so I said I really appreciate it:",
      "When plain thanks isn't enough for my friend, I tell them I really appreciate it:"
    ],
    "recall": "Give me the heartfelt line for I really appreciate it:"
  },
  "i want": {
    "intro": [
      "Spotted the last window seat on the ferry - to kick off saying I want, I use:",
      "Eyeballing gelato flavors in {city}, the direct local way to say I want is:"
    ],
    "recall": "Keep it direct - what's the local phrase for I want?"
  },
  "i will have": {
    "intro": [
      "Ready to order at {coffeeSpot}, I start smoothly with I'll have, phrased here as:",
      "Our waiter swung by with a notepad, so I kicked off with I'll have like this:"
    ],
    "recall": "Waiter's ready at the table. How would someone here start with I'll have?"
  },
  "i will take one": {
    "intro": [
      "Those roasted chestnuts smelled unreal, so I told the stand I'll take one using:",
      "At my corner bakery in {city}, I grab a sweet roll by saying I'll take one:"
    ],
    "recall": "One fast check: at a snack stand, how's I'll take one?"
  },
  "i will take this one": {
    "intro": [
      "Picked out the exact ceramic mug I wanted and told the clerk I'll take this one:",
      "Pointing at the lemon tart in the glass case, I'd say I'll take this one with:"
    ],
    "recall": "Alright, point at that pastry. Hit me with I'll take this one:"
  },
  "i would like": {
    "intro": [
      "Whenever I order politely at a market or cafe, I open with I'd like, which goes:",
      "Stepping up to the counter at {coffeeSpot}, I always begin politely with I'd like:"
    ],
    "recall": "Try ordering politely - what's the local phrase for I'd like?"
  },
  "i would like one": {
    "intro": [
      "Held up a finger at the pastry window and said I'd like one - around here it's:",
      "Ordering a single ferry ticket at the booth, I keep it polite with I'd like one:"
    ],
    "recall": "Care to ask politely for just one? Give me I'd like one:"
  },
  "i would like this": {
    "intro": [
      "Tapped a photo on the menu to tell the server I'd like this, which here is:",
      "Spotted a spiced roll at the market and pointed saying I'd like this - locals say:"
    ],
    "recall": "Pointing straight at the menu - what's the natural way to say I'd like this?"
  },
  "if anything comes up": {
    "intro": [
      "Told my buddy to text me if anything comes up before Friday. Locals phrase it:",
      "Leaving our weekend loose, I always add if anything comes up just like this:"
    ],
    "recall": "Let's test this one: how do locals say if anything comes up?"
  },
  "if you ask me": {
    "intro": [
      "Corner noodles beat the fancy spot, in my honest opinion - around here I'd lead with:",
      "Before dropping my honest movie take, I flag it as my own opinion the local way:"
    ],
    "recall": "So how do folks slip in an honest opinion during a debate?"
  },
  "in a little moment": {
    "intro": [
      "Barista waved that my pour-over's up in a little moment - locals call that:",
      "Tying my laces, I yelled to my pal I'll be out in a little moment, using:"
    ],
    "recall": "Almost ready right now - how do locals say in a little moment?"
  },
  "in a little while": {
    "intro": [
      "Heading over to {coffeeSpot} in a little while once I wrap this call - here it's:",
      "Looks like the drizzle will ease up in a little while. The phrase locals use is:"
    ],
    "recall": "Not immediately, just soon. How do locals say in a little while?"
  },
  "in any case": {
    "intro": [
      "Missed the early bus, so in any case I'm walking through {city} - locals say:",
      "Wrapping up a long debate with my buddy, I pivot smoothly with in any case:"
    ],
    "recall": "Time to pivot to the main point - how's in any case?"
  },
  "in my opinion": {
    "intro": [
      "Autumn is easily my favorite season in {city}, in my opinion. People here say:",
      "Sharing where I stand without getting pushy, I usually start with in my opinion:"
    ],
    "recall": "How do people around here frame a take with in my opinion?"
  },
  "in the end": {
    "intro": [
      "Debated four restaurants and still picked pizza in the end - around here it's:",
      "Telling a story to my friend, I land the final twist with in the end like this:"
    ],
    "recall": "Still remember how people around here say in the end?"
  },
  "in the evening": {
    "intro": [
      "Streets in {city} really come alive in the evening once heat fades - locals call it:",
      "Save my longest neighborhood walks for in the evening, which people here say as:"
    ],
    "recall": "What's the local phrase for later on, in the evening?"
  },
  "in the kitchen": {
    "intro": [
      "Roommate's already rattling pans in the kitchen - around here I'd phrase it:",
      "Left my favorite mug sitting in the kitchen again. To say in the kitchen, use:"
    ],
    "recall": "Someone's making dinner. What's the everyday way to say they're in the kitchen?"
  },
  "in the morning": {
    "intro": [
      "Quiet espresso at {coffeeSpot} in the morning is undefeated - around here that's:",
      "Our corner baker pulls croissants out warm in the morning. Locals refer to it as:"
    ],
    "recall": "Early part of the day - what's the phrase for in the morning?"
  },
  "inside your place": {
    "intro": [
      "Rainy Sundays make me want to stay cozy inside my place - locals phrase that as:",
      "Nothing feels better to me than kicking off my shoes inside my own place, called:"
    ],
    "recall": "Just stepped in the door - what's the everyday way to say 'back inside at home'?"
  },
  "inviting a friend": {
    "intro": [
      "Cooked way too much pasta, so I'm inviting a friend over - locals describe it as:",
      "Having an extra concert ticket means I'm inviting a friend along, phrased here as:"
    ],
    "recall": "How do people around here talk about inviting a friend?"
  },
  "is now a good time": {
    "intro": [
      "Before dialing my buddy, I sent a quick is now a good time - around here it's:",
      "Tapped lightly on my friend's door and asked is now a good time, using:"
    ],
    "recall": "Before interrupting someone, how would someone here ask is now a good time?"
  },
  "it does not matter": {
    "intro": [
      "Tea or coffee? Told my host it doesn't matter to me - around here people say:",
      "Spilled a drop of water and my friend laughed it doesn't matter, phrased here as:"
    ],
    "recall": "Any idea how to shrug and say it doesn't matter here?"
  },
  "it is beautiful": {
    "intro": [
      "Rounded the bend to a blue cove and breathed it's beautiful - around here I say:",
      "Sunlight hit the sea cliffs on our walk, making me say it's beautiful like this:"
    ],
    "recall": "Look at that coastline! What's the natural way to say it's beautiful?"
  },
  "it is chilly": {
    "intro": [
      "Forgot my light jacket in {city} and wow, it's chilly tonight - locals say:",
      "Crisp breeze sneaks right up my sleeves. To tell a friend it's chilly, use:"
    ],
    "recall": "Not freezing, just brisk out. How do folks say it's chilly?"
  },
  "it is cold": {
    "intro": [
      "Breath turned to mist outside {coffeeSpot} because it's cold - around here I say:",
      "Hands buried in my coat pockets, I'm shivering and muttering it's cold with:"
    ],
    "recall": "Shivering outside - how do locals say it's cold?"
  },
  "it is cool": {
    "intro": [
      "Ducked under the park trees because it's cool in the shade - around here it's:",
      "Summer heat finally broke tonight and it's cool outside. Locals say that as:"
    ],
    "recall": "When the heat breaks nicely, how do people around here say it's cool out?"
  },
  "it is delicious": {
    "intro": [
      "One spoonful of that street broth and I blurted it's delicious - around here it's:",
      "Always make sure to tell the cook when it's delicious. The phrase locals love is:"
    ],
    "recall": "That first bite was amazing! What's the everyday way to say it's delicious?"
  },
  "it is no big deal": {
    "intro": [
      "Pal apologized for running five minutes late, so I smiled it's no big deal with:",
      "Bumped elbows on the bus and laughed saying it's no big deal - around here that's:"
    ],
    "recall": "Okay, a friend walks in late. How would someone here say it's no big deal?"
  },
  "it is totally fine": {
    "intro": [
      "Forgot to grab snacks? Told my buddy relax, it's totally fine - locals assure with:",
      "Took the wrong exit by one block, and my friend laughed it's totally fine using:"
    ],
    "recall": "Put a worried friend at ease - how's it's totally fine?"
  },
  "it is warm": {
    "intro": [
      "Peeled off my sweater in the park since it's warm today - around here I say:",
      "Sun baked the sidewalk outside {coffeeSpot} and it's warm. Locals call that:"
    ],
    "recall": "Jacket's coming off in the sun. What's the natural way to say it's warm?"
  },
  "it is warm out": {
    "intro": [
      "Opened my front door in {city} and immediately felt it's warm out, phrased as:",
      "Texted my buddy to ditch the heavy coat because it's warm out, using:"
    ],
    "recall": "Which phrase do locals use to say it's warm out?"
  },
  "it seems to me": {
    "intro": [
      "That bakery line looks shorter than usual, it seems to me - locals soften it with:",
      "When I offer a gentle hunch over drinks, I open with it seems to me like this:"
    ],
    "recall": "Drop the local phrase for hedging with it seems to me:"
  },
  "just a little bit": {
    "intro": [
      "Barista tilted the oat milk and I jumped in with just a little bit - here it's:",
      "Only speak the language a bit, so I laugh and say just a little bit using:"
    ],
    "recall": "Fresh check - how do folks ask for just a little bit?"
  },
  "just a little while": {
    "intro": [
      "Grabbed a sunny bench for just a little while before heading back - here it's:",
      "Ducking into the record shop for just a little while. Locals phrase it as:"
    ],
    "recall": "Only stopping by briefly? How do locals say just a little while?"
  },
  "just a moment": {
    "intro": [
      "Digging keys out of my backpack, I called out just a moment - around here it's:",
      "Waiter arrived while I pulled off my coat, so I asked for just a moment with:"
    ],
    "recall": "Tell someone to hang on briefly with just a moment:"
  },
  "just a moment ago": {
    "intro": [
      "Could've sworn I saw my buddy pass by just a moment ago - people here say:",
      "Our train doors slid shut literally just a moment ago. The local line is:"
    ],
    "recall": "Think back - how do people around here say something was just a moment ago?"
  },
  "just a quick moment": {
    "intro": [
      "Stopped to tie my boot outside {coffeeSpot} and told my pal just a quick moment:",
      "Holding up my friend to snap one alley photo, I ask for just a quick moment:"
    ],
    "recall": "Need a quick pause while walking? How's just a quick moment?"
  },
  "just in case": {
    "intro": [
      "Tossed a folding umbrella into my bag just in case - around here locals say:",
      "Saved the restaurant pin offline on my phone just in case. The phrase is:"
    ],
    "recall": "Packing an umbrella on a gray day - what's the everyday way to say just in case?"
  },
  "just right, happens to": {
    "intro": [
      "Our bus pulled up the exact second we arrived - for just right, happens to, use:",
      "Had exact change in my pocket! That lucky just right, happens to word is:"
    ],
    "recall": "Lucky timing or an exact fit - what's just right, happens to?"
  },
  "keep me posted": {
    "intro": [
      "Told my friend keep me posted once they pick a dinner spot - around here it's:",
      "Waving goodbye before my buddy's big weekend, I always sign off keep me posted:"
    ],
    "recall": "Wanting updates later - locals tell a friend keep me posted with:"
  },
  "keep walking forward": {
    "intro": [
      "Asked a local for the subway in {city} and got keep walking forward, which is:",
      "No turns needed for two blocks - to tell someone keep walking forward, say:"
    ],
    "recall": "Imagine it's straight ahead. How's keep walking forward?"
  },
  "later this evening": {
    "intro": [
      "Meeting my cousin for noodles later this evening - around here I phrase it:",
      "Looks like skies are clearing up for our walk later this evening, called:"
    ],
    "recall": "Plans are set for after dusk - how's later this evening?"
  },
  "later tonight": {
    "intro": [
      "Friends are catching live jazz in {city} later tonight. The local phrase is:",
      "Promised my sister I'd call her back later tonight - people here say that as:"
    ],
    "recall": "Got late plans with friends? How would someone here say later tonight?"
  },
  "let me know later": {
    "intro": [
      "Told my pal no pressure to decide now, just let me know later - here it's:",
      "Parting outside {coffeeSpot}, I tossed back a breezy let me know later using:"
    ],
    "recall": "Leaving plans open - what's the natural way to say let me know later?"
  },
  "let us go": {
    "intro": [
      "Paid the check, grabbed our jackets, and I said let's go - around here it's:",
      "Crosswalk light popped green, so I nudged my buddy with let's go like this:"
    ],
    "recall": "Time to head out the door! How do locals say let's go?"
  },
  "let us go together": {
    "intro": [
      "Friend's headed to the night market in {city}, so I said let's go together:",
      "Walking with company beats going solo, so I invite my pal with let's go together:"
    ],
    "recall": "Suggesting tagging along as a pair - how's let's go together?"
  },
  "let us order snacks": {
    "intro": [
      "Not hungry for full dinner yet, so I told my crew let's order snacks, using:",
      "Hanging at {coffeeSpot} and eyeing small bites? I'd suggest let's order snacks:"
    ],
    "recall": "Want small bites for the table? How's let's order snacks?"
  },
  "let us order some dishes": {
    "intro": [
      "Flipped open the dinner menu and told our table let's order some dishes, using:",
      "Four of us starving at a round table - I kick off with let's order some dishes:"
    ],
    "recall": "Seated for a proper meal, how's let's order some dishes?"
  },
  "let us order some food": {
    "intro": [
      "Walked miles around {city} and collapsed saying let's order some food, using:",
      "Both our stomachs rumbled at the booth, so I said let's order some food like:"
    ],
    "recall": "Everyone's finally hungry. How do folks say let's order some food?"
  },
  "let us order something": {
    "intro": [
      "Grabbed a patio table and told my buddy let's order something - here I say:",
      "Not picky at all, just ready to eat, so I toss out let's order something with:"
    ],
    "recall": "Menus are open on the table - how's let's order something?"
  },
  "let us share a plate": {
    "intro": [
      "Portions looked huge at our spot, so I suggested let's share a plate, saying:",
      "Wanted to try two specials without overstuffing, so I went let's share a plate:"
    ],
    "recall": "Try inviting a pal to split one dish with let's share a plate:"
  },
  "let us share something": {
    "intro": [
      "Both of us eyed dessert at {coffeeSpot}, so I said let's share something using:",
      "Craving a quick bite before our movie, I told my friend let's share something:"
    ],
    "recall": "Split a treat with a friend - how's let's share something?"
  },
  "little by little": {
    "intro": [
      "Chipping away at my inbox at {coffeeSpot}, little by little - locals call it:",
      "These new words click faster than I expected, little by little. Here that's:"
    ],
    "recall": "Real quick, what's the local phrase for little by little?"
  },
  "long time no see": {
    "intro": [
      "Bumped into my old neighbor in {city} and grinned long time no see, using:",
      "First words out of my mouth after months apart are always long time no see:"
    ],
    "recall": "Quick memory check - after months apart, how's long time no see?"
  },
  "make warm food": {
    "intro": [
      "Rainy evening made me want to stay home and make warm food - locals phrase it:",
      "Picked up fresh veggies on my walk back to make warm food, which here goes:"
    ],
    "recall": "Staying in and cooking dinner - how do locals say make warm food?"
  },
  "make yourself at home": {
    "intro": [
      "Handed my buddy slippers at the door and told them to feel at home, using:",
      "Pouring tea for a guest in {city}, I always tell them to feel at home:"
    ],
    "recall": "Quick memory check - how do people around here tell a guest to feel at home?"
  },
  "milk tea": {
    "intro": [
      "Afternoon slump hit hard, so I grabbed a cold milk tea - around here it's:",
      "Sweet, creamy milk tea sits on every corner in {city}. Ask the shop for:"
    ],
    "recall": "Crave a sweet tea shop run? What do locals call milk tea?"
  },
  "more hot tea": {
    "intro": [
      "Halfway through my work session at {coffeeSpot}, I wanted more hot tea, asking:",
      "Cup ran dry while we were still talking, so I asked for more hot tea with:"
    ],
    "recall": "Shoot, what's the everyday way to ask a server for more hot tea?"
  },
  "nearly finished now": {
    "intro": [
      "Down to my last two slides at {coffeeSpot}, so I'm nearly finished now, using:",
      "Texted my pal waiting outside that I'm nearly finished now - around here that's:"
    ],
    "recall": "Give me the local way to say I'm nearly finished now:"
  },
  "newly baked loaf": {
    "intro": [
      "Crust still crackling on a newly baked loaf I just bought - locals call that:",
      "Timed my bakery run in {city} right for a newly baked loaf, asking the baker:"
    ],
    "recall": "Straight from the bakery oven, what's a newly baked loaf?"
  },
  "nice and calm": {
    "intro": [
      "Sunday mornings in {city} feel so nice and calm before shops open - locals say:",
      "Quiet mug by my window makes everything feel nice and calm, phrased here as:"
    ],
    "recall": "Peaceful street, quiet mood - how do locals say nice and calm?"
  },
  "nice and cozy": {
    "intro": [
      "Once the lamps come on at home, everything feels nice and cozy:",
      "Rain tapping the glass makes my living room feel extra nice and cozy:"
    ],
    "recall": "How would someone here describe a room that feels nice and cozy?"
  },
  "nice and easy": {
    "intro": [
      "Sundays in {city} work best when I keep the morning nice and easy:",
      "Zero packed plans today - I'm keeping the whole afternoon nice and easy:"
    ],
    "recall": "Try telling a friend to keep Sunday nice and easy:"
  },
  "nice and quiet": {
    "intro": [
      "Ducking into {coffeeSpot} before nine, the back room is nice and quiet:",
      "Hard to beat a weekday corner table when the whole cafe stays nice and quiet:"
    ],
    "recall": "Quick check, what's the phrase for a spot that's nice and quiet?"
  },
  "nice and relaxed": {
    "intro": [
      "After a long week, I just want a slow dinner where everyone feels nice and relaxed:",
      "Something about late afternoons in {city} leaves me feeling nice and relaxed:"
    ],
    "recall": "Feeling completely nice and relaxed right now - locals say it like this:"
  },
  "nice and slow": {
    "intro": [
      "Nobody needs to sprint through Saturday - I like taking things nice and slow:",
      "With a fresh mug in hand, I start every weekend nice and slow:"
    ],
    "recall": "Remind me how locals say they're taking things nice and slow?"
  },
  "nice and steady": {
    "intro": [
      "Big projects feel way less scary when I chip away nice and steady:",
      "Headphones on at {coffeeSpot}, I just work through my list nice and steady:"
    ],
    "recall": "Got the calm phrase for working nice and steady?"
  },
  "nice and warm": {
    "intro": [
      "Stepping inside from chilly air, this bowl of soup is already nice and warm:",
      "Afternoon sun finally came out in {city}, so the patio feels nice and warm:"
    ],
    "recall": "Wait, what's the natural way to say a meal or sunny patio feels nice and warm?"
  },
  "no kidding, really": {
    "intro": [
      "A neighbor dropped wild corner gossip and I blurted out, no kidding, really:",
      "Whenever someone tells me something unbelievable, I blurt out no kidding, really:"
    ],
    "recall": "Reacting to wild gossip with 'no kidding, really' - locals say it like this:"
  },
  "no problem": {
    "intro": [
      "Someone asked to borrow my charger and I waved it off with no problem:",
      "Ten minutes late to {coffeeSpot}, my buddy apologized and I said no problem:"
    ],
    "recall": "A friend runs late. How do folks wave it off with 'no problem'?"
  },
  "no problem at all": {
    "intro": [
      "A runner bumped my shoulder on the sidewalk and I warmly said no problem at all:",
      "If a stranger thanks me for holding the door, I answer with no problem at all:"
    ],
    "recall": "Someone bumps into me - what's the polite local 'no problem at all'?"
  },
  "no rush": {
    "intro": [
      "Best part about hanging out in {city} is nobody checks the clock - just say no rush:",
      "Told my friend to swing by whenever, zero hurry - around here I say no rush:"
    ],
    "recall": "Remember how locals tell a friend 'no rush'?"
  },
  "no stress at all": {
    "intro": [
      "Phone goes face-down after dinner so the whole night has no stress at all:",
      "Should a friend fret about messing up plans, calm them down with no stress at all:"
    ],
    "recall": "Calm a friend down by saying 'no stress at all':"
  },
  "no way at all": {
    "intro": [
      "Buddy tried to pick up my tab again and I shut it down with no way at all:",
      "When an idea is completely out of the question, locals react with no way at all:"
    ],
    "recall": "A friend grabs the check - locals shut that down with 'no way at all' like this:"
  },
  "no way, really": {
    "intro": [
      "Found out my old classmate moved right to {city} and gasped, no way, really:",
      "Hearing a plot twist over coffee, my first reaction is always no way, really:"
    ],
    "recall": "Drop the shocked reaction for 'no way, really':"
  },
  "no worries": {
    "intro": [
      "A friend had to reschedule lunch, so I texted back a breezy no worries:",
      "Spilled a drop of oat milk on the table - the barista laughed and said no worries:"
    ],
    "recall": "How would a local wave off a tiny mix-up with 'no worries'?"
  },
  "no worries at all": {
    "intro": [
      "Roommate forgot to grab bread on the way back, so I said no worries at all:",
      "Want to make sure someone truly stops apologizing? Smile and say no worries at all:"
    ],
    "recall": "Put someone completely at ease with 'no worries at all':"
  },
  "of course, definitely": {
    "intro": [
      "Asked if I'm in for weekend street tacos and my instant answer is of course, definitely:",
      "Anytime a friend wonders if I can make it tonight, I reply with of course, definitely:"
    ],
    "recall": "Say yes right away with 'of course, definitely' - how's it go?"
  },
  "oh well, never mind": {
    "intro": [
      "Walked all the way to the bakery and they sold out, so I shrugged oh well, never mind:",
      "Lost my train of thought mid-story and just laughed it off with oh well, never mind:"
    ],
    "recall": "Bakery's sold out. How do people around here shrug and say 'oh well, never mind'?"
  },
  "okay sounds good": {
    "intro": [
      "When a friend suggested the park at six, I texted back okay sounds good:",
      "Locking in Friday night dinner plans only takes one quick okay sounds good:"
    ],
    "recall": "Lock in a friend's plan by saying 'okay sounds good':"
  },
  "okay, sounds good": {
    "intro": [
      "We traded three dinner ideas before settling on noodles with an okay, sounds good:",
      "Barista offered oat milk instead of regular, so I nodded and said okay, sounds good:"
    ],
    "recall": "Nod along to an easy switch with 'okay, sounds good':"
  },
  "on the left": {
    "intro": [
      "Giving directions in {city}, I always point past the crosswalk and say on the left:",
      "Look just past the flower stand and the entrance is right there on the left:"
    ],
    "recall": "Point someone down the block and tell them 'on the left':"
  },
  "on the way": {
    "intro": [
      "Lacing up my sneakers by the front door, I shoot a quick text saying on the way:",
      "Grabbing pastries en route to a friend's place, locals just say on the way:"
    ],
    "recall": "Just stepped out the door. What's the everyday way to text 'on the way'?"
  },
  "one coffee please": {
    "intro": [
      "Stepping up to the counter at {coffeeSpot} half awake, I ask for one coffee please:",
      "First line I learn in any new language is a friendly one coffee please:"
    ],
    "recall": "Go ahead and order 'one coffee please' at the counter:"
  },
  "one cup": {
    "intro": [
      "Too late in the afternoon for a whole pot, so I only want one cup:",
      "Holding up a finger at the tea stall, I ask the vendor for just one cup:"
    ],
    "recall": "Just wanting a single pour, how would someone here ask for 'one cup'?"
  },
  "one more order please": {
    "intro": [
      "Those dumplings vanished in thirty seconds, so we wave for one more order please:",
      "Still hungry at the neighborhood spot? Flag the server for one more order please:"
    ],
    "recall": "Dumplings vanished fast. What's the natural way to ask 'one more order please'?"
  },
  "one more please": {
    "intro": [
      "Finished my iced tea way too fast, so I tap the glass and say one more please:",
      "Biting into a warm pastry at {coffeeSpot} always makes me ask for one more please:"
    ],
    "recall": "Ready for round two? Ask the counter for 'one more please':"
  },
  "one of these please": {
    "intro": [
      "Pointing through the bakery glass beats guessing the name - just say one of these please:",
      "At a bustling street stall in {city}, I point at a skewer and say one of these please:"
    ],
    "recall": "Imagine pointing at a pastry and saying 'one of these please':"
  },
  "one second please": {
    "intro": [
      "Digging into my tote for coins at the register, I always say one second please:",
      "Server checks if we're ready while I scan the board, so I ask one second please:"
    ],
    "recall": "Need a quick moment at the register? Say 'one second please':"
  },
  "ordering one coffee": {
    "intro": [
      "Morning routine at {coffeeSpot} starts with one simple line for ordering one coffee:",
      "Barely awake at the corner bar, I use this short phrase when ordering one coffee:"
    ],
    "recall": "Walking up to the barista - what's the local line for ordering one coffee?"
  },
  "ordering one more": {
    "intro": [
      "Drinks were so good we looked around and used this line for ordering one more:",
      "Flagging down our server for a fresh round, locals say this when ordering one more:"
    ],
    "recall": "Another round? The local line for ordering one more is:"
  },
  "out of nowhere": {
    "intro": [
      "Clear skies all morning in {city}, then a sudden breeze hit out of nowhere:",
      "Ran into an old college friend on the subway completely out of nowhere:"
    ],
    "recall": "Totally unexpected run-in - what's the phrase for 'out of nowhere'?"
  },
  "over here": {
    "intro": [
      "Spotted two open patio chairs at {coffeeSpot} and waved my friend over here:",
      "Calling out across a busy square so my buddy spots me, I shout over here:"
    ],
    "recall": "Waving a friend toward the patio table - locals call 'over here' with:"
  },
  "pack it to go": {
    "intro": [
      "Running tight before my train, I ask the bakery counter to pack it to go:",
      "Couldn't finish half my sandwich, so I ask the kitchen to pack it to go:"
    ],
    "recall": "Train's leaving soon. Ask the counter to 'pack it to go':"
  },
  "pad for jotting": {
    "intro": [
      "Before opening my laptop at {coffeeSpot}, I pull out my pad for jotting quick ideas:",
      "Always keep a small pad for jotting notes in my bag whenever a thought pops up:"
    ],
    "recall": "What's the word for the pad for jotting notes in a bag?"
  },
  "pass me the water": {
    "intro": [
      "Spicy noodles hit hard, so I reach across the table and ask pass me the water:",
      "Pitcher's sitting right next to my friend, so I nudge and say pass me the water:"
    ],
    "recall": "How do folks ask across the table to 'pass me the water'?"
  },
  "passenger boat ride": {
    "intro": [
      "Skipping bridge traffic in {city} by hopping on a breezy passenger boat ride:",
      "Salty wind on the top deck makes a short passenger boat ride beat any bus:"
    ],
    "recall": "Crossing the bay instead of driving - what's a passenger boat ride?"
  },
  "peace and quiet": {
    "intro": [
      "Closing my front door after a noisy commute gives me instant peace and quiet:",
      "Late at night the whole street settles down into pure peace and quiet:"
    ],
    "recall": "Once the whole street hushes, how do locals say 'peace and quiet'?"
  },
  "play it by ear": {
    "intro": [
      "No strict itinerary for Saturday in {city} - we'll just play it by ear:",
      "Forecast looks moody this weekend, so let's skip reservations and play it by ear:"
    ],
    "recall": "Quick memory check - what's the phrase for 'play it by ear'?"
  },
  "pleasantly high temperature": {
    "intro": [
      "Clouds broke open around noon and the air hit a pleasantly high temperature:",
      "Left my jacket unzipped outside once the day reached a pleasantly high temperature:"
    ],
    "recall": "Sun broke out at noon. How do people around here describe a pleasantly warm day?"
  },
  "please": {
    "intro": [
      "Even a single coffee order sounds way warmer when I tack on a quick please:",
      "Around every market stall in {city}, a smile and a crisp please go a long way:"
    ],
    "recall": "Basic magic word at every counter - what's 'please'?"
  },
  "please and thanks": {
    "intro": [
      "Handing over change or asking for a refill, one handy word covers please and thanks:",
      "Waiter tops up my tea and I use that all-purpose phrase for both please and thanks:"
    ],
    "recall": "One polite word covers both 'please and thanks' - what is it?"
  },
  "please give me": {
    "intro": [
      "Picking out ripe peaches at the corner stand, I start with please give me:",
      "Ordering fresh street food gets super smooth once I kick off with please give me:"
    ],
    "recall": "Kick off a friendly market order with 'please give me':"
  },
  "pointing a direction": {
    "intro": [
      "Leading a friend down a shaded shortcut, I gesture ahead while pointing a direction:",
      "Hostess waves us toward the back garden, smoothly pointing a direction:"
    ],
    "recall": "Gesture down a shaded shortcut. What phrase points the direction?"
  },
  "polite attention getter": {
    "intro": [
      "Need to ask a local for subway directions? Start with this polite attention getter:",
      "Squeezing past a crowded bakery line in {city}, I drop a polite attention getter:"
    ],
    "recall": "Before asking a stranger directions, what's the polite opener?"
  },
  "polite casual order": {
    "intro": [
      "Inside {coffeeSpot}, nobody barks out orders - locals open with a polite casual order:",
      "Asking for an iced latte and water? Ease right in with this polite casual order:"
    ],
    "recall": "At the counter, what's that smooth opener for a polite casual order?"
  },
  "pretty good": {
    "intro": [
      "Breeze off the river feels crisp today - honestly, the weather is pretty good:",
      "Cousin asked how the trail walk went and I shrugged, actually pretty good:"
    ],
    "recall": "Nothing wild, just solid - how do locals say 'pretty good'?"
  },
  "pretty good indeed": {
    "intro": [
      "Tried that hole-in-the-wall noodle shop my neighbor raved about - pretty good indeed:",
      "Took one sip of the house roast at {coffeeSpot} and nodded, pretty good indeed:"
    ],
    "recall": "Pleasantly impressed after one bite? Say 'pretty good indeed':"
  },
  "pretty warm": {
    "intro": [
      "Wore a sweater outside only to realize it's already pretty warm:",
      "By two o'clock in {city}, the sunny side of the avenue gets pretty warm:"
    ],
    "recall": "Too toasty for a sweater. What's the way to say 'pretty warm'?"
  },
  "quiet cafe seat": {
    "intro": [
      "Lucked out at {coffeeSpot} today and snagged a quiet cafe seat far from the grinder:",
      "Give me a quiet cafe seat near a window and I can read for two hours straight:"
    ],
    "recall": "Picture snagging a quiet cafe seat by the glass - what's the word?"
  },
  "raining out": {
    "intro": [
      "Peeking through the blinds before I leave, yep, it's already raining out:",
      "Grabbed my folding umbrella by the door the second I heard it's raining out:"
    ],
    "recall": "When drops hit the window, what's the everyday way to say it's 'raining out'?"
  },
  "ready and finished": {
    "intro": [
      "Bag is zipped, keys are in my pocket, and I'm totally ready and finished:",
      "Wrapped up my final email at {coffeeSpot} - feels great to be ready and finished:"
    ],
    "recall": "Everything's zipped and done. How would someone here say 'ready and finished'?"
  },
  "really delicious taste": {
    "intro": [
      "Bit into toasted sourdough and stopped mid-sentence over that really delicious taste:",
      "Fresh broth hits the spot on a cool evening with a really delicious taste:"
    ],
    "recall": "First bite stops the table - describe that really delicious taste:"
  },
  "really fun": {
    "intro": [
      "Renting bikes along the waterfront in {city} turned out really fun:",
      "Wasn't sure about the coastal day trip, yet the whole ride was really fun:"
    ],
    "recall": "Bike ride was a blast! What's the natural way to tell a friend it was 'really fun'?"
  },
  "really great": {
    "intro": [
      "Catching up over dinner with old friends always feels really great:",
      "That street corner bakery my roommate swore by is honestly really great:"
    ],
    "recall": "Loving the food or company? Call up the phrase for 'really great':"
  },
  "really hungry": {
    "intro": [
      "Strolled five miles around {city} without lunch and now I'm really hungry:",
      "Smell of garlic hitting the sidewalk just reminded me I'm really hungry:"
    ],
    "recall": "Stomach's growling loud. How do folks admit to being 'really hungry'?"
  },
  "really lovely": {
    "intro": [
      "Dusk light dancing across the harbor made the evening walk really lovely:",
      "Every tiny seaside lane we wandered down this afternoon felt really lovely:"
    ],
    "recall": "Harbor light at sunset - what's the phrase for 'really lovely'?"
  },
  "really pretty": {
    "intro": [
      "Painted wooden boats bobbing in the cove look really pretty from the pier:",
      "Pulled out my phone for one quick photo because the coastline looked really pretty:"
    ],
    "recall": "Coastline view steals the show. How do locals say 'really pretty'?"
  },
  "really tasty": {
    "intro": [
      "Picked up a warm street snack on impulse and wow, it's really tasty:",
      "Nothing fancy about this corner stall in {city}, yet every bite is really tasty:"
    ],
    "recall": "Street snack totally hits the spot. How do people around here say 'really tasty'?"
  },
  "relax before bed": {
    "intro": [
      "Brewing mint tea and putting my phone away helps me relax before bed:",
      "Twenty pages of a light novel is my favorite way to relax before bed:"
    ],
    "recall": "Easing into sleep with herbal tea - what's 'relax before bed'?"
  },
  "rest without pressure": {
    "intro": [
      "During a nonstop workweek, I dream of Saturday for resting without pressure:",
      "I earned a quiet Sunday afternoon to just rest without pressure:"
    ],
    "recall": "Zero errands on Sunday. What phrase means resting without pressure?"
  },
  "resting deeply": {
    "intro": [
      "Hot shower, clean sheets, no alarm tomorrow - tonight I'm resting deeply:",
      "After a draining week, crashing on the couch means finally resting deeply:"
    ],
    "recall": "More than a quick nap, what's the everyday way to express 'resting deeply'?"
  },
  "right here": {
    "intro": [
      "Tapping the counter map for a lost traveler, I smile and say right here:",
      "Don't bother walking another block - the bus stop we need is right here:"
    ],
    "recall": "Tap the exact spot on the map and say 'right here':"
  },
  "sandy shoreline spot": {
    "intro": [
      "If I leave early enough, I get that sandy shoreline spot almost to myself:",
      "Packed a towel and cold fruit for a whole afternoon at the sandy shoreline spot:"
    ],
    "recall": "Towel and sandals packed. What's that sandy shoreline spot called?"
  },
  "see you in a bit": {
    "intro": [
      "Headed out to grab groceries before dinner, I call back that I'll be back in a bit with:",
      "Meeting my buddy again in an hour, I just give a quick wave and say:"
    ],
    "recall": "Splitting up for an hour - what's the local goodbye for meeting again in a bit?"
  },
  "see you later": {
    "intro": [
      "Splitting up at the subway stairs after lunch, everyone waves and promises to catch up later with:",
      "Heading out of {coffeeSpot} while my friend stays behind, I wave and promise we'll catch up later:"
    ],
    "recall": "Quick memory check - what's the casual local goodbye for meeting up later?"
  },
  "see you next day": {
    "intro": [
      "Shutting my laptop at dusk, I tell my coworker I'll see them the next day:",
      "Calling it a night with plans already set for tomorrow, I say:"
    ],
    "recall": "Heading home till morning, what's the goodbye for meeting again the next day?"
  },
  "see you soon": {
    "intro": [
      "Never do a stiff goodbye with friends in {city} - to say we'll meet again soon, locals wave and say:",
      "Ending a quick phone call before the weekend, knowing we'll meet up soon, I sign off with:"
    ],
    "recall": "Warm goodbye wave - the local line for meeting again soon is:"
  },
  "see you tomorrow": {
    "intro": [
      "Locking up my bike after our evening hang, I call across the street that we'll meet again tomorrow:",
      "Neighbors who walk their dogs every morning part until tomorrow with:"
    ],
    "recall": "Same time next morning! Locals call across the street to part until tomorrow with:"
  },
  "shall we meet": {
    "intro": [
      "Both of us happen to be free after work, so I text and ask shall we meet:",
      "Been weeks since I caught up with my cousin in {city} - time to ask shall we meet:"
    ],
    "recall": "Both free after work? Locals text a friend 'shall we meet' with:"
  },
  "shall we meet up": {
    "intro": [
      "Done with errands early near {coffeeSpot}, so I text a buddy, shall we meet up:",
      "Weather is too nice to stay indoors - I drop my friend a casual shall we meet up:"
    ],
    "recall": "Free this afternoon? Ask a friend 'shall we meet up':"
  },
  "shall we order something": {
    "intro": [
      "We've been chatting over water for twenty minutes - time to ask shall we order something:",
      "Menus are open and everyone's peeking around, so I ask, shall we order something:"
    ],
    "recall": "Menus are open at the table - ask 'shall we order something':"
  },
  "shall we share something": {
    "intro": [
      "Portions at this spot in {city} are huge, so I ask my friend, shall we share something:",
      "Not quite hungry enough for a full plate, so I ask shall we share something:"
    ],
    "recall": "Portions look huge. Locals ask a friend 'shall we share something' with:"
  },
  "sharing a candid view": {
    "intro": [
      "Before admitting I'd rather stay in tonight, I soften it when sharing a candid view:",
      "Offering a friend real feedback without sounding harsh starts with sharing a candid view:"
    ],
    "recall": "About to be totally upfront, what's the opener for a candid view?"
  },
  "short five-minute pause": {
    "intro": [
      "Eyes glazing over at my screen, so I step outside for a short five-minute pause:",
      "Stretching my legs outside {coffeeSpot} for a short five-minute pause resets my brain:"
    ],
    "recall": "Away from the screen, what do locals call a short five-minute pause?"
  },
  "short walk away": {
    "intro": [
      "Skip the cab - that little bookshop is just a short walk away along this street:",
      "My go-to bakery in {city} sits only a short walk away from my front steps:"
    ],
    "recall": "Just along the same street, how do locals say 'short walk away'?"
  },
  "simply the best": {
    "intro": [
      "Cool sea air hitting my face at sunset is honestly simply the best:",
      "Seafood pulled fresh right off the harbor pier? Nothing beats it - simply the best:"
    ],
    "recall": "Nothing tops this view! How would someone here exclaim 'simply the best'?"
  },
  "sleep early": {
    "intro": [
      "Early train tomorrow morning, so I'm shutting off lights to sleep early:",
      "Favorite late-night text to send a tired friend is a reminder to sleep early:"
    ],
    "recall": "Big morning ahead - locals tell a friend to 'sleep early' with:"
  },
  "sleep well": {
    "intro": [
      "Clicking off the hallway lamp at night, I always call out sleep well:",
      "Last message I send before plugging in my phone is a warm sleep well:"
    ],
    "recall": "Wish a friend 'sleep well' as the lights go out:"
  },
  "slow and easy": {
    "intro": [
      "Pouring Sunday coffee with no alarms set keeps the morning slow and easy:",
      "Wandered through {city} with zero agenda, keeping the whole day slow and easy:"
    ],
    "recall": "Unhurried weekend vibe - what's the natural way to say 'slow and easy'?"
  },
  "so beautiful": {
    "intro": [
      "Rounded the cliff bend and the turquoise water looked so beautiful:",
      "Golden hour reflected on the bay always makes me whisper so beautiful:"
    ],
    "recall": "Turquoise bay ahead! Whisper the phrase for 'so beautiful':"
  },
  "so comfortable": {
    "intro": [
      "Sank into that worn armchair by the window and sighed, so comfortable:",
      "Pulling on a dry hoodie after a rainy walk feels so comfortable:"
    ],
    "recall": "Sinking right into the sofa, how do folks say 'so comfortable'?"
  },
  "so delicious": {
    "intro": [
      "Steam rose off the bowl and one spoonful had me saying so delicious:",
      "Chose a random stall in {city} by the line out front - turned out so delicious:"
    ],
    "recall": "That broth totally nails it. Exclaim 'so delicious' out loud:"
  },
  "so in the end": {
    "intro": [
      "We debated four restaurants for an hour, and so in the end we went next door:",
      "Landing a long rambling story for a friend, I hit the punchline with so in the end:"
    ],
    "recall": "Without peeking, what's the bridge phrase for 'so in the end'?"
  },
  "so tasty": {
    "intro": [
      "Crispy crust straight out of the oven makes a simple loaf so tasty:",
      "Sampled a warm bite at the corner market and immediately thought, so tasty:"
    ],
    "recall": "That warm sample was a winner - how do locals say 'so tasty'?"
  },
  "soft gentle rainfall": {
    "intro": [
      "Leave the heavy boots home - it's only a soft gentle rainfall that smells fresh:",
      "Wandering under trees in {city} feels peaceful during a soft gentle rainfall:"
    ],
    "recall": "Not a storm, just a drizzle. What's a soft gentle rainfall called?"
  },
  "some bread": {
    "intro": [
      "Popping into the corner shop before dinner just to grab some bread:",
      "Simmering soup on the stove always begs for tearing into some bread:"
    ],
    "recall": "Quick bakery stop before dinner - ask for 'some bread':"
  },
  "some coffee": {
    "intro": [
      "Three o'clock slump hit hard, so I'm stopping by {coffeeSpot} for some coffee:",
      "Morning doesn't officially begin until I head out for some coffee:"
    ],
    "recall": "Afternoon slump hits. How do people around here ask for 'some coffee'?"
  },
  "some notes": {
    "intro": [
      "Sat down at {coffeeSpot} with a pen to jot down some notes before my call:",
      "Listening to a podcast on the train, I scribbled some notes on my phone:"
    ],
    "recall": "Grabbing a pen before a call, what's the everyday way to say 'some notes'?"
  },
  "some warm tea": {
    "intro": [
      "Kettle's whistling in the kitchen because chilly nights call for some warm tea:",
      "Friends drop by after sunset and I immediately offer to steep some warm tea:"
    ],
    "recall": "Kettle's boiling at home. Locals offer a friend 'some warm tea' with:"
  },
  "sometime this afternoon": {
    "intro": [
      "Forget nailing down the exact minute - let's catch up sometime this afternoon:",
      "I might swing by {coffeeSpot} if I finish work early sometime this afternoon:"
    ],
    "recall": "Keep the timing loose and suggest 'sometime this afternoon':"
  },
  "sorry to trouble you": {
    "intro": [
      "Asking a busy clerk to reach the top shelf, I open with a polite apology for the bother:",
      "Knocking on a neighbor's door to borrow tape always starts with a polite sorry for the bother:"
    ],
    "recall": "Borrowing tape from a neighbor? Locals open with a polite sorry for the bother:"
  },
  "sounds good": {
    "intro": [
      "Dumplings at seven? My friend pitched it and I shot back sounds good:",
      "Each time a plan clicks without back-and-forth, all it takes is sounds good:"
    ],
    "recall": "Give me the casual way to agree with 'sounds good':"
  },
  "sounds great": {
    "intro": [
      "Saturday picnic by the park? Count me in - that honestly sounds great:",
      "Getting an invite I'm genuinely excited about calls for sounds great:"
    ],
    "recall": "Genuinely pumped for a picnic invite? Reply 'sounds great':"
  },
  "sounds like a plan": {
    "intro": [
      "Coffee at ten, market walk after - we fist-bumped on sounds like a plan:",
      "Finally everyone agreed on dinner in {city}, so we sealed it with sounds like a plan:"
    ],
    "recall": "Seal the weekend itinerary by saying 'sounds like a plan':"
  },
  "spot on, exactly": {
    "intro": [
      "A friend guessed the exact song stuck in my head and I pointed, spot on, exactly:",
      "Someone sums up what I meant word for word - I jump right in with spot on, exactly:"
    ],
    "recall": "Someone nails my exact thought. How would someone here say 'spot on, exactly'?"
  },
  "starting to leave": {
    "intro": [
      "Skies cleared up outside, so I grab my coat - we're starting to leave:",
      "Paying the bill at {coffeeSpot} and gathering bags means we're starting to leave:"
    ],
    "recall": "Coats on by the door, what's the phrase for starting to leave?"
  },
  "starting to want food": {
    "intro": [
      "Past noon already and passing that bakery has me starting to want food:",
      "Not starving yet, just casually telling my buddy I'm starting to want food:"
    ],
    "recall": "Lunchtime's creeping up. What's the natural way to say they're starting to want food?"
  },
  "staying focused": {
    "intro": [
      "Popped in my earbuds at {coffeeSpot} and finally locked into staying focused:",
      "Closing twenty browser tabs is my secret trick for actually staying focused:"
    ],
    "recall": "Earbuds in at the table - what's the phrase for 'staying focused'?"
  },
  "step by step": {
    "intro": [
      "Huge to-do list looks way calmer once I tackle it step by step:",
      "Learning a new language in {city} happens one chat at a time, step by step:"
    ],
    "recall": "No leaping ahead. Remind me how to say 'step by step'?"
  },
  "straight ahead": {
    "intro": [
      "Can't miss the train station from here - just keep walking straight ahead:",
      "Traveler asks where the market entrance is and I point straight ahead:"
    ],
    "recall": "Before we keep walking, how do folks point and say 'straight ahead'?"
  },
  "stroll outside calmly": {
    "intro": [
      "Clearing my head after lunch works fastest when I stroll outside calmly:",
      "Breezy avenues in {city} practically beg for an hour to stroll outside calmly:"
    ],
    "recall": "Fresh air beckons! What's the invite to stroll outside calmly?"
  },
  "strong surprised reaction": {
    "intro": [
      "My buddy ran into an old neighbor across the world, so I drop a strong surprised reaction:",
      "Wild plot twist over dinner always pulls out this instant, strong surprised reaction:"
    ],
    "recall": "Wild news hits the table - give that strong surprised reaction:"
  },
  "suggesting shared food": {
    "intro": [
      "Neither of us wants a massive entree, so I lean in suggesting shared food:",
      "At a tapas bar in {city}, half the fun starts with suggesting shared food:"
    ],
    "recall": "Eyeing two appetizers? Use the line for suggesting shared food:"
  },
  "sure, sounds good": {
    "intro": [
      "Housemate asked if I want noodles down the street - I said sure, sounds good:",
      "Easygoing way to agree when a friend picks the spot is simply sure, sounds good:"
    ],
    "recall": "Agree effortlessly to a dinner idea with 'sure, sounds good':"
  },
  "swim for a bit": {
    "intro": [
      "Water by the cove looks crystal clear today - I'm jumping in to swim for a bit:",
      "Tossing my sandals on the towel, I tell my friend I'll go swim for a bit:"
    ],
    "recall": "Sandals off by the cove, how do locals say 'swim for a bit'?"
  },
  "take a breather": {
    "intro": [
      "Staring at spreadsheets for two hours means it's time to step out and take a breather:",
      "Busy mornings at {coffeeSpot} flow way better when I pause to take a breather:"
    ],
    "recall": "Brain needs five minutes. How do people around here suggest to 'take a breather'?"
  },
  "take a walk": {
    "intro": [
      "Sun dipped low over {city}, making it the ideal excuse to go take a walk:",
      "Full after dinner? Nothing beats heading out the front door to take a walk:"
    ],
    "recall": "Stretching the legs after dinner - what's 'take a walk'?"
  },
  "take good care": {
    "intro": [
      "Hugging a friend goodbye before their trip, I always add take good care:",
      "Hearing a neighbor caught a cold, I part ways warmly with take good care:"
    ],
    "recall": "Parting warmly before a trip, what's the everyday way to say 'take good care'?"
  },
  "take it easy": {
    "intro": [
      "Friday evening arrives and every friend in {city} tells each other take it easy:",
      "Waving goodbye to a coworker after a hectic week, I always say take it easy:"
    ],
    "recall": "Works as rest advice or goodbye - give me 'take it easy':"
  },
  "take it slow": {
    "intro": [
      "Jet-lagged on day one of a trip? Best advice I give myself is take it slow:",
      "Zero prize for rushing through Sunday morning - just sip and take it slow:"
    ],
    "recall": "Dial back the tempo and tell a friend 'take it slow':"
  },
  "take your time": {
    "intro": [
      "Buddy's still tying their shoes by the door, so I lean back and tell them there's zero hurry:",
      "Our server sets down menus at {coffeeSpot} with a warm smile, telling us not to rush:"
    ],
    "recall": "Telling a buddy there's zero hurry, the local way:"
  },
  "taking a breather": {
    "intro": [
      "Stepped onto the patio outside {coffeeSpot} for fresh air - just taking a breather:",
      "Coworker saw me staring out the window with tea and I grinned, taking a breather:"
    ],
    "recall": "Stretching by the glass? Locals tell a friend they're 'taking a breather' with:"
  },
  "taking a rest": {
    "intro": [
      "Kicked my shoes off after climbing those hills in {city} - officially taking a rest:",
      "Midday sun got fierce, so I stretched out on a shaded bench, taking a rest:"
    ],
    "recall": "Recharging on a shaded bench, how would someone here say 'taking a rest'?"
  },
  "talk soon": {
    "intro": [
      "Battery's at two percent mid-call, so I wrap up quick with talk soon:",
      "Entering the subway tunnel where signal drops, I sign off with talk soon:"
    ],
    "recall": "Phone's about to die! Sign off fast with 'talk soon':"
  },
  "talk to you later": {
    "intro": [
      "Hanging up after catching up with my sister, I always end with a 'talk later':",
      "Gotta run into a meeting, so I sign off the voice note with a quick 'talk later':"
    ],
    "recall": "Wrapping up a voice note, what's the local 'talk later' sign-off?"
  },
  "text me later": {
    "intro": [
      "Going our separate ways before dinner plans are set, I call out text me later:",
      "Undecided on tonight's movie? Wave goodbye and drop a quick text me later:"
    ],
    "recall": "Figure out tonight over messages by saying 'text me later':"
  },
  "text me when home": {
    "intro": [
      "Walking a friend to their late cab in {city}, I always add text me when home:",
      "Sweetest parting line after a late night out is reminding someone text me when home:"
    ],
    "recall": "When dinner wraps up late, what's the natural way to say 'text me when home'?"
  },
  "thank you": {
    "intro": [
      "Cashier slides my mug across the counter at {coffeeSpot} and I smile, thank you:",
      "Handed a warm bag of fruit at the stall, I look up and say thank you:"
    ],
    "recall": "Barista slides over a fresh cup. What's the classic local thanks?"
  },
  "thank you very much": {
    "intro": [
      "Shopkeeper threw in an extra sweet roll for free, so I beamed thank you very much:",
      "Local walked two blocks just to show me the way - that deserves thank you very much:"
    ],
    "recall": "Extra-warm gratitude for real kindness - the local 'thanks very much' is:"
  },
  "thanks a million": {
    "intro": [
      "Pal drove me to the airport at six in the morning - that earns thanks a million:",
      "Neighbor watered my plants all week while I traveled, so I said thanks a million:"
    ],
    "recall": "Huge favor from a pal! How do folks say 'thanks a million'?"
  },
  "thanks a ton": {
    "intro": [
      "Roomie picked up my coffee order before I even arrived, so I grinned thanks a ton:",
      "Teammate saved me an hour of digging for a link and I replied thanks a ton:"
    ],
    "recall": "Big casual gratitude for a buddy - drop 'thanks a ton':"
  },
  "thanks so much": {
    "intro": [
      "The baker slipped an extra roll into my bag, so I grinned and said thanks so much:",
      "Our server at {coffeeSpot} saved my favorite sunny corner, earning a thanks so much:"
    ],
    "recall": "How do locals warmly tell someone 'thanks so much' here?"
  },
  "that is awesome": {
    "intro": [
      "My roommate just landed concert tickets for Friday - I beamed and said that is awesome:",
      "Hearing my buddy got a surprise day off made me blurt out that is awesome - try:"
    ],
    "recall": "What do locals blurt out to say 'that is awesome'?"
  },
  "that is great": {
    "intro": [
      "Heard the weekend street fair is back in {city}, and I smiled saying that is great:",
      "Just heard from my cousin that our flights match up - to say that is great, try:"
    ],
    "recall": "Quick check - how do folks react with 'that is great'?"
  },
  "that is perfect": {
    "intro": [
      "Meeting at noon right outside {coffeeSpot} fits my day - for that is perfect, go with:",
      "Found my exact shoe size sitting on the clearance rack and laughed, that is perfect:"
    ],
    "recall": "Remember how people here say 'that is perfect'?"
  },
  "that is really great": {
    "intro": [
      "Found out my neighbor's dog finally recovered, so I told her that is really great:",
      "Whenever a friend shares big news over lunch, I reply with that is really great:"
    ],
    "recall": "Quick memory check - how do people around here say 'that is really great'?"
  },
  "that is wonderful": {
    "intro": [
      "My sister just called about her new place in {city} - for that is wonderful, say:",
      "Learning an old friend is visiting next month calls for a heartfelt that is wonderful:"
    ],
    "recall": "Give me the local way to say 'that is wonderful':"
  },
  "that sounds good": {
    "intro": [
      "Tacos by the river after work? Count me in - to agree with that sounds good, folks say:",
      "If a buddy pitches late brunch at {coffeeSpot}, I always answer with that sounds good:"
    ],
    "recall": "Agreeing with a plan - what's the everyday way to say 'that sounds good'?"
  },
  "that sounds great": {
    "intro": [
      "A buddy suggested biking out to the cliffs tomorrow, so I texted back that sounds great:",
      "Catching sunset drinks on the rooftop? I immediately jump in with that sounds great:"
    ],
    "recall": "Still got the local reaction for 'that sounds great'?"
  },
  "that works for me": {
    "intro": [
      "Pushing dinner back half an hour actually helps - for that works for me, I'd say:",
      "Seven o'clock by the fountain fits my schedule fine, so I tell them that works for me:"
    ],
    "recall": "Quick memory check - how would someone here say 'that works for me'?"
  },
  "the beach": {
    "intro": [
      "Packed my sunglasses and towel because I'm heading for the beach - folks call it:",
      "Nothing beats kicking off sneakers on warm sand at the beach - the local word is:"
    ],
    "recall": "Wait, what do people around here call 'the beach'?"
  },
  "the bill": {
    "intro": [
      "Plates are cleared and I'm ready for the bill - around here 'the bill' is:",
      "Long dinners in {city} end with waving to our waiter for the bill - people call it:"
    ],
    "recall": "Pop quiz - what is the local word for 'the bill'?"
  },
  "the bill please": {
    "intro": [
      "Ready to head out after dessert, so I catch our waiter's eye for the bill please:",
      "Finishing our last sips at {coffeeSpot}, I give a friendly wave for the bill please:"
    ],
    "recall": "Real quick, what's the natural way to ask a server for 'the bill please'?"
  },
  "the boat": {
    "intro": [
      "Standing down by the wooden pier, I watched the boat rock gently - they call it:",
      "Grabbed my windbreaker before climbing aboard the boat - here 'the boat' is:"
    ],
    "recall": "Remind me what folks along the harbor call 'the boat'?"
  },
  "the bread": {
    "intro": [
      "Smelled fresh loaves half a block away and went straight in for the bread - that's:",
      "Dinner at my place starts by tearing off warm chunks of the bread - people call it:"
    ],
    "recall": "Catch me up - what do locals call 'the bread'?"
  },
  "the breeze": {
    "intro": [
      "Cracked my bedroom window wide open just to feel the breeze - locals call it:",
      "Climbing steep hills in {city} gets way easier once the breeze hits - what I hear is:"
    ],
    "recall": "Before we move on, what's the local word for 'the breeze'?"
  },
  "the check": {
    "intro": [
      "Our waiter dropped a little leather folder with the check - around here folks call it:",
      "Splitting dinner with three friends always starts by scanning the check - here it's:"
    ],
    "recall": "Quick memory check - what do locals call 'the check'?"
  },
  "the check please": {
    "intro": [
      "Done with pancakes and ready to explore town, so I politely ask for the check please:",
      "Making eye contact across the dining room, I ask our server for the check please:"
    ],
    "recall": "Dinner's done - how do folks ask 'the check please'?"
  },
  "the coast": {
    "intro": [
      "Drove two hours west with the windows down just to reach the coast - people call it:",
      "Summer weekends always pull me out toward the coast for salt air - here 'the coast' is:"
    ],
    "recall": "Hit me with the local word for 'the coast':"
  },
  "the couch": {
    "intro": [
      "Kicked off my boots the second I got home and melted onto the couch - they call it:",
      "Rainy Sunday movies only feel right when I'm curled up on the couch - here that's:"
    ],
    "recall": "Tell me again what people here call 'the couch':"
  },
  "the dinner": {
    "intro": [
      "Garlic and roasted herbs drifting from the stove got me hyped for the dinner - it's:",
      "Friends came over starving at seven, and thankfully the dinner was hot - call it:"
    ],
    "recall": "Quick memory check - what do locals call 'the dinner'?"
  },
  "the ferry": {
    "intro": [
      "Sprinted down the dock with my backpack so I wouldn't miss the ferry - locals call it:",
      "Crossing the bay on the ferry beats sitting in bridge traffic - here 'the ferry' is:"
    ],
    "recall": "Think back - what is the local word for 'the ferry'?"
  },
  "the job": {
    "intro": [
      "Wrapped up my final email at six and felt completely done with the job - they call it:",
      "Celebrated with fresh pastries after hearing my friend got the job - here 'the job' is:"
    ],
    "recall": "One quick test - what do folks here call 'the job'?"
  },
  "the kitchen": {
    "intro": [
      "Half my mornings start barefoot on the cool tile in the kitchen - people call it:",
      "Somehow every house hangout I host ends up packed inside the kitchen - here it's:"
    ],
    "recall": "Name the local word for 'the kitchen' right now:"
  },
  "the laptop": {
    "intro": [
      "Snagged an outlet seat at {coffeeSpot} and popped open the laptop - folks call it:",
      "Packed my charger in my tote so the laptop wouldn't die mid-afternoon - here it's:"
    ],
    "recall": "Got the local word for 'the laptop' handy?"
  },
  "the night": {
    "intro": [
      "Streetlamps flickering on across {city} always make me love the night - locals say:",
      "Once the heat drops and crickets start chirping, I enjoy the night - the word is:"
    ],
    "recall": "What's the local word for 'the night'?"
  },
  "the notebook": {
    "intro": [
      "Jotting down new words at {coffeeSpot} is way easier with the notebook - call it:",
      "I keep a pen clipped right onto the notebook in my bag - locals call 'the notebook':"
    ],
    "recall": "Hold on, what do folks around here call 'the notebook'?"
  },
  "the park": {
    "intro": [
      "Brought a sandwich out under the shade trees at the park today - people call it:",
      "Whenever my legs feel stiff from sitting, I jog loops around the park - here that's:"
    ],
    "recall": "Help me out - what's the local word for 'the park'?"
  },
  "the rain": {
    "intro": [
      "Ducked under a bakery awning while the rain drummed on the pavement - they call it:",
      "Left my umbrella behind, and sure enough the rain started five minutes later - it's:"
    ],
    "recall": "Let me see if the local word for 'the rain' comes back:"
  },
  "the road": {
    "intro": [
      "Looked both ways twice before stepping across the road in {city} - folks call it:",
      "Following the road past the olive grove led straight into town - here 'the road' is:"
    ],
    "recall": "Back to earlier - what do people here call 'the road'?"
  },
  "the same thing please": {
    "intro": [
      "My friend's iced latte at {coffeeSpot} looked so good I asked for the same thing please:",
      "Too indecisive to read the full menu, so I pointed and said the same thing please:"
    ],
    "recall": "Imagine copying a friend's order - say 'the same thing please':"
  },
  "the sea": {
    "intro": [
      "Salty air hit my face the minute our train rounded the bend by the sea - call it:",
      "Sitting on the cliff wall watching sunlight sparkle across the sea - locals call it:"
    ],
    "recall": "Try calling back the local word for 'the sea':"
  },
  "the seat": {
    "intro": [
      "Spotted an open corner by the sunny window at {coffeeSpot} and grabbed the seat - it's:",
      "Draped my scarf over the seat so nobody took it while I ordered - folks call it:"
    ],
    "recall": "Let's see if the word for 'the seat' comes back:"
  },
  "the shoreline": {
    "intro": [
      "Strolled barefoot along the shoreline while gentle waves washed past - people call it:",
      "Collecting smooth pebbles along the shoreline kept me busy an hour - here that's:"
    ],
    "recall": "Quiz time - what do locals call 'the shoreline'?"
  },
  "the station": {
    "intro": [
      "Checked my watch twice because I needed to reach the station by nine - they call it:",
      "Told my buddy to wait by the flower stand outside the station in {city} - it's:"
    ],
    "recall": "On the spot - what is the local word for 'the station'?"
  },
  "the street": {
    "intro": [
      "Heard a guitar player echoing down the street while carrying groceries - folks call it:",
      "Cafes spill right onto the street every evening in {city} - locals call 'the street':"
    ],
    "recall": "Flashback - what do people around here call 'the street'?"
  },
  "the subway": {
    "intro": [
      "Skipped the gridlock upstairs and hopped straight onto the subway - people call it:",
      "Taking the subway across {city} saves me thirty minutes easily - here 'the subway' is:"
    ],
    "recall": "Drop the local word for 'the subway' right now:"
  },
  "the sun": {
    "intro": [
      "Squinted stepping out the front door because the sun was blazing bright - call it:",
      "Pulled my chair two feet left just to sit directly in the sun - locals call it:"
    ],
    "recall": "Throw out the local word for 'the sun':"
  },
  "the sunshine": {
    "intro": [
      "Three gray days finally broke, and soaking up the sunshine felt unreal - they call it:",
      "Opened every curtain in my place to let the sunshine pour in - here 'the sunshine' is:"
    ],
    "recall": "Bring back the local word for 'the sunshine':"
  },
  "the table": {
    "intro": [
      "Set my iced coffee and pastry down on the table by the patio rail - people call it:",
      "Our server wiped down the table before we sat at {coffeeSpot} - here 'the table' is:"
    ],
    "recall": "Walk me through the local word for 'the table':"
  },
  "the train": {
    "intro": [
      "Coffee in one hand, suitcase in the other, I made it onto the train - folks call it:",
      "Watching hills roll past from my window seat on the train beats driving - call it:"
    ],
    "recall": "Memory check on the word for 'the train' - what is it?"
  },
  "the water": {
    "intro": [
      "Dipped my toes off the dock to test how chilly the water felt today - people call it:",
      "Clear turquoise waves made me want to dive right into the water - here 'the water' is:"
    ],
    "recall": "By the harbor - what's the word for 'the water'?"
  },
  "the weather": {
    "intro": [
      "Glanced at my phone before grabbing a coat to see how the weather looked - call it:",
      "Small talk in {city} almost always kicks off with the weather - locals call it:"
    ],
    "recall": "Picture chatting outside - what do folks call 'the weather'?"
  },
  "the wind": {
    "intro": [
      "Held onto my baseball cap while the wind whipped around the corner - folks call it:",
      "Zipped my hoodie all the way up because the wind had a real bite - here 'the wind' is:"
    ],
    "recall": "Fast refresh - what's the local word for 'the wind'?"
  },
  "the work": {
    "intro": [
      "Once I knock out the work on my list, the whole evening is mine - people call it:",
      "Shut my planner after finishing the work I brought to {coffeeSpot} - here that's:"
    ],
    "recall": "Talking about 'the work' - what's the word?"
  },
  "this street": {
    "intro": [
      "I always recognize this street by the old blue bakery sign on the corner - it's:",
      "Cutting down this street gets us back to {coffeeSpot} twice as fast - folks say:"
    ],
    "recall": "How do locals point out 'this street' while walking?"
  },
  "this way": {
    "intro": [
      "A kind shopkeeper pointed past the fountain and motioned me this way - locals say:",
      "Follow me around the bike rack, our shortcut goes right this way - locals say:"
    ],
    "recall": "What do locals say when pointing someone 'this way'?"
  },
  "to be honest": {
    "intro": [
      "Confessing to my friend that I forgot my umbrella again starts with to be honest:",
      "When they asked if I actually loved that salty soup, I started with to be honest:"
    ],
    "recall": "How do folks kick off with 'to be honest'?"
  },
  "to cook": {
    "intro": [
      "Picked up fresh basil at the market because I'm excited to cook tonight - folks use:",
      "Even after a long day, putting on music to cook relaxes me - here 'to cook' is:"
    ],
    "recall": "Remember how people around here say 'to cook'?"
  },
  "to cook food": {
    "intro": [
      "The fridge is stocked and my apron's on, finally ready to cook food - locals say:",
      "Sunday afternoons are my favorite time to cook food for the week - people here say:"
    ],
    "recall": "What's the local phrase for 'to cook food'?"
  },
  "to eat": {
    "intro": [
      "Skipped breakfast by mistake, so right now all I want is to eat - the local verb is:",
      "Passing the market grills in {city} instantly makes me ready to eat - folks say:"
    ],
    "recall": "How do locals say the verb 'to eat'?"
  },
  "to eat a meal": {
    "intro": [
      "Snacks won't cut it anymore, I need to sit down to eat a meal - locals phrase it:",
      "Meeting my cousin at seven so we can sit and eat a meal - here 'to eat a meal' is:"
    ],
    "recall": "Give me the local phrase for 'to eat a meal':"
  },
  "to finish up": {
    "intro": [
      "One last slide left on my screen before I manage to finish up - people here say:",
      "Give me ten minutes at {coffeeSpot} to finish up this note, then I'm free - it's:"
    ],
    "recall": "Still got the local phrase for 'to finish up'?"
  },
  "to focus": {
    "intro": [
      "Popped in my earbuds at {coffeeSpot} so it's easier to focus - the local verb is:",
      "Flipping my phone face down is the only way I manage to focus - folks here say:"
    ],
    "recall": "Refresh my memory - how do people here say 'to focus'?"
  },
  "to go": {
    "intro": [
      "Running late, so I ordered my cappuccino at {coffeeSpot} to go - for 'to go', say:",
      "At the street stall I asked for two warm empanadas packed up to go - they say:"
    ],
    "recall": "Pop quiz - how do people around here order coffee or food 'to go'?"
  },
  "to go walk": {
    "intro": [
      "Sunlight broke through the clouds, making me itch to go walk outside - folks say:",
      "Staring at screens all morning made me step out to go walk - here 'to go walk' is:"
    ],
    "recall": "Remind me how folks here say 'to go walk'?"
  },
  "to rest": {
    "intro": [
      "Walked twelve miles around {city} today, and my feet are begging to rest - locals say:",
      "Closing my eyes twenty minutes to rest resets my whole mood - here 'to rest' is:"
    ],
    "recall": "Catch me up - how do locals say 'to rest'?"
  },
  "to rest well": {
    "intro": [
      "Fresh sheets and an early bedtime are my favorite recipe to rest well - folks say:",
      "Turned off my morning alarm after a packed week just to rest well - people say:"
    ],
    "recall": "Before we move on, how do people say 'to rest well'?"
  },
  "to sleep": {
    "intro": [
      "By ten thirty my brain shuts down and all I want is to sleep - the local verb is:",
      "Long hike today left me totally ready to crash - here 'to sleep' is simply:"
    ],
    "recall": "Memory check - how do folks say 'to sleep'?"
  },
  "to stay focused": {
    "intro": [
      "Lively chatter around me makes it tough, so I breathe to stay focused - people say:",
      "Black coffee at {coffeeSpot} is how I manage to stay focused - locals phrase it:"
    ],
    "recall": "Hit me with the local phrase for 'to stay focused':"
  },
  "to stroll": {
    "intro": [
      "No destination in mind tonight, I just feel like going out to stroll - folks say:",
      "Golden hour in {city} was practically invented for going out to stroll - try:"
    ],
    "recall": "Tell me again how locals say 'to stroll':"
  },
  "to swim": {
    "intro": [
      "Clear blue water by the pier looked so good I jumped right in to swim - locals use:",
      "Left my flip-flops by a rock and waded out to swim - here 'to swim' is simply:"
    ],
    "recall": "What's the local verb for 'to swim'?"
  },
  "to take a walk": {
    "intro": [
      "Finished lunch and asked my buddy if he wanted to take a walk - folks here say:",
      "Whenever my head feels foggy, stepping out to take a walk fixes it - people say:"
    ],
    "recall": "Think back - how do people here say 'to take a walk'?"
  },
  "to take away": {
    "intro": [
      "Grabbing pastries for the train ride, so I tell the cashier to take away - ask with:",
      "Eating in the square instead of inside {coffeeSpot}? Ask for it to take away:"
    ],
    "recall": "One quick test - what's the everyday way to ask for food 'to take away'?"
  },
  "to the beach": {
    "intro": [
      "Threw sunscreen in my tote because we're driving out to the beach - locals say:",
      "Any warm Saturday in {city}, half my friends head straight to the beach - it's:"
    ],
    "recall": "Toss out the local phrase for 'to the beach':"
  },
  "to travel": {
    "intro": [
      "Packing light with one carry-on makes it so much easier to travel - folks here say:",
      "Every spring I start sketching rail routes because I love to travel - locals use:"
    ],
    "recall": "Got the local verb for 'to travel' handy?"
  },
  "to travel around": {
    "intro": [
      "Took two weeks off this autumn just to travel around by rail - people here say:",
      "Renting a tiny car gives us freedom to travel around between towns - here that's:"
    ],
    "recall": "What's the local way to say 'to travel around'?"
  },
  "to unwind": {
    "intro": [
      "Brewing chamomile tea on the sofa is my favorite way to unwind - locals phrase it:",
      "Once Friday evening hits, I silence work alerts and take time to unwind - folks say:"
    ],
    "recall": "Hold on, how do people here say 'to unwind'?"
  },
  "to unwind calmly": {
    "intro": [
      "Soft lamps on, shoes off - tonight I just want to unwind calmly - people here say:",
      "Reading ten pages in bed is my favorite way to unwind calmly - locals phrase it:"
    ],
    "recall": "Help me out - what's the phrase for 'to unwind calmly'?"
  },
  "to walk": {
    "intro": [
      "Skies are too nice for a cab, so I'd way rather choose to walk - the local verb is:",
      "Everything around {city} feels ten minutes away when I decide to walk - folks say:"
    ],
    "recall": "Let me see if the local way to say 'to walk' comes back:"
  },
  "today": {
    "intro": [
      "Somehow I squeezed coffee, errands, and a run all into today - here 'today' is:",
      "Asked my friend if she's free for lunch at {coffeeSpot} today - locals call it:"
    ],
    "recall": "Back to earlier - what's the local word for 'today'?"
  },
  "together now": {
    "intro": [
      "Weeks of trading texts finally paid off - being together now feels awesome, folks say:",
      "All four of us landed at the same table together now - here 'together now' is:"
    ],
    "recall": "Try calling back how locals say 'together now':"
  },
  "tomorrow": {
    "intro": [
      "Too tired to cook tonight, so I'm saving that pasta for tomorrow - here 'tomorrow' is:",
      "Texted my buddy to lock in our early museum plan for tomorrow - people call it:"
    ],
    "recall": "Let's see if the word for 'tomorrow' comes back:"
  },
  "totally worth it": {
    "intro": [
      "Climbed three hundred stone stairs for that sunset view - totally worth it, folks say:",
      "Waiting fifteen minutes in line at {coffeeSpot} for fresh pie was totally worth it:"
    ],
    "recall": "Call up the local phrase for 'totally worth it':"
  },
  "totally, for sure": {
    "intro": [
      "Need a hand carrying those market bags upstairs? I answer totally, for sure:",
      "Pals asked if I'm still down for Friday bowling - for totally, for sure, go with:"
    ],
    "recall": "On the spot - how do locals say 'totally, for sure'?"
  },
  "two warm croissants": {
    "intro": [
      "Stepping up to the bakery glass, I smile and order two warm croissants - ask with:",
      "Splitting breakfast at {coffeeSpot} starts with asking for two warm croissants:"
    ],
    "recall": "Real quick, how would someone here order 'two warm croissants'?"
  },
  "unhurried stretch of time": {
    "intro": [
      "Sunday afternoon gave us a rare unhurried stretch of time - locals call that:",
      "Best hangs give us an unhurried stretch of time with zero clock-watching - it's:"
    ],
    "recall": "Quick rewind - how do folks name an 'unhurried stretch of time'?"
  },
  "very beautiful": {
    "intro": [
      "Pink light over the harbor made me whisper that the view is very beautiful - folks say:",
      "Stopped mid-stride on the coastal trail because those cliffs looked very beautiful:"
    ],
    "recall": "Drop the local phrase for 'very beautiful' right now:"
  },
  "very close": {
    "intro": [
      "Good news, the tram stop is two minutes away, so it's very close - locals say:",
      "Found an apartment right around the corner from {coffeeSpot} - for very close, use:"
    ],
    "recall": "Throw out the local words for 'very close':"
  },
  "very close distance": {
    "intro": [
      "Don't bother calling a cab, the market sits at a very close distance - folks say:",
      "Checked the map and laughed because the plaza is a very close distance away:"
    ],
    "recall": "Bring back how locals describe a 'very close distance':"
  },
  "very cold": {
    "intro": [
      "Saw my breath in the air stepping outside this morning - for very cold, people say:",
      "Pulled my scarf over my nose because the winter air turned very cold - locals say:"
    ],
    "recall": "Walk me through how people here say 'very cold':"
  },
  "very delicious": {
    "intro": [
      "One bite of that roasted garlic flatbread and I nodded saying very delicious:",
      "Told the street vendor his mango sorbet was very delicious - around here that's:"
    ],
    "recall": "Memory check on 'very delicious' - what's the natural way to say it?"
  },
  "very far": {
    "intro": [
      "Traced the walking route across {city} and realized it's very far - locals say:",
      "Thought that lighthouse was nearby until I saw it's actually very far - I'd say:"
    ],
    "recall": "A spot isn't walkable - how do folks say 'very far'?"
  },
  "very gladly": {
    "intro": [
      "When my neighbor needed a cat-sitter for the weekend, I replied very gladly:",
      "Inviting me over for homemade soup always gets an instant very gladly - folks say:"
    ],
    "recall": "Accepting an invite - how do locals say 'very gladly'?"
  },
  "very warm": {
    "intro": [
      "Tossed my sweater over my shoulder by noon because it got very warm - people say:",
      "Sitting on the sunny terrace in {city} made the afternoon feel very warm - it's:"
    ],
    "recall": "Fast refresh - how do locals say 'very warm'?"
  },
  "wait a moment": {
    "intro": [
      "Uh oh, my shoelace came undone at the crosswalk, so I called out wait a moment - try:",
      "Digging for my transit card at the gate, I smiled and told my buddy wait a moment:"
    ],
    "recall": "Needing someone to pause, how do people around here say 'wait a moment'?"
  },
  "want to go": {
    "intro": [
      "Seeing ferry photos from the islands made me tell my friend I want to go - folks say:",
      "Whenever someone pitches a coastal trip, 'want to go' slips right out - here it's:"
    ],
    "recall": "What's the everyday way to tell friends they 'want to go'?"
  },
  "warm and cozy": {
    "intro": [
      "Rain tapping the glass while candles glow inside feels so warm and cozy - people say:",
      "Stepping from chilly wind into {coffeeSpot} felt instantly warm and cozy - it's:"
    ],
    "recall": "What do people here say for 'warm and cozy'?"
  },
  "warm and inviting": {
    "intro": [
      "Soft lighting and fresh bread made my friend's dining room feel warm and inviting:",
      "Passing that little corner bistro in {city}, the glow looks warm and inviting:"
    ],
    "recall": "Quick check - how do locals describe 'warm and inviting'?"
  },
  "warm bedtime wish": {
    "intro": [
      "Flicking off the hallway lamp, I always leave folks with a warm bedtime wish like:",
      "Heading off to sleep after hanging out, send everyone a warm bedtime wish:"
    ],
    "recall": "Remember how to give someone a 'warm bedtime wish'?"
  },
  "warm bright sun": {
    "intro": [
      "Stepped onto the balcony squinting happily at the warm bright sun - locals call it:",
      "Nothing lifts my mood on a walk faster than a warm bright sun overhead - call that:"
    ],
    "recall": "What's the local phrase for 'warm bright sun'?"
  },
  "warm casual goodbye": {
    "intro": [
      "Waving from the corner after coffee, I always toss back a warm casual goodbye:",
      "Parting ways with friends outside {coffeeSpot} calls for a warm casual goodbye:"
    ],
    "recall": "What's a 'warm casual goodbye' with friends around here?"
  },
  "warm coffee cup": {
    "intro": [
      "Wrapping both cold hands around a warm coffee cup wakes me right up - locals say:",
      "At {coffeeSpot} on crisp mornings, nothing beats a warm coffee cup - around here it's:"
    ],
    "recall": "Give me the local words for a 'warm coffee cup':"
  },
  "warm evening meal": {
    "intro": [
      "Coming home hungry after dusk, I crave a comforting warm evening meal - call that:",
      "Sharing a warm evening meal around a small kitchen table beats everything - it's:"
    ],
    "recall": "Still got the local phrase for a 'warm evening meal'?"
  },
  "warm friendly thanks": {
    "intro": [
      "The fruit vendor slipped in a ripe peach, so I gave him a warm friendly thanks:",
      "Getting my order handed over with a grin calls for a warm friendly thanks like:"
    ],
    "recall": "Wait, how would someone here give a 'warm friendly thanks' here?"
  },
  "warm morning greeting": {
    "intro": [
      "Passing my neighbor on the stairs at eight starts with a warm morning greeting:",
      "Walking into {coffeeSpot} at sunrise, everyone trades a warm morning greeting:"
    ],
    "recall": "Pop quiz - what's a 'warm morning greeting' in town?"
  },
  "warm morning hello": {
    "intro": [
      "Opening the bakery door at seven, I brighten the room with a warm morning hello:",
      "Jogging past familiar faces in {city}, I always call out a warm morning hello:"
    ],
    "recall": "Real quick, how do locals say a 'warm morning hello'?"
  },
  "warm polite thanks": {
    "intro": [
      "Someone held the heavy station door for me, so I gave a warm polite thanks:",
      "Clear street directions from a helpful local deserve a warm polite thanks like:"
    ],
    "recall": "Remind me how to offer a 'warm polite thanks' here?"
  },
  "warm tea": {
    "intro": [
      "Feeling a scratchy throat after a windy walk, I brewed some warm tea - call it:",
      "Nothing settles my afternoon at {coffeeSpot} quite like a mug of warm tea - it's:"
    ],
    "recall": "Catch me up - how do locals ask for 'warm tea'?"
  },
  "we bumped into each other": {
    "intro": [
      "Small world in {city} - explaining how we bumped into each other, locals say:",
      "Telling my roommate how I met an old coworker, 'we bumped into each other' is:"
    ],
    "recall": "Before we move on, what's the natural way to say 'we bumped into each other'?"
  },
  "we have enough time": {
    "intro": [
      "Checked the departure board and relaxed - we have enough time for coffee, folks say:",
      "No need to sprint down the platform, we have enough time - locals reassure with:"
    ],
    "recall": "Memory check - how do folks say 'we have enough time'?"
  },
  "what a coincidence": {
    "intro": [
      "My friend and I booked the exact same train car by chance - what a coincidence:",
      "Spotting my neighbor across town at {coffeeSpot} made me laugh, what a coincidence:"
    ],
    "recall": "Hit me with how locals react with 'what a coincidence':"
  },
  "what a day": {
    "intro": [
      "Blue skies, breeze off the bay, zero clouds - I stretched and sighed what a day:",
      "Heading home at golden hour in {city}, I grinned at my friend and said what a day:"
    ],
    "recall": "Tell me again how people exclaim 'what a day':"
  },
  "what a good day": {
    "intro": [
      "Everything clicked from morning coffee to sunset stroll - for what a good day, use:",
      "Stepping into the park under crisp autumn light made me smile, what a good day:"
    ],
    "recall": "How do folks exclaim 'what a good day'?"
  },
  "what a nice day": {
    "intro": [
      "Not too hot, not too chilly - chatting outside in {city}, folks say what a nice day:",
      "Stopped by a bench to watch the ducks and remarked what a nice day - people say:"
    ],
    "recall": "Think back - how do folks say 'what a nice day'?"
  },
  "what good luck": {
    "intro": [
      "Caught the last empty patio table right before the rush and grinned, what good luck:",
      "Our bus pulled up the exact second I reached the curb - for what good luck, locals say:"
    ],
    "recall": "One quick test - how do locals say 'what good luck'?"
  },
  "what great vibes": {
    "intro": [
      "Live acoustic music and string lights on the square - I beamed, what great vibes:",
      "Stepping into {coffeeSpot} with everyone smiling calls for what great vibes - try:"
    ],
    "recall": "Echo back how locals say 'what great vibes':"
  },
  "what great weather": {
    "intro": [
      "Left my coat on the hook since the sky's so clear - for what great weather, say:",
      "Texted my friend to ditch indoor plans and shouted what great weather - folks say:"
    ],
    "recall": "Got the local exclamation for 'what great weather'?"
  },
  "where is": {
    "intro": [
      "My map app froze in a {city} alley, so I asked a passerby 'where is' - locals start with:",
      "Hunting for the nearest bakery or bus stop always kicks off with 'where is' - ask:"
    ],
    "recall": "What's the local way to ask 'where is'?"
  },
  "where is it": {
    "intro": [
      "Walked two blocks past the mural and still missed the shop - to ask where is it, say:",
      "Double-checking directions with a neighbor in {city}, I casually ask where is it:"
    ],
    "recall": "Hold on, how do locals casually ask 'where is it'?"
  },
  "wide open sea": {
    "intro": [
      "Out on the front rail of the ferry, all I saw was the wide open sea - folks call it:",
      "Nothing clears a crowded head like staring over the wide open sea - here that's:"
    ],
    "recall": "Help me out - what do locals call the 'wide open sea'?"
  },
  "with no rush": {
    "intro": [
      "Best part about slow evenings at home is cooking dinner with no rush - people say:",
      "A neighbor told me to drop by whenever, totally with no rush - locals phrase it:"
    ],
    "recall": "Let me see if the local way to say 'with no rush' comes back:"
  },
  "without a doubt": {
    "intro": [
      "Best gelato in {city} is on the corner by the plaza, without a doubt - folks say:",
      "When someone asked if I'd recommend that coastal hike, I answered without a doubt:"
    ],
    "recall": "Back to earlier - how do folks say 'without a doubt'?"
  },
  "yes absolutely": {
    "intro": [
      "Got invited to backyard pizza Friday, and I immediately replied yes absolutely:",
      "Joining the weekend day trip out of {city}? I immediately answer yes absolutely:"
    ],
    "recall": "Try calling back how locals agree with 'yes absolutely':"
  },
  "yes of course": {
    "intro": [
      "When a friend asks me to save a spot near the window, I smile back and reply yes of course:",
      "Lending my friend a phone charger for the afternoon gets a warm yes of course:"
    ],
    "recall": "Let's see if 'yes of course' comes back:"
  },
  "yes, absolutely": {
    "intro": [
      "Want to split that chocolate tart at {coffeeSpot}? My instant reply is yes, absolutely:",
      "Someone asked if I can swing by early to help set up, and I replied yes, absolutely:"
    ],
    "recall": "Ready for one more - how do people around here say 'yes, absolutely'?"
  },
  "yes, definitely": {
    "intro": [
      "Catching that live band Saturday night? I nodded right away with yes, definitely:",
      "Whenever someone wonders if those ferry views beat sleeping in, I say yes, definitely:"
    ],
    "recall": "On the spot - how do locals reply 'yes, definitely'?"
  },
  "yes, for sure": {
    "intro": [
      "Coffee before our morning walk through {city}? Count me in, yes, for sure - reply:",
      "Checking if I'll bring snacks for the train ride, I texted back yes, for sure:"
    ],
    "recall": "Quick rewind - how do folks say 'yes, for sure'?"
  },
  "yes, of course": {
    "intro": [
      "Mind snapping a quick photo of us by the harbor? I laughed and said yes, of course:",
      "A coworker asked to borrow my pen for a second, and I naturally replied yes, of course:"
    ],
    "recall": "Drop the local phrase for 'yes, of course' right now:"
  },
  "yes, sounds good": {
    "intro": [
      "Meet at six thirty outside the theater? I'd text back yes, sounds good - folks say:",
      "Swapping Thai food for handmade noodles tonight gets an easy yes, sounds good:"
    ],
    "recall": "Throw out how locals reply 'yes, sounds good':"
  },
  "you are welcome": {
    "intro": [
      "Handed back a dropped scarf on the bus and smiled at the thanks, replying:",
      "After grabbing a coffee for my friend at {coffeeSpot}, I answered the thanks with:"
    ],
    "recall": "The polite local reply to a thanks is:"
  }
};

  function getMoment(gloss) {
    const k = normGlossKey(gloss);
    if (!k) return null;
    if (MOMENTS[k]) return MOMENTS[k];
    const noThe = k.replace(/^(the|a|an)\s+/, "");
    if (MOMENTS[noThe]) return MOMENTS[noThe];
    return null;
  }

  const api = { VERSION, MOMENTS, normGlossKey, getMoment };
  if (root && typeof root === "object") root.LS_PHRASE_MOMENTS = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
