import { Language } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  Instruction-following minigames — shared content & translations
 * ─────────────────────────────────────────────────────────────────────────
 *  These four games power the assessment's "Following Instructions" module
 *  (question kind `instructionGame`). Success depends only on reading,
 *  remembering, order and self-control — never academic knowledge or code.
 *
 *  Item LABELS are looked up here by stable key so the same key can appear in
 *  a question's `game` config (language-neutral) and still render bilingually.
 *  Emoji are language-neutral and live in GAME_EMOJI.
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Language-neutral icon for every token used across the four games. */
export const GAME_EMOJI: Record<string, string> = {
  // Simon commands
  clap: "👏",
  jump: "🤸",
  spin: "🌀",
  stomp: "🦶",
  wave: "👋",
  nod: "🙆",
  // Recipe ingredients
  bread: "🥖",
  cheese: "🧀",
  tomato: "🍅",
  olive: "🫒",
  grape: "🍇",
  fish: "🐟",
  honey: "🍯",
  // Map directions
  up: "⬆️",
  down: "⬇️",
  left: "⬅️",
  right: "➡️",
  // Map markers
  explorer: "🧭",
  goal: "🏁",
};

export const emj = (key: string) => GAME_EMOJI[key] ?? "❓";

type Dict = Record<string, string>;

const en: Dict = {
  // Shared chrome
  watch: "Watch carefully…",
  yourTurn: "Now your turn!",
  clear: "Start over",
  reached: "You made it! 🎉",
  tapArrows: "Tap the arrows to move.",

  // Build the order
  "build.title": "Build the Order",
  "build.banner": "Fill the pot in recipe order 🍲",
  "build.recipe": "Recipe",
  "build.pot": "Your pot",
  "build.empty": "— empty —",
  "build.avoid": "Do NOT add",

  // Follow the map
  "map.title": "Follow the Map",
  "map.banner": "Follow the directions to the 🏁 flag",
  "map.route": "Your directions",

  // Command names
  "cmd.clap": "Clap",
  "cmd.jump": "Jump",
  "cmd.spin": "Spin",
  "cmd.stomp": "Stomp",
  "cmd.wave": "Wave",
  "cmd.nod": "Nod",
  // Ingredient names
  "ing.bread": "Bread",
  "ing.cheese": "Cheese",
  "ing.tomato": "Tomato",
  "ing.olive": "Olive",
  "ing.grape": "Grape",
  "ing.fish": "Fish",
  "ing.honey": "Honey",
  // Direction names
  "dir.up": "up",
  "dir.down": "down",
  "dir.left": "left",
  "dir.right": "right",
};

const id: Dict = {
  watch: "Perhatikan baik-baik…",
  yourTurn: "Sekarang giliranmu!",
  clear: "Ulangi",
  reached: "Kamu berhasil! 🎉",
  tapArrows: "Ketuk panah untuk bergerak.",

  "build.title": "Susun Pesanan",
  "build.banner": "Isi panci sesuai urutan resep 🍲",
  "build.recipe": "Resep",
  "build.pot": "Pancimu",
  "build.empty": "— kosong —",
  "build.avoid": "JANGAN masukkan",

  "map.title": "Ikuti Peta",
  "map.banner": "Ikuti petunjuk menuju bendera 🏁",
  "map.route": "Petunjukmu",

  "cmd.clap": "Tepuk",
  "cmd.jump": "Lompat",
  "cmd.spin": "Putar",
  "cmd.stomp": "Hentak",
  "cmd.wave": "Lambai",
  "cmd.nod": "Angguk",
  "ing.bread": "Roti",
  "ing.cheese": "Keju",
  "ing.tomato": "Tomat",
  "ing.olive": "Zaitun",
  "ing.grape": "Anggur",
  "ing.fish": "Ikan",
  "ing.honey": "Madu",
  "dir.up": "atas",
  "dir.down": "bawah",
  "dir.left": "kiri",
  "dir.right": "kanan",
};

const GAME_STRINGS: Record<Language, Dict> = { en, id };

/** Translate a game string key, interpolating {vars}. Falls back to EN, then key. */
export function gameT(
  lang: Language,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const s = GAME_STRINGS[lang][key] ?? GAME_STRINGS.en[key] ?? key;
  if (!vars) return s;
  return Object.keys(vars).reduce(
    (acc, k) => acc.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k])),
    s,
  );
}
