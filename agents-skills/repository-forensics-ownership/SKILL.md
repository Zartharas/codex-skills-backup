---
name: repository-forensics-ownership
description: "Use explicitly for evidence-based repository-history analysis of code ownership, co-change, bus-factor concentration, sensitive-code stewardship, CODEOWNERS drift, or security review coverage. Do not use to judge individual performance or infer organizational authority from commits alone."
metadata:
  version: "1.0.0"
---

# Repository Forensics & Ownership

Use this only within an authorized repository scope; it is not a global people
analytics or ChatGPT Web default skill.

Analyze versioned repository evidence to improve maintainership and security
resilience. Commit history is a signal of contribution, not proof of formal
ownership, expertise, availability, or blame.

## Method

1. Confirm repository scope, history availability, branch/ref, time window,
   sensitive-path definition, and intended organizational decision. Exclude or
   aggregate personal data unless the user has a legitimate authorized need.
2. Inventory code, configuration, workflows, security-sensitive paths,
   CODEOWNERS/review rules, and material generated/vendor directories.
3. Analyze authorship and review evidence with context: contributors per path,
   recency, co-change relationships, concentration, handoff gaps, and declared
   ownership. Normalize renames, bulk imports, bots, merges, and mechanical
   formatting so they do not distort conclusions.
4. Compare observed maintenance signals with declared ownership. Phrase results
   as risks or evidence gaps, never as claims about employment status, skill,
   intent, or accountability.
5. Recommend low-risk mitigations: documentation, ownership review, paired
   maintenance, test/automation coverage, review routing, or targeted knowledge
   transfer. Require appropriate authorization before exporting personnel-level
   analytics or changing repository rules.

Read `references/history-analysis.md` when normalizing a real history dataset.

## Web and tool boundary

Without local history or an authorized Git provider connection, provide only a
method/template and label findings as unverified. Do not scrape private history
or contact contributors.

## Output

Return scope, evidence sources, normalization choices, observed patterns,
confidence/limitations, risk hypotheses, and non-personalized next actions.
