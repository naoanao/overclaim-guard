# overclaim-guard

**Finds the claims in your writing that nobody measured, and rewrites them with what is known.**

I use Claude to write posts, store pages and video captions for my products. AI writing drifts toward big promises. In one day of review I found these in drafts that were about to go out:

- "Zero missed inquiries" for an AI receptionist that, by design, hands unknown questions to a human.
- "Sync drift is gone" on a video that had no audio track at all.
- "Perfect reading accuracy" from a single run on 20 synthetic invoices.

Customers would have read each one as a promise.

## What it does

The plugin adds one skill, `check-claims`. Claude can pick it up by itself when you write something for publication, and you can ask for it:

- "Check this post for overclaims before I publish it."
- "Can we back up everything on this page?"
- In Claude Code: `/overclaim-guard:check-claims`

Claude then does four things:

1. **Finds the claims**: absolute words (100%, guaranteed, zero risk, never fails, 完全, ゼロ, 確実, 絶対), the same promise in other words, numbers, rankings, and "tested" or "verified".
2. **Looks for the evidence** in the conversation and the files you gave it.
3. **Rewrites** what is not supported, with the measured fact or with what is not known. Supported claims stay.
4. **Reports** each change next to the original words.

| Draft | What is known | Rewrite |
|---|---|---|
| Perfect reading accuracy. | One run on 20 synthetic invoices. | Tried once, on 20 sample invoices. Not yet tried on real ones. |

## What it reads, runs, and sends

- The plugin is instructions in Markdown. It contains no scripts, hooks, or servers.
- It sends nothing anywhere itself, and it stores nothing.
- Claude reads the text you ask it to check, and the files you point it to as evidence.

## Limits

- It is advice that Claude follows, not a lock. It does not stop a file from being saved or a post from being sent.
- It compares wording with the evidence at hand. It cannot tell whether a number is true.
- It is not legal advice on advertising rules.

A separate version for Claude Code blocks such words automatically before a file is written. It is a mod with code in it, and lives on the [main branch](https://github.com/naoanao/overclaim-guard/tree/main).

## About

Made by nao, who designs and runs AI automation for small businesses. Portfolio: https://growl-ai.com/portfolio/en

MIT License.

---

## 日本語

**測っていない言い過ぎを見つけて、分かっている事実に書き直す部品です。**

投稿・商品ページ・README・動画の字幕などを出す前に、「この文に言い過ぎがないか見て」と頼んでください。`100%`・`完全`・`ゼロ`・`確実`・`絶対` のような語、同じ約束の言い換え、数字、「検証済み」などを探し、根拠と照らします。根拠が足りない文は、測った範囲の事実か「まだ分からない」に書き直し、直した所を一覧で返します。

中身は手順を書いた文章だけです。プログラムは入っておらず、外に何も送りません。保存や投稿を自動で止める働きはありません。
