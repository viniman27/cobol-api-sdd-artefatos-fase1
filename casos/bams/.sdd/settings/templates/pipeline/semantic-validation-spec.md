# Semantic Validation Specification

<!-- This is the validation PLAN. Results go in validation-report.md. Do not merge them. -->

## Purpose
<!-- What adherence question this validation answers, for which surface, against which oracles. -->
{{PURPOSE}}

## Validation Integrity Discipline
- Every scenario (`V-n`) derives from an identifiable upstream element (contract clause, canonical constraint, `R-n`, or `E-n`). Intuition-only scenarios are gaps, not scenarios.
- Each scenario names its oracle; oracle strength ordering: legacy execution > anchored evidence > reviewed contract > reviewed semantics. Reference-layer-only oracles are labeled and downgraded.
- Scenarios touching open ambiguities are excluded or exploratory — never conformance-bearing.
- Claim vocabulary stays at test level: behavioral consistency / test-based confidence, never "verified", "semantic preservation", or "equivalence" (`rules/validation-principles.md`).
- Scenarios are phrased against the contract surface, not adapter internals, so the suite remains transferable to a future reimplementation behind the same API.

## Section 1: Upstream Authority and Entry Condition

### 1.1 Upstream Authorities
<!-- Adapter Behavior gate as entry condition; contract and semantics as scenario sources. -->
### 1.2 Validation Scope Statement
<!-- What is being validated (surface, environment) and what is explicitly out of validation scope. -->

## Section 2: Oracle Inventory
<!-- Available oracles for this run, their strength, and limitations. -->

| Oracle | Type | Strength | Limitations |
|--------|------|----------|-------------|
| | | | |

## Section 3: Scenario Groups
<!-- Group scenarios by operation or rule. For each scenario: derivation anchor, setup, stimulus, expected outcome, oracle. -->

### Group A — {{OPERATION_OR_RULE}} [{{upstream §}}]

| ID | Derived from | Setup | Stimulus | Expected outcome | Oracle |
|----|--------------|-------|----------|------------------|--------|
| V-1 | §{{ref}} / R-{{n}} | | | | |

## Section 4: Coverage Statement
<!-- Which contract operations and semantic rules the scenario set exercises; which it does not, and why. Unvalidated behavior is scope, not omission. -->

| Element | Covered by | Not covered — reason |
|---------|-----------|----------------------|
| R-{{n}} | V-{{...}} | |

## Section 5: Execution Protocol
<!-- Environment, ordering/isolation requirements, how observations will be recorded, what constitutes a divergence. Include any test data setup needed so rules are actually exercised (environment work, per rules/legacy-code-policy.md). -->

## Section 6: Exploratory Expansion (optional)
<!-- Mechanisms beyond designed scenarios: property-based testing for input masses, stateful API fuzzing over the OpenAPI contract (preferred tool: RESTler, github.com/microsoft/restler-fuzzer — consumes OpenAPI directly, explores stateful sequences, flags HTTP 500s and checker issues), selectively designed manual tests. Results are exploratory until formalized as anchored V-n scenarios; fuzzing findings on the legacy itself become defect reports per legacy-code-policy. -->

## Completeness Gate (plan) and Execution Entry Condition
- [ ] All scenarios upstream-anchored with named oracles
- [ ] No conformance-bearing scenario depends on an open ambiguity
- [ ] Coverage statement complete and honest
- [ ] Execution protocol reproducible
- [ ] Human review outcome: Approve

**Execution may begin** only when this gate is passed. Results are recorded in `validation-report.md`.
