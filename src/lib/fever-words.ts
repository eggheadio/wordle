// Words for Word Fever mode - organized by length
export const FEVER_WORDS_3 = [
  "ace", "act", "add", "age", "ago", "aid", "aim", "air", "all", "and",
  "ant", "any", "ape", "apt", "arc", "are", "ark", "arm", "art", "ash",
  "ask", "ate", "awe", "axe", "bad", "bag", "ban", "bar", "bat", "bay",
  "bed", "bee", "bet", "bid", "big", "bin", "bit", "bow", "box", "boy",
  "bud", "bug", "bun", "bus", "but", "buy", "cab", "can", "cap", "car",
  "cat", "cop", "cot", "cow", "cry", "cub", "cup", "cut", "dad", "dam",
  "day", "den", "dew", "did", "die", "dig", "dim", "dip", "dog", "dot",
  "dry", "dub", "due", "dug", "dye", "ear", "eat", "eel", "egg", "ego",
  "elm", "end", "era", "eve", "eye", "fab", "fad", "fan", "far", "fat",
  "fax", "fed", "fee", "few", "fig", "fin", "fir", "fit", "fix", "fly",
  "foe", "fog", "for", "fox", "fry", "fun", "fur", "gag", "gap", "gas",
  "gel", "gem", "get", "gin", "gnu", "god", "got", "gum", "gun", "gut",
  "guy", "gym", "had", "ham", "has", "hat", "hay", "hen", "her", "hew",
  "hid", "him", "hip", "his", "hit", "hob", "hog", "hop", "hot", "how",
  "hub", "hue", "hug", "hum", "hut", "ice", "icy", "ill", "imp", "ink",
  "inn", "ion", "its", "ivy", "jab", "jam", "jar", "jaw", "jay", "jet",
  "jig", "job", "jog", "jot", "joy", "jug", "keg", "key", "kid", "kin",
  "kit", "lab", "lac", "lad", "lag", "lap", "law", "lay", "lea", "led",
  "leg", "let", "lid", "lie", "lip", "lit", "log", "lot", "low", "lug",
  "mad", "man", "map", "mat", "max", "may", "men", "met", "mid", "mix",
];

export const FEVER_WORDS_4 = [
  "able", "ache", "acid", "aged", "aide", "akin", "also", "alto", "amid",
  "arch", "area", "army", "aunt", "auto", "baby", "back", "bait", "bake",
  "bald", "ball", "band", "bank", "barn", "base", "bath", "bead", "beak",
  "beam", "bean", "bear", "beat", "been", "beer", "bell", "belt", "bend",
  "best", "bike", "bile", "bill", "bind", "bird", "bite", "blow", "blue",
  "blur", "boat", "body", "boil", "bold", "bolt", "bomb", "bond", "bone",
  "book", "boom", "boot", "bore", "born", "boss", "both", "bowl", "brag",
  "bred", "brew", "buck", "bulk", "bull", "bump", "burn", "bury", "bush",
  "busy", "cake", "calf", "call", "calm", "came", "camp", "cane", "cape",
  "card", "care", "cart", "case", "cash", "cast", "cave", "cell", "chat",
  "chef", "chew", "chin", "chip", "chop", "city", "clam", "clap", "claw",
  "clay", "clip", "club", "clue", "coal", "coat", "code", "coil", "coin",
  "cold", "colt", "comb", "come", "cone", "cook", "cool", "cope", "copy",
  "cord", "core", "cork", "corn", "cost", "cozy", "crab", "crew", "crop",
  "crow", "cube", "curb", "cure", "curl", "cute", "dale", "dame", "damp",
  "dare", "dark", "dart", "dash", "data", "date", "dawn", "dead", "deal",
  "dean", "dear", "debt", "deck", "deed", "deem", "deep", "deer", "demo",
  "dent", "deny", "desk", "dial", "dice", "diet", "dime", "dine", "dire",
  "dirt", "disc", "dish", "disk", "dive", "dock", "does", "doll", "dome",
  "done", "doom", "door", "dose", "down", "drag", "draw", "drew", "drip",
];

export const FEVER_WORDS_5 = [
  "about", "above", "abuse", "actor", "adapt", "admit", "adopt", "adult",
  "after", "again", "agent", "agree", "ahead", "alarm", "album", "alert",
  "alien", "align", "alike", "alive", "allow", "alone", "along", "alter",
  "among", "anger", "angle", "angry", "apart", "apple", "apply", "arena",
  "argue", "arise", "armor", "aroma", "arose", "array", "arrow", "aside",
  "asset", "audio", "audit", "avoid", "award", "aware", "awful", "bacon",
  "badge", "basic", "basin", "basis", "batch", "beach", "beard", "beast",
  "began", "begin", "begun", "being", "belly", "below", "bench", "berry",
  "birth", "black", "blade", "blame", "blank", "blast", "blaze", "bleed",
  "blend", "bless", "blind", "block", "blood", "blown", "blues", "blunt",
  "board", "boast", "bonus", "boost", "booth", "bound", "brain", "brand",
  "brass", "brave", "bread", "break", "breed", "brick", "bride", "brief",
  "bring", "broad", "broke", "brook", "brown", "brush", "build", "built",
  "bunch", "burst", "buyer", "cabin", "cable", "camel", "candy", "cargo",
  "carry", "carve", "catch", "cause", "cedar", "chain", "chair", "chalk",
  "champ", "chaos", "charm", "chart", "chase", "cheap", "check", "cheek",
  "cheer", "chess", "chest", "chief", "child", "chill", "china", "chord",
  "chunk", "civic", "civil", "claim", "clash", "class", "clean", "clear",
  "clerk", "click", "cliff", "climb", "cling", "clock", "close", "cloth",
  "cloud", "coach", "coast", "colon", "color", "comet", "coral", "couch",
];

export interface FeverLevel {
  letters: string[];
  words: string[];
  timeLimit: number;
}

function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generateFeverLevel(difficulty: number): FeverLevel {
  let wordPool: string[];
  let letterCount: number;
  let timeLimit: number;

  if (difficulty <= 3) {
    wordPool = FEVER_WORDS_3;
    letterCount = 4;
    timeLimit = 30;
  } else if (difficulty <= 6) {
    wordPool = FEVER_WORDS_4;
    letterCount = 5;
    timeLimit = 45;
  } else {
    wordPool = FEVER_WORDS_5;
    letterCount = 6;
    timeLimit = 60;
  }

  // Pick a random word from the pool
  const mainWord = wordPool[Math.floor(Math.random() * wordPool.length)].toUpperCase();
  const letters = shuffle(mainWord.split(""));

  // Find all valid words that can be made from these letters
  const allPools = [...FEVER_WORDS_3, ...FEVER_WORDS_4, ...FEVER_WORDS_5];
  const validWords = allPools.filter(word => {
    const wordLetters = word.toUpperCase().split("");
    const availableLetters = [...letters];
    for (const letter of wordLetters) {
      const index = availableLetters.indexOf(letter);
      if (index === -1) return false;
      availableLetters.splice(index, 1);
    }
    return true;
  }).map(w => w.toUpperCase());

  return {
    letters,
    words: validWords.slice(0, 10), // Limit to 10 words per level
    timeLimit,
  };
}
