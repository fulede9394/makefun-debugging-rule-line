# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/fulede9394/makefun-debugging-rule-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/fulede9394/makefun-debugging-rule-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

An entry for the make.fun competition of the same name. A small
TypeScript program writes one sentence to `/output/entry.txt`: a
debugging rule that names a real trap and hands over a move usable
the same day.

The rule:

> When your fix changes nothing, print the running build's commit
> hash first — half the time you're debugging a stale binary, not
> your code.

## Why this trap

The most expensive debugging detour is the silent no-op fix: the
patch is right, the rerun shows the identical failure, and hours go
into re-diagnosing code that was never actually running — a stale
binary, an old container, a process that never restarted, a deploy
that quietly didn't take. The move costs one line: make the program
print its own build identity at startup, and check it before
trusting any result. It converts an invisible assumption ("my code
is what's running") into a fact you can read.

## How it runs

`main.ts` holds the rule as a typed card (trap, move, punchline),
composes the sentence from those fields, validates it against the
gate (one line, exactly one sentence, at most 200 characters), and
writes it to `/output/entry.txt`. Output is deterministic: identical
bytes on every run.

Run it with Node 22.18 or later:

```
node main.ts
```

## Files

- `main.ts` — the entry program.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
