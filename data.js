/* =====================================================================
   BETTERCHESS — DATA.JS
   Illustrated DiceBear Avatars for All 32 Bots & 15 Coaches,
   Speech-Bubble Intros, Themes, Piece Styles, Opening Book,
   Learn Curriculum & Tactical Puzzles
   ===================================================================== */

function makeDiceAvatar(seed, bg = "3b4252", style = "avataaars") {
  const url = `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${bg}&radius=14`;
  return `<img src="${url}" alt="${seed}" loading="lazy" draggable="false" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:10px;" />`;
}

const THEMES = [
  { id: "classic",  name: "Tournament", light: "#eeeed2", dark: "#769656" },
  { id: "slate",    name: "Slate",      light: "#dee3e6", dark: "#8ca2ad" },
  { id: "walnut",   name: "Walnut",     light: "#f0d9b5", dark: "#b58863" },
  { id: "ocean",    name: "Ocean",      light: "#d8ecf5", dark: "#4b7c9b" },
  { id: "crimson",  name: "Crimson",    light: "#f3e0dc", dark: "#9c4a4a" },
  { id: "forest",   name: "Forest",     light: "#e8edda", dark: "#4e6e48" },
  { id: "marble",   name: "Marble",     light: "#e6e6e6", dark: "#6e6e6e" },
  { id: "espresso", name: "Espresso",   light: "#d9c3a7", dark: "#5c4033" },
  { id: "royal",    name: "Royal",      light: "#e8e4f5", dark: "#67588c" },
  { id: "sand",     name: "Sand",       light: "#f5ebd6", dark: "#b89f6d" },
  { id: "midnight", name: "Midnight",   light: "#7d8a97", dark: "#2f3b47" },
  { id: "coral",    name: "Coral",      light: "#fae6df", dark: "#b86759" }
];

const PIECE_STYLES = [
  { id: "classic", name: "Cburnett (Classic)" },
  { id: "neo",     name: "Merida (Tournament)" },
  { id: "bold",    name: "Alpha (Bold)" },
  { id: "minimal", name: "Staunty (Sculpted)" },
  { id: "ivory",   name: "Maestro (Classic Wood)" },
  { id: "gold",    name: "Fresca (Modern)" }
];

