import { Question, QuestionTranslation } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ROMAN ADVENTURES — Assessment Content  ·  ages 5–12
 * ─────────────────────────────────────────────────────────────────────────
 *  Roman & Socratic themed questions. Simple words, short sentences.
 *  Module 1 · Context      → Roman story + Socratic philosophy reading
 *  Module 2 · Instructions → Roman soldier blocks (kids) · Roman logic (teens)
 * ─────────────────────────────────────────────────────────────────────────
 */

const STORY_PASSAGE = [
  "One afternoon in the Athens marketplace, a young student named Demos sat down next to the philosopher Socrates.",
  '"Socrates," said Demos, "I want to learn everything there is to know. Where do I begin?"',
  'Socrates smiled. "Tell me first — what do you already know?"',
  'Demos thought. "I know that fire is hot, water is wet, and that the sun rises every morning."',
  '"Very good!" said Socrates. "But WHY is fire hot? WHY does the sun rise? HOW do you know water is wet and not just... slippery?"',
  "Demos opened his mouth. Then closed it. Then opened it again.",
  "The sun moved slowly across the sky. A bird built a nest overhead and raised three chicks. The seasons changed.",
  "Many, many years later, Demos — now just a skeleton — was still sitting there.",
  "Socrates leaned over cheerfully. \"So... have you figured out why fire is hot yet?\"",
  "The skeleton gave a very long sigh.",
  "And that is why people say: never ask Socrates a simple question.",
].join("\n\n");

