// The Painfully Honest Out-of-Office
// Writes one out-of-office email auto-reply to /output/entry.txt.
// Deterministic: the same single sentence on every run. No network,
// no secrets, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm out of office until Monday, and I'll be honest: I have no enthusiasm for the 300 unread emails waiting for me, but yours is the one I'll actually look forward to answering when I return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
