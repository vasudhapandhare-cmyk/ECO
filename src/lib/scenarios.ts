// Decision-based scenarios for each Panchatantra mentor module.
// Each scenario follows the cycle: situation → choice → consequence → health change → explanation.

export type Choice = {
  label: string;
  emoji?: string;
  correct: boolean;
  consequence: string; // what visibly happens in Eco-Basti
  explanation: string; // short "why" — research-based
  healthDelta: number; // change to Eco-Basti Health Meter
  xpDelta: number;
  coinsDelta: number;
};

export type Scenario = {
  situation: string;
  scene?: string; // big emoji or short scene visual
  choices: Choice[];
};

export type ModuleConfig = {
  id: string; // module id used for state.completedModules
  nextUnlock?: string;
  badge: string; // achievement name
  badgeEmoji: string;
  title: string;
  mentorEmoji: string;
  mentorName: string;
  mentorIntro: string; // ONE short sentence — no long story
  themeClass: string; // tailwind gradient classes for accent
  scenarios: Scenario[];
  reflectionQuestion: string;
  pledgeOptions: string[]; // sustainable actions the child can commit to
  completePath: string; // where to navigate after the final reflection
  successHeadline: string; // shown on the completion screen
  successBody: string;
};

// ---------- Tortoise – Healthy Me ----------
export const TORTOISE: ModuleConfig = {
  id: "tortoise",
  nextUnlock: "crow",
  badge: "Healthy Habits Hero",
  badgeEmoji: "🥦",
  title: "Healthy Me",
  mentorEmoji: "🐢",
  mentorName: "Tortoise",
  mentorIntro:
    "Slow and steady wins the race — but only with healthy habits. Help these children in the basti decide!",
  themeClass: "from-emerald-200 to-emerald-400",
  completePath: "/tortoise/complete",
  successHeadline: "Eco-Basti feels healthier!",
  successBody:
    "The children in the basti are brushing right, washing hands, and drinking safe water. Smiles all around!",
  reflectionQuestion: "What ONE healthy habit will YOU practise at home today?",
  pledgeOptions: [
    "I will brush my teeth twice a day",
    "I will clean my tongue every morning",
    "I will wash hands with soap before eating",
    "I will keep my drinking water covered",
    "I will ask my family for a new toothbrush",
  ],
  scenarios: [
    {
      situation:
        "Aarav has been using the same toothbrush for 6 months. The bristles are bent and frayed. What should he do?",
      scene: "🪥",
      choices: [
        {
          label: "Keep using it — it still works",
          emoji: "🚫",
          correct: false,
          consequence: "Aarav's gums start bleeding and germs stay in his mouth.",
          explanation:
            "A worn brush can't clean teeth and can hurt gums. Toothbrushes should be replaced every 2–3 months.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Ask family for a new brush",
          emoji: "✨",
          correct: true,
          consequence: "Aarav's teeth shine and his smile gets brighter in Eco-Basti.",
          explanation:
            "A fresh brush removes plaque properly. Replace every 2–3 months or when bristles fray.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "Priya brushes for only 10 seconds and skips the back teeth. She's in a hurry for school.",
      scene: "⏱️",
      choices: [
        {
          label: "10 seconds is enough",
          emoji: "❌",
          correct: false,
          consequence: "Sugar sticks to her back teeth and a cavity starts forming.",
          explanation: "Proper brushing takes about 2 minutes and must cover all surfaces.",
          healthDelta: -6,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Brush 2 minutes, all teeth",
          emoji: "✅",
          correct: true,
          consequence: "Priya's mouth feels fresh and her teeth stay strong.",
          explanation:
            "Brush twice daily for 2 minutes covering front, back and chewing surfaces.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation: "After brushing, do you also need to clean your tongue?",
      scene: "👅",
      choices: [
        {
          label: "No, only teeth matter",
          emoji: "❌",
          correct: false,
          consequence: "Bacteria build up on the tongue and cause bad breath.",
          explanation:
            "Most mouth bacteria live on the tongue. Scrape it daily to stay fresh and healthy.",
          healthDelta: -5,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Yes, clean it every day",
          emoji: "✅",
          correct: true,
          consequence: "Mouth feels clean, breath stays fresh, gums look pink.",
          explanation: "Tongue cleaning removes germs and prevents bad breath and infections.",
          healthDelta: 8,
          xpDelta: 15,
          coinsDelta: 6,
        },
      ],
    },
    {
      situation:
        "Ravi just came home from playing. He wants to grab a snack. There is no soap nearby — only a bucket of water.",
      scene: "🤲",
      choices: [
        {
          label: "Skip washing, eat now",
          emoji: "❌",
          correct: false,
          consequence: "Ravi gets a stomach upset and misses school the next day.",
          explanation:
            "Hands carry germs that cause diarrhoea. Always wash with soap before eating.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Rinse with water only",
          emoji: "🤷",
          correct: false,
          consequence: "Some germs wash off, but many stick. Ravi feels a little sick later.",
          explanation:
            "Water alone removes very few germs. Soap is essential — 20 seconds of scrubbing.",
          healthDelta: -3,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Get soap from home, wash 20 sec",
          emoji: "🧼",
          correct: true,
          consequence: "Ravi stays strong and active. Eco-Basti's clinic is empty today!",
          explanation:
            "Washing with soap for 20 seconds prevents most stomach and skin infections.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "The drinking water pot in the kitchen is open. Flies are landing on it. What's the right thing to do?",
      scene: "🪰",
      choices: [
        {
          label: "Drink it anyway",
          emoji: "❌",
          correct: false,
          consequence: "Children in the basti fall sick with stomach pain.",
          explanation:
            "Open water containers attract flies and dust that carry disease-causing germs.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Cover the pot and use a ladle",
          emoji: "✅",
          correct: true,
          consequence: "The water stays safe. Families in Eco-Basti stay healthy.",
          explanation:
            "Covered water + a clean ladle (no fingers in the pot) keeps drinking water safe.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "It's snack time. There are 3 choices: fried chips, fresh banana, or a sugary cold drink.",
      scene: "🍌",
      choices: [
        {
          label: "Chips 🍟",
          correct: false,
          consequence: "You feel heavy and sleepy in class.",
          explanation: "Fried snacks have too much salt and oil — okay rarely, not every day.",
          healthDelta: -5,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Cold drink 🥤",
          correct: false,
          consequence: "Sugar rush, then a crash. Bad for teeth too.",
          explanation:
            "Sugary drinks harm teeth and give no real nutrition. Choose water or fruit.",
          healthDelta: -7,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Banana 🍌",
          correct: true,
          consequence: "Steady energy! You stay sharp through afternoon class.",
          explanation:
            "Fresh fruit gives natural sugar, vitamins, and fibre — perfect snack fuel.",
          healthDelta: 9,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
  ],
};

// ---------- Crow – Save Water ----------
export const CROW: ModuleConfig = {
  id: "crow",
  nextUnlock: "mouse",
  badge: "Water Guardian",
  badgeEmoji: "💧",
  title: "Save Water",
  mentorEmoji: "🐦‍⬛",
  mentorName: "Crow",
  mentorIntro: "Caw! Every drop counts in our basti. Help these families choose wisely.",
  themeClass: "from-sky-200 to-sky-400",
  completePath: "/crow/complete",
  successHeadline: "The basti tap runs longer!",
  successBody:
    "Less water wasted, more for everyone. The community pot is full and the pond is recovering.",
  reflectionQuestion: "What ONE water-saving action will YOU do at home today?",
  pledgeOptions: [
    "I will close the tap while brushing",
    "I will use a mug for bathing, not a shower",
    "I will tell my family if I see a leaking tap",
    "I will reuse rice-washing water for plants",
    "I will keep drinking water covered",
  ],
  scenarios: [
    {
      situation:
        "Meena is brushing her teeth. The tap is running the whole time. What should she do?",
      scene: "🚰",
      choices: [
        {
          label: "Leave the tap on",
          correct: false,
          consequence: "6 litres of clean water flow away. The community tank empties faster.",
          explanation:
            "A running tap wastes up to 6 litres per minute. Many families share that water!",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Close the tap, open only to rinse",
          correct: true,
          consequence: "The tank stays fuller. Other families have water for cooking.",
          explanation: "Closing the tap while brushing saves up to 4–6 litres each time.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "Mum has a bucket of leftover water from washing rice and vegetables. What should you suggest?",
      scene: "🪣",
      choices: [
        {
          label: "Throw it down the drain",
          correct: false,
          consequence: "Clean-enough water is lost. The kitchen garden plants stay dry.",
          explanation:
            "Rice/veg wash water is rich in nutrients — perfect for plants instead of waste.",
          healthDelta: -6,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Pour it on the tulsi and plants",
          correct: true,
          consequence: "The kitchen plants grow greener. Less water used from the tap!",
          explanation: "Reusing greywater for plants saves fresh drinking water.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "The drinking water pot is open and a glass sits next to it. Anyone can dip their fingers in.",
      scene: "🫗",
      choices: [
        {
          label: "Leave it open — easier to drink",
          correct: false,
          consequence: "Dust and germs fall in. Two siblings get sick the next day.",
          explanation:
            "Open storage contaminates safe water quickly. Always cover and use a ladle/tap.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Cover it and keep a ladle",
          correct: true,
          consequence: "The water stays safe. Whole family drinks without worry.",
          explanation: "Covered storage + ladle = clean water for the whole day.",
          healthDelta: 9,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation: "You spot a leaking tap in the basti's shared bathroom. Drip… drip… drip…",
      scene: "💧",
      choices: [
        {
          label: "Ignore it, not my problem",
          correct: false,
          consequence: "Hundreds of litres drip away over the week.",
          explanation:
            "A single dripping tap can waste 15+ litres per day — over 5,000 litres a year.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Tell an adult / caretaker right away",
          correct: true,
          consequence: "The tap is fixed by evening. Saved water for the whole basti!",
          explanation: "Reporting leaks early protects everyone's water supply.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation: "It's a hot day. You want to cool off. Which choice uses water carefully?",
      scene: "🚿",
      choices: [
        {
          label: "Long shower — 15 minutes",
          correct: false,
          consequence: "Tank empties quickly. Neighbours have no water for cooking.",
          explanation:
            "Even short showers use 40+ litres. Long ones drain shared community supply.",
          healthDelta: -7,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Bucket bath with mug",
          correct: true,
          consequence: "You feel cool AND the tank still has water for everyone.",
          explanation: "Mug-and-bucket uses about 15 litres — much less than a long shower.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
  ],
};

// ---------- Mouse – Waste Warrior ----------
export const MOUSE: ModuleConfig = {
  id: "mouse",
  nextUnlock: "deer",
  badge: "Waste Warrior",
  badgeEmoji: "♻️",
  title: "Waste Warrior",
  mentorEmoji: "🐭",
  mentorName: "Mouse",
  mentorIntro: "Squeak! Trash in the wrong place becomes poison. Help the basti dispose smartly.",
  themeClass: "from-amber-200 to-amber-400",
  completePath: "/mouse/complete",
  successHeadline: "The basti lanes look clean!",
  successBody:
    "Wet and dry waste are sorted. Plastic is reduced. The street drains are flowing again.",
  reflectionQuestion: "What ONE waste action will YOU take at home today?",
  pledgeOptions: [
    "I will keep wet and dry waste in separate bins",
    "I will carry a cloth bag to the shop",
    "I will refuse plastic straws and plates",
    "I will reuse glass jars at home",
    "I will pick up litter near my house",
  ],
  scenarios: [
    {
      situation:
        "You just finished eating a banana. The peel is in your hand. Two bins are nearby: 🟢 wet (compost) and 🔵 dry.",
      scene: "🍌",
      choices: [
        {
          label: "Dry bin 🔵",
          correct: false,
          consequence: "Food rots with plastic — the whole bin smells and attracts rats.",
          explanation:
            "Food waste belongs in the wet/compost bin. Mixing with dry waste spoils both.",
          healthDelta: -6,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Wet (compost) bin 🟢",
          correct: true,
          consequence: "Peel turns to compost. The basti garden gets free fertiliser.",
          explanation: "Wet waste becomes compost — great for plants, terrible for landfills.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "Mum is going to the vegetable market. The shopkeeper offers a plastic bag. What's the best choice?",
      scene: "🛍️",
      choices: [
        {
          label: "Take the plastic bag",
          correct: false,
          consequence: "Another bag joins the drain. A cow nearby chews on plastic.",
          explanation:
            "Single-use plastic bags clog drains and harm animals that swallow them.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Use the cloth bag from home",
          correct: true,
          consequence: "No new plastic. The cloth bag will last for years.",
          explanation: "A cloth bag replaces hundreds of plastic bags over its lifetime.",
          healthDelta: 10,
          xpDelta: 22,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation: "You finish a soft-drink bottle. What should you do with the empty bottle?",
      scene: "🧴",
      choices: [
        {
          label: "Throw it in the street",
          correct: false,
          consequence: "It blocks a drain — water collects and mosquitoes breed.",
          explanation:
            "Roadside plastic blocks drains, causes flooding, and breeds dengue mosquitoes.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Burn it",
          correct: false,
          consequence: "Toxic smoke fills the basti. People cough for hours.",
          explanation:
            "Burning plastic releases poisonous fumes that harm lungs — never burn plastic.",
          healthDelta: -12,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Rinse it and put in the recycling bin",
          correct: true,
          consequence: "It will be recycled into something new. Streets stay clean.",
          explanation: "Rinsed plastic gets a second life as new bottles, pipes, or clothing.",
          healthDelta: 10,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "Your aunty is packing lunch. She asks: 'Plastic disposable box, or my steel tiffin?'",
      scene: "🍱",
      choices: [
        {
          label: "Plastic disposable",
          correct: false,
          consequence: "Used once, thrown out — tomorrow another, then another.",
          explanation:
            "Single-use containers create daily waste. Reusable boxes save trash and money.",
          healthDelta: -6,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Steel tiffin (reusable)",
          correct: true,
          consequence: "Lunch stays hot and tasty. Zero trash created.",
          explanation: "Reusable containers cut household waste dramatically over a year.",
          healthDelta: 9,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "You see a younger child throw a chip packet on the lane. What do you do?",
      scene: "👀",
      choices: [
        {
          label: "Nothing, walk past",
          correct: false,
          consequence: "Packet stays. More children copy. Lane becomes a dump.",
          explanation: "Looking away normalises littering. Speaking up changes the basti.",
          healthDelta: -7,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Pick it up and bin it; gently tell the child",
          correct: true,
          consequence: "Lane stays clean. The little one learns to do the same.",
          explanation:
            "Modelling and kindly correcting peers is how a clean community is built.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
  ],
};

// ---------- Deer – Nature Friends ----------
export const DEER: ModuleConfig = {
  id: "deer",
  nextUnlock: "dove",
  badge: "Nature Friend",
  badgeEmoji: "🦌",
  title: "Nature Friends",
  mentorEmoji: "🦌",
  mentorName: "Deer",
  mentorIntro:
    "Even in the basti, animals share our world. Your small choices protect them every day.",
  themeClass: "from-lime-200 to-emerald-400",
  completePath: "/deer/complete",
  successHeadline: "Birds and animals return to Eco-Basti!",
  successBody:
    "Sparrows on the windowsill, butterflies on the tulsi, no plastic in the cows' food. Nature feels safe again.",
  reflectionQuestion: "What ONE thing will YOU do for animals near your home?",
  pledgeOptions: [
    "I will keep a small bowl of water for birds",
    "I will not throw plastic where cows or dogs eat",
    "I will not disturb birds' nests",
    "I will pick up plastic I see in my lane",
    "I will tell others not to harm street animals",
  ],
  scenarios: [
    {
      situation:
        "A cow is sniffing at a pile of garbage near your gate. Plastic wrappers are mixed with food scraps.",
      scene: "🐄",
      choices: [
        {
          label: "Leave it — the cow knows what to eat",
          correct: false,
          consequence: "The cow swallows plastic with food. It will fall sick soon.",
          explanation:
            "Cows can't tell plastic from food. Swallowed plastic blocks their stomach — many die from this.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Clear the plastic, keep food scraps in a bowl",
          correct: true,
          consequence: "The cow eats safely. The lane looks tidy too.",
          explanation:
            "Separating waste protects street animals from a slow, painful death.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation: "Summer is hot. Birds in the lane look thirsty. What can YOU do?",
      scene: "🐦",
      choices: [
        {
          label: "Nothing — they'll find water",
          correct: false,
          consequence: "Sparrows leave the lane. The chirping stops.",
          explanation:
            "City birds struggle in summer. A small water bowl saves dozens of lives.",
          healthDelta: -5,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Put a shallow bowl of water on the windowsill",
          correct: true,
          consequence: "Sparrows and pigeons visit daily. The basti sings with birdsong.",
          explanation:
            "A small water bowl helps urban birds survive hot months and brings biodiversity back.",
          healthDelta: 10,
          xpDelta: 20,
          coinsDelta: 8,
        },
      ],
    },
    {
      situation:
        "Friends are throwing snack wrappers on the street while walking home. They invite you to join.",
      scene: "🍬",
      choices: [
        {
          label: "Join them — everyone does it",
          correct: false,
          consequence: "Wrappers blow into the drain. Stray dogs chew on shiny plastic.",
          explanation:
            "Littering harms animals and clogs drains. 'Everyone does it' is not a reason to.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Keep wrappers in pocket till you find a bin",
          correct: true,
          consequence: "Lane stays clean. Friends start doing the same next day.",
          explanation:
            "Carrying waste till you find a bin is a small habit with a big impact.",
          healthDelta: 10,
          xpDelta: 22,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "There is a small bird's nest in the bush near your house. A friend wants to take the eggs to 'see them'.",
      scene: "🪺",
      choices: [
        {
          label: "Let them — it's just a quick look",
          correct: false,
          consequence:
            "The mother bird abandons the nest. The eggs never hatch.",
          explanation:
            "Disturbed nests are often abandoned. Watching from far away is the kind choice.",
          healthDelta: -10,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Stop them, watch quietly from far",
          correct: true,
          consequence: "Eggs hatch into chicks. New birds for the basti!",
          explanation:
            "Protecting nests grows local biodiversity, which keeps insects and gardens in balance.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "A neighbour throws hot oil and onion peels into the open drain. What's the kinder choice for animals?",
      scene: "🛢️",
      choices: [
        {
          label: "Do the same — it's just food",
          correct: false,
          consequence:
            "The drain blocks. Strays drink dirty water and get sick.",
          explanation:
            "Oil clogs drains, breeds disease, and contaminates the water animals drink.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Put peels in compost; pour oil into a sealed jar to discard",
          correct: true,
          consequence: "Drain stays clear, animals stay healthy.",
          explanation:
            "Composting food and safely sealing oil protects waterways and street animals.",
          healthDelta: 10,
          xpDelta: 22,
          coinsDelta: 10,
        },
      ],
    },
  ],
};

// ---------- Dove – Healthy Community ----------
export const DOVE: ModuleConfig = {
  id: "dove",
  badge: "Community Champion",
  badgeEmoji: "🕊️",
  title: "Healthy Community",
  mentorEmoji: "🕊️",
  mentorName: "Dove",
  mentorIntro:
    "One person can do a little. A community can change everything. Help Eco-Basti work together!",
  themeClass: "from-indigo-200 to-sky-300",
  completePath: "/ending",
  successHeadline: "Eco-Basti is reborn!",
  successBody:
    "Tortoise, Crow, Mouse, Deer and Dove stand together. The basti is clean, safe, and full of life.",
  reflectionQuestion: "What ONE thing will YOU do WITH others this week?",
  pledgeOptions: [
    "I will join a basti cleaning day",
    "I will share a water-saving tip with my friend",
    "I will help an elderly neighbour with shopping",
    "I will start a 'no-plastic' rule with my friends",
    "I will plant a seed with my classmates",
  ],
  scenarios: [
    {
      situation:
        "The basti lane is dirty after a festival. A few neighbours start cleaning. What do you do?",
      scene: "🧹",
      choices: [
        {
          label: "Stay inside — others will manage",
          correct: false,
          consequence: "Few hands, slow work. Half the lane stays dirty till evening.",
          explanation:
            "Community work scales with people. Even kids' small help speeds it up a lot.",
          healthDelta: -8,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Bring a broom and join them",
          correct: true,
          consequence: "By lunch the whole lane is sparkling. Everyone shares laddoos!",
          explanation:
            "Joining community action builds belonging and gets work done in half the time.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "Old Mrs Sharma can't carry her water pot up the stairs today. You see her struggling.",
      scene: "🫗",
      choices: [
        {
          label: "Walk past — busy with my own things",
          correct: false,
          consequence: "Mrs Sharma spills water on the stairs and falls.",
          explanation:
            "Looking out for elders is part of a healthy community. Small help, huge difference.",
          healthDelta: -7,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Carry the pot up for her",
          correct: true,
          consequence: "She blesses you. Neighbours notice — kindness spreads.",
          explanation: "Caring for elders builds trust and safety across the community.",
          healthDelta: 10,
          xpDelta: 22,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "A friend says: 'Why should I save water? My neighbour wastes it anyway, my drop won't matter.'",
      scene: "💬",
      choices: [
        {
          label: "Agree and give up",
          correct: false,
          consequence: "Both of you waste more water. Tank empties faster.",
          explanation:
            "Giving up doesn't change the neighbour, but it doubles the waste.",
          healthDelta: -6,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Explain why every drop matters and invite them to join",
          correct: true,
          consequence:
            "Your friend tries it. Two days later, the neighbour notices and changes too.",
          explanation:
            "Behaviour spreads through example and conversation, not just rules.",
          healthDelta: 12,
          xpDelta: 25,
          coinsDelta: 10,
        },
      ],
    },
    {
      situation:
        "The basti decides to set up a shared composting bin. Some say 'too much work, too smelly'. What do you say?",
      scene: "🌱",
      choices: [
        {
          label: "Side with them — drop the idea",
          correct: false,
          consequence:
            "Wet waste keeps going to landfill. Lanes still smell, plants stay dry.",
          explanation:
            "A well-managed compost bin barely smells and gives free fertiliser for plants.",
          healthDelta: -7,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Support it; offer to help maintain it",
          correct: true,
          consequence:
            "After a month, the basti has rich compost AND less trash on the streets.",
          explanation:
            "Shared composting cuts household waste by 40% and feeds community gardens.",
          healthDelta: 13,
          xpDelta: 28,
          coinsDelta: 12,
        },
      ],
    },
    {
      situation:
        "Five animal friends — Tortoise, Crow, Mouse, Deer, Dove — ask Eco-Basti to choose ONE last action together.",
      scene: "🤝",
      choices: [
        {
          label: "Each family looks after only itself",
          correct: false,
          consequence: "Some lanes are clean, others are not. Problems return next week.",
          explanation:
            "Isolated effort gives uneven results. Real change needs the whole community.",
          healthDelta: -5,
          xpDelta: 0,
          coinsDelta: 0,
        },
        {
          label: "Start a weekly basti meeting — water, waste, hygiene, animals, kindness",
          correct: true,
          consequence:
            "Eco-Basti glows. Children, elders, animals — all healthier together.",
          explanation:
            "Sustained collective action is what turns one-time wins into lasting change.",
          healthDelta: 15,
          xpDelta: 30,
          coinsDelta: 15,
        },
      ],
    },
  ],
};

export const MODULES = { TORTOISE, CROW, MOUSE, DEER, DOVE };
