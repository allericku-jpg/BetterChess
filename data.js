/* =====================================================================
   BETTERCHESS — DATA.JS
   Cartoon Bots, Coaches, Themes, Piece Styles, Opening Book,
   Learn Curriculum & Tactical Puzzles
   ===================================================================== */

function makeBotAvatar(bg, skin, hair, accent, accessory = "none", mood = "smile") {
  let acc = "";
  if (accessory === "glasses") {
    acc = `<circle cx="24" cy="30" r="6.2" fill="rgba(255,255,255,0.12)" stroke="#151515" stroke-width="2.2"/>
           <circle cx="40" cy="30" r="6.2" fill="rgba(255,255,255,0.12)" stroke="#151515" stroke-width="2.2"/>
           <line x1="30.2" y1="30" x2="33.8" y2="30" stroke="#151515" stroke-width="2.2"/>`;
  } else if (accessory === "crown") {
    acc = `<path d="M18 17l5-9 9 6 9-6 5 9z" fill="#f5c542" stroke="#8a6200" stroke-width="1.6"/>
           <circle cx="32" cy="11" r="1.8" fill="#e05a5a"/>`;
  } else if (accessory === "hat") {
    acc = `<rect x="13" y="13" width="38" height="6" rx="3" fill="${accent}"/>
           <rect x="20" y="4" width="24" height="11" rx="3" fill="${accent}"/>`;
  } else if (accessory === "band") {
    acc = `<rect x="15" y="16" width="34" height="5.5" rx="2.5" fill="${accent}"/>`;
  } else if (accessory === "headphones") {
    acc = `<path d="M14 31c0-11 8-18 18-18s18 7 18 18" fill="none" stroke="#1a1a1a" stroke-width="4"/>
           <rect x="10" y="26" width="7" height="12" rx="3" fill="${accent}"/>
           <rect x="47" y="26" width="7" height="12" rx="3" fill="${accent}"/>`;
  } else if (accessory === "bowtie") {
    acc = `<path d="M24 47l8 4-8 4zM40 47l-8 4 8 4z" fill="#f3f1ee"/>
           <circle cx="32" cy="51" r="2.2" fill="#e05a5a"/>`;
  }

  let mouth = `<path d="M25 38q7 5.5 14 0" fill="none" stroke="#4a2b20" stroke-width="2.2" stroke-linecap="round"/>`;
  if (mood === "smirk") mouth = `<path d="M26 39q6 1 13-3" fill="none" stroke="#4a2b20" stroke-width="2.2" stroke-linecap="round"/>`;
  if (mood === "serious") mouth = `<line x1="26" y1="39" x2="38" y2="39" stroke="#4a2b20" stroke-width="2.2" stroke-linecap="round"/>`;
  if (mood === "grin") mouth = `<path d="M24 37q8 8 16 0z" fill="#fff" stroke="#4a2b20" stroke-width="1.6"/>`;

  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="${bg}"/>
    <path d="M9 64c0-14 11-20 23-20s23 6 23 20z" fill="${accent}"/>
    <circle cx="32" cy="30" r="16.5" fill="${skin}"/>
    <path d="M15.5 28c0-12.5 7-18.5 16.5-18.5s16.5 6 16.5 18.5c-3-6-9-9-16.5-9s-13.5 3-16.5 9z" fill="${hair}"/>
    <circle cx="24.5" cy="30" r="2.4" fill="#181715"/>
    <circle cx="39.5" cy="30" r="2.4" fill="#181715"/>
    <circle cx="23.8" cy="29.2" r="0.8" fill="#fff"/>
    <circle cx="38.8" cy="29.2" r="0.8" fill="#fff"/>
    ${mouth}
    ${acc}
  </svg>`;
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
  { id: "classic", name: "Classic" },
  { id: "neo",     name: "Neo" },
  { id: "bold",    name: "Bold" },
  { id: "minimal", name: "Minimal" },
  { id: "ivory",   name: "Ivory & Obsidian" },
  { id: "gold",    name: "Tournament Gold" }
];

const BOTS = [
  { id: "b01", name: "Pebble",    elo: 250,  depth: 1, noise: 420, tier: "Beginner",     bio: "Just learned how the knight jumps.",          svg: makeBotAvatar("#587564", "#f2c9ac", "#7a4b2a", "#e07a5f", "none",       "grin") },
  { id: "b02", name: "Pip",       elo: 400,  depth: 1, noise: 350, tier: "Beginner",     bio: "Loves moving pawns and taking shiny pieces.", svg: makeBotAvatar("#4a6fa5", "#f6d2b8", "#3b2820", "#f4a261", "hat",        "smile") },
  { id: "b03", name: "Milo",      elo: 550,  depth: 1, noise: 290, tier: "Beginner",     bio: "Always tries Scholar's Mate when he can.",    svg: makeBotAvatar("#6b5b95", "#d9a077", "#221b18", "#88b04b", "glasses",    "grin") },
  { id: "b04", name: "Sunny",     elo: 700,  depth: 1, noise: 230, tier: "Beginner",     bio: "Plays cheerful, fearless attacks.",           svg: makeBotAvatar("#c48f2e", "#f5cfa8", "#d18b2e", "#3d5a80", "band",       "smile") },
  { id: "b05", name: "Cleo",      elo: 850,  depth: 1, noise: 180, tier: "Casual",       bio: "Prefers cozy castling and solid pawns.",      svg: makeBotAvatar("#3b7a75", "#b57c56", "#1d1816", "#e05a5a", "headphones", "smile") },
  { id: "b06", name: "Toby",      elo: 950,  depth: 1, noise: 140, tier: "Casual",       bio: "Forgets to guard back rank occasionally.",    svg: makeBotAvatar("#7c4d4d", "#f0c4a0", "#5e3a24", "#457b9d", "glasses",    "smirk") },
  { id: "b07", name: "Nora",      elo: 1050, depth: 2, noise: 110, tier: "Casual",       bio: "Steady player who develops her knights.",     svg: makeBotAvatar("#4e6e58", "#e5b48e", "#2e1c14", "#d4a373", "hat",        "smile") },
  { id: "b08", name: "Rex",       elo: 1150, depth: 2, noise: 90,  tier: "Casual",       bio: "Trades pieces whenever he's ahead.",          svg: makeBotAvatar("#5c6b73", "#f4ccb0", "#8d5524", "#c0392b", "band",       "serious") },
  { id: "b09", name: "Lina",      elo: 1250, depth: 2, noise: 75,  tier: "Intermediate", bio: "Spots simple forks and hanging bishops.",     svg: makeBotAvatar("#8e5b88", "#f6d5c0", "#1f1a18", "#f1c40f", "bowtie",     "smile") },
  { id: "b10", name: "Oscar",     elo: 1350, depth: 2, noise: 60,  tier: "Intermediate", bio: "A patient positional club grinder.",          svg: makeBotAvatar("#2f4858", "#c68642", "#1c1410", "#2a9d8f", "glasses",    "serious") },
  { id: "b11", name: "Maya",      elo: 1450, depth: 2, noise: 48,  tier: "Intermediate", bio: "Sharp tactician who loves open files.",       svg: makeBotAvatar("#a44a3f", "#f1c27d", "#3b2417", "#264653", "none",       "smirk") },
  { id: "b12", name: "Felix",     elo: 1550, depth: 2, noise: 38,  tier: "Intermediate", bio: "Never backs down from a gambit.",             svg: makeBotAvatar("#3d5a80", "#e0ac69", "#222222", "#e76f51", "hat",        "grin") },
  { id: "b13", name: "Jade",      elo: 1650, depth: 2, noise: 28,  tier: "Intermediate", bio: "Calm defender with strong endgame instincts.",svg: makeBotAvatar("#2a9d8f", "#f3cfb6", "#182026", "#e9c46a", "headphones", "smile") },
  { id: "b14", name: "Bruno",     elo: 1750, depth: 2, noise: 20,  tier: "Advanced",     bio: "Heavy pressure on the kingside.",             svg: makeBotAvatar("#6c584c", "#b07850", "#1a1412", "#bc4749", "glasses",    "serious") },
  { id: "b15", name: "Zara",      elo: 1850, depth: 2, noise: 14,  tier: "Advanced",     bio: "Punishes early king moves mercilessly.",      svg: makeBotAvatar("#7b2cbf", "#f2c7a5", "#1a1122", "#ff9f1c", "crown",      "smirk") },
  { id: "b16", name: "Viktor",    elo: 1950, depth: 3, noise: 10,  tier: "Advanced",     bio: "Classic tournament grinder.",                 svg: makeBotAvatar("#343a40", "#e8c3a5", "#495057", "#e05a5a", "glasses",    "serious") },
  { id: "b17", name: "Sora",      elo: 2050, depth: 3, noise: 8,   tier: "Advanced",     bio: "Razor-sharp Sicilian specialist.",            svg: makeBotAvatar("#1d3557", "#f7d7c4", "#1f2833", "#a8dadc", "band",       "smirk") },
  { id: "b18", name: "Dante",     elo: 2150, depth: 3, noise: 6,   tier: "Master",       bio: "Relentless attacker who hunts the king.",     svg: makeBotAvatar("#6a040f", "#d6a17c", "#141111", "#faa307", "hat",        "serious") },
  { id: "b19", name: "Freya",     elo: 2250, depth: 3, noise: 5,   tier: "Master",       bio: "Turns small pawn edges into wins.",           svg: makeBotAvatar("#3a5a40", "#f4d2bc", "#c9973e", "#a3b18a", "crown",      "smile") },
  { id: "b20", name: "Rohan",     elo: 2350, depth: 3, noise: 4,   tier: "Master",       bio: "Book-smart candidate master.",                svg: makeBotAvatar("#4a4e69", "#b87e58", "#16141a", "#f2e9e4", "glasses",    "smirk") },
  { id: "b21", name: "Elena",     elo: 2450, depth: 3, noise: 3,   tier: "Master",       bio: "Fierce defender against sacrifices.",         svg: makeBotAvatar("#9b2226", "#f1ccb0", "#2b1c18", "#ee9b00", "bowtie",     "serious") },
  { id: "b22", name: "Magnus Jr", elo: 2550, depth: 3, noise: 2,   tier: "Grandmaster",  bio: "Grinds equal endgames forever.",              svg: makeBotAvatar("#003049", "#f2d0b4", "#6f4e37", "#d62828", "crown",      "smirk") },
  { id: "b23", name: "Kaspa",     elo: 2650, depth: 3, noise: 1,   tier: "Grandmaster",  bio: "Explosive initiative from move one.",         svg: makeBotAvatar("#3c096c", "#e3b996", "#1f1d1d", "#e05a5a", "glasses",    "serious") },
  { id: "b24", name: "Kira",      elo: 2750, depth: 3, noise: 1,   tier: "Grandmaster",  bio: "Cold-blooded tactical machine.",              svg: makeBotAvatar("#0b525b", "#f4d0b8", "#0f172a", "#ff6b6b", "band",       "serious") },
  { id: "b25", name: "Atlas",     elo: 2850, depth: 3, noise: 0,   tier: "Grandmaster",  bio: "Unshakable positional juggernaut.",           svg: makeBotAvatar("#212529", "#d19f7c", "#adb5bd", "#e05a5a", "crown",      "serious") },
  { id: "b26", name: "Nova",      elo: 2900, depth: 3, noise: 0,   tier: "Legend",       bio: "Sees tactics before you blink.",              svg: makeBotAvatar("#3f37c9", "#f5d4be", "#10002b", "#4cc9f0", "headphones", "smirk") },
  { id: "b27", name: "Valkyrie",  elo: 2950, depth: 3, noise: 0,   tier: "Legend",       bio: "Crushing queen-side storms.",                 svg: makeBotAvatar("#590d22", "#e9c1a6", "#22161c", "#ff4d6d", "crown",      "serious") },
  { id: "b28", name: "Titan",     elo: 3000, depth: 3, noise: 0,   tier: "Legend",       bio: "Built for deep master endgames.",             svg: makeBotAvatar("#1b263b", "#b68560", "#1b1b1b", "#e0e1dd", "glasses",    "serious") },
  { id: "b29", name: "Oracle",    elo: 3050, depth: 3, noise: 0,   tier: "Legend",       bio: "Calculates every reply with zero mercy.",     svg: makeBotAvatar("#240046", "#f0d0b8", "#5a189a", "#ff9e00", "crown",      "smirk") },
  { id: "b30", name: "Phantom",   elo: 3100, depth: 3, noise: 0,   tier: "Legend",       bio: "Silent, surgical, ruthless.",                 svg: makeBotAvatar("#161a1d", "#d8b4a0", "#111111", "#e05a5a", "hat",        "serious") },
  { id: "b31", name: "Chronos",   elo: 3150, depth: 3, noise: 0,   tier: "Legend",       bio: "Never wastes a single tempo.",                svg: makeBotAvatar("#2d3142", "#e5c2a4", "#4f5d75", "#ef8354", "bowtie",     "serious") },
  { id: "b32", name: "Apex GM",   elo: 3200, depth: 3, noise: 0,   tier: "Legend",       bio: "The ultimate BetterChess boss.",              svg: makeBotAvatar("#111111", "#e5b899", "#e05a5a", "#e05a5a", "crown",      "smirk") }
];

const COACHES = [
  { id: "gotham",     name: "GothamChess",      elo: 2400, color: "#b33939", initials: "GC",
    brilliant:  "OH MY GOODNESS, A SACRIFICE?! Absolute masterpiece!",
    great:      "Huge move! You found the only idea that keeps you winning here.",
    best:       "Clean, crisp, textbook chess. I approve.",
    good:       "Solid move. Keeps the position moving forward.",
    book:       "Straight out of opening theory. Love to see it.",
    inaccuracy: "Mmm, a little sloppy. You had something way cleaner here.",
    mistake:    "No, no, no! You just let your opponent right back into the game.",
    blunder:    "WHOA—what did you just hang?! Check your pieces before moving!" },
  { id: "magnus",     name: "Magnus Carlsen",   elo: 2850, color: "#2c3e50", initials: "MC",
    brilliant:  "Very nice. Even I would pause to appreciate that calculation.",
    great:      "Strong move. You found the precise continuation.",
    best:       "That's the best move. Simple and effective.",
    good:       "Playable. Keeps the tension in the position.",
    book:       "Standard theory. Nothing wrong with it.",
    inaccuracy: "A bit inaccurate. You could squeeze much more out of this.",
    mistake:    "That's a mistake—now you're giving away the advantage.",
    blunder:    "Ouch. That basically loses on the spot." },
  { id: "hikaru",     name: "Hikaru Nakamura",  elo: 2800, color: "#e05a5a", initials: "HN",
    brilliant:  "Literally insane move! Chat, are you seeing this?!",
    great:      "Takes, takes, takes—and you're completely winning. Nice!",
    best:       "Yep, that's the top move. Easy clap.",
    good:       "Totally fine, keeps the position playable.",
    book:       "Theory, theory, theory—played this a thousand times.",
    inaccuracy: "Eh, a bit imprecise. Not the end of the world.",
    mistake:    "Oh wait—you just missed a tactic there, chat.",
    blunder:    "Wait what? No! You just blundered completely!" },
  { id: "kasparov",   name: "Garry Kasparov",   elo: 2812, color: "#7b2cbf", initials: "GK",
    brilliant:  "Extraordinary energy! A sacrifice worthy of a world championship.",
    great:      "Decisive initiative! You seized the moment.",
    best:       "Exact and powerful. Keep applying pressure.",
    good:       "Acceptable, though you must stay vigilant.",
    book:       "Well-prepared opening theory.",
    inaccuracy: "Too passive! Fight for the initiative.",
    mistake:    "A serious lapse in concentration.",
    blunder:    "Unacceptable blunder! Always verify your opponent's replies." },
  { id: "fischer",    name: "Bobby Fischer",    elo: 2785, color: "#495057", initials: "BF",
    brilliant:  "That's real chess! Pure logic and beauty.",
    great:      "Exact! The only way to play the position.",
    best:       "Strongest move on the board.",
    good:       "Not bad, keeps things solid.",
    book:       "Mainline theory.",
    inaccuracy: "Soft move. You should be ruthless here.",
    mistake:    "Wrong. You dropped control of the position.",
    blunder:    "How did you miss that? You threw the game away!" },
  { id: "polgar",     name: "Judit Polgar",     elo: 2735, color: "#c2255c", initials: "JP",
    brilliant:  "Fearless attack! That sacrifice breaks the defense open.",
    great:      "Sharp and accurate calculation!",
    best:       "Very strong move—active and principled.",
    good:       "Decent, keeps your pieces coordinated.",
    book:       "Classic opening setup.",
    inaccuracy: "A small slip—look for more active squares.",
    mistake:    "That gives your opponent counterplay.",
    blunder:    "Big blunder! Watch for checks, captures, and threats." },
  { id: "tal",        name: "Mikhail Tal",      elo: 2705, color: "#d9480f", initials: "MT",
    brilliant:  "Welcome to the dark forest! A magnificent sacrifice.",
    great:      "Magic on the board!",
    best:       "Splendid move—the pieces are singing.",
    good:       "Reasonable, preparing the next storm.",
    book:       "A known path, soon to become wild.",
    inaccuracy: "A missed chance to spark fireworks.",
    mistake:    "Careful! Even magicians must count material.",
    blunder:    "Oh dear, the forest swallowed that piece!" },
  { id: "anand",      name: "Vishy Anand",      elo: 2790, color: "#2b8a3e", initials: "VA",
    brilliant:  "Superb vision—very crisp tactic.",
    great:      "That was the critical move.",
    best:       "Clean and logical choice.",
    good:       "Quite fine, easy to handle.",
    book:       "Familiar theory.",
    inaccuracy: "Slightly imprecise—worth double-checking the move order.",
    mistake:    "That complicates things unnecessarily.",
    blunder:    "That loses heavy material or the game." },
  { id: "capablanca", name: "José Capablanca",  elo: 2725, color: "#5c7cfa", initials: "JC",
    brilliant:  "Effortless precision. Pure harmony.",
    great:      "The simplest and strongest path.",
    best:       "Clear, logical, and harmonious.",
    good:       "Sound positional move.",
    book:       "Principled opening move.",
    inaccuracy: "Slightly loose—aim for cleaner piece placement.",
    mistake:    "This compromises your position.",
    blunder:    "A grave error. Protect your king and pieces first." },
  { id: "morphy",     name: "Paul Morphy",      elo: 2690, color: "#862e9c", initials: "PM",
    brilliant:  "Gallant! Rapid development wins the day.",
    great:      "A bold thrust!",
    best:       "Principled and energetic play.",
    good:       "A sensible move toward development.",
    book:       "Sound classical opening play.",
    inaccuracy: "Too slow—develop your pieces faster!",
    mistake:    "You neglected your development or king safety.",
    blunder:    "A fatal oversight against an active opponent." },
  { id: "caruana",    name: "Fabiano Caruana",  elo: 2805, color: "#1864ab", initials: "FC",
    brilliant:  "Engine-level precision. Truly remarkable.",
    great:      "Deep calculation paid off there.",
    best:       "Top preparation, exact move.",
    good:       "Very playable line.",
    book:       "Deep opening theory.",
    inaccuracy: "A slight deviation from the best path.",
    mistake:    "You missed a tactical detail in the line.",
    blunder:    "Major blunder—the evaluation swung sharply." },
  { id: "ding",       name: "Ding Liren",       elo: 2788, color: "#0b7285", initials: "DL",
    brilliant:  "Calmly calculated and stunning.",
    great:      "A resilient, strong resource.",
    best:       "Quietly powerful.",
    good:       "Steady and solid.",
    book:       "Standard theory.",
    inaccuracy: "Slightly off balance.",
    mistake:    "A difficult mistake to recover from.",
    blunder:    "That drops the position immediately." },
  { id: "cramling",   name: "Anna Cramling",    elo: 2150, color: "#e64980", initials: "AC",
    brilliant:  "Wait—that was SO brilliant! What a move!",
    great:      "Awesome find! You saved the day!",
    best:       "Super clean move!",
    good:       "Nice and solid, I like it!",
    book:       "We know this opening!",
    inaccuracy: "Oops, a little inaccurate—there was a stronger idea.",
    mistake:    "Oh no, that's a mistake—watch out for their threat!",
    blunder:    "Oh nooo! You just hung something big!" },
  { id: "rosen",      name: "Eric Rosen",       elo: 2400, color: "#40c057", initials: "ER",
    brilliant:  "Oh no, my queen—just kidding, it's a winning sacrifice!",
    great:      "Sneaky and sharp! Love that move.",
    best:       "Very nice, very calm.",
    good:       "Solid, keeps the vibes good.",
    book:       "Classic opening theory.",
    inaccuracy: "A tiny slip, nothing we can't handle.",
    mistake:    "Uh oh, that might be a tactical oopsie.",
    blunder:    "Oh no, not like this! Double-check for loose pieces." },
  { id: "beth",       name: "Beth Harmon",      elo: 2700, color: "#a61e4d", initials: "BH",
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
