# The Gauntlet — Helios Ops incident

Helios Ops is a simulated operations dashboard for a regional delivery network.
Operators report frozen refreshes, contradictory delivery statistics, missing
alerts, and old feed data. Investigate the evidence, repair the dashboard, and
write a structured post-mortem. The supplied system is deliberately faulty.

Plan for approximately four hours of live incident work within a twelve-hour
assignment. Use the remaining time for analysis, documentation and reflection.
Complete environment setup before starting your incident clock, and record the
start and end of your investigation.

## Get started

Use the assigned repository or instructor-provided student ZIP. If you start
from a ZIP, initialize your own Git repository and commit the pristine starter
before changing it. Work on a named branch in your own repository.

You need Git, Node.js and npm. The supplied deployment workflow uses Node 20.
No external API keys, database, paid service or monitoring account is required.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To inspect the production build:

```sh
npm run build
npm run preview
```

This application runs entirely in your browser with seeded synthetic deliveries
and tracking events. No real network or customers are affected. Grafana and
external operational infrastructure are not part of this starter.

## Operator reports

1. The dashboard becomes unresponsive when it refreshes.
2. The headline on-time figure conflicts with late-delivery counts and regional figures.
3. Degraded delivery service is not producing the expected alerts.
4. Old feed data is not producing a staleness warning.

Investigate performance, calculation correctness, configuration, and monitoring.
Reports may share causes, but do not assume that every symptom causes the next.
Use observations and controlled experiments to establish the relationships.

## Your incident work

- Decompose the investigation into manageable workstreams.
- Write hypotheses and predicted outcomes before asking your coding agent to investigate them.
- Use experiments, targeted logging and regression checks to confirm or reject explanations.
- Apply 5 Whys to distinguish visible symptoms from technical root causes; label any assumptions about organizational causes.
- Decide what to fix now and what to defer, with evidence and a reason for each decision.
- Explain supported causal relationships and distinguish independent contributing conditions.
- Estimate impact and measure performance before and after your changes. State assumptions and limitations.
- Keep your own timeline and reasoning. Use the agent to assist with exploration, instrumentation, implementation and checking.

## Source map

- `src/App.jsx`: application state and dashboard updates.
- `src/config.js`: service targets, timing and thresholds.
- `src/lib/metrics.js`: delivery and freshness calculations.
- `src/lib/monitoring.js`: alert evaluation and error-entry formatting.
- `src/lib/data.js` and `src/lib/prng.js`: reproducible synthetic input data.
- `src/components/`: status panel, KPI cards, regional chart and delivery sample.

Keep the supplied data generator, seed, delivery volume and refresh cadence
unchanged during before/after comparisons. Changing the input to hide a symptom
does not repair the dashboard.

## What counts as repaired

The goal is an accurate, responsive dashboard with trustworthy monitoring.
The synthetic delivery service can still be degraded after the dashboard is
repaired: late deliveries remain late, and old feed data remains old. Making
every indicator green is not an acceptance criterion.

Provide evidence that:

- Delivery totals, completed and cancelled counts reconcile, and on-time/late counts agree with their stated definitions and regional results.
- Refresh computation improves reproducibly on the same machine, browser/build, data and refresh settings. Include multiple observations; hardware affects timings.
- Alerts reflect justified thresholds, including degraded delivery performance and stale data. Check a normal condition as well as the incident condition.
- Relevant refresh failures become visible. Demonstrate error handling with a controlled temporary experiment or test, then restore the supplied incident inputs. An empty error log during an error-free refresh is expected.
- Regression checks cover the behavior you repaired. Explain how you ran each check and what it established.

The starter has no automated acceptance suite. A successful production build
checks packaging; it does not establish that the incident has been resolved.

## Required submission

Submit one GitHub repository URL. Its README must link to your repair branch
or PR, your verification evidence, and all six documents below. Copy the five
blank files from `templates/` to the repository root, and copy `POSTMORTEM.md`
to `post-mortem.md` before filling them in.

1. `incident-timeline.md` — timestamped observations, decisions, experiments and changes during the live window.
2. `triage-decomposition.md` — workstreams, priorities, fix/defer decisions and reasons.
3. `5-whys.md` — student-written root-cause reasoning for each issue repaired.
4. `hypothesis-log.md` — hypotheses, predictions, experiments and results for the hardest issue, including rejected explanations.
5. `post-mortem.md` — summary, timeline, root causes, supported causal relationships, impact estimates, actions and lessons.
6. `agent-log.md` — interaction transcript or clearly identified excerpts, with reflection on accepted/rejected advice and independent judgment.

Include the fixed system and before/after evidence. Link any regression tests,
commands, screenshots or measurements used to support your claims. The quality
of the reasoning and post-mortem matters alongside the code.

## Optional GitHub Pages deployment

If your course requires a live URL, the included workflow can publish your own
repository. In Settings → Pages, select GitHub Actions as the source, enable
workflows if needed, and push to `main`. Watch the Actions run for the URL.
Relative asset paths are configured in `vite.config.js`. Deployment success
does not replace the acceptance evidence above.
