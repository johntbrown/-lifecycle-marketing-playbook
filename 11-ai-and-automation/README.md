# AI and automation

Start with read-only, human-reviewed workflows. Never upload customer identifiers, credentials or proprietary data to unapproved systems.

## Campaign QA skill
Inputs: synthetic email HTML, offer rules, audience specification. Output: severity, exact evidence, proposed fix, unknowns. Test missing alt text, mismatched expiration, unresolved personalization and malformed links. A human verifies claims and final rendering.

## Churn diagnosis skill
Inputs: aggregated cancellation reasons, eligibility counts, cohort windows. Output: ranked hypotheses, evidence, confounders and next experiment. Never infer a medical condition or invent a reason for missing data.

## Experiment review skill
Inputs: assigned counts, outcomes, revenue, observation window, guardrails. Output: point estimates, uncertainty limitations, data checks and recommendation. Reject missing denominators, unequal observation windows or unsupported causal claims.

Version prompts and test fixtures; measure false negatives and false positives; require approval for writes or sends. Maintain audit logs without unnecessary personal data.
