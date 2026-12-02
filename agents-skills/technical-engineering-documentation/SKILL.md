---
name: technical-engineering-documentation
description: "Use to create or improve engineering ADRs, RFCs, design documents, runbooks, incident RCAs/postmortems, change plans, implementation specifications, handoffs, or technical summaries. Do not use for academic manuscript editing or generic marketing prose."
metadata:
  version: "1.0.0"
---

# Technical Engineering Documentation

Write durable engineering records that explain decisions, evidence, tradeoffs,
and operating consequences without duplicating source code or pretending a
proposal has already been implemented.

## Select the artifact

- **ADR**: a decision with alternatives and durable consequences.
- **RFC/design doc**: a proposed system or material change needing review.
- **Implementation spec/change plan**: bounded execution with acceptance and
  rollback conditions.
- **Runbook**: an operational action with prerequisites, safety gates, and
  verification.
- **RCA/postmortem**: observed incident facts, causal analysis, and tracked
  corrective actions; never blame people.
- **Handoff/summary**: concise status and authoritative links for the next
  person or agent.

## Write from evidence

1. Establish audience, decision owner, scope, source evidence, unknowns, and
   the artifact's status: draft, proposed, accepted, superseded, or completed.
2. Preserve technical literals and distinguish observed facts, assumptions,
   decisions, alternatives, risks, and follow-up work.
3. Document why a choice was made and which tradeoffs were accepted; link to
   authoritative specifications, issues, PRs, tests, or incident evidence
   instead of copying volatile material.
4. Include security/privacy impact, operational impact, validation, rollback,
   and ownership only when relevant. Do not fabricate approvals, test results,
   incident timelines, or compliance claims.
5. Keep the record proportional and update or supersede it rather than creating
   a competing tracker.

Read `references/artifact-skeletons.md` only for the chosen ADR, RFC, runbook,
RCA, or handoff format.

If the status changes, link the evidence that made it change (decision, release or check on a named revision) and mark any superseded record. Do not silently promote a draft or imply that historical evidence describes the live system.

## Completion

Return the artifact, its status, evidence limitations, validation criteria,
open decisions, and the canonical location. Route academic prose-only editing
to `academic-manuscript-copyedit`.
