const DATA = {

  // ── COMMON TASKS ──────────────────────────────────────────
  "Bloodveld": {
    category: "common",
    style: "melee",
    slayerReq: null,
    location: "Catacombs of Kourend",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"4",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"18", required:false},
      {icon:"💀", name:"Bonecrusher",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🔮", name:"Ectophial",      qty:"1",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"🔑", name:"Kourend teleport",qty:"1", required:false}
    ],
    required: [],
    recommendations: ["Use Proselyte for prayer if using Piety","Bonecrusher for passive prayer restore"],
    locations: [
      {name:"Catacombs of Kourend", recommended:true,  how:"Xeric's talisman (Xeric's Heart) or Kourend Castle teleport. Enter via statue in middle of Kourend."},
      {name:"Slayer Tower (Morytania)", recommended:false, how:"Morytania legs 2+ for quick teleport to slayer tower entrance."}
    ],
    steps: [
      "Teleport to Kourend Castle and enter the Catacombs via the statue in the centre of the city.",
      "Head south-east inside the Catacombs to the Bloodveld room. Pray Piety and activate Slayer helmet bonus.",
      "Bloodvelds are aggressive so they will come to you — position in the middle of the cluster for AoE value with a Scythe.",
      "Bones drop automatically crushed if you have a Bonecrusher equipped in your inventory, restoring prayer passively.",
      "When low on food, eat and continue. Teleport out using Ectophial or Kourend teleport when finished."
    ],
    drops: [
      {name:"Ensouled bloodveld head", notable:true},
      {name:"Blood runes", notable:true},
      {name:"Rune med helm", notable:false},
      {name:"Dragon med helm (rare)", notable:true},
      {name:"Bones / Big bones", notable:false}
    ]
  },

  "Abyssal Demon": {
    category: "common",
    style: "melee",
    slayerReq: 85,
    location: "Catacombs of Kourend",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"4",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💀", name:"Bonecrusher",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🔮", name:"Ectophial",      qty:"1",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: [],
    recommendations: ["Bring a looting bag for extra drops","Ensouled heads are worth banking for RC xp"],
    locations: [
      {name:"Catacombs of Kourend", recommended:true,  how:"Xeric's talisman → Xeric's Heart, or Kourend teleport. South-east section of the Catacombs."},
      {name:"Slayer Tower (Morytania)", recommended:false, how:"Morytania legs teleport. Top floor of Slayer Tower."}
    ],
    steps: [
      "Enter the Catacombs and navigate to the Abyssal Demon section in the south-east.",
      "Activate Piety and your Slayer helmet. Abyssals have low defence — whip is sufficient.",
      "They can teleport you around the room but cannot teleport you out — stay calm and re-engage.",
      "Pick up the Abyssal whip, dagger, or head if they drop — all very valuable for ironmen.",
      "Bank via Ectophial when full. Re-pot and return; a single trip can last 150+ kills with prayer flicking."
    ],
    drops: [
      {name:"Abyssal whip", notable:true},
      {name:"Abyssal dagger", notable:true},
      {name:"Ensouled abyssal head", notable:true},
      {name:"Rune chainbody", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  "Dust Devil": {
    category: "common",
    style: "mage",
    slayerReq: 65,
    location: "Catacombs of Kourend",
    gear: {
      budget: {
        head:   ["🎭","Slayer helmet"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Mystic robe top"],
        legs:   ["👖","Mystic robe bottom"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Mystic boots"],
        ring:   ["💍","Seers ring"],
        weapon: ["🪄","Trident of the seas"],
        shield: ["🛡️","Mage's book"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring (i)"],
        weapon: ["🪄","Trident of the swamp"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ancestral robe top"],
        legs:   ["👖","Ancestral robe bottom"],
        hands:  ["🧤","Tormented bracelet"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Magus ring"],
        weapon: ["🪄","Kodai wand"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🎭", name:"Facemask",       qty:"1",  required:true},
      {icon:"💣", name:"Runes (burst)",  qty:"×",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"10", required:false},
      {icon:"🔮", name:"Ectophial",      qty:"1",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🗡️", name:"Super magic",   qty:"2",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false}
    ],
    required: ["Facemask or Slayer helmet (Smoke Dungeon only)"],
    recommendations: ["Burst/barrage in Catacombs for massive XP","No facemask needed in Catacombs"],
    locations: [
      {name:"Catacombs of Kourend", recommended:true,  how:"Kourend teleport. No facemask required here. Multi-combat — ideal for bursting."},
      {name:"Smoke Dungeon (Pollnivneach)", recommended:false, how:"Magic carpet to Pollnivneach, climb down dungeon entrance. Facemask REQUIRED or take damage every tick."}
    ],
    steps: [
      "Prefer the Catacombs over Smoke Dungeon — no facemask needed and multi-combat for burst XP.",
      "Cast Ice Burst/Barrage (requires 70/94 Magic) to freeze multiple Dust Devils and hit them all simultaneously.",
      "Lure 9+ into a safespot pile, freeze one, and barrage the whole group for 500k+ magic XP/hr.",
      "If using Smoke Dungeon: equip facemask before entering, or you will take continuous poison-style damage.",
      "Refill runes at your bank — each trip can net significant magic XP and decent drops."
    ],
    drops: [
      {name:"Rune full helm", notable:true},
      {name:"Dragon chainbody", notable:true},
      {name:"Ensouled dust devil head", notable:true},
      {name:"Rune med helm", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  "Gargoyle": {
    category: "common",
    style: "melee",
    slayerReq: 75,
    location: "Slayer Tower (Morytania)",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🔨", name:"Rock hammer",    qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Morytania legs", qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Rock hammer (to finish gargoyles below 9 HP)"],
    recommendations: ["Gargoyle smasher slayer perk removes need for rock hammer","Grotesque Guardians boss unlocked at 75 slayer"],
    locations: [
      {name:"Slayer Tower — Top Floor", recommended:true, how:"Morytania legs 2 teleports you to Slayer Tower entrance. Climb to the top floor."},
      {name:"Slayer Tower — Middle Floor", recommended:false, how:"Same route. Less densely packed but viable if top is busy."}
    ],
    steps: [
      "Teleport to Slayer Tower with Morytania legs and climb to the top floor.",
      "Gargoyles require a Rock hammer to finish below 9 HP — keep it in inventory at all times.",
      "Use Piety and your best melee gear. They have high defence so accuracy matters.",
      "The 'Gargoyle smasher' slayer perk (50 points) auto-finishes them — highly recommended.",
      "Grotesque Guardians boss is unlocked here — get a Brittle key from gargoyles to access the rooftop boss."
    ],
    drops: [
      {name:"Brittle key (Grotesque Guardians)", notable:true},
      {name:"Rune full helm", notable:false},
      {name:"Granite maul", notable:true},
      {name:"Granite longsword", notable:true},
      {name:"Coins", notable:false}
    ]
  },

  "Nechryael": {
    category: "common",
    style: "melee",
    slayerReq: 80,
    location: "Catacombs of Kourend",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"4",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💀", name:"Bonecrusher",    qty:"1",  required:false},
      {icon:"🔮", name:"Ectophial",      qty:"1",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: [],
    recommendations: ["Nechryaels summon Death Spawn — kill them first or use Protect from Melee","Catacombs is better than Slayer Tower for ancients burst"],
    locations: [
      {name:"Catacombs of Kourend", recommended:true,  how:"Kourend teleport. South section of Catacombs. Multi-combat — good for burst."},
      {name:"Slayer Tower (Morytania)", recommended:false, how:"Morytania legs teleport. Third floor. Single-combat."}
    ],
    steps: [
      "Head to the Catacombs south section for the Nechryael room.",
      "Activate Piety and Slayer helmet. Nechryaels summon Death Spawn which deal extra damage — kill these first.",
      "In multi-combat you can burst/barrage groups for fast kills and XP.",
      "Ensouled Nechryael heads are useful — bank these for Arceuus Prayer training.",
      "Teleport out with Ectophial when full or low on food."
    ],
    drops: [
      {name:"Ensouled nechryael head", notable:true},
      {name:"Rune boots", notable:true},
      {name:"Blood runes", notable:false},
      {name:"Dragon med helm", notable:true},
      {name:"Coins", notable:false}
    ]
  },

  "Hellhound": {
    category: "common",
    style: "melee",
    slayerReq: null,
    location: "Catacombs of Kourend",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Zamorakian hasta"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"4",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Ectophial",      qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"💀", name:"Bonecrusher",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: [],
    recommendations: ["Often blocked due to poor drops and slow kills","Good Cerberus task requirement filler"],
    locations: [
      {name:"Catacombs of Kourend", recommended:true,  how:"Kourend teleport. Central area of Catacombs near the entrance."},
      {name:"Taverley Dungeon", recommended:false, how:"Falador teleport then west to Taverley. Hellhounds in the dungeon."}
    ],
    steps: [
      "Hellhounds are commonly blocked by experienced players — complete only if farming Cerberus later.",
      "Head to Catacombs for the prayer bonus from burying ensouled heads.",
      "Use Protect from Melee to conserve food — hellhounds deal high melee damage.",
      "Their only notable drop is a Smouldering stone from Cerberus, so regular hellhounds have poor loot.",
      "Teleport out when done. Consider blocking this task at Nieve/Duradel."
    ],
    drops: [
      {name:"Clue scroll (hard)", notable:true},
      {name:"Coins", notable:false},
      {name:"Ensouled hellhound head", notable:true},
      {name:"Nothing notable", notable:false}
    ]
  },

  "Wyrm": {
    category: "common",
    style: "melee",
    slayerReq: 62,
    location: "Karuulm Slayer Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"👟", name:"Brimstone boots",qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🌿", name:"Rada's blessing", qty:"1", required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Brimstone boots OR protect from the ground heat of Mt. Karuulm"],
    recommendations: ["Wyrms are weak to magic — consider mage if training","Task is quick and decent for ironmen"],
    locations: [
      {name:"Karuulm Slayer Dungeon", recommended:true, how:"Fairy ring code CIR or Rada's blessing (Kourend achievement). Enter the dungeon on Mt. Karuulm — wear Brimstone boots inside."}
    ],
    steps: [
      "Travel to Mt. Karuulm via fairy ring CIR. Equip Brimstone boots before entering the dungeon.",
      "Descend into the dungeon — Wyrms are on the first level.",
      "They attack with both melee and magic — Protect from Magic is recommended to reduce damage.",
      "Wyrms die quickly with melee. Activate Piety and use your slayer helmet bonus.",
      "The Dragon harpoon is their most notable drop — a valuable upgrade for ironmen fishing."
    ],
    drops: [
      {name:"Dragon harpoon", notable:true},
      {name:"Dragon sword", notable:true},
      {name:"Coins", notable:false},
      {name:"Herb seeds", notable:false},
      {name:"Rune items", notable:false}
    ]
  },

  "Drake": {
    category: "common",
    style: "range",
    slayerReq: 84,
    location: "Karuulm Slayer Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Karil's leathertop"],
        legs:   ["👖","Karil's leatherskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Adamant darts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"👟", name:"Brimstone boots",qty:"1",  required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔥", name:"Super anti-fire",qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Brimstone boots for dungeon heat protection","Super antifire recommended (Drakes breathe fire)"],
    recommendations: ["Stand south of Drakes to avoid their fire breath attack","Dragon thrownaxe spec can be useful"],
    locations: [
      {name:"Karuulm Slayer Dungeon — Level 2", recommended:true, how:"Fairy ring CIR then enter dungeon. Drakes are on level 2 — descend one floor from the entrance."}
    ],
    steps: [
      "Equip Brimstone boots at the dungeon entrance — you will take damage without them.",
      "Descend to Level 2 of the Karuulm dungeon to find Drakes.",
      "Drink a Super antifire — Drakes breathe fire and deal heavy damage without protection.",
      "Range from a distance with Blowpipe or TBow. Their weakness is ranged.",
      "Dragon thrownaxe and Dragon knife are notable drops for ironmen progression."
    ],
    drops: [
      {name:"Dragon thrownaxe", notable:true},
      {name:"Dragon knife", notable:true},
      {name:"Wyvern visage (rare)", notable:true},
      {name:"Coins", notable:false},
      {name:"Rune items", notable:false}
    ]
  },

  "Wyvern": {
    category: "common",
    style: "range",
    slayerReq: 66,
    location: "Wyvern Cave (Fossil Island)",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Karil's leathertop"],
        legs:   ["👖","Karil's leatherskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Snakeskin boots"],
        ring:   ["💍","Archers ring"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","Elemental shield"],
        ammo:   ["🎯","Adamant darts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","Mind shield"],
        ammo:   ["🎯","Rune darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","Dragonfire ward"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"🛡️", name:"Elemental shield",qty:"1", required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🏝️", name:"Digsite pendant",qty:"1", required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Elemental shield, Mind shield, Dragonfire shield, or Dragonfire ward — MUST have one equipped"],
    recommendations: ["Without a shield you take heavy icy breath damage","Fossil Island via boat from Digsite"],
    locations: [
      {name:"Wyvern Cave, Fossil Island", recommended:true, how:"Digsite pendant teleport to Fossil Island Museum, then walk east to the Wyvern Cave entrance."}
    ],
    steps: [
      "Travel to Fossil Island via Digsite pendant or Museum camp teleport.",
      "Equip your elemental/dragonfire shield BEFORE entering — Wyverns' icy breath will constantly freeze you without it.",
      "Use ranged to attack from a distance. Wyverns have high HP so a blowpipe is most efficient.",
      "Pray Protect from Range inside — they deal primarily ranged damage.",
      "Wyvern visage is a valuable drop allowing creation of the Dragonfire ward."
    ],
    drops: [
      {name:"Wyvern visage", notable:true},
      {name:"Granite platelegs/body", notable:true},
      {name:"Coins", notable:false},
      {name:"Rune items", notable:false},
      {name:"Noted herbs", notable:false}
    ]
  },

  "Kurask": {
    category: "common",
    style: "range",
    slayerReq: 70,
    location: "Fremennik Slayer Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Karil's leathertop"],
        legs:   ["👖","Karil's leatherskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Snakeskin boots"],
        ring:   ["💍","Archers ring"],
        weapon: ["🏹","Rune crossbow"],
        shield: ["🛡️","Book of law"],
        ammo:   ["🎯","Broad bolts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Leaf-bladed crossbow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Broad bolts"]
      }
    },
    inventory: [
      {icon:"🎯", name:"Broad bolts",   qty:"500", required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Slayer ring",    qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Broad bolts OR leaf-bladed weapon — immune to all other damage types"],
    recommendations: ["Kurasks are only damageable with leaf-bladed or broad ammunition","Good Herb drops for ironmen"],
    locations: [
      {name:"Fremennik Slayer Dungeon", recommended:true, how:"Slayer ring teleport to Fremennik dungeon, or Rellekka and walk south-east."}
    ],
    steps: [
      "Equip broad bolts or a leaf-bladed weapon — you CANNOT damage Kurasks otherwise.",
      "Teleport to Fremennik Slayer Dungeon via Slayer ring.",
      "Use ranged with Protect from Melee — Kurasks hit hard in melee.",
      "They drop good herbs and seeds — ideal for ironmen herb stacks.",
      "The Leaf-bladed battleaxe is a rare drop, useful for future Kurask/Turoth tasks."
    ],
    drops: [
      {name:"Leaf-bladed battleaxe", notable:true},
      {name:"Herbs (Ranarr, Snapdragon)", notable:true},
      {name:"Seeds", notable:false},
      {name:"Noted pure essence", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  "Cave Kraken": {
    category: "common",
    style: "mage",
    slayerReq: 87,
    location: "Kraken Cove",
    gear: {
      budget: {
        head:   ["🎭","Slayer helmet"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Mystic boots"],
        ring:   ["💍","Seers ring"],
        weapon: ["🪄","Trident of the seas"],
        shield: ["🛡️","Mage's book"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring (i)"],
        weapon: ["🪄","Trident of the swamp"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ancestral robe top"],
        legs:   ["👖","Ancestral robe bottom"],
        hands:  ["🧤","Tormented bracelet"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Magus ring"],
        weapon: ["🪄","Kodai wand"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super magic",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Slayer ring",    qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false},
      {icon:"🐙", name:"Kraken tent.",   qty:"1",  required:false}
    ],
    required: [],
    recommendations: ["Trident of the seas/swamp is best — always charged","Cave Krakens count for Kraken boss task too"],
    locations: [
      {name:"Kraken Cove", recommended:true, how:"Fairy ring code AKQ, then west to the Kraken Cove entrance. Swim to the cave."}
    ],
    steps: [
      "Use fairy ring AKQ and walk west to Kraken Cove.",
      "Cave Krakens are in the outer pools — attack with magic (Trident recommended).",
      "They only take damage from magic — melee and ranged do nothing.",
      "No special mechanics — just cast spells and collect drops.",
      "The boss version (Kraken) requires disturbing the whirlpool — for boss task only."
    ],
    drops: [
      {name:"Kraken tentacle", notable:true},
      {name:"Trident of the seas (full)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false},
      {name:"Noted herbs", notable:false}
    ]
  },

  "Mutated Zygomite": {
    category: "common",
    style: "range",
    slayerReq: 57,
    location: "Fossil Island",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Ava's accumulator"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Karil's leathertop"],
        legs:   ["👖","Karil's leatherskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Snakeskin boots"],
        ring:   ["💍","Archers ring"],
        weapon: ["🏹","Rune crossbow"],
        shield: ["🛡️","Book of law"],
        ammo:   ["🎯","Broad bolts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"🌿", name:"Fungicide spray", qty:"3", required:true},
      {icon:"🗡️", name:"Ranging pot",    qty:"2", required:false},
      {icon:"🍗", name:"Sharks",          qty:"14",required:false},
      {icon:"🏝️", name:"Digsite pendant", qty:"1", required:false},
      {icon:"💊", name:"Prayer pot",      qty:"2", required:false},
      {icon:"⚡", name:"Stamina pot",     qty:"1", required:false},
      {icon:"👜", name:"Herb sack",       qty:"1", required:false},
      {icon:"🎒", name:"Looting bag",     qty:"1", required:false}
    ],
    required: ["Fungicide spray — must be used to finish Zygomites below 9 HP"],
    recommendations: ["Charge fungicide spray at the Slayer Master","Task is quick — not often blocked"],
    locations: [
      {name:"Fossil Island — Mushroom Forest", recommended:true, how:"Digsite pendant to Fossil Island Museum, then walk north-east to the Mushroom Forest area."}
    ],
    steps: [
      "Travel to Fossil Island via Digsite pendant. Walk north-east to the Mushroom Forest.",
      "Attack Zygomites until they reach 9 or fewer HP — they cannot be killed by weapons alone.",
      "Use Fungicide spray to finish them off. Each can of spray has many charges.",
      "Charge empty canisters by filling them at the Fossils area with a certain item.",
      "Relatively quick and painless task — good for early-game ironmen with 57 Slayer."
    ],
    drops: [
      {name:"Mort myre fungus (noted)", notable:true},
      {name:"Herbs and seeds", notable:false},
      {name:"Coins", notable:false},
      {name:"Clue scroll (medium)", notable:true}
    ]
  },

  // ── BOSSES ─────────────────────────────────────────────────

  "Cerberus": {
    category: "boss",
    style: "melee",
    slayerReq: 91,
    location: "Taverley Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Zamorakian hasta"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Blade of saeldor"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"10", required:false},
      {icon:"🎂", name:"Brew x4",        qty:"4",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"3",  required:false},
      {icon:"🔮", name:"Falador teleport",qty:"1", required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"💡", name:"Prayer pot",     qty:"3",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: [],
    recommendations: ["Must pray all 3 styles quickly when she summons ghosts","Quick-prayer setup essential"],
    locations: [
      {name:"Taverley Dungeon", recommended:true, how:"Falador teleport, run north-west through Taverley. Use dusty key to enter deeper. Cerberus is at the very end."}
    ],
    steps: [
      "Enter Taverley Dungeon with a dusty key (or 70 Agility for shortcut). Cerberus is at the south-west end.",
      "Use Protect from Melee the entire fight. Cerberus has three attack styles but Melee dominates.",
      "When three ghosts rise from the ground, IMMEDIATELY pray all three combat styles in sequence: first ghost's colour = prayer to switch to.",
      "After the ghost phase, re-enable Protect from Melee and continue attacking.",
      "She also uses a lava pool attack — step away immediately when you see the animation. Return and continue DPS."
    ],
    drops: [
      {name:"Primordial crystal", notable:true},
      {name:"Pegasian crystal", notable:true},
      {name:"Eternal crystal", notable:true},
      {name:"Smouldering stone", notable:true},
      {name:"Hellpuppy pet", notable:true}
    ]
  },

  "Abyssal Sire": {
    category: "boss",
    style: "melee",
    slayerReq: 85,
    location: "Abyssal Nexus",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Blade of saeldor"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🎂", name:"Brew x4",        qty:"4",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"3",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Slayer ring",    qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"2",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: [],
    recommendations: ["Learn the 4 respiratory system stun mechanic","Ranged spec weapon helps during stun phases"],
    locations: [
      {name:"Abyssal Nexus", recommended:true, how:"Slayer ring teleport to Abyssal Area, or Fairy ring code ALR. Enter the Abyssal Nexus via the rift."}
    ],
    steps: [
      "Enter the Abyssal Nexus and locate the Abyssal Sire room. Activate Protect from Magic.",
      "Phase 1: Disable the 4 respiratory systems (tendrils) around the room — they respawn if you stop attacking.",
      "Phase 2 (Awakened): Attack the Sire directly. Dodge the vents and avoid the tentacle spawns.",
      "Phase 3: The Sire moves to the centre — heavy DPS phase. Use Scythe/Whip. Watch for pool attacks.",
      "Completing all phases = kill. The Abyssal tentacle and Abyssal bludgeon are the top drops."
    ],
    drops: [
      {name:"Unsired (for bludgeon/dagger/whip pieces)", notable:true},
      {name:"Abyssal dagger", notable:true},
      {name:"Abyssal whip", notable:true},
      {name:"Bludgeon piece", notable:true},
      {name:"Abyssal orphan pet", notable:true}
    ]
  },

  "Grotesque Guardians": {
    category: "boss",
    style: "melee",
    slayerReq: 75,
    location: "Slayer Tower Rooftop",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Blade of saeldor"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🔑", name:"Brittle key",    qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🎂", name:"Brew x4",        qty:"3",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"2",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🏹", name:"Ranged gear",    qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: ["Brittle key (dropped by gargoyles, consumed on entry)"],
    recommendations: ["Switch to ranged for Dusk phase","Best in slot drops include Black tourmaline core"],
    locations: [
      {name:"Slayer Tower Rooftop", recommended:true, how:"Morytania legs to Slayer Tower, climb to top floor, then climb the outside of the tower to the rooftop via the trapdoor."}
    ],
    steps: [
      "Obtain a Brittle key from regular Gargoyles. Climb to the Slayer Tower rooftop — key is consumed on entry.",
      "Phase 1 (Dawn): Use melee with Piety. Dawn has low Defence and dies quickly.",
      "Between phases: Dusk attacks with stone-fall — dodge the shaded tiles on the floor.",
      "Phase 2 (Dusk): Switch to ranged — Dusk is weak to ranged. Continue dodging stone-falls.",
      "Final phase: Both active — focus Dusk first then Dawn. Stay mobile and consume brews as needed."
    ],
    drops: [
      {name:"Black tourmaline core (Granite gloves/ring/boots)", notable:true},
      {name:"Granite hammer", notable:true},
      {name:"Jar of stone", notable:true},
      {name:"Rock pet", notable:true},
      {name:"Coins", notable:false}
    ]
  },

  "Kraken": {
    category: "boss",
    style: "mage",
    slayerReq: 87,
    location: "Kraken Cove",
    gear: {
      budget: {
        head:   ["🎭","Slayer helmet"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Mystic boots"],
        ring:   ["💍","Seers ring"],
        weapon: ["🪄","Trident of the seas"],
        shield: ["🛡️","Mage's book"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring (i)"],
        weapon: ["🪄","Trident of the swamp"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ancestral robe top"],
        legs:   ["👖","Ancestral robe bottom"],
        hands:  ["🧤","Tormented bracelet"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Magus ring"],
        weapon: ["🪄","Kodai wand"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🗡️", name:"Super magic",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Fairy ring tabs",qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: [],
    recommendations: ["Disturb the whirlpool to spawn the boss","Tentacles must be disturbed first to wake the boss"],
    locations: [
      {name:"Kraken Cove — Boss Room", recommended:true, how:"Fairy ring AKQ west to Kraken Cove. Boss room is deeper inside than the regular Krakens."}
    ],
    steps: [
      "Enter the Kraken Cove boss room. You need an active Kraken Cove assignment.",
      "Attack the four small whirlpools first to wake the tentacles — the boss won't take damage otherwise.",
      "Then attack the main whirlpool to wake the Kraken itself.",
      "Use Trident/Kodai and spam cast. The Kraken has very high HP but low Magic defence.",
      "Watch for the ink attack — it reduces your attack speed. Eat if needed and continue casting."
    ],
    drops: [
      {name:"Kraken tentacle", notable:true},
      {name:"Trident of the seas", notable:true},
      {name:"Pet kraken", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  "Alchemical Hydra": {
    category: "boss",
    style: "range",
    slayerReq: 95,
    location: "Karuulm Slayer Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"👟", name:"Brimstone boots",qty:"1",  required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🎂", name:"Brew x4",        qty:"4",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"3",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"🔮", name:"Fairy ring",     qty:"1",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: ["Brimstone boots for dungeon heat","95 Slayer required"],
    recommendations: ["Learn all 4 phase switches — colour determines which vent to step on","Hydra leather is biggest ironman upgrade"],
    locations: [
      {name:"Karuulm Slayer Dungeon — Level 4", recommended:true, how:"Fairy ring CIR then enter Karuulm dungeon. Alchemical Hydra is on the deepest level (Level 4)."}
    ],
    steps: [
      "Descend to Level 4 of Karuulm dungeon. The Alch Hydra has 4 phases — blue, green, red, and final.",
      "Phase switches: when the Hydra changes colour, walk over the vent matching that colour to deal extra damage.",
      "Pray Protect from Missiles the entire fight. The Hydra alternates between Ranged and Magic attacks.",
      "Special attack: Hydra sprays a line of chemicals — step away immediately to avoid heavy damage.",
      "Final phase: Hydra enrages — it attacks faster. Maintain range and keep eating. Priority drop: Hydra leather."
    ],
    drops: [
      {name:"Hydra leather (Ferocious gloves)", notable:true},
      {name:"Hydra's eye/fang/heart (ring)", notable:true},
      {name:"Draconic visage", notable:true},
      {name:"Hydra tail (pet)", notable:true},
      {name:"Noted herbs/seeds", notable:false}
    ]
  },

  "Thermonuclear Smoke Devil": {
    category: "boss",
    style: "mage",
    slayerReq: 93,
    location: "Smoke Devil Dungeon",
    gear: {
      budget: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring"],
        weapon: ["🪄","Trident of the seas"],
        shield: ["🛡️","Mage's book"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring (i)"],
        weapon: ["🪄","Trident of the swamp"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ancestral robe top"],
        legs:   ["👖","Ancestral robe bottom"],
        hands:  ["🧤","Tormented bracelet"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Magus ring"],
        weapon: ["🪄","Kodai wand"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🎭", name:"Facemask",       qty:"1",  required:true},
      {icon:"🗡️", name:"Super magic",   qty:"3",  required:false},
      {icon:"🎂", name:"Brew x4",        qty:"3",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"2",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false},
      {icon:"📦", name:"Spare slots",    qty:"",   required:false}
    ],
    required: ["Facemask or Slayer helmet — required in Smoke Devil Dungeon"],
    recommendations: ["Thermie is fast to kill — good gp/hr with smoke battlestaff drop","Can be done off-task with reduced drops"],
    locations: [
      {name:"Smoke Devil Dungeon", recommended:true, how:"Pollnivneach magic carpet then south-east to the Smoke Devil Dungeon entrance. Boss room is at the back."}
    ],
    steps: [
      "Travel to Smoke Devil Dungeon. Equip facemask/slayer helmet before entering.",
      "Pass through the regular Smoke Devils to the boss room at the back.",
      "Activate Protect from Missiles — Thermie attacks with ranged-style smoke.",
      "Cast Trident/Kodai and stay mobile. Thermie moves frequently.",
      "Smoke battlestaff is the primary ironman upgrade — BiS for magic training on certain content."
    ],
    drops: [
      {name:"Smoke battlestaff", notable:true},
      {name:"Occult necklace", notable:true},
      {name:"Pet smoke devil", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  // ── SLAYER ONLY ────────────────────────────────────────────

  "Smoke Devil": {
    category: "slayer",
    style: "mage",
    slayerReq: 93,
    location: "Smoke Devil Dungeon",
    gear: {
      budget: {
        head:   ["🎭","Slayer helmet"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Mystic robe top"],
        legs:   ["👖","Mystic robe bottom"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Mystic boots"],
        ring:   ["💍","Seers ring"],
        weapon: ["🪄","Trident of the seas"],
        shield: ["🛡️","Mage's book"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ahrim's robetop"],
        legs:   ["👖","Ahrim's robeskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Seers ring (i)"],
        weapon: ["🪄","Trident of the swamp"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🎭","Slayer helmet (i)"],
        cape:   ["🧣","Imbued god cape"],
        neck:   ["📿","Occult necklace"],
        body:   ["👕","Ancestral robe top"],
        legs:   ["👖","Ancestral robe bottom"],
        hands:  ["🧤","Tormented bracelet"],
        feet:   ["👟","Eternal boots"],
        ring:   ["💍","Magus ring"],
        weapon: ["🪄","Kodai wand"],
        shield: ["🛡️","Arcane spirit shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🎭", name:"Facemask",       qty:"1",  required:true},
      {icon:"🗡️", name:"Super magic",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"12", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Pollnivneach tp",qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Facemask or Slayer helmet — mandatory inside the dungeon"],
    recommendations: ["Burst/barrage in multi-combat area for huge magic XP","Good stepping stone to Thermonuclear boss"],
    locations: [
      {name:"Smoke Devil Dungeon", recommended:true, how:"Magic carpet to Pollnivneach, walk south-east to dungeon entrance. Multi-combat area inside for bursting."}
    ],
    steps: [
      "Equip your facemask at the dungeon entrance or you take constant damage.",
      "Head into the multi-combat area — a cluster of Smoke Devils can be burst/barraged simultaneously.",
      "Set up the burst method: freeze one, cast Ice Burst/Barrage — hits the whole cluster.",
      "Each burst/barrage hit counts as an XP drop — fastest magic XP in the game on this task.",
      "Occult necklace drops here — a massive magic damage upgrade for ironmen."
    ],
    drops: [
      {name:"Occult necklace", notable:true},
      {name:"Smoke battlestaff", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false},
      {name:"Herbs", notable:false}
    ]
  },

  "Hydra": {
    category: "slayer",
    style: "range",
    slayerReq: 95,
    location: "Karuulm Slayer Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Brimstone boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"👟", name:"Brimstone boots",qty:"1",  required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Fairy ring tab", qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Brimstone boots"],
    recommendations: ["Regular Hydras are mini-boss tier — phase mechanics apply","Drops Hydra bones for 79 Prayer XP each"],
    locations: [
      {name:"Karuulm Slayer Dungeon — Level 3", recommended:true, how:"Fairy ring CIR. Level 3 of the dungeon contains regular Hydras (not the boss)."}
    ],
    steps: [
      "Equip Brimstone boots before descending into the Karuulm dungeon.",
      "Regular Hydras also switch attack style — watch for colour changes and dodge the vents accordingly.",
      "Protect from Missiles the entire task. Use ranged (Blowpipe is excellent).",
      "Hydra bones give 79 Prayer XP each — bank them for dragon bones comparison.",
      "Hydra leather is not dropped here (boss-only) but scales and hides still drop."
    ],
    drops: [
      {name:"Hydra bones (79 XP)", notable:true},
      {name:"Noted herbs/seeds", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false},
      {name:"Noted ores", notable:false}
    ]
  },

  "Basilisk Knight": {
    category: "slayer",
    style: "melee",
    slayerReq: 60,
    location: "Jormungand's Prison",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Mirror shield"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Neitiznot faceguard"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Mirror shield"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Neitiznot faceguard"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","Mirror shield"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🛡️", name:"Mirror shield",  qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Fairy ring tab", qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Mirror shield OR Neitiznot faceguard — without these you take petrifying damage"],
    recommendations: ["Neitiznot faceguard is the upgrade reward from the Fremennik Exiles quest","Basilisk jaw drops here — massive prayer upgrade"],
    locations: [
      {name:"Jormungand's Prison", recommended:true, how:"Fairy ring code AJR to Rellekka, then take the boat to Neitiznot island. Entrance to Jormungand's Prison is in the north."}
    ],
    steps: [
      "Equip your Mirror shield or Neitiznot faceguard before engaging — without it you take constant heavy damage.",
      "Use Protect from Melee. Basilisk Knights hit hard in melee.",
      "They deal very high damage — eat proactively and keep HP above 50.",
      "The Basilisk jaw is an incredibly rare but valuable drop — used to upgrade the Helm of Neitiznot.",
      "Task is slow but the jaw upgrade makes it worthwhile for ironmen."
    ],
    drops: [
      {name:"Basilisk jaw (Neitiznot faceguard)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Noted herbs", notable:false},
      {name:"Coins", notable:false},
      {name:"Clue scroll (hard)", notable:true}
    ]
  },

  "Cave Horror": {
    category: "slayer",
    style: "melee",
    slayerReq: 58,
    location: "Mos Le'Harmless",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🔮", name:"Witchwood icon", qty:"1",  required:true},
      {icon:"🕯️", name:"Lit candle",     qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🛥️", name:"Charter ship tp",qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Witchwood icon (equipped) — reduces fear attacks damage","Light source — the caves are dark"],
    recommendations: ["Black mask drops here — an early ironman priority","Complete Cabin Fever quest to access Mos Le'Harmless"],
    locations: [
      {name:"Mos Le'Harmless — Cave", recommended:true, how:"Cabin Fever quest required. Charter ship to Mos Le'Harmless. Enter the cave on the island."}
    ],
    steps: [
      "Complete Cabin Fever quest to access Mos Le'Harmless. Take charter ship to the island.",
      "Equip Witchwood icon — reduces damage from their fear attack to minimal.",
      "Carry a light source — the cave is dark and you will take damage without one.",
      "Cave Horrors drop the Black mask — one of the most important early-game ironman unlocks.",
      "Once you have a Black mask, imbue it at the Nightmare Zone to create a Slayer helmet (i)."
    ],
    drops: [
      {name:"Black mask (10)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Herbs", notable:false},
      {name:"Coins", notable:false},
      {name:"Clue scrolls", notable:false}
    ]
  },

  "Cave Abomination": {
    category: "slayer",
    style: "melee",
    slayerReq: 58,
    location: "Mos Le'Harmless",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"🔮", name:"Witchwood icon", qty:"1",  required:true},
      {icon:"🕯️", name:"Lit candle",     qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"16", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🛥️", name:"Charter ship tp",qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Witchwood icon (equipped)","Light source"],
    recommendations: ["Stronger than Cave Horror — same location but higher combat","Black mask can drop here too"],
    locations: [
      {name:"Mos Le'Harmless — Cave", recommended:true, how:"Same cave as Cave Horrors — deeper area. Charter ship to Mos Le'Harmless."}
    ],
    steps: [
      "Same preparation as Cave Horrors — Witchwood icon equipped and a light source.",
      "Cave Abominations are found deeper in the Mos Le'Harmless cave system.",
      "Higher HP and harder hitting than regular Cave Horrors — eat more proactively.",
      "Same drops as Cave Horror including the Black mask.",
      "Efficient to combine tasks if assigned Cave Horrors and Abominations simultaneously."
    ],
    drops: [
      {name:"Black mask (10)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Herbs and seeds", notable:false},
      {name:"Coins", notable:false},
      {name:"Big bones", notable:false}
    ]
  },

  "Demonic Gorilla": {
    category: "slayer",
    style: "melee",
    slayerReq: null,
    location: "Ape Atoll",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["🎯","Broad bolts / rune arrows"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["🎯","Amethyst arrows"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"🐒", name:"Monkey Greegree",qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🎂", name:"Brew x4",        qty:"4",  required:false},
      {icon:"💊", name:"Restore pot",    qty:"3",  required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🏹", name:"Ranged switch",  qty:"1",  required:false},
      {icon:"🪄", name:"Mage switch",    qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"1",  required:false}
    ],
    required: ["Monkey Greegree — to access Ape Atoll and move freely","10 Prayer Flick for all 3 styles"],
    recommendations: ["Hardest non-boss slayer mob — learn their prayer switch mechanic","Best bolts/arrows/spells for switching styles"],
    locations: [
      {name:"Ape Atoll Dungeon", recommended:true, how:"Teleport to Ape Atoll via Gnome glider or fairy ring code CLR. Enter the temple, go underground."}
    ],
    steps: [
      "Equip Monkey Greegree before arriving on Ape Atoll — you'll be attacked by guards without it.",
      "Demonic Gorillas switch between Melee, Ranged, and Mage after 3 hits in the same style.",
      "Watch their attack animation to identify which style they're using, then switch your prayer accordingly.",
      "When they switch style, change your protect prayer within 1 tick to avoid taking damage.",
      "Zenyte shard drops here — the ingredient for BIS jewelry (Torture, Anguish, Occult-tier items)."
    ],
    drops: [
      {name:"Zenyte shard (BiS jewelry)", notable:true},
      {name:"Heavy ballista limbs/frame/spring", notable:true},
      {name:"Light ballista parts", notable:true},
      {name:"Coins", notable:false},
      {name:"Noted bones", notable:false}
    ]
  },

  "Aviansie": {
    category: "slayer",
    style: "range",
    slayerReq: null,
    location: "God Wars Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Karil's leathertop"],
        legs:   ["👖","Karil's leatherskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Snakeskin boots"],
        ring:   ["💍","Archers ring"],
        weapon: ["🏹","Rune crossbow"],
        shield: ["🛡️","Book of law"],
        ammo:   ["🎯","Broad bolts"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Archers ring (i)"],
        weapon: ["🏹","Blowpipe"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Rune darts"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Ava's assembler"],
        neck:   ["📿","Necklace of anguish"],
        body:   ["👕","Armadyl chestplate"],
        legs:   ["👖","Armadyl chainskirt"],
        hands:  ["🧤","Zaryte vambraces"],
        feet:   ["👟","Pegasian boots"],
        ring:   ["💍","Venator ring"],
        weapon: ["🏹","Twisted bow"],
        shield: ["🛡️","—"],
        ammo:   ["🎯","Dragon arrows"]
      }
    },
    inventory: [
      {icon:"🦅", name:"Armadyl item",   qty:"1",  required:true},
      {icon:"🗡️", name:"Ranging pot",   qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Trollheim tp",   qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"2",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Armadyl item (pendant, crossbow, or armour) — to avoid all Armadyl followers attacking","40 kill count OR Armadyl item"],
    recommendations: ["Mithril seeds or Armadyl pendant is cheapest option","Aviansies are immune to melee — ranged only"],
    locations: [
      {name:"God Wars Dungeon — Armadyl Encampment", recommended:true, how:"Trollheim teleport + walk, or fairy ring CJR. Enter GWD main room (40 KC or pendant), then north to Armadyl area."}
    ],
    steps: [
      "Bring an Armadyl pendant or an Armadyl item to avoid aggro from all non-Armadyl followers.",
      "Aviansies are IMMUNE to melee — use ranged only.",
      "They are not aggressive to players who fly — they hover, so they have somewhat low defence.",
      "They drop Noted adamantite bars frequently — great passive smithing supplies for ironmen.",
      "The Armadyl Hilt drop here is for the Armadyl godsword — valuable long-term.",
      ]
    ,
    drops: [
      {name:"Noted adamantite bars", notable:true},
      {name:"Armadyl hilt", notable:true},
      {name:"Armadyl armour pieces (from Kree'arra boss)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false}
    ]
  },

  "Spiritual Creature": {
    category: "slayer",
    style: "melee",
    slayerReq: 63,
    location: "God Wars Dungeon",
    gear: {
      budget: {
        head:   ["🪖","Slayer helmet"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of glory"],
        body:   ["👕","Fighter torso"],
        legs:   ["👖","Rune platelegs"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Dragon boots"],
        ring:   ["💍","Berserker ring"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      mid: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Fire cape"],
        neck:   ["📿","Amulet of fury"],
        body:   ["👕","Bandos chestplate"],
        legs:   ["👖","Bandos tassets"],
        hands:  ["🧤","Barrows gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Berserker ring (i)"],
        weapon: ["⚔️","Abyssal whip"],
        shield: ["🛡️","Dragon defender"],
        ammo:   ["","—"]
      },
      bis: {
        head:   ["🪖","Slayer helmet (i)"],
        cape:   ["🧣","Infernal cape"],
        neck:   ["📿","Amulet of torture"],
        body:   ["👕","Torva platebody"],
        legs:   ["👖","Torva platelegs"],
        hands:  ["🧤","Ferocious gloves"],
        feet:   ["👟","Primordial boots"],
        ring:   ["💍","Ultor ring"],
        weapon: ["⚔️","Scythe of vitur"],
        shield: ["🛡️","—"],
        ammo:   ["","—"]
      }
    },
    inventory: [
      {icon:"⚔️", name:"Faction item",   qty:"1",  required:true},
      {icon:"🗡️", name:"Super combat",  qty:"3",  required:false},
      {icon:"🍗", name:"Sharks",         qty:"14", required:false},
      {icon:"💊", name:"Prayer pot",     qty:"2",  required:false},
      {icon:"🔮", name:"Trollheim tp",   qty:"1",  required:false},
      {icon:"⚡", name:"Stamina pot",    qty:"2",  required:false},
      {icon:"👜", name:"Herb sack",      qty:"1",  required:false},
      {icon:"🎒", name:"Looting bag",    qty:"1",  required:false}
    ],
    required: ["Faction item matching the spiritual creature type (Zamorak, Saradomin, Bandos, or Armadyl item)"],
    recommendations: ["Spiritual mages drop Dragon boots — a significant ironman upgrade","Kill near your faction's god to avoid aggro"],
    locations: [
      {name:"God Wars Dungeon", recommended:true, how:"Trollheim teleport + walk, or fairy ring CJR. GWD main room (or specific faction encampment depending on type)."}
    ],
    steps: [
      "Equip the appropriate faction item for the spiritual creatures assigned (e.g., Zamorak item for Spiritual warriors/rangers/mages in Zamorak zone).",
      "63 Slayer required for spiritual mages (highest requirement in the category).",
      "Spiritual mages drop Dragon boots — highly sought for ironmen before Bandos/Primordial.",
      "Use Protect from Magic against spiritual mages, Protect from Melee against warriors.",
      "Carry extra prayer pots — GWD drains prayer unless in your faction's area."
    ],
    drops: [
      {name:"Dragon boots (Spiritual mage)", notable:true},
      {name:"Dragon full helm (Spiritual warrior, rare)", notable:true},
      {name:"Rune items", notable:false},
      {name:"Coins", notable:false},
      {name:"Clue scroll (hard)", notable:true}
    ]
  }

};

const QUICK_PICKS = ["Bloodveld","Abyssal Demon","Dust Devil","Cerberus","Alchemical Hydra","Demonic Gorilla"];
const SLOT_ORDER  = ["head","cape","neck","body","legs","hands","feet","ring","weapon","shield","ammo"];
