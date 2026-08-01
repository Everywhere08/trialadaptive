import { LabLang } from "@/lib/instructions-lab/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  "Follow the Instructions Lab" — content & translations (centralized)
 * ─────────────────────────────────────────────────────────────────────────
 *  Add a new language by adding a key to LAB_STRINGS with the same string keys.
 *  Emoji are language-neutral; only the labels/instructions are translated.
 *
 *  IMPORTANT: the wording of the instructions must stay in sync with the target
 *  config below (e.g. G1_TARGET = "blue" ↔ "Tap ONLY the BLUE button").
 * ─────────────────────────────────────────────────────────────────────────
 */

export const TOTAL_GAMES = 5;

export const COLORS = [
  { key: "red", emoji: "🟥", hex: "#ef4444" },
  { key: "blue", emoji: "🟦", hex: "#3b82f6" },
  { key: "green", emoji: "🟩", hex: "#22c55e" },
  { key: "yellow", emoji: "🟨", hex: "#eab308" },
  { key: "purple", emoji: "🟪", hex: "#a855f7" },
  { key: "orange", emoji: "🟧", hex: "#f97316" },
] as const;
export const G1_TARGET = "blue";

export const ANIMALS = [
  { key: "dog", emoji: "🐶" },
  { key: "cat", emoji: "🐱" },
  { key: "rabbit", emoji: "🐰" },
] as const;
export const G2_SEQUENCE = ["cat", "rabbit"];

export const SHAPES = [
  { key: "triangle", emoji: "🔺" },
  { key: "square", emoji: "⬜" },
  { key: "circle", emoji: "⚪" },
  { key: "star", emoji: "⭐" },
] as const;
export const G4_SEQUENCE = ["triangle", "star"];
export const G4_SHOW_MS = 3000;

export const READ_BUTTONS = [
  { key: "red", emoji: "🔴" },
  { key: "yellow", emoji: "🟡" },
  { key: "green", emoji: "🟢" },
] as const;
export const G5_TARGET = ["yellow", "yellow", "green", "submit"];
export const G5_FORBIDDEN = "red";

/** Confetti palette (kept here so it matches the toy-box colours). */
export const CONFETTI_COLORS = COLORS.map((c) => c.hex);

type Dict = Record<string, string>;

const en: Dict = {
  appTitle: "Follow the Instructions Lab",
  appSubtitle:
    "Five quick games. No math, no spelling — just read carefully and follow along! 🧭",
  start: "Start Playing",
  langOther: "Bahasa Indonesia",
  progress: "Game {n} of {total}",
  finish: "See My Results",
  loading: "Get ready…",

  // Shared feedback
  fbPerfect: "Perfect! 🎉",
  fbNice: "Nice work!",
  fbOops: "Oops — let's keep going!",
  fbOrderAnimals: "You chose the correct animals, but the order was different.",
  fbOrderShapes: "You picked the right shapes, but the order was different.",

  // Game 1
  g1Title: "Tap Only One",
  g1Instruction: "Tap ONLY the BLUE button.",

  // Game 2
  g2Title: "Two-Step Instruction",
  g2Instruction: "Tap the CAT first, then tap the RABBIT.",

  // Game 3
  g3Title: "Ignore the Stars",
  g3Instruction: "Do NOT tap any stars. Press the green CONTINUE button.",
  g3Continue: "CONTINUE",

  // Game 4
  g4Title: "Memory + Instruction",
  g4Memorize: "Remember these shapes!",
  g4Instruction: "Select the TRIANGLE, then the STAR.",

  // Game 5
  g5Title: "Read Carefully Challenge",
  g5Heading: "Read everything before pressing any button",
  g5Step1: "Do NOT press the red button.",
  g5Step2: "Press the yellow button TWO times.",
  g5Step3: "After that, press the green button ONE time.",
  g5Step4: "Finally, press SUBMIT.",
  g5Submit: "SUBMIT",
  g5Reset: "Start over",
  g5YourTaps: "Your taps:",
  g5Empty: "— nothing yet —",

  // Report
  rTitle: "Your Results",
  rTotal: "Total Score",
  rSkills: "How you did on each skill",
  rReplay: "Play Again",
  rDetails: "Show game details",
  rHide: "Hide details",
  rColCorrect: "Correct",
  rColTime: "Time",
  rColExtra: "Extra taps",
  rYes: "Yes",
  rNo: "No",

  "skill.attention": "Attention",
  "skill.sequencing": "Sequencing",
  "skill.inhibitory": "Self-Control",
  "skill.workingMemory": "Working Memory",
  "skill.compliance": "Following Steps",

  "band.excellent.title": "Excellent Instruction Follower",
  "band.excellent.desc":
    "Notices details carefully\nFollows multi-step directions accurately\nStrong self-control and attention",
  "band.good.title": "Good Instruction Follower",
  "band.good.desc":
    "Understands instructions well\nMakes occasional attention mistakes",
  "band.developing.title": "Developing",
  "band.developing.desc":
    "Understands basic instructions\nNeeds practice with order and attention",
  "band.support.title": "Needs Support",
  "band.support.desc":
    "May rush before reading carefully\nBenefits from shorter instructions and guided practice",

  // Item names (accessibility labels)
  "name.red": "Red",
  "name.blue": "Blue",
  "name.green": "Green",
  "name.yellow": "Yellow",
  "name.purple": "Purple",
  "name.orange": "Orange",
  "name.dog": "Dog",
  "name.cat": "Cat",
  "name.rabbit": "Rabbit",
  "name.triangle": "Triangle",
  "name.square": "Square",
  "name.circle": "Circle",
  "name.star": "Star",
  "name.submit": "Submit",
};

