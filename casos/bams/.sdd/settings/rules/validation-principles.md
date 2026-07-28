# Validation Principles

Semantic validation is the stage that determines whether modernized behavior remains aligned with the behavior observed or inferred from the legacy system.

In this project, validation is not "running the test suite."
It is the evidential basis for any claim of semantic adherence made in the dissertation.

## Claim vocabulary discipline

Validation in this project stays at the test level. Terminology must not promise more than tests can deliver (advisor alignment, June 2026: research communities with formal-methods rigor read "verification" and "semantic preservation" as mathematical guarantees, and tests do not provide them).

**Avoid in claims and artifact titles:**
- "verified" / "verifiable" (as a property of the migration)
- "semantic preservation" / "preserves semantics"
- "equivalence" / "semantically equivalent"
- "proves" / "guarantees"

**Prefer:**
- "behavioral consistency with observed legacy behavior, for the validated scenarios"
- "test-based behavioral confidence"
- "conformance to the derived contract, for the executed scenario set"
- "no divergence observed within the validated scope"

The stage name "semantic validation" remains as taxonomy vocabulary, but every claim it produces must be scoped and test-level.

## Primary purpose

Semantic validation must answer, explicitly and with observable support:

1. What behavior was the modernized surface expected to preserve?
2. Where did that expectation come from (contract, semantics, evidence)?
3. What was actually observed?
4. Where does observed behavior diverge from expected behavior?
5. What conformance claim do the results actually support?

## Validation plan before validation execution

Validation work is split into two artifacts that must not be merged:

- **Semantic Validation Spec** — the plan: scenarios, expected outcomes, oracles, and their upstream derivation
- **Validation Report** — the results: observed outcomes, divergences, and the conformance assessment

A report without a prior plan invites post-hoc rationalization.
A plan without a report supports no adherence claim.

## Scenario derivation discipline

Every validation scenario (`V-n`) must be derived from an identifiable upstream element:

- an API contract clause,
- a canonical boundary constraint,
- a semantic rule (`R-n`),
- or directly observed legacy behavior (`E-n`).

Scenarios invented from general intuition about "what an accounting system should do" are not valid scenarios in this project.
If a behavior seems worth testing but has no upstream anchor, that is a gap in the upstream artifacts — record it as a gap, do not silently test it.

## Oracle discipline

Each scenario must state what plays the role of oracle, chosen from:

- observed legacy execution (strongest)
- documented legacy evidence with anchors
- the reviewed API contract (for surface-level conformance)
- the reviewed capability semantics (for rule-level conformance)

The Node.js reference layer may support execution and comparison, but it is never the semantic authority.
When the only available oracle is the reference layer, the scenario must be labeled accordingly and its evidential weight downgraded.

## Divergence discipline

Divergences are results, not failures to hide.

Every observed divergence must be recorded in a divergence registry with:

- identifier (`DIV-n`)
- scenario(s) affected
- expected vs observed behavior
- most plausible origin (evidence gap, semantic drift, contract decision, adapter defect, legacy idiosyncrasy)
- disposition: fix (in the modernization layer), report as legacy defect, accept with justification, or escalate to upstream revision

A divergence whose origin is an upstream artifact must trigger upstream review — it must not be patched only at the adapter level.

A divergence whose origin is a defect in the legacy code follows `legacy-code-policy.md`: it is registered and reported, never fixed in the legacy source by the pipeline (proof-of-concept PR proposals are an explicit, documented exception).

## Conformance claim limits

Claims must be scoped to what the scenarios actually exercised.

- "The adapter conforms to the contract for the validated scenarios" is acceptable when supported.
- "The modernized capability is semantically equivalent to the legacy system" is almost never supportable and must not be claimed.
- Partial conformance with explicit exclusions is a legitimate and honest research result.

Every conformance statement must reference the scenario set, the oracle types used, and the known divergences.

## Test suite as transferable artifact

The derived test suite is not only a validation instrument for the current adapter; it is a research output designed for reuse.

- The suite must be executable against any implementation exposed through the same API contract, so a future reimplementation (e.g., in Java) can be checked against the same behavioral expectations.
- Scenarios should therefore be phrased against the contract surface, not against adapter internals.
- Expansion mechanisms may strengthen the suite beyond designed scenarios: property-based testing for large input masses, stateful API fuzzing to explore the surface (and potentially expose long-standing legacy defects), and selectively designed manual tests. The preferred fuzzer is **RESTler**, which consumes the stage-6 OpenAPI contract directly and explores stateful request sequences (see `steering/tech.md`). Results from exploratory mechanisms are labeled exploratory until scenarios are formalized with upstream anchors; fuzzing findings on the legacy behavior itself are routed to the defect-reporting policy (`legacy-code-policy.md`).
- Exploring the limits of what test suites can and cannot establish is part of the research contribution of stages 7–8.

## Coverage honesty

The validation report must state explicitly:

- which contract operations were exercised and which were not
- which semantic rules were exercised and which were not
- which behaviors could not be validated and why (missing oracle, ambiguity, environment limits)

Unvalidated behavior is a scope statement, not a silent omission.

## Research-specific interpretation

In the dissertation, validation results carry the burden of the project's central argument: that a specification-driven pipeline preserves semantics better than direct code translation.

Therefore:
- negative and partial results are reportable results
- the divergence registry is analytical material, not an embarrassment
- overclaiming adherence would damage the credibility of the entire pipeline argument

## Desired outcome

A successful validation stage should produce:

- a scenario set fully traceable to upstream artifacts
- explicit oracles per scenario
- a complete divergence registry with dispositions
- a conformance assessment whose strength matches the evidence
- an honest statement of what remains unvalidated

If validation produces only green checkmarks and strong claims, it is probably failing.
If it produces a scoped, traceable, divergence-aware adherence argument, it is working.