const BASE_QUESTIONS: Question[] = [
  // ═══════════════════════ MODULE 1 · CONTEXT ═══════════════════════
  // Improved design: inference, symbolism, prediction & transfer — not
  // just recall. All soal revolve around the single "Socrates & the
  // Skeleton" story. See docs/context-understanding-soal.md.
  // ── Part A: Understanding the story ─────────────────────────────────
  {
    id: "ctx_main_idea",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Story · Main idea",
    tags: ["story", "reading", "socrates"],
    points: 10,
    prompt: "What is this story mostly about?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      caption: "Look at the picture, then read the story below and answer.",
      reading: STORY_PASSAGE,
    },
    choices: [
      "A magical skeleton in Athens",
      "Socrates asking deep questions that make Demos think for a very long time",
      "A bird building a nest",
      "Demos becoming famous",
    ],
    correct: 1,
    explanation:
      "The story is really about Socrates's endless deep questions — the skeleton is just a funny way to show how long Demos kept thinking.",
    hints: ["What kept Demos sitting there for so many years?"],
    dimensions: ["context", "reading", "critical"],
  },
  {
    id: "ctx_emotion",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Story · How did he feel?",
    tags: ["story", "inference", "emotion"],
    points: 10,
    prompt:
      "When Demos opened his mouth, closed it, and opened it again, how was he probably feeling?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "Angry",
      "Confused and unsure how to answer",
      "Sleepy",
      "Excited to leave",
    ],
    correct: 1,
    explanation:
      "Opening and closing his mouth shows he kept starting to answer but wasn't sure what to say — he was confused.",
    hints: ["What do you do with your mouth when you want to speak but don't know what to say?"],
    dimensions: ["context", "reading", "critical"],
  },

  // ── Speed Maximus video story (YouTube stimulus, shown after the reading) ──
  // Transcript & rationale: docs/speed-maximus-transcript.md + -soal.md.
  // Source video: https://youtube.com/shorts/NQtM2p7576o
  {
    id: "ctx_speed_main",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Video · Main idea",
    tags: ["video", "reading", "speed"],
    points: 10,
    prompt: "Watch the video. What is this story mostly about?",
    media: {
      type: "youtube",
      src: "NQtM2p7576o",
      caption: "Watch the short video, then answer.",
    },
    choices: [
      "A quiet man who studies with Socrates",
      "A loud, energetic man who becomes famous in Rome by being wild and unpredictable",
      "A soldier who trains a Roman army",
      "A merchant selling food at the market",
    ],
    correct: 1,
    explanation:
      "From day one to the final fight, the story follows Speed as his loud, chaotic energy turns him into a famous figure in Rome.",
    hints: ["Think about what Speed does in every scene — is he quiet or loud?"],
    dimensions: ["context", "reading", "critical"],
  },
  {
    id: "ctx_speed_emperor",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Video · Why did he react?",
    tags: ["video", "inference", "speed"],
    points: 15,
    prompt:
      "The guards laughed at Speed, but the emperor did not laugh and sent him to the coliseum. What does this most likely tell us about the emperor?",
    media: {
      type: "youtube",
      src: "NQtM2p7576o",
      caption: "Watch the short video, then answer.",
    },
    choices: [
      "He thought Speed was very funny",
      "He was serious and not amused, so he wanted to test Speed",
      "He wanted to be Speed's best friend",
      "He was too sleepy to react",
    ],
    correct: 1,
    explanation:
      "Unlike the laughing guards, the emperor stayed serious — sending Speed to the arena shows he treated the loud stranger as a challenge, not a joke.",
    hints: ["The guards laughed, but the emperor did something very different. Why?"],
    dimensions: ["context", "critical"],
  },
  {
    id: "ctx_speed_socrates",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Video · What does it mean?",
    tags: ["video", "inference", "speed"],
    points: 15,
    prompt:
      'Socrates asked, "If barking is your power, then who are you when you\'re quiet?" What is this question really trying to make Speed think about?',
    media: {
      type: "youtube",
      src: "NQtM2p7576o",
      caption: "Watch the short video, then answer.",
    },
    choices: [
      "Which street in Rome is the loudest",
      "Whether he is still someone special even without being loud",
      "How to bark even louder than before",
      "What food to buy at the market",
    ],
    correct: 1,
    explanation:
      "Socrates is nudging Speed to look past the noise and ask who he truly is when the loudness is gone — his identity, not just his volume.",
    hints: ["Socrates asks who Speed is WITHOUT the barking. He means something deeper."],
    dimensions: ["context", "critical", "reading"],
  },
  {
    id: "ctx_detail_tf",
    module: "context",
    kind: "trueFalse",
    difficulty: "easy",
    category: "Story · Detail",
    tags: ["story", "reading", "attention"],
    points: 10,
    prompt: "True or False: Demos eventually answered all of Socrates's questions.",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: ["True", "False"],
    correct: 1,
    explanation:
      "The story shows he was still thinking many years later — he never finished answering. That is the whole joke!",
    dimensions: ["context", "reading", "attention"],
  },
  {
    id: "ctx_humor",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Story · Why is it funny?",
    tags: ["story", "inference", "humor"],
    points: 15,
    prompt: "Why is the ending of this story funny?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "Because Socrates is still cheerfully asking questions even after Demos has become a skeleton",
      "Because the skeleton starts teaching Socrates instead",
      "Because Demos runs away before answering",
      "Because Socrates forgets what question he was asking",
    ],
    correct: 0,
    explanation:
      "The humour is that Socrates notices nothing strange — he just keeps going, even when his student is literally bones!",
    dimensions: ["context", "critical", "reading"],
  },

  // ── Part B: Deeper context — symbolism, prediction, cause ───────────
  {
    id: "ctx_symbolism",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Story · What does it mean?",
    tags: ["story", "symbolism", "inference"],
    points: 15,
    modes: ["teens"],
    prompt: "What does Demos becoming a skeleton most likely symbolize?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "He was cursed by magic",
      "Deep questions can take an extremely long time to answer",
      "Skeletons are common in Athens",
      "Socrates wanted a skeleton friend",
    ],
    correct: 1,
    explanation:
      "The skeleton isn't real magic — it's a picture of just how long a truly deep question can take to answer.",
    hints: ["The skeleton isn't real — think about what it shows about time."],
    dimensions: ["context", "critical", "reading"],
  },
  {
    // Kids-mode easy variant of ctx_symbolism (concrete, no "symbolize").
    id: "ctx_symbolism_kids",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Story · What does it show?",
    tags: ["story", "inference", "kids"],
    points: 10,
    modes: ["kids"],
    prompt: "Demos turned into a skeleton while waiting. What does the skeleton tell us?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "Demos waited for a very, very long time",
      "Demos was scared of Socrates",
      "Demos ran a long race",
      "Demos was very hungry",
    ],
    correct: 0,
    explanation:
      "A skeleton means he sat there for years and years — a very long time!",
    hints: ["How long do you have to sit still to turn into a skeleton?"],
    dimensions: ["context", "critical", "reading"],
  },
  {
    id: "ctx_predict",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Story · What happens next?",
    tags: ["story", "prediction", "transfer"],
    points: 15,
    prompt:
      "If Demos wanted to become wiser after this conversation, what would he probably do next?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "Memorize answers without thinking",
      "Ask his own questions and think carefully about them",
      "Avoid Socrates forever",
      "Wait for someone else to give him all the answers",
    ],
    correct: 1,
    explanation:
      "The lesson of the story is that wisdom comes from asking and thinking — so a wiser Demos would do exactly that.",
    dimensions: ["context", "critical", "problemSolving"],
  },
  {
    id: "ctx_cause",
    module: "context",
    kind: "multipleChoice",
    difficulty: "hard",
    category: "Story · Cause & effect",
    tags: ["story", "reasoning", "inference"],
    points: 20,
    prompt: 'Why did Socrates keep asking "why" questions?',
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "He enjoyed confusing students",
      "He wanted Demos to stay in the marketplace forever",
      "He believed questioning helps people understand things more deeply",
      "He did not know any answers himself",
    ],
    correct: 2,
    explanation:
      'Socrates asked "why?" again and again because he believed that questioning is how real understanding grows.',
    hints: ["Was Socrates being mean, or trying to help Demos think?"],
    dimensions: ["context", "critical", "reading"],
  },

  // ── Part C: Applying the lesson ─────────────────────────────────────
  {
    id: "ctx_apply",
    module: "context",
    kind: "shortAnswer",
    difficulty: "hard",
    category: "Apply · Real life",
    tags: ["transfer", "application", "inference"],
    points: 20,
    timeLimit: 120,
    modes: ["teens"],
    prompt:
      'A teacher says, "Don\'t just remember that plants need water — ask WHY they need water." How is this like Socrates\'s method? Explain in your own words.',
    idealAnswer:
      "Both encourage you to understand the reasons behind facts, not just memorize them.",
    keywords: ["understand"],
    altKeywords: ["reason", "why", "think", "deeper", "ask", "question", "memorize"],
    explanation:
      'Like Socrates, the teacher wants you to ask "why?" and understand the reason behind a fact — not just memorize it.',
    hints: ["Both the teacher and Socrates want you to do more than just remember. What do they want?"],
    dimensions: ["context", "critical", "problemSolving"],
  },
  {
    // Kids-mode easy variant of ctx_apply (concrete MC, no cross-domain transfer).
    id: "ctx_apply_kids",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Apply · Ask why",
    tags: ["application", "kids"],
    points: 10,
    modes: ["kids"],
    prompt:
      'Your teacher says it is good to ask "why?". What should you do when you learn something new?',
    choices: [
      'Ask "why?" so you understand it better',
      "Never ask anything",
      "Forget it right away",
      "Only copy your friend",
    ],
    correct: 0,
    explanation:
      'Just like Socrates, asking "why?" helps you really understand something new!',
    hints: ["Socrates loved one little word. Which one?"],
    dimensions: ["context", "critical", "problemSolving"],
  },
  {
    id: "ctx_wisdom",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Philosophy · Wisdom",
    tags: ["socrates", "philosophy", "reasoning"],
    points: 15,
    prompt:
      'Socrates once said: "I know that I know nothing." What is the best meaning of this sentence? 🤔',
    choices: [
      "Socrates forgot everything he learned",
      "Smart people should never answer questions",
      "Truly wise people realize they still have much to learn",
      "Learning is impossible",
    ],
    correct: 2,
    explanation:
      "Socrates meant that wise people stay humble and curious — they know there is always more to learn.",
    hints: ["Why would someone who knows a lot say they know nothing?"],
    dimensions: ["context", "critical"],
  },
  {
    id: "ctx_author_intent",
    module: "context",
    kind: "shortAnswer",
    difficulty: "expert",
    category: "Story · Author's choice",
    tags: ["story", "inference", "critical"],
    points: 25,
    timeLimit: 150,
    modes: ["teens"],
    prompt:
      'Why did the author make Demos turn into a skeleton instead of just writing "many years passed"? Explain what the skeleton shows us.',
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    idealAnswer:
      "The skeleton is a funny exaggeration that shows Socrates kept asking questions for such a long time that it felt impossible to finish answering.",
    keywords: ["long"],
    altKeywords: ["funny", "joke", "exaggeration", "time", "question", "thinking", "years", "forever"],
    explanation:
      'A plain "many years passed" wouldn\'t be funny. The skeleton exaggerates the long wait to show how endless Socrates\'s questions felt.',
    hints: ['Which is funnier and clearer: "many years passed" or a skeleton still sitting there?'],
    dimensions: ["context", "critical", "reading"],
  },
  {
    // Kids-mode easy variant of ctx_author_intent (concrete "why is it funny").
    id: "ctx_author_intent_kids",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Story · The funny part",
    tags: ["story", "inference", "kids"],
    points: 10,
    modes: ["kids"],
    prompt:
      "The writer made Demos become a funny skeleton. Why is that a fun way to tell the story?",
    media: {
      type: "image+reading",
      src: "/socratesandskeleton.jpg",
      reading: STORY_PASSAGE,
    },
    choices: [
      "It shows in a funny way that he waited a super long time",
      "Because skeletons are scary",
      "Because Demos liked Halloween",
      "Because the writer forgot the ending",
    ],
    correct: 0,
    explanation:
      "The funny skeleton is a silly way to show just how LONG Demos waited!",
    hints: ["Is a skeleton a funny or a boring way to show a long wait?"],
    dimensions: ["context", "critical", "reading"],
  },

  // ═══════════════════ MODULE 2 · FOLLOWING INSTRUCTIONS ═══════════════════
  // Instruction-following minigames (kind `instructionGame`). Item labels come
  // from stable keys via `gameT`; only the prompt/category are translated here.
  // ── Kids mode: simple, forgiving minigames ────────────────────────────
  {
    id: "ins_kids_build",
    module: "instructions",
    kind: "instructionGame",
    difficulty: "medium",
    category: "Game · Build the Order",
    tags: ["kids", "game", "sequencing"],
    points: 15,
    modes: ["kids"],
    prompt:
      "Follow the recipe. Tap the foods into the pot in the right order. 🍲",
    game: {
      game: "buildOrder",
      palette: ["bread", "cheese", "tomato", "olive", "grape"],
      target: ["bread", "cheese", "tomato"],
    },
    explanation: "Add the foods in the exact order the recipe lists them.",
    dimensions: ["instructions", "problemSolving", "memory"],
  },
  {
    id: "ins_kids_map",
    module: "instructions",
    kind: "instructionGame",
    difficulty: "hard",
    category: "Game · Follow the Map",
    tags: ["kids", "game", "spatial"],
    points: 20,
    modes: ["kids"],
    prompt:
      "Read the directions and tap the arrows to guide the explorer to the 🏁 flag.",
    game: {
      game: "followMap",
      cols: 4,
      rows: 4,
      start: 12,
      goal: 5,
      target: ["up", "up", "right"],
    },
    explanation: "Follow each direction in order to reach the flag.",
    dimensions: ["instructions", "visual", "problemSolving"],
  },

  // ── Teens mode: faster / harder variants ──────────────────────────────
  {
    id: "ins_teens_build",
    module: "instructions",
    kind: "instructionGame",
    difficulty: "medium",
    category: "Logic · Build the Order",
    tags: ["teens", "game", "sequencing"],
    points: 15,
    modes: ["teens"],
    prompt:
      "Follow the recipe exactly, in order — and do NOT add the food marked ❌.",
    game: {
      game: "buildOrder",
      palette: ["bread", "cheese", "tomato", "olive", "fish", "honey"],
      target: ["bread", "tomato", "cheese", "olive"],
      forbidden: ["fish"],
    },
    explanation:
      "Add bread, tomato, cheese, olive — in that order — and never the fish.",
    dimensions: ["instructions", "problemSolving", "memory"],
  },
  {
    id: "ins_teens_map",
    module: "instructions",
    kind: "instructionGame",
    difficulty: "hard",
    category: "Logic · Follow the Map",
    tags: ["teens", "game", "spatial"],
    points: 20,
    modes: ["teens"],
    prompt:
      "Read the longer route and tap the arrows to reach the 🏁 flag exactly.",
    game: {
      game: "followMap",
      cols: 5,
      rows: 5,
      start: 20,
      goal: 7,
      target: ["up", "up", "right", "right", "up"],
    },
    explanation: "Follow all five directions in order to reach the flag.",
    dimensions: ["instructions", "visual", "problemSolving"],
  },

];

