# Post-mortem — Helios Ops incident

Copy this template to `post-mortem.md`. Replace every prompt with your own
evidence and reasoning. Focus on systems, not blame. Do not invent measurements
or organizational history. Link the other investigation documents as needed.

## Summary

Describe what failed, who would be affected in the simulated scenario, and what
your repairs changed. Distinguish dashboard reliability from delivery-network health.

- Investigator:
- Source commit:
- Investigation start and end:
- Observed impact and limitations:

## Timeline

Link `incident-timeline.md` and summarize the decisive observations and changes.

## Decomposition and prioritization

Link `triage-decomposition.md`. Explain your workstreams, priorities, and
fix/defer decisions within the incident budget.

## Root causes

For each repaired issue, record the symptom, supporting evidence, root cause,
change, verification, and link to your reasoning in `5-whys.md`. Separate verified
technical causes from assumptions about processes or people.

## Hypothesis-driven investigation

Link `hypothesis-log.md`. Explain which experiment most changed your diagnosis
and what you learned from a rejected hypothesis.

## Causal relationships

Draw your own diagram or write an evidence-backed account of how the observed
conditions relate. Label cause/effect directions and their mechanisms. Distinguish
independent conditions from causal links; do not force a loop the evidence does not support.

## Impact estimates and verification

Show your assumptions, equations, before/after measurements, and the commands or
checks used. Explain uncertainty and compare equivalent data and environments.

## Follow-up actions

| Action | Evidence or root cause addressed | Owner | Priority | Verification |
| --- | --- | --- | --- | --- |
| Describe an action | Explain the link | Assign an owner | Set priority | Define completion evidence |

## Lessons and agent reflection

Explain what went well, what did not, what surprised you, and how you would
approach another incident. Link `agent-log.md` and identify where your judgment
was needed to evaluate or reject agent advice.