const id: Dict = {
  appTitle: "Lab Ikuti Petunjuk",
  appSubtitle:
    "Lima permainan singkat. Tanpa matematika, tanpa mengeja — cukup baca dengan teliti dan ikuti! 🧭",
  start: "Mulai Bermain",
  langOther: "English",
  progress: "Permainan {n} dari {total}",
  finish: "Lihat Hasilku",
  loading: "Bersiap…",

  fbPerfect: "Sempurna! 🎉",
  fbNice: "Bagus sekali!",
  fbOops: "Ups — ayo lanjut!",
  fbOrderAnimals: "Kamu memilih hewan yang benar, tetapi urutannya berbeda.",
  fbOrderShapes: "Kamu memilih bentuk yang benar, tetapi urutannya berbeda.",

  g1Title: "Ketuk Satu Saja",
  g1Instruction: "Ketuk HANYA tombol BIRU.",

  g2Title: "Petunjuk Dua Langkah",
  g2Instruction: "Ketuk KUCING dulu, lalu ketuk KELINCI.",

  g3Title: "Abaikan Bintangnya",
  g3Instruction: "JANGAN ketuk bintang. Tekan tombol hijau LANJUT.",
  g3Continue: "LANJUT",

  g4Title: "Ingatan + Petunjuk",
  g4Memorize: "Ingat bentuk-bentuk ini!",
  g4Instruction: "Pilih SEGITIGA, lalu BINTANG.",

  g5Title: "Tantangan Baca Teliti",
  g5Heading: "Baca semuanya sebelum menekan tombol apa pun",
  g5Step1: "JANGAN tekan tombol merah.",
  g5Step2: "Tekan tombol kuning DUA kali.",
  g5Step3: "Setelah itu, tekan tombol hijau SATU kali.",
  g5Step4: "Terakhir, tekan KIRIM.",
  g5Submit: "KIRIM",
  g5Reset: "Ulangi",
  g5YourTaps: "Ketukanmu:",
  g5Empty: "— belum ada —",

  rTitle: "Hasilmu",
  rTotal: "Skor Total",
  rSkills: "Bagaimana tiap keterampilanmu",
  rReplay: "Main Lagi",
  rDetails: "Lihat detail permainan",
  rHide: "Sembunyikan detail",
  rColCorrect: "Benar",
  rColTime: "Waktu",
  rColExtra: "Ketukan ekstra",
  rYes: "Ya",
  rNo: "Tidak",

  "skill.attention": "Perhatian",
  "skill.sequencing": "Urutan",
  "skill.inhibitory": "Kontrol Diri",
  "skill.workingMemory": "Ingatan",
  "skill.compliance": "Mengikuti Langkah",

  "band.excellent.title": "Pengikut Petunjuk Hebat",
  "band.excellent.desc":
    "Memperhatikan detail dengan teliti\nMengikuti petunjuk banyak langkah dengan tepat\nKontrol diri dan perhatian yang kuat",
  "band.good.title": "Pengikut Petunjuk yang Baik",
  "band.good.desc":
    "Memahami petunjuk dengan baik\nSesekali membuat kesalahan perhatian",
  "band.developing.title": "Sedang Berkembang",
  "band.developing.desc":
    "Memahami petunjuk dasar\nPerlu latihan urutan dan perhatian",
  "band.support.title": "Perlu Dukungan",
  "band.support.desc":
    "Mungkin terburu-buru sebelum membaca teliti\nTerbantu oleh petunjuk singkat dan latihan terbimbing",

  "name.red": "Merah",
  "name.blue": "Biru",
  "name.green": "Hijau",
  "name.yellow": "Kuning",
  "name.purple": "Ungu",
  "name.orange": "Oranye",
  "name.dog": "Anjing",
  "name.cat": "Kucing",
  "name.rabbit": "Kelinci",
  "name.triangle": "Segitiga",
  "name.square": "Persegi",
  "name.circle": "Lingkaran",
  "name.star": "Bintang",
  "name.submit": "Kirim",
};

export const LAB_STRINGS: Record<LabLang, Dict> = { en, id };

/** Translate a key, interpolating {vars}. Falls back to English then the key. */
export function labT(
  lang: LabLang,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const s = LAB_STRINGS[lang][key] ?? LAB_STRINGS.en[key] ?? key;
  if (!vars) return s;
  return Object.keys(vars).reduce(
    (acc, k) => acc.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k])),
    s,
  );
}
