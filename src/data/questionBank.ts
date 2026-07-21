import { Question } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  ASSESSMENT TEMPLATE
 * ─────────────────────────────────────────────────────────────────────────
 *  Fill in the two placeholders below, then edit the question text/answers.
 *  You can also do ALL of this visually at /teacher/questions (no code needed).
 *
 *  Structure:
 *    Module 1 · Context      → 1 video + 3 questions, then 1 reading + 2 questions
 *    Module 2 · Instructions → a simple logic game (kids: blocks · teens: rules)
 *    Module 3 · Focus        → "Debug Detective": memory · attention · reasoning
 * ─────────────────────────────────────────────────────────────────────────
 */

/** 👉 Paste your YouTube embed ID here (the part after "v=" in the URL).
 *     e.g. for https://youtube.com/watch?v=aircAruvnKk  →  "aircAruvnKk"
 *     Leave "" to show a "video coming soon" placeholder.               */
const VIDEO_ID = "";

/** 👉 Paste your coding-concept explanation here. Blank lines start new
 *     paragraphs. Leave "" to show a "reading coming soon" placeholder.  */
const READING_PASSAGE = "";

export const SEED_QUESTIONS: Question[] = [
  // ═══════════════════════ MODULE 1 · CONTEXT ═══════════════════════
  // ── Part A: Video comprehension (3 questions on the same clip) ──────
  {
    id: "ctx_video_q1",
    module: "context",
    kind: "multipleChoice",
    difficulty: "easy",
    category: "Video · Main idea",
    tags: ["video", "fact"],
    points: 10,
    prompt: "What is the main concept explained in the video?", // ✏️ edit me
    media: {
      type: "youtube",
      src: VIDEO_ID,
      caption: "Watch the clip, then answer the questions.",
    },
    choices: [
      "Option A (the correct one)", // ✏️ mark the correct choice via `correct`
      "Option B",
      "Option C",
      "Option D",
    ],
    correct: 0,
    explanation: "Explain why this is the main idea.", // ✏️ edit me
    dimensions: ["context", "critical"],
  },
  {
    id: "ctx_video_q2",
    module: "context",
    kind: "trueFalse",
    difficulty: "easy",
    category: "Video · Detail",
    tags: ["video", "evaluation"],
    points: 10,
    prompt:
      "True or False: [write a specific claim made in the video].", // ✏️ edit me
    media: { type: "youtube", src: VIDEO_ID },
    choices: ["True", "False"],
    correct: 0, // ✏️ 0 = True, 1 = False
    explanation: "Explain the correct answer.", // ✏️ edit me
    dimensions: ["context", "critical"],
  },
  {
    id: "ctx_video_q3",
    module: "context",
    kind: "shortAnswer",
    difficulty: "medium",
    category: "Video · Summary",
    tags: ["video", "inference"],
    points: 15,
    timeLimit: 120,
    prompt: "In your own words, summarise the key idea from the video.", // ✏️ edit me
    media: { type: "youtube", src: VIDEO_ID },
    idealAnswer: "A one-sentence model answer for reference.", // ✏️ edit me
    // ✏️ Scoring: student earns 100% for all keywords, 80% most, 60% some, 40% few.
    keywords: ["keyword1", "keyword2", "keyword3"],
    altKeywords: ["synonym1", "synonym2"],
    explanation: "What a strong answer should mention.", // ✏️ edit me
    hints: ["A gentle nudge toward the key idea."],
    dimensions: ["context", "reading", "critical"],
  },

  // ── Part B: Reading comprehension (concept explanation) ─────────────
  {
    id: "ctx_read_q1",
    module: "context",
    kind: "multipleChoice",
    difficulty: "medium",
    category: "Reading · Fact",
    tags: ["reading", "fact"],
    points: 10,
    prompt: "According to the passage, which statement is correct?", // ✏️ edit me
    media: {
      type: "reading",
      src: READING_PASSAGE,
      caption: "Read the passage, then answer.",
    },
    choices: [
      "A fact stated in the passage (correct)", // ✏️
      "A plausible distractor",
      "Another distractor",
      "One more distractor",
    ],
    correct: 0,
    explanation: "Point to the line in the passage that proves it.", // ✏️
    dimensions: ["context", "reading"],
  },
  {
    id: "ctx_read_q2",
    module: "context",
    kind: "shortAnswer",
    difficulty: "hard",
    category: "Reading · Inference",
    tags: ["reading", "inference"],
    points: 15,
    timeLimit: 120,
    prompt:
      "Based on the passage, why does this concept matter? Explain in a sentence.", // ✏️
    media: { type: "reading", src: READING_PASSAGE },
    idealAnswer: "A model inference the student should reach.", // ✏️
    keywords: ["reason1", "reason2"],
    altKeywords: ["because", "important"],
    explanation: "Good answers connect the concept to a real consequence.", // ✏️
    dimensions: ["context", "reading", "critical"],
  },

  // ═══════════════════ MODULE 2 · FOLLOWING INSTRUCTIONS ═══════════════════
  // A simple logic game: does the student understand and apply the rules?
  // ── Kids mode: drag-and-drop block coding ──────────────────────────
  {
    id: "ins_game_kids_1",
    module: "instructions",
    kind: "blockCoding",
    difficulty: "easy",
    category: "Logic Game · Robot Maze",
    tags: ["kids", "blocks", "rules"],
    points: 10,
    prompt:
      "🤖 RULES: The robot starts facing RIGHT. 'Move Forward' moves it one tile the way it faces. 'Turn Left' / 'Turn Right' rotate it.\n\nGOAL: reach the ⭐ that is 2 tiles to the RIGHT, then 1 tile UP.\nArrange the blocks in the correct order.",
    sequence: ["Move Forward", "Move Forward", "Turn Left", "Move Forward"],
    explanation:
      "Move right twice, turn to face up, then move up once.",
    dimensions: ["instructions", "problemSolving", "visual"],
  },
  {
    id: "ins_game_kids_2",
    module: "instructions",
    kind: "blockCoding",
    difficulty: "medium",
    category: "Logic Game · Loops",
    tags: ["kids", "blocks", "loop"],
    points: 15,
    prompt:
      "🤖 RULES: A 'Repeat' block runs the blocks under it multiple times.\n\nGOAL: collect 3 coins in a straight line ahead using a loop.\nArrange the blocks correctly.",
    sequence: ["Repeat 3 times", "  Move Forward", "  Collect coin"],
    explanation: "Loop the move-and-collect three times.",
    dimensions: ["instructions", "problemSolving"],
  },
  {
    id: "ins_game_kids_3",
    module: "instructions",
    kind: "blockCoding",
    difficulty: "hard",
    category: "Logic Game · Conditions",
    tags: ["kids", "blocks", "if"],
    points: 20,
    prompt:
      "🤖 RULES: An 'If wall ahead' block only runs its inside blocks when a wall is in front.\n\nGOAL: move forward, and if a wall appears, turn right then keep moving.\nArrange the blocks correctly.",
    sequence: [
      "Move Forward",
      "If wall ahead",
      "  Turn Right",
      "Move Forward",
    ],
    explanation: "Advance, react to the wall by turning, then continue.",
    dimensions: ["instructions", "problemSolving", "critical"],
  },
  // ── Teens mode: rule-following logic (no drag maze) ────────────────
  {
    id: "ins_game_teens_1",
    module: "instructions",
    kind: "chooseOutput",
    difficulty: "easy",
    category: "Logic Game · Follow the Rule",
    tags: ["teens", "rules", "output"],
    points: 10,
    prompt:
      "RULE: each step doubles the number, then the loop runs 2 times.\n\nstart = 3\nrepeat 2 times:\n    start = start * 2\nprint(start)",
    choices: ["12", "6", "9", "24"],
    correct: 0,
    explanation: "3 → 6 → 12 after two doublings.",
    dimensions: ["instructions", "problemSolving", "critical"],
  },
  {
    id: "ins_game_teens_2",
    module: "instructions",
    kind: "arrangeCode",
    difficulty: "medium",
    category: "Logic Game · Build the Steps",
    tags: ["teens", "rules", "arrange"],
    points: 15,
    prompt:
      "Arrange the steps so the program counts DOWN from 3 to 1 and prints each number.",
    sequence: ["n = 3", "while n > 0:", "    print(n)", "    n = n - 1"],
    explanation: "Start at 3, loop while positive, print, then decrease.",
    dimensions: ["instructions", "problemSolving"],
  },
  {
    id: "ins_game_teens_3",
    module: "instructions",
    kind: "chooseOutput",
    difficulty: "hard",
    category: "Logic Game · Trace the Rules",
    tags: ["teens", "rules", "trace"],
    points: 20,
    prompt:
      "RULE: only EVEN numbers are added to the total.\n\ntotal = 0\nfor n in [1, 2, 3, 4]:\n    if n is even:\n        total = total + n\nprint(total)",
    choices: ["6", "10", "4", "2"],
    correct: 0,
    explanation: "Even numbers 2 and 4 sum to 6.",
    dimensions: ["instructions", "problemSolving", "critical"],
  },

  // ═══════════════ MODULE 3 · FOCUS & CRITICAL THINKING ═══════════════
  // "Debug Detective": working memory · selective attention · reasoning.
  {
    id: "foc_memory_1",
    module: "focus",
    kind: "memorySequence",
    difficulty: "medium",
    category: "Working Memory · Simon Says",
    tags: ["memory", "focus"],
    points: 15,
    prompt:
      "Watch the sequence of colours, then reproduce it in the SAME order once it disappears.",
    activity: {
      variant: "sequence",
      symbols: ["🔵", "🟢", "🟡", "🔴", "🟣", "🟠"],
      sequence: ["🔵", "🟡", "🔴", "🟢"], // ✏️ edit the pattern to reproduce
    },
    explanation: "Tests how much you can hold in working memory at once.",
    dimensions: ["memory", "attention", "visual"],
  },
  {
    id: "foc_attention_1",
    module: "focus",
    kind: "visualSearch",
    difficulty: "medium",
    category: "Selective Attention · Find the Bugs",
    tags: ["attention", "visual"],
    points: 15,
    prompt:
      "Find and click every 🐞 (bug) hidden in the grid. Ignore everything else — accuracy matters more than speed.",
    activity: {
      variant: "grid",
      gridSize: 25,
      // ✏️ 🐞 = target, other emojis = distractors. `targets` = indices of 🐞.
      symbols: [
        "🍃","🐞","🍃","🍃","🐞",
        "🍃","🍃","🍃","🐞","🍃",
        "🐞","🍃","🍃","🍃","🍃",
        "🍃","🍃","🐞","🍃","🍃",
        "🍃","🐞","🍃","🍃","🐞",
      ],
      targets: [1, 4, 8, 10, 17, 21, 24],
    },
    explanation: "Sustained, selective attention: spot targets among distractors.",
    dimensions: ["attention", "visual"],
  },
  {
    id: "foc_reasoning_1",
    module: "focus",
    kind: "oddOneOut",
    difficulty: "medium",
    category: "Critical Thinking · Spot the Flaw",
    tags: ["critical", "reasoning"],
    points: 15,
    prompt: "Which statement is INCORRECT (the flawed one)?", // ✏️ edit me
    choices: [
      "A loop repeats a set of steps.", // true
      "A variable stores a value.", // true
      "A comment changes what the program does.", // FALSE ← the flaw
      "A condition decides which path to take.", // true
    ],
    correct: 2,
    explanation: "Comments are ignored by the computer — they don't affect behaviour.",
    dimensions: ["critical", "attention", "context"],
  },
  {
    id: "foc_reasoning_2",
    module: "focus",
    kind: "patternRecognition",
    difficulty: "hard",
    category: "Critical Thinking · Find the Rule",
    tags: ["critical", "logic"],
    points: 20,
    prompt: "What number comes next?  2, 4, 8, 16, ?", // ✏️ edit me
    choices: ["32", "24", "20", "18"],
    correct: 0,
    explanation: "Each term doubles the previous one.",
    dimensions: ["critical", "problemSolving", "memory"],
  },
];
