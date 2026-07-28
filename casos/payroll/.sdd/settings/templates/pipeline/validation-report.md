# Semantic Validation Report — {{CAPABILITY}}

<!-- Results of executing the semantic-validation-spec plan. Claims here must not exceed what the executed scenarios support. -->

## Summary
<!-- Scenario counts (planned / executed / passed / diverged / excluded), oracle mix, one-paragraph outcome. -->

## Scenario Results
<!-- Mirror the plan's groups. Every executed V-n gets a row; excluded scenarios are listed with reasons. -->

### Group A — {{OPERATION_OR_RULE}} [{{upstream §}}]

| ID | Expected | Observed | Result | Notes |
|----|----------|----------|--------|-------|
| V-1 | | | pass / diverged / inconclusive | |

## Known Divergences Registry

| ID | Scenario(s) | Expected vs observed | Probable origin | Disposition |
|-------|-------------|----------------------|-----------------|-------------|
| DIV-1 | V-{{n}} | | evidence gap / semantic drift / contract decision / adapter defect / legacy defect / legacy idiosyncrasy | fix in modernization layer / report legacy defect / accept (justify) / escalate upstream |

<!-- A divergence originating upstream must trigger upstream review; do not patch it only at the adapter. Legacy defects are reported, never fixed by the pipeline (rules/legacy-code-policy.md). -->

## Conformance Assessment
<!-- Scoped claim only: which operations/rules show behavioral consistency, for the validated scenarios, with which oracles, given which divergences. Test-level vocabulary only — no "verified", "semantic preservation", or "equivalence" (rules/validation-principles.md). -->

## Scope and Limitations
<!-- What was not validated and why; oracle limitations; ambiguity-driven exclusions; environmental constraints. -->

## Provenance Note
<!-- AI-assistance and execution provenance per rules/ai-assistance.md: tooling, approximate dates, degree of human intervention. -->

## Gate Outcome
- [ ] All planned scenarios executed or explicitly excluded with reasons
- [ ] Divergence registry complete with dispositions
- [ ] Conformance claims scoped to evidence
- [ ] Upstream-origin divergences escalated
- [ ] Human review outcome: Approve

**Pipeline run status after this report**: {{complete / returned to stage n / partially conformant with registered divergences}}
