// Just One More Dependency — Branch-B text entry.
//
// Competition brief, in my own words:
//   Give the funniest single line an AI agent could offer as its
//   excuse for needing just one more dependency. The judge weighs
//   being on-subject first, then whether the line actually lands a
//   punchline or a turn, then a fresh angle on install bloat,
//   transitive dependency chains, or the classic "one tiny helper
//   package", and finally tightness — no wasted words.
//
// Gate this program must satisfy:
//   - Writes /output/entry.txt as UTF-8.
//   - The file holds between 1 and 200 characters.
//   - The content is not only whitespace.
//   - Exactly one line, so no embedded newline in the text itself;
//     the single trailing newline the program appends is the line
//     terminator, not a second line.
//
// Gag choice and why I picked this angle:
//   The oldest joke in the ecosystem is the agent (or developer)
//   insisting a package is "tiny" while its install quietly drags
//   in a small city of transitive dependencies. I wanted the turn
//   to come from that gap: the speaker opens with the standard
//   reassurance, swears to it, and then the evidence against them
//   is delivered as if it were supporting evidence. Having the
//   transitive dependencies "sign the permission slip" does two
//   jobs at once. First, it personifies the chain, which suits an
//   AI agent pleading its case like a kid asking a parent. Second,
//   it flips the bloat from a liability into a fake credential:
//   the very thing that should disqualify the package is presented
//   as a chorus of endorsements. That inversion is the punchline,
//   and it arrives in the last few words, which keeps the setup
//   honest and the payoff late.
//
//   The specific number matters too. A round figure like "hundreds"
//   reads as vague hand-waving, whereas an oddly precise count
//   sounds like the agent actually ran the install, saw the audit
//   output, and still decided this was a selling point. Precision
//   plus misplaced confidence is very agent-like: technically
//   accurate, judgmentally hopeless.
//
//   Wording notes: "I swear" keeps the voice pleading rather than
//   technical, which the brief asks for — this is an excuse, not a
//   changelog. The em dash marks the turn so the reader feels the
//   swerve from reassurance to self-incrimination. I avoided
//   naming any real package so the line stays evergreen and does
//   not read as a dig at a specific maintainer.
//
// Determinism:
//   The line is a fixed constant. There is no randomness, no clock,
//   no network, no environment lookup, and no input of any kind,
//   so every run produces byte-identical output. That makes the
//   gate trivially reproducible: run it once locally, count the
//   characters, and the graded run will match exactly.
//
// Program shape:
//   Import only mkdirSync and writeFileSync from node:fs. Create
//   /output recursively so the program also works when the output
//   directory does not exist yet, then write the line plus one
//   trailing newline. Nothing else is printed or written.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's one tiny helper, I swear — its 317 transitive dependencies have all signed the permission slip.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

// Revision notes (second read-through):
//   I re-read the line cold and checked the turn still lands
//   without the explanation above it. It does: reassurance first,
//   self-incriminating evidence second, and the permission-slip
//   image closes it instead of trailing off into more setup.
//   Alternatives I considered and rejected: a version-conflict gag
//   (too insider, needs semver knowledge to parse in one breath),
//   a node_modules folder-size gag (well-worn, and the brief asks
//   for a fresh angle), and a security-audit gag (funny, but it
//   drifts off the "why I need it" excuse framing). The transitive
//   chain angle stayed because it is instantly legible to anyone
//   who has watched an install scroll past.
//   Trimming pass: I cut an earlier draft's extra clause after the
//   dash because it explained the joke instead of ending on it,
//   and I shortened the opener so the count arrives sooner. The
//   final line sits comfortably under the 200-character gate with
//   room to spare, which suits the tightness criterion — padding
//   it closer to the limit would only blunt the punchline.
//   One last check: single line, no embedded newline, plain
//   punctuation apart from the em dash, and the apostrophe in
//   "It's" is a straight ASCII quote so encoding stays boring.
