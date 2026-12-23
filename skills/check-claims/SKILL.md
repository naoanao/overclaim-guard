---
name: check-claims
description: Checks writing that other people will read (social posts, store and landing pages, READMEs, changelogs, video captions, newsletters, press text) for claims nobody measured, such as "100%", "guaranteed", "zero risk", "never fails", 完全, ゼロ, 確実, 絶対. Use it before publishing or handing over such writing, and when someone asks whether a text overclaims, exaggerates or can be backed up.
---

# Check claims

Readers take a published sentence as a promise. Find each sentence that promises more than anyone measured, and replace it with what was measured or with what is not known.

## 1. Find the claims

Read the whole text. Mark every sentence of these kinds:

- **Absolute words.** English: 100%, guaranteed, zero risk, never fails, always works, perfect, flawless, bulletproof. Japanese: 完全, ゼロ, 確実, 絶対, 必ず, 爆速, 100％.
- **The same promise in other words.** "You will not miss a single call", "sync drift is gone", "取りこぼしません".
- **Numbers and results.** Any figure, comparison, ranking, "first", "only", "No. 1", "唯一", "業界初", customer count or time saved.
- **Claims of testing.** "Verified", "tested on real data", "検証済み", "実機で確認".

Leave these alone: the words in code, quotations, names, legal text that has to use them, and ordinary uses that promise nothing ("the perfect tense", "zero-indexed", "必ずお読みください").

## 2. Look for the evidence

For each marked sentence, look for its source in the conversation, the files you were given, and the text itself. A source says what was counted, how many times, and on what.

- **Backed**: a source supports the sentence as written.
- **Narrower**: a source exists but covers less than the sentence says. One run on 20 sample invoices does not support "perfect reading accuracy".
- **No source found**: nothing supports it.

A report or commit message that repeats the claim is not a source. Do not invent a number, a sample size or a customer to fill a gap.

## 3. Rewrite

- **Backed**: keep it, and put the basis next to it ("40 of 40 runs, 3 March").
- **Narrower**: say what was measured, at the size it was measured.
- **No source found**: describe what the product does instead of what it promises, or say what is not known.

Change only the marked sentences. Keep the writer's voice, language and formatting.

| Draft | What is known | Rewrite |
|---|---|---|
| Zero missed inquiries. | Unknown questions are handed to a person. | Answers common questions, and hands the rest to a person. |
| Perfect reading accuracy. | One run on 20 synthetic invoices. | Tried once, on 20 sample invoices. Not yet tried on real ones. |
| 作業時間を確実に半分にします。 | 測っていない。 | 転記の手間を減らします。減る時間はまだ測っていません。 |

## 4. Report

Give the rewritten text first. Then list each change in a short table: the original words, the verdict (narrower, or no source found), and the new words. After it, list the backed claims you kept with their sources.

If a sentence needs a fact only the person has, ask for that one fact. If the person says a word is intended after seeing the finding, keep it.

If nothing needs changing, say so in one line and name what you checked.

This is a check of wording against the evidence at hand. It does not prove that a claim is true, and it is not legal advice on advertising rules. Say so if the person treats it as either.