const BOTS = [
  { id: "b01", name: "Pebble",    elo: 250,  depth: 1, noise: 420, tier: "Beginner",     bio: "Just learned how the knight jumps! Go easy on me.",            svg: makeDiceAvatar("PebbleBot250",    "587564") },
  { id: "b02", name: "Pip",       elo: 400,  depth: 1, noise: 350, tier: "Beginner",     bio: "Loves moving pawns and grabbing shiny pieces.",                svg: makeDiceAvatar("PipBot400",       "4a6fa5") },
  { id: "b03", name: "Milo",      elo: 550,  depth: 1, noise: 290, tier: "Beginner",     bio: "Always tries Scholar's Mate when I can!",                      svg: makeDiceAvatar("MiloBot550",      "6b5b95") },
  { id: "b04", name: "Sunny",     elo: 700,  depth: 1, noise: 230, tier: "Beginner",     bio: "Cheerful, fearless attacks from move one.",                    svg: makeDiceAvatar("SunnyBot700",     "c48f2e") },
  { id: "b05", name: "Cleo",      elo: 850,  depth: 1, noise: 180, tier: "Casual",       bio: "Cozy castling and solid pawns are my vibe.",                   svg: makeDiceAvatar("CleoBot850",      "3b7a75") },
  { id: "b06", name: "Toby",      elo: 950,  depth: 1, noise: 140, tier: "Casual",       bio: "Might forget to guard my back rank occasionally.",             svg: makeDiceAvatar("TobyBot950",      "7c4d4d") },
  { id: "b07", name: "Nora",      elo: 1050, depth: 2, noise: 110, tier: "Casual",       bio: "Steady player who always develops her knights first.",         svg: makeDiceAvatar("NoraBot1050",     "4e6e58") },
  { id: "b08", name: "Rex",       elo: 1150, depth: 2, noise: 90,  tier: "Casual",       bio: "Ahead on material? Let's trade everything down.",              svg: makeDiceAvatar("RexBot1150",      "5c6b73") },
  { id: "b09", name: "Lina",      elo: 1250, depth: 2, noise: 75,  tier: "Intermediate", bio: "I spot simple forks and hanging bishops pretty fast.",         svg: makeDiceAvatar("LinaBot1250",     "8e5b88") },
  { id: "b10", name: "Oscar",     elo: 1350, depth: 2, noise: 60,  tier: "Intermediate", bio: "A patient positional club grinder. Good luck!",                svg: makeDiceAvatar("OscarBot1350",    "2f4858") },
  { id: "b11", name: "Maya",      elo: 1450, depth: 2, noise: 48,  tier: "Intermediate", bio: "Sharp tactician who lives for open files.",                    svg: makeDiceAvatar("MayaBot1450",     "a44a3f") },
  { id: "b12", name: "Felix",     elo: 1550, depth: 2, noise: 38,  tier: "Intermediate", bio: "Never backs down from a spicy gambit.",                        svg: makeDiceAvatar("FelixBot1550",    "3d5a80") },
  { id: "b13", name: "Jade",      elo: 1650, depth: 2, noise: 28,  tier: "Intermediate", bio: "Calm defender with strong endgame instincts.",                 svg: makeDiceAvatar("JadeBot1650",     "2a9d8f") },
  { id: "b14", name: "Bruno",     elo: 1750, depth: 2, noise: 20,  tier: "Advanced",     bio: "Heavy pressure on the kingside, every single game.",           svg: makeDiceAvatar("BrunoBot1750",    "6c584c") },
  { id: "b15", name: "Zara",      elo: 1850, depth: 2, noise: 14,  tier: "Advanced",     bio: "Move your king early and I'll punish it mercilessly.",         svg: makeDiceAvatar("ZaraBot1850",     "7b2cbf") },
  { id: "b16", name: "Viktor",    elo: 1950, depth: 3, noise: 10,  tier: "Advanced",     bio: "Classic tournament grinder. Show me your prep.",               svg: makeDiceAvatar("ViktorBot1950",   "343a40") },
  { id: "b17", name: "Sora",      elo: 2050, depth: 3, noise: 8,   tier: "Advanced",     bio: "Razor-sharp Sicilian specialist.",                             svg: makeDiceAvatar("SoraBot2050",     "1d3557") },
  { id: "b18", name: "Dante",     elo: 2150, depth: 3, noise: 6,   tier: "Master",       bio: "Relentless attacker who hunts the king.",                      svg: makeDiceAvatar("DanteBot2150",    "6a040f") },
  { id: "b19", name: "Freya",     elo: 2250, depth: 3, noise: 5,   tier: "Master",       bio: "Turns tiny pawn edges into clean wins.",                       svg: makeDiceAvatar("FreyaBot2250",    "3a5a40") },
  { id: "b20", name: "Rohan",     elo: 2350, depth: 3, noise: 4,   tier: "Master",       bio: "Book-smart candidate master ready for a battle.",              svg: makeDiceAvatar("RohanBot2350",    "4a4e69") },
  { id: "b21", name: "Elena",     elo: 2450, depth: 3, noise: 3,   tier: "Master",       bio: "Fierce defender against desperate sacrifices.",                svg: makeDiceAvatar("ElenaBot2450",    "9b2226") },
  { id: "b22", name: "Magnus Jr", elo: 2550, depth: 3, noise: 2,   tier: "Grandmaster",  bio: "I will grind equal endgames forever.",                         svg: makeDiceAvatar("MagnusJrBot2550", "003049") },
  { id: "b23", name: "Kaspa",     elo: 2650, depth: 3, noise: 1,   tier: "Grandmaster",  bio: "Explosive initiative from move one.",                          svg: makeDiceAvatar("KaspaBot2650",    "3c096c") },
  { id: "b24", name: "Kira",      elo: 2750, depth: 3, noise: 1,   tier: "Grandmaster",  bio: "Cold-blooded tactical machine.",                               svg: makeDiceAvatar("KiraBot2750",     "0b525b") },
  { id: "b25", name: "Atlas",     elo: 2850, depth: 3, noise: 0,   tier: "Grandmaster",  bio: "Unshakable positional juggernaut.",                            svg: makeDiceAvatar("AtlasBot2850",    "212529") },
  { id: "b26", name: "Nova",      elo: 2900, depth: 3, noise: 0,   tier: "Legend",       bio: "I see the tactic before you blink.",                           svg: makeDiceAvatar("NovaBot2900",     "3f37c9") },
  { id: "b27", name: "Valkyrie",  elo: 2950, depth: 3, noise: 0,   tier: "Legend",       bio: "Crushing queen-side storms incoming.",                         svg: makeDiceAvatar("ValkyrieBot2950", "590d22") },
  { id: "b28", name: "Titan",     elo: 3000, depth: 3, noise: 0,   tier: "Legend",       bio: "Built for deep master endgames.",                              svg: makeDiceAvatar("TitanBot3000",    "1b263b") },
  { id: "b29", name: "Oracle",    elo: 3050, depth: 3, noise: 0,   tier: "Legend",       bio: "Calculates every reply with zero mercy.",                      svg: makeDiceAvatar("OracleBot3050",   "240046") },
  { id: "b30", name: "Phantom",   elo: 3100, depth: 3, noise: 0,   tier: "Legend",       bio: "Silent, surgical, ruthless.",                                  svg: makeDiceAvatar("PhantomBot3100",  "161a1d") },
  { id: "b31", name: "Chronos",   elo: 3150, depth: 3, noise: 0,   tier: "Legend",       bio: "Never wastes a single tempo.",                                 svg: makeDiceAvatar("ChronosBot3150",  "2d3142") },
  { id: "b32", name: "Apex GM",   elo: 3200, depth: 3, noise: 0,   tier: "Legend",       bio: "The ultimate BetterChess final boss.",                         svg: makeDiceAvatar("ApexGMBot3200",   "111111") }
];

