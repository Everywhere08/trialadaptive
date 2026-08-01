# Module 1 · Context Understanding — Soal Lengkap

All questions (**soal**) for the **Context Understanding** module, in one place.
Source of truth is [`src/data/questionBank.ts`](../src/data/questionBank.ts); this
file is a human-readable mirror for review/editing. Each soal is shown in **English
(base)** and **Bahasa Indonesia (terjemahan)**.

This is the **improved** design — it measures inference, emotional reasoning,
symbolism, prediction, and transfer, not just recall. (Design rationale lives in
[`context-understanding-improved.md`](./context-understanding-improved.md).)

- **Module:** `context` — *"How well you absorb information from videos, readings, and images."*
- **Theme:** Socrates & the Skeleton (Roman/Socratic), ages 5–12
- **Dimensions scored:** `context`, `reading`, `critical`, `attention`, `problemSolving`
- **10 soal**, grouped in 3 parts (A: story ×4, B: deeper context ×3, C: apply ×3).
- **Difficulty ramp** for the adaptive engine: easy → medium → hard → expert.
- All soal revolve around the **single story** below (the old separate "Socratic
  Method" concept passage was dropped so every item builds on one context).

---

## Reading passage (stimulus)

### 📖 Socrates & the Skeleton
Shown with `/socratesandskeleton.jpg` above every soal in Parts A & B, and Soal 10.

> One afternoon in the Athens marketplace, a young student named Demos sat down next to the philosopher Socrates.
>
> "Socrates," said Demos, "I want to learn everything there is to know. Where do I begin?"
>
> Socrates smiled. "Tell me first — what do you already know?"
>
> Demos thought. "I know that fire is hot, water is wet, and that the sun rises every morning."
>
> "Very good!" said Socrates. "But WHY is fire hot? WHY does the sun rise? HOW do you know water is wet and not just... slippery?"
>
> Demos opened his mouth. Then closed it. Then opened it again.
>
> The sun moved slowly across the sky. A bird built a nest overhead and raised three chicks. The seasons changed.
>
> Many, many years later, Demos — now just a skeleton — was still sitting there.
>
> Socrates leaned over cheerfully. "So... have you figured out why fire is hot yet?"
>
> The skeleton gave a very long sigh.
>
> And that is why people say: never ask Socrates a simple question.

**🇮🇩 Bahasa Indonesia**

> Suatu sore di pasar Athena, seorang murid muda bernama Demos duduk di sebelah sang filsuf Socrates.
>
> "Socrates," kata Demos, "aku ingin belajar segalanya. Dari mana aku mulai?"
>
> Socrates tersenyum. "Ceritakan dulu — apa yang sudah kamu ketahui?"
>
> Demos berpikir. "Aku tahu bahwa api itu panas, air itu basah, dan matahari terbit setiap pagi."
>
> "Bagus sekali!" kata Socrates. "Tapi MENGAPA api itu panas? MENGAPA matahari terbit? BAGAIMANA kamu tahu air itu basah dan bukan sekadar... licin?"
>
> Demos membuka mulutnya. Lalu menutupnya. Lalu membukanya lagi.
>
> Matahari bergerak perlahan di langit. Seekor burung membangun sarang di atas kepala mereka dan merawat tiga anak burung. Musim pun berganti.
>
> Bertahun-tahun kemudian, Demos — yang kini tinggal kerangka — masih duduk di sana.
>
> Socrates mendekat dengan ceria. "Jadi... sudah tahu belum mengapa api itu panas?"
>
> Sang kerangka menghela napas panjang sekali.
>
> Dan itulah mengapa orang berkata: jangan pernah bertanya hal sederhana kepada Socrates.

---

## Part A · Understanding the story

### Soal 1 — `ctx_main_idea` · Main idea
- **Kind:** multipleChoice · **Difficulty:** easy · **Points:** 10
- **Dimensions:** context, reading, critical · **Media:** image+reading (story)

**🇬🇧 Prompt:** What is this story mostly about?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | A magical skeleton in Athens | Kerangka ajaib di Athena |
| ✅ 1 | Socrates asking deep questions that make Demos think for a very long time | Socrates mengajukan pertanyaan mendalam yang membuat Demos berpikir sangat lama |
| 2 | A bird building a nest | Seekor burung membangun sarang |
| 3 | Demos becoming famous | Demos menjadi terkenal |

**🇮🇩 Prompt:** Cerita ini paling banyak bercerita tentang apa?

- **Skill:** identify the central idea rather than fixating on the skeleton.

### Soal 2 — `ctx_emotion` · Emotional inference
- **Kind:** multipleChoice · **Difficulty:** easy · **Points:** 10
- **Dimensions:** context, reading, critical · **Media:** image+reading (story)

**🇬🇧 Prompt:** When Demos opened his mouth, closed it, and opened it again, how was he probably feeling?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | Angry | Marah |
| ✅ 1 | Confused and unsure how to answer | Bingung dan tidak yakin harus menjawab apa |
| 2 | Sleepy | Mengantuk |
| 3 | Excited to leave | Ingin cepat pergi |

**🇮🇩 Prompt:** Ketika Demos membuka mulutnya, menutupnya, lalu membukanya lagi, kemungkinan besar bagaimana perasaannya?

- **Skill:** reading feelings from behaviour.

### Soal 3 — `ctx_detail_tf` · Attention to detail
- **Kind:** trueFalse · **Difficulty:** easy · **Points:** 10
- **Dimensions:** context, reading, attention · **Media:** image+reading (story)

**🇬🇧 Prompt:** True or False: Demos eventually answered all of Socrates's questions.
**🇮🇩 Prompt:** Benar atau Salah: Demos akhirnya berhasil menjawab semua pertanyaan Socrates.

- **Choices:** True / False → **✅ False** (Salah)
- **Reason:** the story shows he was still thinking many years later.

### Soal 4 — `ctx_humor` · Why is it funny?
- **Kind:** multipleChoice · **Difficulty:** medium · **Points:** 15
- **Dimensions:** context, critical, reading · **Media:** image+reading (story)

**🇬🇧 Prompt:** Why is the ending of this story funny?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| ✅ 0 | Because Socrates is still cheerfully asking questions even after Demos has become a skeleton | Karena Socrates dengan ceria masih terus bertanya meskipun Demos sudah menjadi kerangka |
| 1 | Because the skeleton starts teaching Socrates instead | Karena sang kerangka mulai mengajari Socrates |
| 2 | Because Demos runs away before answering | Karena Demos kabur sebelum menjawab |
| 3 | Because Socrates forgets what question he was asking | Karena Socrates lupa pertanyaan apa yang sedang ia tanyakan |

**🇮🇩 Prompt:** Mengapa akhir cerita ini lucu?

- **Skill:** understanding humour and context, not just facts.

---

## Part B · Deeper context (symbolism · prediction · cause)

### Soal 5 — `ctx_symbolism` · Symbolism ⚑ *abstract — see kids-mode note*
- **Kind:** multipleChoice · **Difficulty:** medium · **Points:** 15
- **Dimensions:** context, critical, reading · **Media:** image+reading (story)

**🇬🇧 Prompt:** What does Demos becoming a skeleton most likely symbolize?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | He was cursed by magic | Ia terkena kutukan sihir |
| ✅ 1 | Deep questions can take an extremely long time to answer | Pertanyaan yang mendalam bisa membutuhkan waktu sangat lama untuk dijawab |
| 2 | Skeletons are common in Athens | Kerangka adalah hal biasa di Athena |
| 3 | Socrates wanted a skeleton friend | Socrates ingin punya teman kerangka |

**🇮🇩 Prompt:** Demos yang berubah menjadi kerangka kemungkinan besar melambangkan apa?

- **Skill:** meaning behind the image, not the literal event.

### Soal 6 — `ctx_predict` · Prediction from context
- **Kind:** multipleChoice · **Difficulty:** medium · **Points:** 15
- **Dimensions:** context, critical, problemSolving · **Media:** image+reading (story)

**🇬🇧 Prompt:** If Demos wanted to become wiser after this conversation, what would he probably do next?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | Memorize answers without thinking | Menghafal jawaban tanpa berpikir |
| ✅ 1 | Ask his own questions and think carefully about them | Mengajukan pertanyaannya sendiri dan memikirkannya dengan cermat |
| 2 | Avoid Socrates forever | Menghindari Socrates selamanya |
| 3 | Wait for someone else to give him all the answers | Menunggu orang lain memberinya semua jawaban |

**🇮🇩 Prompt:** Jika Demos ingin menjadi lebih bijak setelah percakapan ini, apa yang mungkin ia lakukan berikutnya?

- **Skill:** transfer/prediction based on the story's lesson.

### Soal 7 — `ctx_cause` · Cause & effect
- **Kind:** multipleChoice · **Difficulty:** hard · **Points:** 20
- **Dimensions:** context, critical, reading · **Media:** image+reading (story)

**🇬🇧 Prompt:** Why did Socrates keep asking "why" questions?

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | He enjoyed confusing students | Ia senang membuat murid bingung |
| 1 | He wanted Demos to stay in the marketplace forever | Ia ingin Demos tinggal di pasar selamanya |
| ✅ 2 | He believed questioning helps people understand things more deeply | Ia percaya bertanya membantu orang memahami sesuatu lebih dalam |
| 3 | He did not know any answers himself | Ia sendiri tidak tahu jawaban apa pun |

**🇮🇩 Prompt:** Mengapa Socrates terus mengajukan pertanyaan "mengapa"?

- **Skill:** understanding motivation and purpose.

---

## Part C · Applying the lesson

### Soal 8 — `ctx_apply` · Real-life application ⚑ *abstract — see kids-mode note*
- **Kind:** shortAnswer · **Difficulty:** hard · **Points:** 20 · **Time limit:** 120s
- **Dimensions:** context, critical, problemSolving · **Media:** none

**🇬🇧 Prompt:** A teacher says, "Don't just remember that plants need water — ask WHY they need water." How is this like Socrates's method? Explain in your own words.
**🇮🇩 Prompt:** Seorang guru berkata, "Jangan hanya mengingat bahwa tanaman butuh air — tanyakan MENGAPA mereka membutuhkannya." Bagaimana ini mirip dengan metode Socrates? Jelaskan dengan kata-katamu sendiri.

- **Ideal answer (EN):** Both encourage you to understand the reasons behind facts, not just memorize them.
- **Keywords:** `understand` (EN) / `paham` (ID)
- **Alt keywords (EN):** reason, why, think, deeper, ask, question, memorize
- **Alt keywords (ID):** memahami, mengerti, alasan, mengapa, berpikir, dalam, tanya, hafal

### Soal 9 — `ctx_wisdom` · Understanding wisdom
- **Kind:** multipleChoice · **Difficulty:** medium · **Points:** 15
- **Dimensions:** context, critical · **Media:** none

**🇬🇧 Prompt:** Socrates once said: "I know that I know nothing." What is the best meaning of this sentence? 🤔

| # | Choice (EN) | Choice (ID) |
| - | --- | --- |
| 0 | Socrates forgot everything he learned | Socrates melupakan semua yang ia pelajari |
| 1 | Smart people should never answer questions | Orang pintar tidak boleh menjawab pertanyaan |
| ✅ 2 | Truly wise people realize they still have much to learn | Orang yang benar-benar bijak menyadari mereka masih banyak yang harus dipelajari |
| 3 | Learning is impossible | Belajar itu mustahil |

**🇮🇩 Prompt:** Socrates pernah berkata: "Aku tahu bahwa aku tidak tahu apa-apa." Apa makna terbaik dari kalimat ini? 🤔

- **Skill:** abstract reasoning and intellectual humility.

### Soal 10 — `ctx_author_intent` · Author's choice ⭐ *highest-weight discriminator*
- **Kind:** shortAnswer · **Difficulty:** expert · **Points:** 25 · **Time limit:** 150s
- **Dimensions:** context, critical, reading · **Media:** image+reading (story)

**🇬🇧 Prompt:** Why did the author make Demos turn into a skeleton instead of just writing "many years passed"? Explain what the skeleton shows us.
**🇮🇩 Prompt:** Mengapa penulis membuat Demos berubah menjadi kerangka, bukan hanya menulis "bertahun-tahun berlalu"? Jelaskan apa yang ditunjukkan kerangka itu.

- **Ideal answer (EN):** The skeleton is a funny exaggeration that shows Socrates kept asking questions for such a long time that it felt impossible to finish answering.
- **Keywords:** `long` (EN) / `lama` (ID)
- **Alt keywords (EN):** funny, joke, exaggeration, time, question, thinking, years, forever
- **Alt keywords (ID):** lucu, lelucon, berlebihan, waktu, pertanyaan, berpikir, tahun, selamanya
- **Why it's the strongest item:** recognizing the skeleton as a storytelling device (not a literal event) best separates genuine contextual understanding from plot recall.

---

## Summary table

| # | ID | Kind | Difficulty | Pts | Cognitive level | Answer |
| - | --- | --- | --- | --- | --- | --- |
| 1 | `ctx_main_idea` | multipleChoice | easy | 10 | Literal comprehension | Choice 1 |
| 2 | `ctx_emotion` | multipleChoice | easy | 10 | Emotional inference | Choice 1 |
| 3 | `ctx_detail_tf` | trueFalse | easy | 10 | Literal comprehension | False |
| 4 | `ctx_humor` | multipleChoice | medium | 15 | Humour / context | Choice 0 |
| 5 | `ctx_symbolism` | multipleChoice | medium | 15 | Symbolic understanding | Choice 1 |
| 6 | `ctx_predict` | multipleChoice | medium | 15 | Prediction / transfer | Choice 1 |
| 7 | `ctx_cause` | multipleChoice | hard | 20 | Causal reasoning | Choice 2 |
| 8 | `ctx_apply` | shortAnswer | hard | 20 | Real-world application | keyword: understand / paham |
| 9 | `ctx_wisdom` | multipleChoice | medium | 15 | Abstract philosophy | Choice 2 |
| 10 | `ctx_author_intent` | shortAnswer | expert | 25 | Advanced interpretation | keyword: long / lama |

Total possible: **155 points**.

---

## ⚑ Kids-mode variants (implemented)

The three most abstract items now **branch by mode**. Each has an easy `_kids`
variant that reuses the same story but asks the concrete version of the idea. A
question carries `modes: ["teens"]` or `modes: ["kids"]`; questions with no
`modes` field are served in **both**. So each mode sees exactly **10 context
soal** (7 shared + 3 mode-specific).

The runner picks these via the per-question `modes` gate in
`pickQuestion()` (`src/lib/adaptive.ts`), the same way the Instructions module
splits `blockCoding` (kids) from the logic puzzles (teens).

| Teens (abstract) | Kids variant | What changed |
| --- | --- | --- |
| `ctx_symbolism` — "What does it *symbolize*?" | `ctx_symbolism_kids` — "What does the skeleton *tell us*?" | drops the word "symbolize"; concrete answer ("waited a very long time") |
| `ctx_apply` — transfer to plants/water (short answer) | `ctx_apply_kids` — "What should you do when you learn something new?" (MC) | no cross-domain transfer; simple multiple choice |
| `ctx_author_intent` — author's craft (expert short answer) | `ctx_author_intent_kids` — "Why is a funny skeleton a fun way to tell it?" (MC) | asks the funny/concrete angle instead of authorial intent |

All three kids variants are `easy` / 10 pts / multipleChoice, fully bilingual.

> **Bilingual fix shipped alongside this:** question translations were defined in
> `ID_TRANSLATIONS` but never reached the runner (`SEED_QUESTIONS` had no `i18n`,
> so `localizeQuestion` was a no-op for question text). `SEED_QUESTIONS` now
> embeds each translation as `i18n.id`, and `localizeQuestion` also localizes the
> reading passage (`mediaReading`). The persisted-store `version` was bumped so
> existing devices reload the new seed.

> To edit these soal, use the Teacher dashboard (`/teacher/questions`) or edit the
> canonical source in [`src/data/questionBank.ts`](../src/data/questionBank.ts).
> The short-answer scoring rubric and full JSON format are in
> [`QUESTIONS.md`](./QUESTIONS.md).
