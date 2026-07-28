# Pipeline Stage Map

This file is the consolidated project memory of the modernization pipeline: its stages, gates, artifact conventions, and identifier scheme.

It codifies the pattern that emerged and stabilized during the account-balance proof-of-concept run, so that future runs (and the institutional case) do not need to rediscover it.

## The eight stages

| # | Stage | Artifact | Primary question |
|---|-------|----------|------------------|
| 1 | Pipeline Scope | Pipeline Scope Spec | What legacy material and what boundaries govern this run? |
| 2 | Capability Selection | Capability Selection Spec | Which capability, and why this one? |
| 3 | Legacy Evidence | Legacy Evidence Spec | What does the legacy material observably do? |
| 4 | Capability Semantics | Capability Semantics Spec | What does that behavior mean, as rules? |
| 5 | Canonical Data Boundary | Canonical Data Boundary Spec | What are the stable, technology-neutral data meanings? |
| 6 | API Contract | API Contract Spec | What modern surface exposes the capability? |
| 7 | Adapter Behavior | Adapter Behavior Spec | How does the surface connect to legacy-faithful behavior? |
| 8 | Semantic Validation | Semantic Validation Spec + Validation Report | Does modernized behavior adhere to legacy behavior, and where does it diverge? |

Stages are cumulative. Each stage's completeness gate is the entry condition of the next.

## Canonical artifact anatomy

Every pipeline artifact (stages 1–8) follows the same anatomy, in this order:

1. **Purpose** — what question this artifact answers and for which capability run
2. **Integrity Discipline** — the stage-specific rules the artifact commits to (evidence quality, semantic integrity, contract integrity, etc.)
3. **Section 1: Upstream Authority and Entry Condition** — which upstream specs it derives from, the inherited entry condition, and inherited constraints (omitted only in stage 1, which instead states its external inputs)
4. **Numbered body sections** — the stage-specific content
5. **Ambiguity handling** — new ambiguities registered, existing ambiguities disposed
6. **Completeness Gate and Next-Stage Entry Condition** — explicit, checkable conditions; the gate must be passed before the next stage may claim this artifact as authority

This anatomy is enforced by the templates in `settings/templates/pipeline/`.

## Completeness gates

A gate is a short list of explicitly checkable conditions written at the end of the artifact.

Gate rules:
- conditions must be verifiable by reading the artifact and its upstream chain, not by trusting intent
- a gate is passed only after human review (design review outcome: Approve)
- blocking gaps (per `gap-analysis.md`) fail the gate regardless of prose quality
- gate status is recorded in the spec's `spec.json` (`gate` block)

## Identifier scheme

All pipeline runs use the shared identifier conventions defined in `settings/rules/traceability.md`:

`E-n` evidence · `A-n` ambiguity · `R-n` semantic rule · `D-n` design decision · `G-n` gap · `V-n` validation scenario · `DIV-n` divergence

Identifiers are scoped per capability run and stable once assigned.

## Spec directory conventions

- one spec directory per stage per capability: `[artifact-type]-[capability]` (e.g., `legacy-evidence-account-balance`)
- the stage's authoritative artifact lives in a file named after the artifact type (e.g., `legacy-evidence-spec.md`); stage 8 additionally produces `validation-report.md`
- `requirements.md`, `design.md`, `tasks.md`, `research.md` support the SDD phases of producing that artifact and are interpreted stage-appropriately (document-first in stages 1–5)
- `spec.json` records framework phase plus pipeline metadata: `artifact_type`, `pipeline_stage`, `capability`, `upstream_specs`, and `gate` status

## Stage-boundary decisions memory

Lessons stabilized during the proof of concept that apply to all future runs:

- **Design decisions live where they are made.** When a downstream stage must decide something upstream evidence cannot determine (e.g., the account-identifier decision at stage 5), record it as a `D-n` decision in that stage, with rationale, downstream consequences, and institutional applicability notes.
- **Reference layer is never authority.** The Node.js layer may serve execution and comparison, but authority flows only through the specification chain.
- **Constraints inherit explicitly.** A constraint discovered upstream (e.g., absence of account identifier) must be restated in each downstream artifact's upstream-authority section for as long as it remains binding.
- **Institutional applicability notes are worth writing early.** Where the proof of concept diverges from expected institutional conditions, say so in place; these notes become the transfer argument of the dissertation.
- **Rule reconstruction is documentation, not reimplementation** (advisor alignment, June 2026). Stage 4 documents business rules to support the canonical boundary, contract derivation, and test design (including test data setup) — the legacy core remains the runtime enforcer of those rules through the wrapper. Reconstructed rules are never a mandate to rewrite them in the modern layer.
- **Wrapping is the default adaptation strategy.** Stage 7 wraps the unmodified legacy core (e.g., via runtime binding); reimplementing behavior in the modern layer is exceptional and requires an explicit `D-n` justification. The legacy source is read-only (`rules/legacy-code-policy.md`).
- **Claims stay at test level.** Gate statements and validation conclusions use test-based behavioral-confidence vocabulary, never verification or semantic-preservation vocabulary (`rules/validation-principles.md`).
- **The test suite is a transferable output.** Stage 8 scenarios are phrased against the contract surface so the same suite can later exercise a reimplementation exposed through the same API.

## Multi-capability future

When a second capability enters the pipeline:
- stages 1 (scope) may be shared or revised per run — state which explicitly
- identifiers never cross capability runs
- cross-capability canonical types, if any, require an explicit reconciliation decision at stage 5

---
Document stage logic and gate discipline, not run-specific content — that belongs in the specs.