const COACHES = [
  { id: "gotham",     name: "GothamChess",      elo: 2400, color: "#b33939", initials: "GC",
    intro: "GothamChess here! I'm the internet's chess teacher—who else could you possibly pick?",
    svg: makeDiceAvatar("LevyRozmanCoach", "b33939"),
    brilliant:  "OH MY GOODNESS, A SACRIFICE?! Absolute masterpiece!",
    great:      "Huge move! You found the only idea that keeps you winning here.",
    best:       "Clean, crisp, textbook chess. I approve.",
    good:       "Solid move. Keeps the position moving forward.",
    book:       "Straight out of opening theory. Love to see it.",
    inaccuracy: "Mmm, a little sloppy. You had something way cleaner here.",
    mistake:    "No, no, no! You just let your opponent right back into the game.",
    blunder:    "WHOA—what did you just hang?! Check your pieces before moving!" },
  { id: "magnus",     name: "Magnus Carlsen",   elo: 2850, color: "#2c3e50", initials: "MC",
    intro: "Keep it simple, stay calm, and squeeze every last drop out of the position.",
    svg: makeDiceAvatar("MagnusCarlsenGM", "2c3e50"),
    brilliant:  "Very nice. Even I would pause to appreciate that calculation.",
    great:      "Strong move. You found the precise continuation.",
    best:       "That's the best move. Simple and effective.",
    good:       "Playable. Keeps the tension in the position.",
    book:       "Standard theory. Nothing wrong with it.",
    inaccuracy: "A bit inaccurate. You could squeeze much more out of this.",
    mistake:    "That's a mistake—now you're giving away the advantage.",
    blunder:    "Ouch. That basically loses on the spot." },
  { id: "hikaru",     name: "Hikaru Nakamura",  elo: 2800, color: "#e05a5a", initials: "HN",
    intro: "What's up chat! Let's play fast, spot the tactics, and keep it clean.",
    svg: makeDiceAvatar("HikaruNakamuraGM", "8e2f2f"),
    brilliant:  "Literally insane move! Chat, are you seeing this?!",
    great:      "Takes, takes, takes—and you're completely winning. Nice!",
    best:       "Yep, that's the top move. Easy clap.",
    good:       "Totally fine, keeps the position playable.",
    book:       "Theory, theory, theory—played this a thousand times.",
    inaccuracy: "Eh, a bit imprecise. Not the end of the world.",
    mistake:    "Oh wait—you just missed a tactic there, chat.",
    blunder:    "Wait what? No! You just blundered completely!" },
  { id: "kasparov",   name: "Garry Kasparov",   elo: 2812, color: "#7b2cbf", initials: "GK",
    intro: "Energy, preparation, and relentless initiative—that's how you win.",
    svg: makeDiceAvatar("GarryKasparovGM", "5a1f8c"),
    brilliant:  "Extraordinary energy! A sacrifice worthy of a world championship.",
    great:      "Decisive initiative! You seized the moment.",
    best:       "Exact and powerful. Keep applying pressure.",
    good:       "Acceptable, though you must stay vigilant.",
    book:       "Well-prepared opening theory.",
    inaccuracy: "Too passive! Fight for the initiative.",
    mistake:    "A serious lapse in concentration.",
    blunder:    "Unacceptable blunder! Always verify your opponent's replies." },
  { id: "fischer",    name: "Bobby Fischer",    elo: 2785, color: "#495057", initials: "BF",
    intro: "Chess is pure truth. Play the strongest move and leave no excuses.",
    svg: makeDiceAvatar("BobbyFischerGM", "3b4147"),
    brilliant:  "That's real chess! Pure logic and beauty.",
    great:      "Exact! The only way to play the position.",
    best:       "Strongest move on the board.",
    good:       "Not bad, keeps things solid.",
    book:       "Mainline theory.",
    inaccuracy: "Soft move. You should be ruthless here.",
    mistake:    "Wrong. You dropped control of the position.",
    blunder:    "How did you miss that? You threw the game away!" },
  { id: "polgar",     name: "Judit Polgar",     elo: 2735, color: "#c2255c", initials: "JP",
    intro: "Attack with courage! Let's look for sharp tactical shots together.",
    svg: makeDiceAvatar("JuditPolgarGM", "8f1c45"),
    brilliant:  "Fearless attack! That sacrifice breaks the defense open.",
    great:      "Sharp and accurate calculation!",
    best:       "Very strong move—active and principled.",
    good:       "Decent, keeps your pieces coordinated.",
    book:       "Classic opening setup.",
    inaccuracy: "A small slip—look for more active squares.",
    mistake:    "That gives your opponent counterplay.",
    blunder:    "Big blunder! Watch for checks, captures, and threats." },
  { id: "tal",        name: "Mikhail Tal",      elo: 2705, color: "#d9480f", initials: "MT",
    intro: "Take your opponent into a deep dark forest where 2+2=5!",
    svg: makeDiceAvatar("MikhailTalGM", "a8380b"),
    brilliant:  "Welcome to the dark forest! A magnificent sacrifice.",
    great:      "Magic on the board!",
    best:       "Splendid move—the pieces are singing.",
    good:       "Reasonable, preparing the next storm.",
    book:       "A known path, soon to become wild.",
    inaccuracy: "A missed chance to spark fireworks.",
    mistake:    "Careful! Even magicians must count material.",
    blunder:    "Oh dear, the forest swallowed that piece!" },
  { id: "anand",      name: "Vishy Anand",      elo: 2790, color: "#2b8a3e", initials: "VA",
    intro: "Let's read the board cleanly, calculate calmly, and find the best idea.",
    svg: makeDiceAvatar("VishyAnandGM", "1f692e"),
    brilliant:  "Superb vision—very crisp tactic.",
    great:      "That was the critical move.",
    best:       "Clean and logical choice.",
    good:       "Quite fine, easy to handle.",
    book:       "Familiar theory.",
    inaccuracy: "Slightly imprecise—worth double-checking the move order.",
    mistake:    "That complicates things unnecessarily.",
    blunder:    "That loses heavy material or the game." },
  { id: "capablanca", name: "José Capablanca",  elo: 2725, color: "#5c7cfa", initials: "JC",
    intro: "Harmony and clarity beat unnecessary complications every time.",
    svg: makeDiceAvatar("JoseCapablancaGM", "3b5bdb"),
    brilliant:  "Effortless precision. Pure harmony.",
    great:      "The simplest and strongest path.",
    best:       "Clear, logical, and harmonious.",
    good:       "Sound positional move.",
    book:       "Principled opening move.",
    inaccuracy: "Slightly loose—aim for cleaner piece placement.",
    mistake:    "This compromises your position.",
    blunder:    "A grave error. Protect your king and pieces first." },
  { id: "morphy",     name: "Paul Morphy",      elo: 2690, color: "#862e9c", initials: "PM",
    intro: "Develop rapidly, open the center, and bring every piece into the fight!",
    svg: makeDiceAvatar("PaulMorphyGM", "5f206f"),
    brilliant:  "Gallant! Rapid development wins the day.",
    great:      "A bold thrust!",
    best:       "Principled and energetic play.",
    good:       "A sensible move toward development.",
    book:       "Sound classical opening play.",
    inaccuracy: "Too slow—develop your pieces faster!",
    mistake:    "You neglected your development or king safety.",
    blunder:    "A fatal oversight against an active opponent." },
  { id: "caruana",    name: "Fabiano Caruana",  elo: 2805, color: "#1864ab", initials: "FC",
    intro: "Let's dive into concrete lines and nail the exact move order.",
    svg: makeDiceAvatar("FabianoCaruanaGM", "144d82"),
    brilliant:  "Engine-level precision. Truly remarkable.",
    great:      "Deep calculation paid off there.",
    best:       "Top preparation, exact move.",
    good:       "Very playable line.",
    book:       "Deep opening theory.",
    inaccuracy: "A slight deviation from the best path.",
    mistake:    "You missed a tactical detail in the line.",
    blunder:    "Major blunder—the evaluation swung sharply." },
  { id: "ding",       name: "Ding Liren",       elo: 2788, color: "#0b7285", initials: "DL",
    intro: "Stay patient, trust your calculation, and defend solidly.",
    svg: makeDiceAvatar("DingLirenGM", "095361"),
    brilliant:  "Calmly calculated and stunning.",
    great:      "A resilient, strong resource.",
    best:       "Quietly powerful.",
    good:       "Steady and solid.",
    book:       "Standard theory.",
    inaccuracy: "Slightly off balance.",
    mistake:    "A difficult mistake to recover from.",
    blunder:    "That drops the position immediately." },
  { id: "cramling",   name: "Anna Cramling",    elo: 2150, color: "#e64980", initials: "AC",
    intro: "Hey! Ready to have fun and play some awesome attacking chess?",
    svg: makeDiceAvatar("AnnaCramlingWFM", "b53060"),
    brilliant:  "Wait—that was SO brilliant! What a move!",
    great:      "Awesome find! You saved the day!",
    best:       "Super clean move!",
    good:       "Nice and solid, I like it!",
    book:       "We know this opening!",
    inaccuracy: "Oops, a little inaccurate—there was a stronger idea.",
    mistake:    "Oh no, that's a mistake—watch out for their threat!",
    blunder:    "Oh nooo! You just hung something big!" },
  { id: "rosen",      name: "Eric Rosen",       elo: 2400, color: "#40c057", initials: "ER",
    intro: "Oh no, my queen—just kidding! Let's look for calm, sneaky tactics.",
    svg: makeDiceAvatar("EricRosenIM", "2b8a3e"),
    brilliant:  "Oh no, my queen—just kidding, it's a winning sacrifice!",
    great:      "Sneaky and sharp! Love that move.",
    best:       "Very nice, very calm.",
    good:       "Solid, keeps the vibes good.",
    book:       "Classic opening theory.",
    inaccuracy: "A tiny slip, nothing we can't handle.",
    mistake:    "Uh oh, that might be a tactical oopsie.",
    blunder:    "Oh no, not like this! Double-check for loose pieces." },
  { id: "beth",       name: "Beth Harmon",      elo: 2700, color: "#a61e4d", initials: "BH",
    intro: "Watch the board closely. Every piece tells a story.",
    svg: makeDiceAvatar("BethHarmonQ", "751436"),
    brilliant:  "I saw it on the ceiling. Gorgeous.",
    great:      "Sharp. Exactly right.",
    best:       "Decisive.",
    good:       "Adequate.",
    book:       "Opening theory.",
    inaccuracy: "You hesitated.",
    mistake:    "Careless.",
    blunder:    "Reckless. Never lose focus." }
];

