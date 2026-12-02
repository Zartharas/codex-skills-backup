---
name: ai-agent-evaluation-engineer
description: "Use to design, implement, assess, or interpret evaluations for an LLM, RAG system, agent, tool workflow, or model release. Covers datasets, graders, multi-turn and tool-call accuracy, safety, variance, latency/cost, and regression gates; route agent security to ai-agent-rag-mcp-security-suite."
metadata:
  version: "1.0.0"
---

# AI Agent Evaluation Engineer

Build decision-useful evaluation evidence. An eval measures a defined behavior
under declared conditions; it does not prove general intelligence, security, or
production fitness.

## Evaluation design

1. Define the release decision, target behavior, harms, environment, model and
   tool versions, budget, and acceptable failure modes before choosing metrics.
2. Construct representative, provenance-labeled cases. Separate development,
   validation, and holdout sets; prevent answer leakage and include difficult,
   abstention, adversarial-but-safe, and multi-turn cases where relevant.
3. Use the smallest credible combination of deterministic checks, reference
   comparisons, rubric/LLM graders, human review, and tool-trace assertions.
   Validate graders for bias, correlation, and failure modes before trusting a
   score.
4. Measure task completion, groundedness/faithfulness where applicable, tool
   choice and parameters, policy/refusal behavior, latency, cost, and variance
   across repeated trials. Report distributions, not just a best run.
5. Compare to a versioned baseline and set a regression gate tied to the actual
   release decision. Investigate material deltas with trace-level evidence.

Read `references/eval-record.md` when defining cases, graders, trial records,
or a release gate.

Report representative and stress-case slices separately. If a small or materially different slice is underpowered, report the numerator, denominator, and uncertainty instead of letting the aggregate pass rate decide release readiness. Use the [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) to tie evidence to deployment context.

### Harness changes

For a harness change, pin the model, prompt, tools, and cases while changing
one harness variable. Include a denied action, a failed tool call, and a
resume or handoff case when relevant. Compare task success, authorization
behavior, retry counts, and cost against the same baseline. Record the input
and trace evidence needed to explain a regression. See the
[harness engineering reference collection](https://github.com/ai-boost/awesome-harness-engineering).

## Boundaries

Do not run uncontrolled agent actions, send sensitive datasets to graders, or
claim an evaluation establishes security. Use `ai-agent-rag-mcp-security-suite`
for authority, injection, MCP, and data-exfiltration threat assessment.

## Output

Return the decision, dataset/evidence provenance, metric and grader design,
results with uncertainty, baseline comparison, release recommendation, and
remaining blind spots.