/* ─────────────────────────────────────────────────────────────────────────
 *  BAHASA INDONESIA — text overrides, keyed by question id.
 * ───────────────────────────────────────────────────────────────────────── */

const STORY_PASSAGE_ID = [
  "Suatu sore di pasar Athena, seorang murid muda bernama Demos duduk di sebelah sang filsuf Socrates.",
  '"Socrates," kata Demos, "aku ingin belajar segalanya. Dari mana aku mulai?"',
  'Socrates tersenyum. "Ceritakan dulu — apa yang sudah kamu ketahui?"',
  'Demos berpikir. "Aku tahu bahwa api itu panas, air itu basah, dan matahari terbit setiap pagi."',
  '"Bagus sekali!" kata Socrates. "Tapi MENGAPA api itu panas? MENGAPA matahari terbit? BAGAIMANA kamu tahu air itu basah dan bukan sekadar... licin?"',
  "Demos membuka mulutnya. Lalu menutupnya. Lalu membukanya lagi.",
  "Matahari bergerak perlahan di langit. Seekor burung membangun sarang di atas kepala mereka dan merawat tiga anak burung. Musim pun berganti.",
  "Bertahun-tahun kemudian, Demos — yang kini tinggal kerangka — masih duduk di sana.",
  'Socrates mendekat dengan ceria. "Jadi... sudah tahu belum mengapa api itu panas?"',
  "Sang kerangka menghela napas panjang sekali.",
  "Dan itulah mengapa orang berkata: jangan pernah bertanya hal sederhana kepada Socrates.",
].join("\n\n");