const OPENING_BOOK = new Set([
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w",
  "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b",
  "rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b",
  "rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b",
  "rnbqkbnr/pppppppp/8/8/8/5N2/PPPPPPPP/RNBQKB1R b",
  "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w",
  "rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w",
  "rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w",
  "rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR w",
  "rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w",
  "rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w",
  "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b",
  "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w",
  "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b",
  "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b",
  "rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b",
  "rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w",
  "rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w",
  "rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w",
  "rnbqkbnr/pp1ppppp/8/2p5/4PP2/8/PPPP2PP/RNBQKBNR b",
  "rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b",
  "rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b",
  "rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b",
  "rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w",
  "rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR w",
  "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w"
]);

const LESSONS = {
  openings: [
    {
      name: "Slav Defense",
      desc: "Solidly defend d5 while keeping the light-squared bishop free.",
      steps: [
        { from: "d2", to: "d4", text: "White claims the center with the queen's pawn." },
        { from: "d7", to: "d5", text: "Black stakes an equal claim in the center." },
        { from: "c2", to: "c4", text: "White challenges d5 with the Queen's Gambit." },
        { from: "c7", to: "c6", text: "The Slav Defense! Reinforces d5 without blocking the c8-bishop." }
      ]
    },
    {
      name: "Queen's Gambit Accepted",
      desc: "Accept the pawn and fight actively for central counterplay.",
      steps: [
        { from: "d2", to: "d4", text: "White opens the center." },
        { from: "d7", to: "d5", text: "Black matches centrally." },
        { from: "c2", to: "c4", text: "White offers the c4 pawn." },
        { from: "d5", to: "c4", text: "Black accepts the gambit to deflect White's pawn structure." }
      ]
    },
    {
      name: "Grand Prix Attack",
      desc: "Aggressive attacking system against the Sicilian Defense.",
      steps: [
        { from: "e2", to: "e4", text: "White opens with the king's pawn." },
        { from: "c7", to: "c5", text: "Black responds with the Sicilian Defense." },
        { from: "b1", to: "c3", text: "Controls d5 and prepares f4 smoothly." },
        { from: "b8", to: "c6", text: "Black develops a knight toward the center." },
        { from: "f2", to: "f4", text: "The Grand Prix Attack! Seizes space on e5 and launches a kingside plan." }
      ]
    },
    {
      name: "Italian Game",
      desc: "Classical rapid development aiming directly at f7.",
      steps: [
        { from: "e2", to: "e4", text: "Opens diagonals for queen and bishop." },
        { from: "e7", to: "e5", text: "Mirrors White's central control." },
        { from: "g1", to: "f3", text: "Develops with a direct threat on e5." },
        { from: "b8", to: "c6", text: "Defends e5 cleanly." },
        { from: "f1", to: "c4", text: "Eyes the weak f7 square and prepares kingside castling." }
      ]
    },
    {
      name: "Ruy Lopez (Spanish)",
      desc: "Timeless grandmaster opening pressuring Black's center.",
      steps: [
        { from: "e2", to: "e4", text: "Claim central space." },
        { from: "e7", to: "e5", text: "Match centrally." },
        { from: "g1", to: "f3", text: "Attack the e5 pawn." },
        { from: "b8", to: "c6", text: "Defend e5." },
        { from: "f1", to: "b5", text: "Pins and pressures the defender of e5." }
      ]
    },
    {
      name: "London System",
      desc: "Reliable pyramid setup playable against almost anything.",
      steps: [
        { from: "d2", to: "d4", text: "Claim the d-file center." },
        { from: "d7", to: "d5", text: "Black occupies d5." },
        { from: "c1", to: "f4", text: "Develop the dark-squared bishop outside the pawn chain." },
        { from: "g8", to: "f6", text: "Black develops naturally." },
        { from: "e2", to: "e3", text: "Solidifies d4 and completes the London pyramid." }
      ]
    },
    {
      name: "Caro-Kann Defense",
      desc: "Ultra-solid answer to 1.e4 preparing ...d5.",
      steps: [
        { from: "e2", to: "e4", text: "White plays 1.e4." },
        { from: "c7", to: "c6", text: "Prepares ...d5 while keeping the light-squared bishop free." },
        { from: "d2", to: "d4", text: "White builds a classical center." },
        { from: "d7", to: "d5", text: "Black strikes e4 immediately." }
      ]
    },
    {
      name: "French Defense",
      desc: "Counterattacking structure targeting White's d4 pawn.",
      steps: [
        { from: "e2", to: "e4", text: "White takes central space." },
        { from: "e7", to: "e6", text: "Prepares ...d5 with solid pawn support." },
        { from: "d2", to: "d4", text: "White expands." },
        { from: "d7", to: "d5", text: "Challenges e4 right away." }
      ]
    }
  ],
  middlegames: [
    {
      name: "Castle Early for Safety",
      desc: "Tuck your king away before lines open in the center.",
      steps: [
        { from: "e2", to: "e4", text: "Claim the center." },
        { from: "e7", to: "e5", text: "Black matches." },
        { from: "f1", to: "c4", text: "Clear the kingside bishop." },
        { from: "g8", to: "f6", text: "Black develops and attacks e4." },
        { from: "g1", to: "f3", text: "Develops the knight and prepares immediate castling." }
      ]
    },
    {
      name: "Control the Open Center",
      desc: "Bring knights and bishops to central squares before launching attacks.",
      steps: [
        { from: "e2", to: "e4", text: "Fight for d5 and f5." },
        { from: "e7", to: "e5", text: "Black fights back." },
        { from: "g1", to: "f3", text: "Develop with tempo." },
        { from: "b8", to: "c6", text: "Coordinate pieces around the center." }
      ]
    }
  ],
  endgames: [
    {
      name: "Activate Your King",
      desc: "Once queens are off, the king becomes a powerful fighting piece.",
      fen: "4k3/8/8/8/4P3/8/8/4K3 w - - 0 1",
      steps: [
        { from: "e1", to: "e2", text: "March your king forward to escort the passed pawn!" },
        { from: "e8", to: "e7", text: "Black races to oppose." },
        { from: "e2", to: "e3", text: "Keep gaining space ahead of the pawn." }
      ]
    }
  ],
  tactics: [
    {
      name: "Pre-Move Blunder Check",
      desc: "Spot checks, captures, and threats before committing.",
      fen: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3",
      steps: [
        { from: "f3", to: "g5", text: "Targets f7 with two pieces—always watch for loose defenders." },
        { from: "d7", to: "d5", text: "Black blocks the bishop diagonal." },
        { from: "e4", to: "d5", text: "Open lines tactically." }
      ]
    }
  ],
  mates: [
    {
      name: "Back-Rank Mate",
      desc: "Punish a king trapped behind its own pawns.",
      fen: "6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",
      steps: [
        { from: "e1", to: "e8", text: "Checkmate! The king has no flight square." }
      ]
    }
  ]
};

