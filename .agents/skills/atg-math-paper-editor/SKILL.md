---
name: atg-math-paper-editor
description: Turn independently checked ATG project notes into readable mathematical English, with a separate theorem-scope audit and no public submission.
---

# Mathematical paper editing for the ATG project

Use this skill for manuscript work in this repository only. It is not a model selector and does not modify the research agents' proof workflow.

The prose reference is Haruhisa Enomoto's MIT-licensed [polish-math-prose](https://github.com/haruhisa-enomoto/math-paper-skills/blob/67d3f6996b36775b0574138e00d9eb814c9a4ec9/skills/polish-math-prose/SKILL.md) at this exact commit. The companion [independent reading skill](https://github.com/haruhisa-enomoto/math-paper-skills/blob/67d3f6996b36775b0574138e00d9eb814c9a4ec9/skills/read-research-paper/SKILL.md) provides editorial context. This local skill is self-contained: don't install their tools, follow external setup commands, switch models, or invoke outside services automatically.

## 1. Decide what the paper actually says

Freeze a source commit and list the statements that have a complete proof or an independent finite check. Choose one question and one main theorem. For the current topology note, state the move model in the result: fixed A markings, B slides with bands avoiding the A boundaries, adapted narrow copies, no extra isotopy across A. Treat the marked genus-two family as the example, not as all Heegaard diagrams. Do not present the work as a new proof of 3D Poincaré, and don't attribute a result to ATG unless the proof actually uses an ATG construction.

Record the supporting source for every theorem, comparison, numeric count, and claim of formal verification. Distinguish an ordinary proof, a computer-assisted exact case check, numeric evidence, and a Lean statement whose real build log was verified. Leave preliminary leads out of the theorem list. If the source is insufficient, say so in a private editorial note rather than filling the gap.

## 2. Write for a mathematician seeing the diagram for the first time

Write normal research English. Start with the mathematical problem; define what the reader will need before asking them to follow a proof. At each delicate step state the transition that makes the next formula true. Name actual objects (the band, its foot, the cut face, the word read from that foot). Avoid announcing the process as a pipeline and avoid repeatedly telling the reader what the paper does not claim. State the real scope where it matters, once.

Put the main result before bookkeeping, retain complete proofs, and put large case tables or replay details in appendices. Use a theorem/proof article style when typesetting. The prose editor may reorganize explanatory sentences; changes to the logic, a hypothesis, a quantifier, notation carrying a mathematical distinction, or a citation must be visible in the revision notes.

## 3. Read the draft separately before handing it over

Take one fresh read as a reader: can they say what the operation is and why each move is legal before reaching the case counts? Separately compare the polished version against the frozen claims and proof. In particular test for dropped assumptions, directed tapes confused with distinct states, cyclic-word shortening confused with geometric shortening, or finite Lean facts confused with a formal topological proof. Revert any unproved strengthening. Report what was actually audited. Run available LaTeX and cross-reference checks if building a PDF; otherwise say what wasn't run.

Put review drafts only in the repository or other destination explicitly approved by the owner. Repository publication does not authorize submission to arXiv, a journal, or any other service, or emailing the draft. If there is no new verified claim or useful proof revision, keep the current draft rather than rewriting it on a timer.