const ID_TRANSLATIONS: Record<string, QuestionTranslation> = {
  // ── Module 1 · Context · Video Speed Maximus di Roma Kuno ──
  ctx_speed_main: {
    prompt: "Tonton videonya. Cerita ini paling banyak bercerita tentang apa?",
    category: "Video · Ide Utama",
    mediaCaption: "Tonton video singkatnya, lalu jawab.",
    choices: [
      "Seorang pria pendiam yang belajar bersama Socrates",
      "Pria berisik dan penuh energi yang menjadi terkenal di Roma karena liar dan sulit ditebak",
      "Seorang prajurit yang melatih pasukan Romawi",
      "Seorang pedagang yang menjual makanan di pasar",
    ],
    explanation:
      "Dari hari pertama hingga pertarungan terakhir, cerita ini mengikuti Speed saat energinya yang berisik dan liar membuatnya terkenal di Roma.",
    hints: ["Pikirkan apa yang Speed lakukan di setiap adegan — apakah ia diam atau berisik?"],
  },
  ctx_speed_emperor: {
    prompt:
      "Para penjaga tertawa melihat Speed, tetapi sang kaisar tidak tertawa dan mengirimnya ke coliseum. Apa yang paling mungkin hal ini tunjukkan tentang sang kaisar?",
    category: "Video · Mengapa ia bereaksi?",
    mediaCaption: "Tonton video singkatnya, lalu jawab.",
    choices: [
      "Ia merasa Speed sangat lucu",
      "Ia serius dan tidak terhibur, jadi ia ingin menguji Speed",
      "Ia ingin menjadi sahabat Speed",
      "Ia terlalu mengantuk untuk bereaksi",
    ],
    explanation:
      "Tidak seperti para penjaga yang tertawa, sang kaisar tetap serius — mengirim Speed ke arena menunjukkan ia menganggap orang asing berisik itu sebagai tantangan, bukan lelucon.",
    hints: ["Para penjaga tertawa, tetapi sang kaisar melakukan hal yang sangat berbeda. Mengapa?"],
  },
  ctx_speed_socrates: {
    prompt:
      'Socrates bertanya, "Jika menggonggong adalah kekuatanmu, lalu siapa dirimu saat kamu diam?" Sebenarnya pertanyaan ini ingin membuat Speed memikirkan tentang apa?',
    category: "Video · Apa maknanya?",
    mediaCaption: "Tonton video singkatnya, lalu jawab.",
    choices: [
      "Jalan mana di Roma yang paling berisik",
      "Apakah ia tetap istimewa bahkan tanpa bersuara keras",
      "Cara menggonggong lebih keras dari sebelumnya",
      "Makanan apa yang harus dibeli di pasar",
    ],
    explanation:
      "Socrates mengajak Speed melihat di balik keramaian dan bertanya siapa dirinya yang sebenarnya saat suara kerasnya hilang — jati dirinya, bukan sekadar volumenya.",
    hints: ["Socrates bertanya siapa Speed TANPA menggonggong. Ia bermaksud sesuatu yang lebih dalam."],
  },
  // ── Module 1 · Context · Cerita Socrates & Kerangka ──
  ctx_main_idea: {
    prompt: "Cerita ini paling banyak bercerita tentang apa?",
    category: "Cerita · Ide Utama",
    mediaReading: STORY_PASSAGE_ID,
    mediaCaption: "Lihat gambarnya, lalu baca cerita di bawah dan jawab.",
    choices: [
      "Kerangka ajaib di Athena",
      "Socrates mengajukan pertanyaan mendalam yang membuat Demos berpikir sangat lama",
      "Seekor burung membangun sarang",
      "Demos menjadi terkenal",
    ],
    explanation:
      "Cerita ini sebenarnya tentang pertanyaan Socrates yang tak habis-habisnya — kerangka hanyalah cara lucu untuk menunjukkan betapa lama Demos terus berpikir.",
    hints: ["Apa yang membuat Demos duduk di sana selama bertahun-tahun?"],
  },
  ctx_emotion: {
    prompt:
      "Ketika Demos membuka mulutnya, menutupnya, lalu membukanya lagi, kemungkinan besar bagaimana perasaannya?",
    category: "Cerita · Bagaimana Perasaannya?",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Marah",
      "Bingung dan tidak yakin harus menjawab apa",
      "Mengantuk",
      "Ingin cepat pergi",
    ],
    explanation:
      "Membuka dan menutup mulut menunjukkan ia berkali-kali hendak menjawab tetapi tidak yakin harus berkata apa — ia bingung.",
    hints: ["Apa yang kamu lakukan dengan mulutmu saat ingin bicara tapi tidak tahu harus berkata apa?"],
  },
  ctx_detail_tf: {
    prompt: "Benar atau Salah: Demos akhirnya berhasil menjawab semua pertanyaan Socrates.",
    category: "Cerita · Detail",
    mediaReading: STORY_PASSAGE_ID,
    choices: ["Benar", "Salah"],
    explanation:
      "Cerita menunjukkan ia masih berpikir bertahun-tahun kemudian — ia tidak pernah selesai menjawab. Itulah inti leluconnya!",
  },
  ctx_humor: {
    prompt: "Mengapa akhir cerita ini lucu?",
    category: "Cerita · Mengapa Lucu?",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Karena Socrates dengan ceria masih terus bertanya meskipun Demos sudah menjadi kerangka",
      "Karena sang kerangka mulai mengajari Socrates",
      "Karena Demos kabur sebelum menjawab",
      "Karena Socrates lupa pertanyaan apa yang sedang ia tanyakan",
    ],
    explanation:
      "Lucunya adalah Socrates tidak menyadari ada yang aneh — ia terus saja bertanya, bahkan ketika muridnya sudah tinggal tulang!",
  },

  // ── Module 1 · Context · Makna lebih dalam ──
  ctx_symbolism: {
    prompt: "Demos yang berubah menjadi kerangka kemungkinan besar melambangkan apa?",
    category: "Cerita · Apa Maknanya?",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Ia terkena kutukan sihir",
      "Pertanyaan yang mendalam bisa membutuhkan waktu sangat lama untuk dijawab",
      "Kerangka adalah hal biasa di Athena",
      "Socrates ingin punya teman kerangka",
    ],
    explanation:
      "Kerangka itu bukan sihir sungguhan — ia adalah gambaran betapa lamanya sebuah pertanyaan yang benar-benar dalam bisa dijawab.",
    hints: ["Kerangka itu bukan sungguhan — pikirkan apa yang ditunjukkannya tentang waktu."],
  },
  ctx_predict: {
    prompt:
      "Jika Demos ingin menjadi lebih bijak setelah percakapan ini, apa yang mungkin ia lakukan berikutnya?",
    category: "Cerita · Apa Selanjutnya?",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Menghafal jawaban tanpa berpikir",
      "Mengajukan pertanyaannya sendiri dan memikirkannya dengan cermat",
      "Menghindari Socrates selamanya",
      "Menunggu orang lain memberinya semua jawaban",
    ],
    explanation:
      "Pelajaran dari cerita ini adalah bahwa kebijaksanaan datang dari bertanya dan berpikir — jadi Demos yang lebih bijak akan melakukan hal itu.",
  },
  ctx_cause: {
    prompt: 'Mengapa Socrates terus mengajukan pertanyaan "mengapa"?',
    category: "Cerita · Sebab & Akibat",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Ia senang membuat murid bingung",
      "Ia ingin Demos tinggal di pasar selamanya",
      "Ia percaya bertanya membantu orang memahami sesuatu lebih dalam",
      "Ia sendiri tidak tahu jawaban apa pun",
    ],
    explanation:
      'Socrates bertanya "mengapa?" berulang kali karena ia percaya bahwa bertanya adalah cara pemahaman sejati tumbuh.',
    hints: ["Apakah Socrates sedang jahat, atau sedang membantu Demos berpikir?"],
  },

  // ── Module 1 · Context · Menerapkan pelajaran ──
  ctx_apply: {
    prompt:
      'Seorang guru berkata, "Jangan hanya mengingat bahwa tanaman butuh air — tanyakan MENGAPA mereka membutuhkannya." Bagaimana ini mirip dengan metode Socrates? Jelaskan dengan kata-katamu sendiri.',
    category: "Terapkan · Kehidupan Nyata",
    idealAnswer:
      "Keduanya mendorongmu untuk memahami alasan di balik fakta, bukan sekadar menghafalnya.",
    keywords: ["paham"],
    altKeywords: ["memahami", "mengerti", "alasan", "mengapa", "berpikir", "dalam", "tanya", "hafal"],
    explanation:
      'Seperti Socrates, guru itu ingin kamu bertanya "mengapa?" dan memahami alasan di balik sebuah fakta — bukan hanya menghafalnya.',
    hints: ["Guru dan Socrates sama-sama ingin kamu melakukan lebih dari sekadar mengingat. Apa itu?"],
  },
  ctx_wisdom: {
    prompt:
      'Socrates pernah berkata: "Aku tahu bahwa aku tidak tahu apa-apa." Apa makna terbaik dari kalimat ini? 🤔',
    category: "Filsafat · Kebijaksanaan",
    choices: [
      "Socrates melupakan semua yang ia pelajari",
      "Orang pintar tidak boleh menjawab pertanyaan",
      "Orang yang benar-benar bijak menyadari mereka masih banyak yang harus dipelajari",
      "Belajar itu mustahil",
    ],
    explanation:
      "Socrates bermaksud bahwa orang bijak tetap rendah hati dan penasaran — mereka tahu selalu ada lebih banyak yang bisa dipelajari.",
    hints: ["Mengapa seseorang yang tahu banyak akan berkata tidak tahu apa-apa?"],
  },
  ctx_author_intent: {
    prompt:
      'Mengapa penulis membuat Demos berubah menjadi kerangka, bukan hanya menulis "bertahun-tahun berlalu"? Jelaskan apa yang ditunjukkan kerangka itu.',
    category: "Cerita · Pilihan Penulis",
    mediaReading: STORY_PASSAGE_ID,
    idealAnswer:
      "Kerangka adalah lelucon yang dilebih-lebihkan untuk menunjukkan bahwa Socrates terus bertanya begitu lama sampai terasa mustahil untuk selesai menjawab.",
    keywords: ["lama"],
    altKeywords: ["lucu", "lelucon", "berlebihan", "waktu", "pertanyaan", "berpikir", "tahun", "selamanya"],
    explanation:
      'Kalimat "bertahun-tahun berlalu" tidak lucu. Kerangka melebih-lebihkan lamanya menunggu untuk menunjukkan betapa tak berujung pertanyaan Socrates terasa.',
    hints: ['Mana yang lebih lucu dan jelas: "bertahun-tahun berlalu" atau kerangka yang masih duduk di sana?'],
  },

  // ── Module 1 · Context · Varian mode anak (kids) ──
  ctx_symbolism_kids: {
    prompt: "Demos berubah menjadi kerangka sambil menunggu. Apa yang ditunjukkan kerangka itu?",
    category: "Cerita · Apa yang Ditunjukkan?",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Demos menunggu sangat, sangat lama",
      "Demos takut pada Socrates",
      "Demos berlari dalam lomba yang jauh",
      "Demos sangat lapar",
    ],
    explanation:
      "Kerangka berarti ia duduk di sana bertahun-tahun — waktu yang sangat lama!",
    hints: ["Berapa lama kamu harus duduk diam sampai menjadi kerangka?"],
  },
  ctx_apply_kids: {
    prompt:
      'Gurumu berkata bahwa bagus untuk bertanya "mengapa?". Apa yang sebaiknya kamu lakukan saat belajar hal baru?',
    category: "Terapkan · Bertanya Mengapa",
    choices: [
      'Bertanya "mengapa?" agar lebih memahaminya',
      "Tidak pernah bertanya apa pun",
      "Langsung melupakannya",
      "Hanya menyalin temanmu",
    ],
    explanation:
      'Sama seperti Socrates, bertanya "mengapa?" membantumu benar-benar memahami hal baru!',
    hints: ["Socrates suka satu kata kecil. Kata apa itu?"],
  },
  ctx_author_intent_kids: {
    prompt:
      "Penulis membuat Demos menjadi kerangka yang lucu. Mengapa itu cara yang menyenangkan untuk menceritakan kisahnya?",
    category: "Cerita · Bagian Lucu",
    mediaReading: STORY_PASSAGE_ID,
    choices: [
      "Itu menunjukkan dengan cara lucu bahwa ia menunggu sangat lama",
      "Karena kerangka menyeramkan",
      "Karena Demos suka Halloween",
      "Karena penulis lupa akhir ceritanya",
    ],
    explanation:
      "Kerangka yang lucu adalah cara konyol untuk menunjukkan betapa LAMA Demos menunggu!",
    hints: ["Apakah kerangka itu cara yang lucu atau membosankan untuk menunjukkan penantian yang lama?"],
  },

  // ── Module 2 · Instructions (minigame ikuti petunjuk) ──
  ins_kids_build: {
    prompt:
      "Ikuti resep. Ketuk makanan ke dalam panci sesuai urutan yang benar. 🍲",
    category: "Permainan · Susun Pesanan",
    explanation: "Masukkan makanan persis sesuai urutan pada resep.",
  },
  ins_kids_map: {
    prompt:
      "Baca petunjuk dan ketuk panah untuk memandu penjelajah ke bendera 🏁.",
    category: "Permainan · Ikuti Peta",
    explanation: "Ikuti setiap petunjuk secara urut untuk mencapai bendera.",
  },

  ins_teens_build: {
    prompt:
      "Ikuti resep persis, sesuai urutan — dan JANGAN masukkan makanan bertanda ❌.",
    category: "Logika · Susun Pesanan",
    explanation:
      "Masukkan roti, tomat, keju, zaitun — sesuai urutan itu — dan jangan pernah ikan.",
  },
  ins_teens_map: {
    prompt:
      "Baca rute yang lebih panjang dan ketuk panah untuk mencapai bendera 🏁 dengan tepat.",
    category: "Logika · Ikuti Peta",
    explanation: "Ikuti kelima petunjuk secara urut untuk mencapai bendera.",
  },
};

/* ─────────────────────────────────────────────────────────────────────────
 *  Public exports
 * ───────────────────────────────────────────────────────────────────────── */

/**
 * Seed questions with Bahasa Indonesia overrides embedded as `i18n.id`, so the
 * runtime `localizeQuestion(q, lang)` path can swap languages. (English stays
 * the base in every question's top-level fields.)
 */
export const SEED_QUESTIONS: Question[] = BASE_QUESTIONS.map((q) => {
  const t = ID_TRANSLATIONS[q.id];
  return t ? { ...q, i18n: { ...q.i18n, id: t } } : q;
});