const PUZZLES = [
  { id: "p1", rating: 600,  title: "Back-Rank Checkmate",  fen: "6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1",   from: "e1", to: "e8", hint: "The Black king has no escape square." },
  { id: "p2", rating: 800,  title: "Knight Royal Fork",    fen: "4k3/8/8/3q4/8/4N3/8/4K3 w - - 0 1",       from: "e3", to: "d5", hint: "Your knight can capture the queen right away." },
  { id: "p3", rating: 950,  title: "Mate in 1 (Queen)",    fen: "6k1/5ppp/6Q1/8/8/8/5PPP/6K1 w - - 0 1",   from: "g6", to: "e8", hint: "Slide the queen straight to the back rank." },
  { id: "p4", rating: 1100, title: "Smothered Pressure",   fen: "r5rk/6pp/7N/8/8/8/5PPP/6K1 w - - 0 1",    from: "h6", to: "f7", hint: "Check the trapped king with the knight." },
  { id: "p5", rating: 1200, title: "Pin & Win",            fen: "4r1k1/5ppp/8/8/3b4/8/5PPP/4R1K1 w - - 0 1", from: "e1", to: "e8", hint: "The back rank is completely undefended." },
  { id: "p6", rating: 1350, title: "F7 Strike",            fen: "r1bqkbnr/pppp1ppp/2n5/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 4", from: "c4", to: "f7", hint: "Take on f7 with the bishop for check." }
];
