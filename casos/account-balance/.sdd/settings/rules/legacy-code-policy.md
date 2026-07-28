# Legacy Code Policy

The legacy COBOL code is treated as read-only by the modernization pipeline. Modernization happens by adding a wrapper layer on top of the unmodified legacy core, never by editing it.

This policy is an advisor-aligned research position (June 2026): altering legacy code is risky, changes what is being studied, and is unnecessary for the research objective of exposing functionalities via API.

## Default stance

- No pipeline stage may require a modification to legacy source as a precondition.
- The adapter executes or wraps the legacy core (in the proof of concept, via a Node.js-to-COBOL binding); business rules inside the core are exercised through the calls, not reimplemented.
- If wrapping appears impossible without modification, that is a research finding to document and escalate — not a license to edit.

## Environment vs code

Preparing the execution environment is allowed and is not a code modification:

- populating data files/state so that rules can actually be exercised by tests
- build/runtime configuration needed to execute the legacy system
- test harness and binding infrastructure around the legacy core

The boundary: anything that changes the behavior-bearing source is a modification; anything that feeds or hosts it is environment.

## Defects found in the legacy code

The pipeline may expose defects in decades-old code (evidence work, derived tests, or fuzzing may reveal them, as the overdraft rule case showed in the proof of concept).

Handling policy:

1. **Always register the defect as a finding** — as evidence (`E-n`), divergence (`DIV-n`), or a dedicated defect note, with anchors.
2. **Never fix silently.** A silent fix destroys the evidential value of the finding and breaks traceability.
3. **Proof-of-concept (open-source) context**: proposing a fix upstream (e.g., a pull request, possibly LLM-assisted) is acceptable as an explicit, documented decision (`D-n`). The pipeline run itself still validates against the unmodified behavior it observed.
4. **Institutional context**: defects are only signaled to the system owners. Revision and correction are theirs to decide, typically manually — these are critical operations. No fix attempts, not even suggested patches applied locally.

Whether the pipeline should suggest corrections or only report defects is itself a registered research question for the institutional phase.

## Interaction with other rules

- Divergences whose origin is a legacy defect follow this policy: the disposition is "report", not "fix in legacy" (see `validation-principles.md`).
- Adapter behavior must not compensate for a legacy defect silently; if it deliberately masks or surfaces the defect at the API level, that is a design decision (`D-n`) with rationale.
- Evidence and semantics artifacts must describe the legacy as it is, defects included — not as it should be.

## Desired outcome

The pipeline should be able to say, at any point: the legacy core is bit-identical to what was studied, every known defect is registered and traceable, and every deliberate response to a defect is a documented decision.
