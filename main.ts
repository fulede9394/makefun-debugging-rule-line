// The One-Sentence Debugging Rule
//
// The trap this rule guards against is the silent no-op fix: you patch
// the code, rerun, and watch the exact same failure, so you start
// doubting the diagnosis when the real problem is that the running
// process never picked up your change. The move is to make the program
// identify itself before you trust anything it does. A version banner
// you can read beats an assumption you cannot.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

interface RuleCard {
  trap: string;
  move: string;
  punchline: string;
  destination: string;
  maxCharacters: number;
}

const card: RuleCard = {
  trap: "When your fix changes nothing",
  move: "print the running build's commit hash first",
  punchline: "half the time you're debugging a stale binary, not your code",
  destination: "/output/entry.txt",
  maxCharacters: 200,
};

function composeRule(c: RuleCard): string {
  return `${c.trap}, ${c.move} — ${c.punchline}.`;
}

function validate(candidate: string, cap: number): string[] {
  const faults: string[] = [];
  if (candidate.trim().length === 0) faults.push("rule is blank");
  if (candidate.length > cap) {
    faults.push(`rule runs ${candidate.length} characters, cap is ${cap}`);
  }
  if (/[\r\n]/.test(candidate)) faults.push("rule must stay on one line");
  const sentenceEnds = candidate.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1) {
    faults.push(`rule holds ${sentenceEnds.length} sentences, not one`);
  }
  return faults;
}

async function emit(text: string, destination: string): Promise<void> {
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, text, "utf8");
}

async function main(): Promise<void> {
  const rule = composeRule(card);
  const faults = validate(rule, card.maxCharacters);
  if (faults.length > 0) {
    for (const fault of faults) console.error(`refusing to write: ${fault}`);
    process.exitCode = 1;
    return;
  }
  await emit(rule, card.destination);
  console.log(`wrote ${rule.length} characters to ${card.destination}`);
}

await main();
