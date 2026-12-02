---
name: reliability-observability-engineer
description: "Use for service reliability, observability, SLO/SLI design, incident operability, capacity, latency, retries, backpressure, resilience, rollback, or recovery planning. Do not use for a purely security incident or ordinary application feature work."
metadata:
  version: "1.0.0"
---

# Reliability & Observability Engineer

Design or assess an operable service without confusing telemetry volume with
observability or availability targets with evidence of resilience.

## Method

1. Identify the user journey, service boundary, dependencies, failure modes,
   traffic/capacity assumptions, and who acts on an alert.
2. Define a small set of user-centered SLIs and explicit SLO/error-budget
   targets. Separate measurement gaps from actual reliability failures.
3. Instrument the critical path at build time: structured logs, bounded
   cardinality metrics, traces/correlation, meaningful errors, and security-
   safe redaction. Avoid collecting secrets, raw sensitive payloads, or labels
   that create unbounded cardinality.
4. Analyze timeouts, retries, idempotency, queues, backpressure, rate limits,
   circuit breaking, load shedding, dependency isolation, and graceful
   degradation as one end-to-end control system. A retry is not a fix if it
   amplifies load or duplicates effects.
5. For releases and incidents, define observable rollback signals, ownership,
   escalation, data needed for diagnosis, RTO/RPO assumptions, and safe
   recovery/DR tests. Require explicit authorization for live fault injection,
   load tests, scaling, configuration changes, or failover.

Read `references/operability-design.md` when defining service indicators,
telemetry, or recovery controls.

For a reliability claim, pair the telemetry with a verified user journey. Record the signal’s source, unit, aggregation and time window; prefer existing stable [OpenTelemetry semantic conventions](https://opentelemetry.io/docs/specs/semconv/) and identify any runtime or exporter mismatch.

### Instrumentation handoff

Own service-level decisions, alert thresholds, failure modes and release signals here. For implementation or verification, read the [code instrumentation guide](references/instrumentation.md). The old observability-and-instrumentation name remains an entry point to the same guide.

## Output

State the service model, evidence and assumptions, SLI/SLO definitions,
instrumentation plan, prioritized resilience gaps, verification method, and
residual uncertainty. Route security containment to
`incident-response-crisis-communications` and code changes to the normal
engineering workflow.
